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

![一次消息从进入到 SSE 的现行路径](/xiaodong-methodology/figures/03-agent-loop.svg)


---

## Loop 的五个核心节点

小懂的 Agent Loop 不是一条直线，而是一组通过消息总线（`SharedForum`）协作的节点。每个节点都是 `BaseAgent` 的子类，订阅特定的 `PostType`，收到消息时驱动自己的 `handle()` 方法。

五个核心节点及其职责分别是：

| 节点 | 类 / 模块 | 核心职责 |
|------|----------|----------|
| Orchestrator | `OrchestratorAgent`（`orchestrator_agent/orchestrator.py`）| 生命周期管理、记忆召回、调度 Planner、DAG 派发 |
| Planner | `PlannerAgent`（`planner_agent/planner.py`）| 默认四路赛跑出意图；`THINKING_PIPELINE_RACE_MODE=off` 才退回 fast→slow 串行。然后生成 DAG |
| Executor | `ExecutorAgent`（`executor.py`）| 受 execution_contract 约束执行单个步骤 |
| SkillRouter | `SkillRouter`（`skill_router.py`）| 精确匹配、intent 解析、fallback 三级。Tag 路由已删。缺 `general` 时保留原 capability，不取首个已注册能力 |
| OutputProtocol | `output_protocol/`（`mapping.py` + `serializer.py`）| 把异构 Forum 事件归一化为前端 SSE Block 协议 |

这五个节点不共享进程内调用栈，它们通过 `forum.persistent` / `forum.ephemeral` 两条消息通道异步协作。这一设计让每个节点可以独立迭代、独立超时、独立观测。

---

## 一次完整执行流程

现状。Forum 在本进程内存里，图上的 SSE 出口不能画到另一个 Pod。

```mermaid
flowchart TD
    A["POST 对话"] --> B["Runtime.handle_message"]
    B --> C["Orchestrator"]
    C --> D["Planner 出 Plan"]
    D --> C
    C --> E["Executor"]
    E --> F["SkillRouter"]
    F -->|"置信度低于 0.5"| X["STEP_FAILED，不执行"]
    F -->|"通过"| E
    E -->|"STREAM_DELTA，无 seq"| G["本进程 InMemoryForum ephemeral"]
    C -->|"FEEDBACK / RUN_COMPLETED，有 seq"| P["本进程 persistent"]
    G --> Q["本连接 asyncio.Queue"]
    P --> Q
    Q --> H["SSE Handler 编帧"]
    H --> S["浏览器"]
```

---

## Orchestrator：总指挥，不出计划

`OrchestratorAgent`（`orchestrator_agent/orchestrator.py`）是整个 Loop 的生命周期管理者。它做的事情可以归纳为三个阶段：

**1. 启动阶段**

收到用户消息后，Orchestrator 首先发布 `RUN_STARTED`，然后通过 `ContextMixin`（`orchestrator_agent/context.py`）召回长期记忆。2026-07-20 起记忆**先于**规划完成：`recalled_memories` / `recalled_buckets` / `preferences` 写进 `plan_context` 再发 `PLAN_REQUESTED`。memoryos 慢了不能拖死规划，硬限是 `MEMORY_CONTEXT_BOUND_MS`（默认 1500ms），超时则规划走无长期记忆路径。对端是 memoryos，不是已下线的 cognitive。

**2. 计划接收与派发阶段**

收到 Planner 的 `PLAN_CREATED` 回帖后，Orchestrator 通过 `DagDispatchMixin`（`orchestrator_agent/dag_dispatch.py`）做拓扑排序，把 DAG 中无依赖的步骤识别出来，批量发布 `STEP_DISPATCHED`，并在每个步骤完成后检查下一批可解锁的步骤。并发步骤各自在独立的 `asyncio.Task` 里运行，互不阻塞。

在派发之前，Orchestrator 会对每个 step 调用 `SkillRouter.resolve_step()`，把 Planner 输出的 capability 字符串修正为 Registry 中确实存在的能力，同时记录解析置信度（`_resolve_confidence` / `_resolve_source`）。低于 0.5 的步骤不派发，记 `STEP_FAILED`。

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

```mermaid
flowchart TD
    A["_recognize_intent"] --> B{"THINKING_PIPELINE_RACE_MODE"}
    B -->|"on，默认"| C["规则门闩同步进入"]
    C --> D["闲聊判定、thinking route、fast intent 并行"]
    D --> E["Jury"]
    E -->|"闲聊"| F["general_chat"]
    E -->|"fast，且话题锁未挡住"| G["采纳 fast"]
    E -->|"门闩、超时或 L3"| H["slow_thinking 出 DAG"]
    B -->|"off"| I["先 fast_thinking"]
    I -->|"未覆盖"| H
```

`SLOW_TASK_SPECULATIVE_MODE` 默认 `on` 时，慢思考可以和赛跑重叠。话题锁挡住的是 fast 采纳新领域，不改这张图的入口。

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

## SkillRouter：三级解析，再加一道有前提的媒体守卫

`SkillRouter`（`skill_router.py`）是 Planner 输出与实际注册能力之间的缓冲层。LLM 的输出不保证精确匹配 Registry 里的 capability 名称。

`resolve_capability()` 现在只有三级。Tag 倒排那一层已删，不要再按「四级降级」读。

**Level 1 — 精确匹配**：capability 在 `CapabilityRegistry` 里命中，且 `source` 不是 `mcp`。置信度 1.0。

**Level 2 — intent 解析**：从 intent 或 MCP 工具名抽出 capability 和 action。`"schedule_create"` → `("schedule", "create")`。能力要已注册，action 要在该能力声明的 `actions` 里。Planner 的 action 和工具名推导出的 action 冲突时，返回 `source="action_conflict"`、置信度 0.0，不改去 `general`。其余命中置信度 0.9。

**Level 3 — Fallback**：上面都没有命中。Registry 里有 `general` 就改成 `general`，没有就把**原来的 capability 字符串留着**。不会去拿「第一个已注册能力」。置信度 0.3，`source="fallback"`。

Orchestrator 在派发前看 `_resolve_confidence`。低于 0.5 的步骤不执行，发 `STEP_FAILED`。所以 fallback 的 0.3 也不会真的跑进闲聊。

**媒体守卫**（`_apply_media_guard()`）挂在 `resolve_step()` 末尾，三件事同时成立才改写：解析结果是 `general` 或 `general_chat`；`input_payload.query` 命中媒体生成强信号；Registry 里已经有 `media_creation`。改写后置信度写成 0.85。`media_creation` 没注册就保持原样。2026-10-12 的 `_CAPABILITY_META` 没有这个键，文生图、音乐、视频写在 `general` 的 actions 里，这条守卫在那张注册表上不会生效。和第 4 章同一条。

整套降级机制的工程价值在于：**路由失败是一个可以被自动恢复的场景，而不是一个必须抛错给用户的错误**。每一级降级都会记录 `_resolve_source` 和 `_resolve_confidence`，供 Orchestrator 判断是否派发，也供 perf-analyze 工作流定位路由质量问题。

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

## 流式输出：进程内 Forum → asyncio.Queue → SSE Handler

Executor 把 `STREAM_DELTA` 发到 `forum.ephemeral`，不直接写 HTTP 响应。现行运行时在 `bootstrap.py` 里固定 `InMemoryForum()`。ephemeral 是进程内订阅表，不写 Redis，也不分配 Forum `seq`。SSE handler（`modules/conversation_message/handler.py`）在**同一个进程**里 `subscribe_run`，回调把帖子放进这条连接自己的 `asyncio.Queue`，再编成 SSE 帧。

```mermaid
sequenceDiagram
    participant Browser as 浏览器
    participant Handler as SSE Handler
    participant Forum as 本进程 InMemoryForum
    participant Exec as Executor
    Browser->>Handler: POST，建立这条连接
    Handler->>Handler: 新建 asyncio.Queue，分配 run_id
    Handler->>Forum: ephemeral.subscribe_run
    Handler->>Forum: persistent.subscribe
    Handler->>Browser: 帧 1，message_id，此时还没有帖
    Exec->>Forum: ephemeral.post STREAM_DELTA，不分配 seq
    Forum->>Handler: 同步回调
    Handler->>Handler: put_nowait 进本连接队列
    Handler->>Browser: 帧 2 起，id 用本连接自增序号
```

另一进程上的订阅表是空的，这条回调不会发生。`redis_forum.py` 没有出现在这张图里，因为它没有被启动。

`redis_forum.py` 里有 Redis Streams 和 Pub/Sub 的实现，没有挂进 bootstrap。D-23 撤回之后它不是这条链路的队列。

必须留在同一进程的，是 ephemeral 的发布和订阅、persistent 的内存列表，以及这条 `asyncio.Queue`。换一个 Pod，订阅表是空的，`STREAM_DELTA` 不会跟过去。

可以跨进程的是别的存储：幂等键、轨迹表、主动执行用的 Redis List。它们不搬运这一轮的流式帧。

「Executor 和 HTTP 可以完全独立扩缩容」要等 Forum 真的换成已挂载的跨进程实现。现行前提是：同一次 run 的发帖进程和握着 SSE 连接的进程是同一个。细节和断线之后发生什么，见 [第十八章](/xiaodong-methodology/18-sse/)。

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

> **Agent Loop 的稳定性不来自每个节点的健壮，而来自节点之间的契约**：Forum 是它们的通信方式，现行实现在进程内存里；OutputProtocol 是输出出口。跨进程的状态在 Redis 和数据库里，不在这条 SSE 上。

接下来请翻到 [第四章 — 工具系统](/xiaodong-methodology/04-tools/)，看 CapabilityRegistry 和 Plugin 如何让已登记的能力对 Planner 稳定可见。

---

[目录](/xiaodong-methodology/) · 上一章：[第二章 — 整体架构](/xiaodong-methodology/02-architecture/) · 下一章：[第四章 — 工具系统](/xiaodong-methodology/04-tools/)
