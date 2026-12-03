---
title: "第七章 — 多 Agent 协作"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/) · 下一章：[第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/)

# 第七章 — 多 Agent 协作

> 单 Agent 是对话助手的起点，不是终点。当一次对话要同时处理日程确认、记事本写入与会议纪要检索时，你面对的不再是一个 Agent 的优化问题，而是一个协作系统的工程问题。

![跨进程时 Forum 订阅为空](/xiaodong-methodology/figures/07-multi-agent.svg)


---

## 从单 Agent 到 Supervisor

小懂最早的版本是一个单 Agent：一个 LangGraph 图，一段 prompt，一批工具。它跑得动，但有一个根本性的局限 —— 所有业务能力都堆在同一个 Agent 的工具列表里，任何一个能力的 prompt 调优都有可能影响其他所有能力的路由。

我们后来引入了 `langgraph-supervisor` 的调度模式，把 `OrchestratorAgent`（`app/kernel/agent/orchestrator_agent/orchestrator.py`）定位成 **supervisor**：它不亲自执行业务，而是把执行权分配给下层的子 Agent，自己负责运行生命周期的管理、步骤调度、结果汇聚与错误恢复。

`OrchestratorAgent` 继承了六个 Mixin：

```
ContextMixin      → 拉取记忆 + 调用 Planner
DagDispatchMixin  → DAG 拓扑排序 + 步骤调度
FeedbackMixin     → 结果组装 + LLM 摘要
ConditionEvalMixin→ 步骤条件 LLM 评估
ClarificationMixin→ 澄清回复 + run 取消
DegradationMixin  → 三级能力降级
```

这六个 Mixin 对应的是 Orchestrator 在一次 run 中依次承担的角色，而不是六个独立的 Agent。这个设计选择是有意为之的：把协调逻辑内聚在一个 Supervisor 里，而不是散布在多个 Agent 之间互相协商。**Orchestrator 是调度者，不是参与者。**

---

## 子 Agent 的三种形态

`OrchestratorAgent` 把步骤分发给子 Agent 时，面对的不是一种子 Agent，而是三种形态的适配层。

### 1. BusinessAgentSubagent — 业务模块自带的 Agent

`app/kernel/plugin_adapter/business_agent.py` 定义了 `BusinessAgentSubagent`，这是一个抽象基类。每个有独立业务 LangGraph 图的模块（比如 `ScheduleAgent`）都通过继承这个基类接入 Executor，只需要实现两个钩子：

- `_build_initial_state(step, run_context)`：把 Executor 传入的执行步骤翻译成业务 Agent 所需的初始状态
- `_invoke_agent(agent, state, *, on_stream, run_context)`：调用业务 Agent 的图，返回最终状态

基类负责所有通用逻辑：流式 token 转发（`_safe_async_on_stream`）、三态结果映射（success / clarification_required / failure）、每阶段 perf 埋点（`log_perf`）。每加一个业务 Agent，只需要写这两个钩子，不需要重写整套执行框架。

### 2. AgentSubagent — 通用 LLM+工具任务的包装器

`app/kernel/plugin_adapter/agent_subagent.py` 定义了 `AgentSubagent`，用于包装一个 nanobot `AgentRunner` 实例。它的定位是通用：凡是不需要独立业务 LangGraph 图、只需要「给 LLM 一段 prompt + 一批工具、让它跑几轮」的任务，都可以通过 `AgentSubagent` 接入。

`execute()` 方法把传入的 step 中的 `action` 与 `input_payload` 拼成 user prompt，交给 runner 执行，再把结果规范化成 `SubagentResult`。这是三种形态中最轻量的一种。

### 3. MCPSubagent — 接入远端 MCP 工具的子 Agent

`app/kernel/plugin_adapter/mcp_subagent.py` 定义了 `MCPSubagent`。每一个从 MCP Server 动态发现的工具，都被包装成一个 `MCPSubagent` 实例，注册到 Executor 的 `SubagentRegistry` 里。

`MCPSubagent` 的 `execute()` 方法通过 `MCPClientManager.session()` 打开一个到远端 MCP Server 的 streamable HTTP 会话，调用 `session.call_tool(tool_name, input_payload)`，再把结果序列化成 `SubagentResult`。它同时携带 `userId` / `messageId` / `conversationId` 作为 HTTP header 传给远端服务，方便追踪。执行超过 3000ms 会触发 WARNING 日志。

三种形态的统一接口是 `execute(step, run_context, *, on_stream) -> SubagentResult`。Executor 不需要知道下面接的是哪种形态，只管调这个方法，这正是适配器模式的意图。

---

## per-user 隔离：每个用户一套 Agent 实例

小懂是 Personal 多用户场景，最重要的隔离单元是 user_id。`BusinessAgentSubagent` 的 per-user 缓存机制是这一隔离的核心实现。

每个 `BusinessAgentSubagent` 维护三张字典：

```python
_per_user_agents: dict[str, Any]      # user_id → 个性化 Agent 实例
_per_user_ts:     dict[str, float]    # user_id → 最近访问时间（monotonic）
_per_user_locks:  dict[str, asyncio.Lock]  # user_id → 粒度锁
```

`_resolve_agent(user_id)` 是入口。它的逻辑分三层：

1. 没有 `skill_loader` 或 user_id 为空 → 直接返回共享 Agent（绝大多数普通用户走这一支）
2. 缓存命中且未超过 30 分钟 TTL → 返回缓存实例，刷新访问时间
3. 缓存未命中或已过期 → 加 per-user 粒度锁（double-check），加载 DB 中该用户的 skill 覆盖，构造个性化 Agent 实例

per-user 锁的粒度是 user_id，而不是全局锁 —— 这意味着两个不同用户的 Agent 初始化可以并发，互不阻塞。缓存容量上限是 200 个用户，超出时驱逐最久未访问的 25% 条目（LRU）。

用户数据被安全隔离的方式是：每个 user_id 有独立的 Agent 实例，携带独立的 SkillRegistry 覆盖；Forum 通过 `UserScopedForum`（`app/kernel/forum/user_scoped_forum.py`）在所有 `post()` 调用上自动注入 `user_id`，确保跨 Agent 的消息不会「忘记」这条消息属于哪个用户。

---

## Forum：跨 Agent 的通信基础设施

如果说子 Agent 是小懂多 Agent 协作的执行单元，那么 Forum 就是这些执行单元之间传递意图、事件、结果的基础设施。

`app/kernel/forum/protocol.py` 定义了三条通道：

**PersistentChannel（持久通道）**：所有帖子持久化，支持重放与审计。用于命令、事件通知、用户交互、核心结果。调用方可以通过 `read(run_id, since_seq=N)` 做增量拉取，可以通过 `wait_for(run_id, post_type)` 阻塞等待特定类型的帖子。

**EphemeralChannel（瞬态通道）**：内存中，不持久化，不分配 seq。用于流式 token 增量、心跳、指标快照等高频或可丢弃的数据。它提供 `subscribe_run(run_id, post_types, handler)` 接口，按 run_id 路由，O(1) 命中，避免全局广播后每个 subscriber 自行过滤的开销。

**RequestChannel（请求通道）**：提供 request-response 语义。调用方 `await request(target_agent, post_type, payload, run_id)` 发出请求帖，等待目标 Agent 发出 `reply_to == post_id` 的回复帖。请求和响应同时写入 persistent（审计需要），但调用方不需要拆状态机。用于 Orchestrator 与 Planner 之间的规划协商。

`ForumPost`（`app/kernel/forum/protocol.py`）是所有通信的统一载体，携带 `run_id` / `user_id` / `step_id` / `author_type` / `post_type` / `payload` / `reply_to` / `trace_id`，以及用于审计链的 `prev_hash`。

**Forum 后端当前状态（2026-07-16）**：`InMemoryForum`（`app/kernel/forum/memory_forum.py`）是**全局唯一在跑**的实现。历史上曾按架构决策 D-23 在生产环境启用 `RedisForum`（`app/kernel/forum/redis_forum.py`）作为多 pod 跨进程通信底层，但被诊断为线上"重复推送"事故的根因后已下线，**D-23 决策已撤回**（详见 [附录 B — 已撤回决策](/xiaodong-methodology/b-decisions/#已撤回决策)）。

`redis_forum.py` 仍在仓库里，没有挂进运行链路。当前是单进程语义：另一个 Pod 看不到同一 `run_id` 的帖子，`wait_for` / `subscribe_run` 会 miss。这是已知取舍，不是「先用内存、马上换成 Redis」的过渡。直接把底层换回 RedisForum 会把已经撤回的重复推送带回来。

SSE 就落在这个边界上。Executor 发帖、handler 的 `subscribe_run`、那条 `asyncio.Queue` 必须是同一个进程。Redis 不在这段路上。第三章画了整条链路。第三章里「Executor 和 HTTP 可以独立扩缩容」要等跨进程 Forum 重新设计并挂上之后才成立，现在不成立。

```mermaid
sequenceDiagram
    participant Exec as 进程 A 的 Executor
    participant ForumA as 进程 A 的 InMemoryForum
    participant ForumB as 进程 B 的 InMemoryForum
    participant Handler as 进程 B 的 SSE Handler
    Exec->>ForumA: post STREAM_DELTA
    Handler->>ForumB: subscribe_run
    Note over ForumA,ForumB: 两份内存互不可见
    ForumB-->>Handler: 没有这张帖
```

### scoped_forum 的用户隔离

`UserScopedForum`（`app/kernel/forum/user_scoped_forum.py`）是一个 `SharedForum` 的装饰器。它把原始 Forum 的 persistent 和 ephemeral 两条通道分别包装成 `_UserScopedPersistent` 和 `_UserScopedEphemeral`，在每次 `post()` 时检查 `post.user_id` 是否为空，为空则自动注入当前用户的 `user_id`。

这意味着一个 Agent 拿到的 `UserScopedForum` 实例已经是「归属于某个用户的论坛视图」，而不是全局论坛 —— 它发出的每一条帖子都自动带上用户标识，不需要调用方每次手动填。

---

## 观察者：挂在 Forum 上的侧信道

`app/kernel/agent/observers/` 下的三个观察者是小懂在「不干预主流程」前提下做埋点、审计、记忆写入的机制。

它们都继承 `BaseObserver`（`app/kernel/agent/observers/base_observer.py`）。`BaseObserver` 继承 `BaseAgent`，但它的 `handle()` 方法是 fire-and-forget 的：收到 Forum 帖子之后，把 `_observe(post)` 包装成后台任务用 `asyncio.ensure_future` 挂出去，不 await。最大并发任务数是 20，超出时静默丢弃并打 WARNING 日志（反压保护）。`_safe_observe` 在 `_observe` 上加了异常隔离，任何 observer 内部报错都不会传播回 Forum dispatch 路径。

三个具体实现：

**QualityObserver**（`app/kernel/agent/observers/quality_observer.py`）订阅 `FEEDBACK_TO_USER` 和 `STEP_COMPLETED`。对每条输出做启发式质量评分（0.0~1.0，按响应长度分档），把评分结果发到 ephemeral 通道的 `QUALITY_SCORED` 帖子里。当前是纯启发式，不调 LLM（避免成本），LLM 幻觉检测由配置开关控制，默认关闭。

**SecurityAuditObserver**（`app/kernel/agent/observers/security_audit.py`）订阅 `FEEDBACK_TO_USER`，在回复已发出之后做 PII 扫描（手机号、身份证、银行卡正则）。这是事后审计，不是预防拦截 —— 预防拦截由 `SafetyInterceptor` 在发送前完成。审计结果只记录命中的类型和数量，不记录原文（符合 T-06-10 合规要求），并把审计结论发到 ephemeral 通道的 `AUDIT_COMPLETED`。

**MemoryExtractionObserver**（`app/kernel/agent/observers/memory_extraction.py`）订阅 `RUN_STARTED`、`FEEDBACK_TO_USER`、`RUN_COMPLETED`、`RUN_CANCELLED`。它在 `RUN_STARTED` 时记录用户输入，在 `FEEDBACK_TO_USER` 时把「用户输入 + 助手回复」打包成 `MemoryContent` 写入认知记忆（通过 `memory_manager.add_message()`）。这是记忆写入路径；记忆读取路径归属 `MemoryAgent` 的 `CONTEXT_REQUEST` 处理逻辑，读写分离。

三个 observer 挂在同一个 Forum 上，但彼此完全解耦：它们订阅各自关心的 `PostType`，互不知晓对方的存在，主流程（Orchestrator / Executor）也感知不到它们的存在。

---

## 真实张力与工程取舍

**张力一：子 Agent 数量爆炸时的状态管理。** `BusinessAgentSubagent` 的 per-user 缓存上限是 200 个用户，超出时驱逐 25% 最旧条目。这个上限和 TTL（30 分钟）是经验值，不是理论最优。当 DAU 继续增长时，这个进程内的 LRU 缓存会成为瓶颈 —— 届时需要把 per-user Agent 状态外置到 Redis，或者引入 UserGroup 级别的 Agent 池复用。

**张力二：跨 Agent 共享上下文的边界。** Forum 是共享的，所有 Agent 都能看到同一个 run_id 下的帖子。这带来了便利，也带来了风险：一个业务 Agent 如果向 persistent 通道发出格式错误的帖子，可能会影响 Orchestrator 的 `wait_for_all` 聚合结果。当前的约束是通过 `PostType` 枚举（`app/kernel/forum/post_types.py`）做类型收口，新增 post type 必须在枚举里登记 —— 这是一个轻量的「ForumPost 契约」。

**张力三：Observer 背压与丢帧。** `BaseObserver.MAX_CONCURRENT = 20` 是一个静态上限。在高并发场景（多用户同时对话），如果某个 observer 的 `_observe` 执行慢（比如 `MemoryExtractionObserver` 需要调 DB），积压任务数会逼近上限，后续帖子会被静默丢弃。当前丢帧只打 WARNING 日志，没有重试或补偿 —— 这是一个已知的工程债，Phase 07 计划把 `MemoryExtractionObserver` 的核心逻辑迁移到 Redis Streams consumer，使其脱离 Forum 事件循环。

---

## 单 Agent 还是多 Agent：一个清晰的判断边界

这个问题在小懂里有一个相对清晰的答案：

**应该开子 Agent 的条件**：能力拥有独立的 LangGraph 执行图（比如 `ScheduleAgent` 有自己的节点链路和反思循环）；能力需要访问仅自己持有的业务上下文（比如日程的时区感知与冲突检测）；能力的 LLM 调用需要独立的超时和重试策略。

**不应该开子 Agent 的条件**：一个工具调用加一次格式化就能完成的任务；能力只是 CapabilityRegistry 里的一个 Plugin，没有自己的推理循环；两个「子 Agent」之间需要共享大量中间状态，开子 Agent 反而要在边界上做大量的序列化与反序列化。

简单说：**当一个能力需要独立的「思考-行动-反思」闭环时，开子 Agent；当它只需要一次工具调用时，Plugin 就够了。** 过早地把每个工具都包装成子 Agent，会把一个函数调用变成一次跨 Agent 的 RPC，得不偿失。

---

## 这一章想留下的一句话

> **多 Agent 不是「多个 ChatGPT」，而是「一个有纪律的分工体系」：Supervisor 调度，子 Agent 执行，Forum 传递意图，Observer 旁观记录，UserScopedForum 确保每条消息归属正确的用户 —— 缺少其中任何一环，协作就会退化成混乱。**

接下来请翻到 [第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/)，看小懂如何在多 Agent 协作与用户数据安全之间划定边界。

---

[目录](/xiaodong-methodology/) · 上一章：[第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/) · 下一章：[第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/)
