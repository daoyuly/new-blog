---
title: "第一章 — 六大设计哲学"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[序章 — 为什么要写这本方法论](/xiaodong-methodology/00-preface/) · 下一章：[第二章 — 整体架构](/xiaodong-methodology/02-architecture/)

# 第一章 — 六大设计哲学

> 做 Agent 之前必须想清楚的六件事。每一件背后都对应一次「如果当初没想清楚，今天就完蛋」的真实代价。

![六条设计哲学](/xiaodong-methodology/figures/01-philosophy.svg)


---

## 哲学一：内核与业务分离 —— 内核不感知业务

一开始我们的代码长这样：Planner 的 prompt 里写着「日程能力是 ...、记事本能力是 ...、穿搭能力是 ...」，Executor 的 router 里写着 `if intent == "schedule": ...`，连 history compression 都会偷偷地针对「会议纪要场景」做特殊处理。

这种写法的代价在第 8 个能力上线时就出现了：
- 新人想加一个能力，要改 7 个不同位置的代码
- 任何一次内核升级（比如换 LangGraph 版本），都要把每一个业务的边界条件重测一遍
- 单测里业务和内核混在一起，跑一次要 12 分钟

我们后来把整个项目重构成了四层：

```
app/kernel/      — Agent 内核，业务无关（详见下文"当前落地度"）
app/modules/     — 40 个目录；17 个 plugin.py；_CAPABILITY_META 11 个键
app/shared/      — 跨模块工具
app/infra/       — 基础设施（DB / Redis / OTel / MQ）
app/composition.py — 组合根（唯一知道所有 modules 的地方）
```

`kernel/` 里**禁止**出现任何业务名词。Planner 不知道有「日程」这个东西，它只知道 Registry 里有一组 capabilities，每个 capability 有 `description / tags / actions`。业务模块通过 `plugin.py` 向 Registry 注册自己，由 `composition.py` 在启动时收集。

> **代价**：组合根（composition.py）变成了一个 hub，新增业务需要在那里登记 `_CAPABILITY_META`。我们曾经讨论过把它再下沉成「业务自描述」的方式，但最终发现 —— **一个集中、可读、不带魔法的组合根，比一个分散的、隐式注册的元数据系统好维护得多**。这是一次主动选择，不是妥协。

> **当前落地度（2026-10-12）**：哲学一所述的「kernel 禁止 import modules」仍**没有**被静态检查完全 enforce。非测试代码里 `from app.modules` 命中 **60** 行。命中最多的文件是 `orchestrator_agent/context.py`（12）、`context/history_manager.py`（10）、`agent/default_skills.py`（8）。方向还在，执行没有闭环。读者据此推论「内核可替换 / 可独立测试」之前，先看目标文件是否在这批反向依赖里。明细见 [附录 C](/xiaodong-methodology/c-doc-code-diff/)。

## 哲学二：契约先行 —— execution_contract 是 Executor 的法律

我们最早让 Planner 出 Plan 之后，直接交给 Executor 「按 plan 调工具」。这种写法的灾难体现在三个地方：
- Planner 偶尔会写出**不存在的工具名**
- Planner 偶尔会**省略必填参数**
- Planner 偶尔会**把工具调用的输出当成自然语言**塞进 plan 里

每一种都会让 Executor 在运行时炸掉。但更糟的是 —— 你不知道 plan 哪里错了，因为没有任何强约束。

后来我们引入了 `execution_contract`（`app/kernel/agent/execution_contract.py` 与 `app/kernel/security/execution_contract.py`）：**Planner 输出的每一条 plan 必须符合预先声明的契约，否则不进 Executor**。契约里规定了：
- 允许的 capability 集合（来自 Registry）
- 每个 action 的参数 schema
- 输出的结构化字段

契约先行让我们获得了三个东西：
1. **错误早暴露**：plan 不合规直接 reject，不会污染 Executor
2. **可观测的失败**：每一次契约校验失败都有埋点，能反向调 prompt
3. **可放心地并行**：契约本身即承诺，Executor 与 Planner 可以独立迭代

> **代价**：契约需要随着能力一起演进，新增 action 要更新 contract schema。我们把这个成本接受下来，因为它换来的是**一次也没有出现过的「Planner 出了 Executor 不认识的工具」事故**。

## 哲学三：能力清单不入 prompt —— 在 prompt 里只放「形状」，不放「内容」

这条是我们花了最长时间才想清楚的。一开始的 Planner prompt 大概长这样：

```text
你可以使用以下能力：
1. 日程能力（schedule）：用于...
2. 定时任务（scheduled_task）：用于...
...
25. 主动服务执行（proactive_service_exec）：用于...
```

到 25 个能力的时候，这段 prompt 占了 3500+ token，而且**每加一个能力就要回归测 25 次**，因为新能力的描述可能影响 LLM 对其他 24 个能力的判断。

我们后来把所有能力描述抽到了 `app/composition.py` 的 `_CAPABILITY_META`，Planner 的 prompt 里**不再硬编码任何具体能力**，而是写：

```text
你可以使用以下能力：{{capabilities}}
```

`{{capabilities}}` 在运行时由 `CapabilityRegistry.list_for_planner()` 拼出来。这样做带来的连锁好处比我们预期的多：
- 新增能力 = 加一条 `_CAPABILITY_META` 元数据，**不改 prompt**
- 能力描述的 A/B 测试可以在 Registry 层做，不污染 prompt 模板
- 同一份 Planner prompt 可以适配不同的能力子集（比如悬浮球场景下只暴露 5 个能力）

> **原则化表达**：**Prompt 里只放「形状」（"你有一些能力，每个能力有 description / tags / actions"），不放「内容」（具体哪 25 个能力是什么）。形状是 prompt 的责任，内容是 Registry 的责任。**

这条范式后来被推广到了上下文构建的其他地方：
- 历史会话 → builder 动态拼，不硬编码消息
- 知识库召回 → recall_buckets 动态注入，不硬编码片段
- 用户画像 → injector 动态裁剪，不硬编码字段

## 哲学四：所有时间走统一服务 —— `time_service` 是唯一的时钟

这条听上去微不足道，但它救了我们至少 4 次线上事故。

容器跑在 UTC，但小懂的用户在上海。如果代码里出现一次 `datetime.now()`，就埋下一颗定时炸弹 —— 它在本地开发时是上海时间（因为 mac 默认上海时区），上了线就变成 UTC，于是「明天上午 10 点」变成了「明天下午 6 点」。

我们见过的真实事故包括：
- 定时任务在线上整体晚了 8 小时触发
- 会议纪要的「今天议程」永远是昨天
- 摘要调度器跨日触发出错
- 「7 天内」的健康咨询召回包含了 14 天前的数据

后来我们做了两个决定：
1. **强制所有时间操作走 `app/shared/time_service/`**，禁止裸 `datetime.now()`。2026-10-12 在 `app/` 非测试代码里这条命中为 0
2. **time_service 里有中文日期解析、归一化、时区转换**，业务侧不自己处理时区。`_CAPABILITY_META` 里另有一条 `time` 能力，给解析和换算用；「现在几点」走 `general` 读 `env_context`，不路由这条能力

> **原则化表达**：**任何「环境相关」的全局状态都要有一个统一服务作为单一来源**。时间是最典型的例子，其他还有：当前用户的 POI（默认值在 `tests/fixtures` 里写死会出问题，必须走 location 服务）、当前会话 ID（不能从 request context 里随便取，要走 runtime 的 UserContextStore）、当前模型（要走 LLM Provider 路由，不能硬编码）。

## 哲学五：状态外置 —— 内存里只放计算，不放状态

最早的小懂把 user 画像、会话短期记忆、对话历史摘要全都放在进程内的 dict 里 —— 因为「这样快」。

我们为此付出过的代价：
- 多副本部署时画像不一致，用户在 A 副本说了「我叫小张」，B 副本完全不知道
- 进程重启之后所有未持久化的状态丢失
- 灰度发布期间新老进程同时存在，导致状态分裂

后来我们做了几件事：
- **会话级**状态走 Redis（连接参数从 Nacos 拉，**不假设 localhost**）
- **跨会话**状态走 Postgres
- **大块二进制**（图片 / 音频 / 上传文件）走对象存储
- **检索向量**走 Milvus
- **进程内 cache 只放可丢弃的计算结果**（如 token_counter 的纯函数缓存）

```
进程内：纯函数计算 / 短期 cache（可丢弃）
Redis：会话短期状态 / 任务队列 / SSE 流式队列
Postgres：领域实体 / 长期记忆 / 用户画像 / 对话历史
Milvus：向量检索
对象存储：附件 / 多模态原始数据
```

> **代价**：第一次启动小懂需要起一堆外部依赖（Redis / Postgres / Milvus / Nacos / RocketMQ）。我们曾经犹豫要不要做本地 mock 回退，最终决定**不做** —— 外部依赖是硬依赖，遮蔽它们只会让本地能跑而线上炸掉。这条选择写进了 `CLAUDE.md`，作为对所有新工程师的约定。

## 哲学六：像人一样的快慢思考与肌肉反射 —— 用最少的token工作

第一版小懂的所有 query 都走完整 LangGraph Loop。用户回一句「嗯」「好的」「谢谢」，系统也要老老实实跑 Orchestrator → Planner → Executor → OutputProtocol —— 两三秒之后才回一句「不客气」。这在「跟人对话」的语境里反直觉到刺眼：人对人不会等三秒才接「不客气」。

我们后来意识到问题不在 Loop 慢，而在我们**没有承认人脑本身就有多档思考速度**。Kahneman 的系统一系统二是一个朴素但管用的隐喻 —— 小懂照着借了进来，最后落成三档：

- **慢思考（System 2 / Slow Path）**：跨模块规划、需要查记忆查工具、可能要反思与重试的请求，走完整 Planner（`app/kernel/agent/planner_agent/slow_thinking.py`），允许多轮迭代。代价是延迟高，但准确率高。
- **快思考（System 1 / Fast Path）**：意图清晰、单工具单步、不需要 reflection 的请求，走 Planner 的 fast path（`app/kernel/agent/planner_agent/fast_thinking.py`） —— 同一个 Planner 内部，prompt 更短、不做反思、首 token 更快。
- **反射**：短问候和闭合反馈不必走完整规划。规则 hint（`muscle_reflex`）在规划内部短路；`flash_reply` 可以先吐一句安抚。这一档让小懂在语感上像接话，而不是每次都把调用栈跑完。

这三档是体验模型，不是三条串行流水线。意图判定的现行实现在 `PlannerAgent._recognize_intent`：

- **肌肉记忆默认关**。`MUSCLE_MEMORY_ENABLED` 默认 `false`，L1 向量肌肉记忆不跑。规则型肌肉反射（`muscle_reflex` 的 hint）仍由各模块在组合根注册，但日程 / 穿搭 hint 受 `MUSCLE_SCHEDULE_OUTFIT_HINT_ENABLED` 门控，默认不注册。
- **四路赛跑**。`thinking_pipeline.run_race_on` 同时跑规则门闩、闲聊判定、thinking route、fast intent，由 Jury 出 `RaceVerdict`。闲聊或高置信快意图可以短路；复杂信号、门闩命中、超时则进入 `slow_thinking`。`SLOW_TASK_SPECULATIVE_MODE` 默认 `on`，慢思考可以和赛跑重叠，败者丢掉。
- **flash_reply 是另一件事**。它解决「先吐一句安抚、深度答案随后到达时不重复」；3 秒门控挂在这条反射上，不负责把意图从慢档降到快档。

用户感知不到背后哪一档在跑，只感知到「回得快」或者「回得对」。

这条哲学和前五条略有不同：前五条是**结构性**的（决定代码长什么样），这条是**响应性**的（决定系统在用户面前的"性格"）。它直接回应了序章里那句产品使命 ——「越用越懂你，主动为你服务」 —— 因为「懂你」与「主动」如果总是在两三秒之后才到，体验上就立刻泄气。

> **代价**：多了一层判定 ——「这次走哪一档」。判错代价不对称 —— 简单 query 走慢路径用户嫌慢，复杂 query 走快路径直接给出错答案。判定层需要从真实日志里反复抽样训练，不是一次写完就完事。三档之间的兜底要保证「既不漏回复也不重复回复」，这条我们踩过 §8.1 的坑，最终落到协议化的回复改写方案。

---

## 把六条哲学串起来

这六条单独看都不复杂，但它们之间**互相支撑**：

- 「内核与业务分离」让「能力清单不入 prompt」成为可能 —— 因为 Registry 是内核里的能力收口
- 「契约先行」让「能力清单不入 prompt」可执行 —— 因为契约保证 Planner 的输出永远在 Registry 范围内
- 「时间走统一服务」让「状态外置」不出错 —— 因为分布式状态最大的雷就是时间不一致
- 「状态外置」让「内核与业务分离」彻底落地 —— 因为内核不需要任何业务上下文也能跑
- 「快慢思考与肌肉反射」反过来约束了前五条 —— 任何范式如果让简单意图也付出复杂意图的代价，就要重新审视；任何范式如果让反射档绕不开它，就不算「核心结构」，要么下沉、要么外置

抽掉任何一条，其他五条都会松动。所以这六条是**一组**，不是六个独立的最佳实践。

接下来我们会把这六条哲学映射到具体的代码结构，请翻到 [第二章 — 整体架构](/xiaodong-methodology/02-architecture/)。

---

[目录](/xiaodong-methodology/) · 上一章：[序章 — 为什么要写这本方法论](/xiaodong-methodology/00-preface/) · 下一章：[第二章 — 整体架构](/xiaodong-methodology/02-architecture/)
