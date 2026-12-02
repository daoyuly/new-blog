---
title: "第三章 — Agent Loop"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第二章 — 整体架构](/xiaodong-methodology/02-architecture/) · 下一章：[第四章 — 工具系统](/xiaodong-methodology/04-tools/)

# 第三章 — Agent Loop

> 一次用户消息从进入系统到 SSE 流出，中间经历了什么？这一章把这个过程拆开来看。

---

## Loop 的五个核心节点

小懂的 Agent Loop 不是一条直线，而是一组通过消息总线（`SharedForum`）协作的节点。每个节点都是 `BaseAgent` 的子类，订阅特定的 `PostType`，收到消息时驱动自己的 `handle()` 方法。

五个核心节点及其职责分别是：

| 节点 | 类 / 模块 | 核心职责 |
|------|----------|----------|
| Orchestrator | `OrchestratorAgent`（`orchestrator_agent/orchestrator.py`）| 生命周期管理、记忆召回、调度 Planner、DAG 派发 |
| Planner | `PlannerAgent`（`planner_agent/planner.py`）| 意图识别（三级管线）、生成 DAG 执行计划 |
| Executor | `ExecutorAgent`（`executor.py`）| 受 execution_contract 约束执行单个步骤 |
| SkillRouter | `SkillRouter`（`skill_router.py`）| 四级降级把 capability 字符串解析为注册能力 |
| OutputProtocol | `output_protocol/`（`mapping.py` + `serializer.py`）| 把异构 Forum 事件归一化为前端 SSE Block 协议 |

这五个节点不共享进程内调用栈，它们通过 `forum.persistent` / `forum.ephemeral` 两条消息通道异步协作。这一设计让每个节点可以独立迭代、独立超时、独立观测。

---

## 一次完整执行流程

```mermaid
flowchart TD
    A([用户消息 / POST /v2/conversation]) --> B[Runtime.handle_message]
    B --> C[OrchestratorAgent]
    C -->|RUN_STARTED| C
    C -->|记忆召回 + 上下文构建| D[PlannerAgent]
    D -->|PLAN_CREATED| C
    C -->|execution_contract 校验| C
    C -->|STEP_DISPATCHED| E[ExecutorAgent]
    E -->|SkillRouter.resolve_step| F[SkillRouter]
    F -->|ResolvedCapability| E
    E -->|adapter.execute → STREAM_DELTA| G[OutputProtocol]
    G -->|SSE block_start / block_delta / block_end| H([前端 SSE])
    E -->|STEP_COMPLETED / STEP_FAILED| C
    C -->|所有步骤完成 → FEEDBACK_TO_USER| G
    G -->|message_end| H
```

---

## Orchestrator：总指挥，不出计划

`OrchestratorAgent`（`orchestrator_agent/orchestrator.py`）是整个 Loop 的生命周期管理者。它做的事情可以归纳为三个阶段：

**1. 启动阶段**

收到用户消息后，Orchestrator 首先发布 `RUN_STARTED`，然后通过 `ContextMixin`（`orchestrator_agent/context.py`）召回长期记忆。2026-07-20 起记忆**先于**规划完成：`recalled_memories` / `recalled_buckets` / `preferences` 写进 `plan_context` 再发 `PLAN_REQUESTED`。memoryos 慢了不能拖死规划，硬限是 `MEMORY_CONTEXT_BOUND_MS`（默认 1500ms），超时则规划走无长期记忆路径。对端是 memoryos，不是已下线的 cognitive。

**2. 计划接收与派发阶段**

收到 Planner 的 `PLAN_CREATED` 回帖后，Orchestrator 通过 `DagDispatchMixin`（`orchestrator_agent/dag_dispatch.py`）做拓扑排序，把 DAG 中无依赖的步骤识别出来，批量发布 `STEP_DISPATCHED`，并在每个步骤完成后检查下一批可解锁的步骤。并发步骤各自在独立的 `asyncio.Task` 里运行，互不阻塞。

在派发之前，Orchestrator 会对每个 step 调用 `SkillRouter.resolve_step()`，把 Planner 输出的 capability 字符串修正为 Registry 中确实存在的能力，同时记录解析置信度（`_resolve_confidence` / `_resolve_source`）。低置信度的步骤会触发 replan 而不是直接派发。

**3. 汇总与反馈阶段**

全部步骤完成后，`FeedbackMixin`（`orchestrator_agent/feedback.py`）收集各步骤的结果，必要时调用 LLM 做汇总，最终发布 `FEEDBACK_TO_USER`，供 OutputProtocol 转化为 SSE 流。

Orchestrator 的一个关键约束是：**它不生成计划，也不执行步骤**。它是一个调度者，只管「这件事该交给谁」和「什么时候可以继续」。

---

## Planner：出意图，不出工具调用

`PlannerAgent`（`planner_agent/planner.py`）订阅 `PLAN_REQUESTED`，负责识别用户意图并生成执行计划。

意图识别的入口仍是 `_recognize_intent`，但外层已经不是「L1 失败再 L2、再失败再 L3」的单通道降级。

1. **肌肉记忆默认关**。`MUSCLE_MEMORY_ENABLED` 默认 `false`，向量 L1 不跑。规则反射 `muscle_reflex.py` 里的 hint 由模块在组合根注册；日程和穿搭 hint 默认不注册。
2. **四路赛跑**。`thinking_pipeline/service.py` 的 `run_race_on`：规则门闩同步喂入，闲聊判定、thinking route、fast intent 真并行，每轮 `asyncio.wait` 后交给 Jury。`winner` 为闲聊则短路 `general_chat`；为 fast intent 且未被话题锁或跨能力守卫挡住则采纳；门闩、超时、L3 信号进入 `slow_thinking`。`SLOW_TASK_SPECULATIVE_MODE` 默认 `on`，慢思考可以与赛跑重叠。
3. **快思考 / 慢思考仍是 Planner 内部两档**。`fast_thinking.py` 覆盖单一、清晰的意图；`slow_thinking.py` 出 DAG。赛跑关掉时，主流程退回 fast → slow 串行。

计划的输出是一个 `PlanOutput`，包含若干 `PlanStep`，每个 step 携带 `capability`、`action`、`input_payload`，以及步骤间依赖。Planner 的输出**不包含具体工具调用**：只出「做什么」，Executor 决定「怎么做」。

早期反馈（`early_feedback.py`，`EARLY_FEEDBACK_MODE` 默认 `off`）和 flash_reply 解决的是「用户先看到系统在动」，不是意图分类本身。

---

## Executor：受契约约束的执行者

`ExecutorAgent`（`executor.py`）订阅 `STEP_DISPATCHED`，把每一个步骤派给对应的业务能力执行。

收到 `STEP_DISPATCHED` 后，Executor 在一个独立的 `asyncio.Task` 里运行 `_handle_step()`，经过四道守卫再进入实际执行：

1. **Policy 检查**（`PolicyEngine.check(capability, action)`）：策略引擎决定这个 `(capability, action)` 组合是否被允许。
2. **幂等检查**（`IdempotencyManager`）：用 `user_id:run_id:step_id:retry_n` 作为 key，防止同一步骤被重复执行。
3. **健康检查**（`SubagentRegistry.is_healthy(capability)`）：如果该 capability 对应的 subagent 不健康，直接发 `STEP_FAILED`，不进入执行。
4. **上下文裁剪**：按 `_CAPABILITY_CONTEXT_FIELDS` 字典，只把该 capability 真正需要的上下文字段传入 `run_ctx`。`casual_chat` 需要 `recalled_memories`，`open_page` 不需要任何可选字段 —— 这份映射写在 executor.py 头部，作为显式声明而非运行时推断。

通过守卫之后，Executor 调用 `adapter.execute(step, run_ctx, on_stream=_on_stream)`，流式 token 经 `PIIStreamRedactor` 脱敏后以 `STREAM_DELTA` 帖发布到 `forum.ephemeral`。每个 chunk 携带 `sequence` 序号和 `chunk_type`（`content` / `reasoning` / `tool_status` / `code`），确保前端可以按序拼接。

执行完成后，Executor 发布三态结果之一：`STEP_COMPLETED`、`STEP_FAILED`、`NEED_CLARIFICATION`。Orchestrator 根据结果决定下一步 DAG 解锁还是触发重试逻辑（`orchestrator_agent/retry.py`）。

---

## SkillRouter：四级降级让路由稳定

`SkillRouter`（`skill_router.py`）是 Planner 输出与实际注册能力之间的缓冲层。它的存在原因很简单：LLM 的输出不保证精确匹配 Registry 里的 capability 名称。

`resolve_capability()` 按顺序尝试四级：

**Level 1 — 精确匹配**：capability 字符串直接在 `CapabilityRegistry` 中命中，且 source 不是 `mcp`（MCP 工具级能力名不参与此层，因为 PolicyEngine 只注册 subagent 级名称）。置信度 1.0。

**Level 2 — intent 解析**：从 intent 字符串中提取 capability 和 action。`"schedule_create"` → `("schedule", "create")`；`"scheduleAgent_createSchedule"` → `("schedule", "create")`。覆盖 Planner 输出 intent 而非 capability 的场景。置信度 0.9。

**Level 3 — tag 路由**：把 capability / intent 拆成关键词，通过 `CapabilityRegistry.match_by_tags()` 做倒排索引匹配，优先返回非 MCP 工具级能力。置信度 0.7。

**Level 4 — Fallback**：三级均未命中，降级为 `"general"`（兜底闲聊能力），前提是 `general` 在 Registry 中已注册。置信度 0.3。

代码里还留着 **媒体守卫**（`_apply_media_guard()`）：解析结果落入 `general` 且输入命中媒体生成强信号时，试图改写成 `media_creation`。守卫先查 Registry，`media_creation` 未注册则不覆盖。2026-10-12 的 `_CAPABILITY_META` 没有这个键，文生图 / 音乐 / 视频写在 `general` 的 actions 里，这条守卫在现网注册表上不会生效。

整套降级机制的工程价值在于：**路由失败是一个可以被自动恢复的场景，而不是一个必须抛错给用户的错误**。每一级降级都会记录 `_resolve_source` 和 `_resolve_confidence`，供 Orchestrator 判断是否需要 replan，也供 perf-analyze 工作流定位路由质量问题。

---

## OutputProtocol：把异构输出归一化

`output_protocol/`（`mapping.py` + `serializer.py`）是 Forum 事件与前端 SSE 协议之间的适配层。Forum 内部是以 `PostType` 为单位的消息流，而前端期望的是 SSE 2.0 协议的 Block 模型：`message_start` → `block_start` → `block_delta` → `block_end` → `message_end`。

`mapping.py` 定义了每个 `PostType` 对应的 SSE 事件序列和 `block_type`：

- `RUN_STARTED` → `message_start`（携带 `message_id=run_id`，协议版本固定 `"2.0"`）
- `STREAM_DELTA[chunk_type=content]` → `block_start(text)` + `block_delta`（当前 text block 已开则只发 delta）
- `STREAM_DELTA[chunk_type=tool_status]` → `tool_status` 事件（前端展示工具调用进度）
- `FEEDBACK_TO_USER` → `block_start` + `block_delta` + `block_end`（按 payload 分支）
- `RUN_COMPLETED` → `message_end`

`VALID_BLOCK_TYPES` 枚举了合法的 block 类型：`text`、`map_card`、`product_card`、`action_card`、`image_card`、`reference_list`、`error_tip`、`user_info_card`。不同的业务能力产出不同的 block 类型，OutputProtocol 在序列化时做合法性校验，非法类型不进入 SSE 流。

OutputProtocol 做的事情只有一件：**格式转换**。它不做业务判断，不做内容生成，只把 Forum 事件的 payload 按 mapping 规则序列化为 SSE 事件字符串。这让 SSE 协议的升级（如新增 block 类型）只需改 mapping.py，不触及任何业务逻辑。

---

## 流式输出：Redis 队列 → SSE Handler

Executor 发布 `STREAM_DELTA` 到 `forum.ephemeral` 后，事件并不直接写入 HTTP 响应。Forum ephemeral channel 背后是 Redis 队列：每个 `run_id` 对应一条独立队列，SSE handler（`modules/conversation_message/handler.py`）持续消费这条队列，经 OutputProtocol 转化后写入 HTTP SSE 响应。

这条链路的细节（队列键规则、heartbeat 机制、断线重连策略、`message_end` 后的队列清理）在 [第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/) 里展开。这里只需记住一条：**Executor 和 SSE handler 之间没有直接调用，Redis 队列是唯一的耦合点**。这让 Executor 和 HTTP 层可以完全独立地扩缩容，也让 Agent Loop 的任何一段异常不会直接砸到 HTTP 连接上。

---

## 异步触发链路：入口不同，内部一致

小懂有多个触发 Agent Loop 的入口：

- **HTTP 请求**：前端 POST → `Runtime.handle_message()`
- **RocketMQ IM Event**：钉钉转发 → `proactive_service_im_event_worker` → `Runtime.handle_message()`
- **定时任务 Worker**：`APScheduler` 触发 → `scheduled_tasks_worker` → `Runtime.handle_message()`
- **主动服务**：`ProactiveExec` → `Runtime.handle_message()`

这四条链路的入口形态不同（HTTP / MQ / Scheduler），但**进入 `Runtime.handle_message()` 之后的路径完全一致**：同一个 Orchestrator、同一个 Planner、同一个 Executor、同一套 OutputProtocol。这是哲学一「内核与业务分离」和哲学五「状态外置」共同实现的效果 —— 内核不感知调用方是谁，只感知传进来的 `message` 和 `user_context`。

---

## AgentLoop：迭代控制器

上述每个节点的 `handle()` 都被 `AgentLoop`（`agent_loop.py`）包裹，而非直接调用。`AgentLoop` 提供两层超时保护：

- **单次迭代超时**（`timeout_sec`，默认 30 秒）：单次 `handle_fn` 调用超时后中断，避免单个 LLM 调用挂死整个 run。
- **全局总超时**（`timeout_sec × max_iterations`）：所有迭代合计超时后强制终止。

终止原因被记录在 `AgentLoopResult.terminated_by`，取值为 `done_signal` / `max_iterations` / `iteration_timeout` / `timeout` / `error`。这五种终止原因可以通过 Langfuse 的 span 属性直接检索，让超时类的线上事故可以被 perf-analyze 工作流快速定位。

`AgentLoop` 还在每次迭代前检查上下文大小，如果 token 用量超过预算的 80%，调用 `ContextCompressor.maybe_compress()` 压缩历史消息再进行下一次 LLM 调用，防止多轮工具调用把上下文窗口打爆。

---

## 这一章想留下的一句话

> **Agent Loop 的稳定性不来自每个节点的健壮，而来自节点之间的解耦**：Forum 是它们唯一的通信方式，Redis 是唯一的状态容器，OutputProtocol 是唯一的输出出口。任何一个节点挂掉，不会把错误传播到它不该传播的地方。

接下来请翻到 [第四章 — 工具系统](/xiaodong-methodology/04-tools/)，看 CapabilityRegistry 和 Plugin 如何让已登记的能力对 Planner 稳定可见。

---

[目录](/xiaodong-methodology/) · 上一章：[第二章 — 整体架构](/xiaodong-methodology/02-architecture/) · 下一章：[第四章 — 工具系统](/xiaodong-methodology/04-tools/)
