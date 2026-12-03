---
title: "第十一章 — 自进化架构"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十章 — Skill 系统](/xiaodong-methodology/10-skill/) · 下一章：[第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/)

# 第十一章 — 自进化架构

> 一个 Agent 系统如果不能从失败中学到东西，就只是一个昂贵的搜索引擎。但「自学习」三个字背后藏着一个更危险的问题：学到了什么？学错了怎么办？能不能撤回？

![自进化相关开关默认关闭](/xiaodong-methodology/figures/11-evolution.svg)


---

## 边界先行：Agent 的自进化不是「自由学习」

把「自进化」这个词放进架构里，很容易变成一个没有边界的许愿池。小懂的实践给了一个更朴素的定义：**在用户许可与可观测护栏之内，利用历史执行信号持续调整路由权重与记忆内容**。这句话里有三个约束条件，每一个都是踩过坑才想清楚的。

第一，**用户许可**。用户的一次纠正不代表授权系统永久记住并广播这条规则。「叫我小明不是小李」这句话的生命周期归属于这个用户的会话命名空间，不能溢出到其他用户的认知记忆里。`app/kernel/agent/correction_memory.py` 在 `CorrectionMemory` dataclass 里显式携带 `user_id` 和 `agent_id` 两个隔离维度，正是为了在写入记忆之前就把隔离边界压进数据结构，而不是交给调用方自己判断。

第二，**可观测护栏**。系统每一次「变好」都必须留下可追溯的信号。`app/kernel/agent/monitor.py` 里的 `MonitorAgent` 订阅 `STEP_STARTED` / `STEP_COMPLETED` / `STEP_FAILED` / `RUN_CANCELLED` 四类 Forum 事件，每一次 step 完成或失败都会调用 `record_step(cap, status, duration)` 写入指标，并通过 `get_perf_analyzer().record(...)` 向性能分析层汇报。这些数字不仅用于告警，也是 Bandit 路由权重调整的原始输入。没有这层记录，「变好」就无从验证。

第三，**可关闭 + 可回滚**。小懂里所有自进化相关的模块都有统一的 Feature Flag 模式。`CORRECTION_MEMORY_MODE`、`BANDIT_MODE`、`INTENT_SPECULATIVE_MODE`、`ROUTE_EXEC_ALIGN_MODE` 这四个环境变量均支持运行时热读取，默认值全部是 `"off"`。任何一个子系统出现问题，不需要重新部署，改一个环境变量就能把它关掉，行为退回到改动之前的状态。这条约束写进了所有相关模块的设计注释，不是事后补的。

---

## correction_memory：用户纠错的沉淀路径

`app/kernel/agent/correction_memory.py` 解决的问题是：**用户纠正过一次的事，下次同类 query 不再犯同样的错**。

这个问题听上去简单，实现起来有两个陷阱。第一个陷阱是「把纠正当成对话历史的一部分丢进上下文」——这种做法在短会话里有效，但几十轮之后纠正信息会被历史压缩丢弃，等到用户第二个月再来时，Agent 又不记得「叫小明不叫小李」了。第二个陷阱是「直接写进长期记忆覆盖用户画像」——这个方向走得太远，一次纠正可能是语境特例，不应该立即污染整个画像。

`CorrectionMemory` dataclass 走的是第三条路：把纠正信息建模成一个独立的记忆类型（`correction_type` 枚举五档：`preference / fact / name / taste / reject`），优先级默认为 `"highest"`，并通过 `should_inject_with_priority()` 函数在召回阶段强制排在其他记忆之前注入上下文。

```
用户纠正
  → build_from_feedback(FeedbackEvent.to_dict(), correction_type, original, corrected)
  → CorrectionMemory(priority="highest", user_id=..., agent_id=...)
  → MemoryInjector 写入（阶段二人工接入）
  → 下次同 user_id 召回 → should_inject_with_priority() 返回 True → 优先注入
```

设计里刻意拆成了阶段一（Schema 层 + 工具函数，零生产挂载）和阶段二（人工评审后接入），正是为了满足「不污染长期记忆」和「可关闭」两条护栏。模块本身仅依赖 stdlib，不 import 任何生产服务，方便独立测试与灰度。

---

## bandit_routing：探索与利用的动态平衡

当 CapabilityRegistry 里有多个 Capability 都能响应某类 intent 时，选哪个不应该是写死的优先级，而应该是一个随执行反馈动态调整的概率分布。`app/kernel/agent/bandit_routing.py` 实现的是 ε-greedy Bandit 策略。

`BanditArm` 是单个路由臂的统计容器，持有 `pulls`（拉取次数）、`rewards`（累计奖励）、`rejects`（拒绝/纠正次数）三个字段。`reward_for_arm()` 函数接受三种信号：`accept` 对应 `rewards += 1.0`，`reject` 对应 `rejects += 1`，`correction` 对应 `rewards -= 0.5`——纠正信号比普通拒绝的惩罚更重，因为它意味着 Agent 不仅没完成任务，还给了用户一个错误的结果。

选臂逻辑在 `select_arm_epsilon_greedy()` 里：默认 `epsilon=0.1`，即 10% 的概率随机探索，90% 的概率选期望值（`rewards / pulls`）最高的臂。拒绝信号的检测由 `is_reject_signal()` 完成，它维护一份中文否定关键词列表（「不对」「错了」「重来」「你理解错了」等十个词）作为快速路径，不需要每次都走 LLM 判断。

当前 `bandit_mode()` 固定返回 `"off"`，这意味着 Bandit 层的权重调整还没有挂入路由主路径。这是一个刻意的选择：在没有足够真实流量数据的情况下，过早启用探索可能放大低质量路由的比例。等监控数据积累到统计显著性之后，`BANDIT_MODE` 改成 `"soft"` 或 `"hard"` 即可开启。

---

## self_consistency：关键决策的鲁棒化

Planner 在处理高歧义 query 时，单次推理的结果并不稳定——同一个 query 跑三次可能给出三个不同的 intent。`app/kernel/agent/self_consistency.py` 的 `vote()` 函数对多路候选答案做多数投票，返回 `ConsistencyVote`（包含 `winner`、`agreement_ratio`、`strategy` 三个字段）。

投票策略分四档：`unanimous`（全一致）、`majority`（占比超过 `min_agreement` 阈值，默认 66%）、`plurality`（最多但未过阈值）、`split`（并列平票）。`require_unanimous=True` 时，非全一致的 winner 强制置为 `None`，调用方收到 None 可以选择降级到更保守的路由策略，或者触发一次澄清问题。

当前 `self_consistency_mode()` 同样返回 `"off"`，多路采样的成本（N 倍 LLM 调用）只在收益明显时才值得承担。按设计，它会被挂在 Planner 的 L3 推理分支上，只有在 intent 置信度低于阈值时才触发三路采样，而不是对所有 query 都做。

---

## intent_speculative：意图预测式预热

`app/kernel/agent/intent_speculative.py` 解决的是一个延迟问题：L3 plus/max 模型的意图识别是整个 Agent Loop 里最贵的一步，但其实很多 query 的意图是高度可预测的。如果能在 L3 推理完成之前，用更轻量的 L2 flash 先做一次意图草稿，L3 只负责 verify 是否一致，不一致再补全量推理——理论上可以把 L3 的内部成本降低约 60%（来自 `docs/架构设计2.4/架构设计2.4-概要设计/推理优化.md § T1-1`）。

`SpeculativeResult` 持有双路意图（`draft_intent` 和 `verified_intent`）与各自的置信度，`matched` 字段记录比对结论。`verify_draft()` 支持精确匹配与模糊前缀匹配（`fuzzy=True` 时，`intent_query` 和 `intent_create` 同属 `intent` 前缀视为匹配）。`should_accept_draft()` 是采纳决策门：`matched=True` 且 `draft_confidence >= 0.7` 才采纳，否则回退 L3 全量推理。

这套机制在阶段一只提供工具层，阶段二再将 `verify_draft()` / `should_accept_draft()` 挂入 `planner_agent._recognize_intent` 的 L3 分支前——这种拆分方式在小懂里是反复出现的模式：先建 schema 和纯函数工具层，验证逻辑正确，再做生产挂载。

---

## reply_classifier 与 feedback_strategy：把用户行为翻译成信号

`app/kernel/agent/reply_classifier.py` 的 `ReplyClassifier.classify()` 负责判断用户的一条回复属于哪种类型：`clarification_answer`（在回答澄清问题）、`task_abort`（取消任务）、`new_intent`（新请求）、`confirmation`（确认操作）。这个判断本身就是一种反馈信号提取：用户在什么场景下会说「取消」，在什么场景下其实是在转移话题，直接决定系统下一步是继续执行还是重新规划。

`ReplyClassifier` 内部有一套四级快速路径设计：精确 abort 关键词集合（`ABORT_KEYWORDS`） → 模糊 abort 正则（`_FUZZY_ABORT_PATTERN`，12 字以内短句 + 取消类关键词）→ 单待澄清步骤直接路由 → 选项精确匹配。只有四条快速路径全部不命中时，才走 `_llm_classify()`。置信度低于 0.6 的 LLM 分类结果会自动降级为 `new_intent`，避免把一个新请求错误地 resolve 到一个已完成的澄清步骤上。

`app/kernel/agent/feedback_strategy.py` 的 `FeedbackStrategy.should_feedback()` 工作在执行层的另一端：它接受当前已完成步骤的 Forum 帖子集合，判断此刻是否应该向用户发送反馈。五条规则按优先级排列：有澄清需求立即反馈、有不可重试的阻塞性失败立即反馈、全部完成时反馈、末节点完成时提前反馈、中间状态不反馈。`_find_final_nodes()` 通过反向依赖图（不被任何步骤依赖的步骤就是末节点）计算终止点，不依赖任何硬编码的步骤名称。

---

## route_exec_align：路由层与执行层一致性核对

这是整个自进化架构里藏得最深的一个问题，但也是最容易造成线上诡异现象的一个。现象是这样的：Planner 推理出的意图是 A，但 Executor 实际执行的 capability 是 B——两者不一致，而系统没有任何报警，因为 B 也能「跑完」，只是跑的不是用户要的东西。

`app/kernel/agent/route_exec_align.py` 设计了一套 shadow 档核查机制。档位通过 `ROUTE_EXEC_ALIGN_MODE` 环境变量控制：`off` 时全链路行为与未改动前字节级一致；`shadow` 时 Planner prompt 尾部追加 `allowed_tools / forbidden_tools / data_sufficient` 三字段输出指示，Executor 派发处记录 `executor.tool_gate` 日志，实际触发 web_search 等工具时记录 `would_be_blocked` 对比日志——但**不真实拦截工具调用**。`canary` 和 `full` 两个档位当前按 `off` 兜底，避免误配置直接影响生产。

这套设计背后的逻辑是：在没有足够观测数据之前，不应该把核查层做成拦截层，否则你不知道拦住的是真正的错误还是合理的执行路径。先跑 shadow 积累日志，分析 `executor.tool_gate` 与实际调用的偏差率，再决定是否开启真实门控。

---

## monitor：把一切串起来的指标层

`app/kernel/agent/monitor.py` 的 `MonitorAgent` 是自进化架构的神经末梢。它继承 `BaseAgent`，通过 Forum 事件总线被动接收四类信号，不主动轮询任何服务。每个 step 的耗时由 `_step_starts` dict 追踪（`step_key = run_id:step_id`），在 `STEP_COMPLETED` 或 `STEP_FAILED` 时计算 `duration`。

`MonitorAgent` 与 `TimeoutAdvisor` 之间有一个双向数据流：`_timeout_advisor.record(cap, duration)` 在每次 step 完成时回写延迟数据，`TimeoutAdvisor` 积累样本后可以动态调整各 capability 的超时阈值。这条回路直接服务于 Bandit 路由的奖励计算——一个 capability 如果长期高延迟，即使结果正确，它在 Bandit 里的期望值也会随着 `reward_for_arm(..., signal="reject")` 的累计而下降。

断路器（`CircuitBreaker`）同样在 `MonitorAgent` 里管理：连续失败超过 `failure_threshold`（默认 3 次）时，断路器开启，`registry.mark_unhealthy(cap)` 被调用，Executor 的预派发健康检查会直接拒绝新 step，不再让请求打到一个已知故障的 capability 上。断路器恢复时，`STEP_COMPLETED` 触发 `breaker.reset()` 和 `registry.mark_healthy(cap)`，这个闭环在 P0 修复之前是缺失的——`CIRCUIT_BREAKER_OPENED` 事件被发布但没有 subscriber 真正订阅并阻断派发。

---

## 真实约束的工程映射

把上面七个组件拼在一起，小懂的自进化架构有三条真实约束需要在代码层面兑现。

**不污染长期记忆**。`CorrectionMemory` 在 `build_from_feedback()` 时携带 `user_id` 和 `agent_id` 隔离维度，不允许 `corrected` 为空字符串（空字符串意味着不知道纠正目标，不应该写入记忆），`correction_memory_mode()` 默认 `"off"` 确保写入行为由人工评审后开关控制。

**可关闭（Feature Flag）**。七个模块里与运行时行为相关的开关（`CORRECTION_MEMORY_MODE`、`BANDIT_MODE`、`INTENT_SPECULATIVE_MODE`、`ROUTE_EXEC_ALIGN_MODE`）全部实现为「每次调用时读取环境变量」而不是「进程启动时读取一次」。这个设计决策保证了运行期热切换：不需要重启进程，改变量立即生效。未知档位值统一降级为 `"off"`，不因配置错误引发未定义行为。

**可回滚**。阶段划分（阶段一：Schema + 工具函数，零生产挂载；阶段二：人工接入 MemoryInjector）是模块设计注释里的显式约定，不是文档里的额外说明。它意味着任何一个自进化组件在未进入阶段二之前，对生产代码路径的影响是零——删掉整个模块，Agent Loop 继续跑，行为不变。

---

## 档位现状表（2026-07-17 快照）

方法论声称"自进化"，但**罗列存在 ≠ 上线运行**。下表逐一登记本章 8 个子系统当前的运行档位、是否有生产度量、以及"从当前档位再往前推一档"需要的启用信号。数据源为 `app/kernel/agent/*.py` 里各 `_mode()` 函数的默认返回值 —— 请在评估收益、做二次开发或做架构对齐时以此表为准。

| 子系统 | 环境变量 | current_mode | 生产度量 | 启用信号（推进到下一档需要什么） |
|---|---|---|---|---|
| `correction_memory` | `CORRECTION_MEMORY_MODE` | **off**（`correction_memory.py:85` env 默认） | 无（阶段一未挂 MemoryInjector） | 人工评审 correction schema + 灰度接入 MemoryInjector |
| `bandit_routing` | 未走 env（硬编码返回） | **off**（`bandit_routing.py:39` `return "off"`） | 无（未挂路由主路径） | 真实流量样本达到统计显著性后 → `soft` |
| `self_consistency` | 未走 env（硬编码返回） | **off**（`self_consistency.py:40` `return "off"`） | 无 | Planner L3 需要多路采样时按 intent 置信度阈值触发 |
| `intent_speculative` | `INTENT_SPECULATIVE_MODE` | **off**（`intent_speculative.py:64` env 默认） | 无（仅理论 60% 节约） | 阶段二挂入 `planner._recognize_intent` L3 前置分支 |
| `reply_classifier` | — | **常在**（无 mode，五级快速路径 + LLM 兜底） | 有（分类命中路径日志） | 已在跑；调优点在 `_llm_classify` 置信度阈值 |
| `feedback_strategy` | — | **常在**（无 mode，五条规则按优先级评估） | 有（终止节点判定 + 提前反馈命中） | 已在跑；调优点在末节点识别与阻塞判定 |
| `route_exec_align` | `ROUTE_EXEC_ALIGN_MODE` | **off**（`route_exec_align.py:32` env 默认；`canary/full` 均按 off 兜底） | shadow 档产 `executor.tool_gate` 对比日志 | 先跑 shadow 积日志 → 偏差率稳定 → `canary` |
| `monitor` | — | **常在**（被动订阅 Forum 事件） | 有（perf 指标 + 断路器状态） | 已在跑；断路器闭环在 P0 修复后可持续观察 |

**当前档位的一句话总结**：8 个子系统里，**5 个默认 off / shadow**（`correction_memory` / `bandit_routing` / `self_consistency` / `intent_speculative` / `route_exec_align`），**3 个常在**（`reply_classifier` / `feedback_strategy` / `monitor`）。方法论将"自进化"作为架构卖点时，请以本表为准，避免把"存在的模块"误读为"生效的能力"。任何一档的默认值在代码里发生变化，请同步更新本表 —— 表格是本章的运行时事实层。

---

## 这一章想留下的一句话

> **「自进化」的工程意义不是让 Agent 越来越聪明，而是让它的每一次变化都有迹可查、有门可关、有路可退**。没有这三条，进化就是失控的另一个名字。

接下来请翻到 [第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/)，看小懂如何在多个 LLM 供应商之间做 pricing、fallback 与统一缓存。

---

[目录](/xiaodong-methodology/) · 上一章：[第十章 — Skill 系统](/xiaodong-methodology/10-skill/) · 下一章：[第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/)
