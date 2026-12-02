---
title: "第十八章 — SSE 流式协议"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十七章 — 业务模块插件化](/xiaodong-methodology/17-plugins/) · 下一章：[第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/)

# 第十八章 — SSE 流式协议

## 目录

1. [鸿沟的起点：异步 Agent 与同步 HTTP](#1-鸿沟的起点：异步-Agent-与同步-HTTP)
2. [Redis 队列：生产者与消费者的唯一接触面](#2-Redis-队列：生产者与消费者的唯一接触面)
3. [事件类型与协议格式](#3-事件类型与协议格式)
4. [多端订阅：共享同一个队列契约](#4-多端订阅：共享同一个队列契约)
5. [断线重连：序列号与回放](#5-断线重连：序列号与回放)
6. [轨迹持久化：队列之外的第二条通路](#6-轨迹持久化：队列之外的第二条通路)
7. [真实张力](#7-真实张力)

---

## 1. 鸿沟的起点：异步 Agent 与同步 HTTP

HTTP 是一个应答模型：客户端发一个请求，服务端返回一个响应，连接关闭。这个模型对读取静态资源足够，但对 Agent 来说存在根本性矛盾。

Agent Loop 是一个迭代过程。Planner 出计划，Executor 逐步执行，每个步骤可能调用外部工具、等待 LLM 流式输出、甚至触发子 Agent 讨论。整个过程可能持续数秒到数十秒，中间会产生大量中间状态。如果等 Agent 全部执行完毕再返回，用户面对的是一个长时间的白屏；如果 Agent 在执行中途崩溃，什么都不会被用户感知到。

SSE（Server-Sent Events）是 HTTP/1.1 层面的长连接流协议：一次请求，服务端持续 `yield` 事件，连接保持打开直到显式关闭或断开。这能解决长时间等待的问题，但引入了新的问题：如何让异步执行的 Agent 节点把事件安全地交给正在 `yield` 的 HTTP 协程？

直接调用不可行。Agent 节点运行在 `asyncio.Task` 上，SSE 生成器是另一个协程，它们可以共享事件循环，但 Agent 节点不知道自己的输出流向哪里，也不应该知道——这是内核与业务分离哲学在传输层的延伸。

小懂的解法是：在 Agent 节点和 SSE handler 之间放一个 `asyncio.Queue`。Agent 节点通过 Forum ephemeral channel 发布事件，Forum 的订阅机制把事件路由到这个队列，SSE handler 从队列里 `pop` 并 `yield` 给前端。队列是唯一的耦合点。

---

## 2. Redis 队列：生产者与消费者的唯一接触面

Forum 架构（`app/kernel/forum/`）定义了两类 channel：`PersistentChannel` 用于持久历史，`EphemeralChannel` 用于当前 run 的实时事件流。

Agent 节点通过 `forum.ephemeral.post(ForumPost)` 发布事件。`forum.ephemeral` 的实现在 `app/kernel/forum/redis_forum.py`，当前版本委托给 `InMemoryForum`，保留了切换到真实 Redis Streams 的接口——接口不变，底层替换不影响调用方。

SSE handler（`app/modules/conversation_message/handler.py`）在收到 HTTP 请求时，立刻创建一个 `asyncio.Queue`，然后向 Forum 注册两个订阅：

```python
queue: asyncio.Queue = asyncio.Queue()

def _on_post(post):
    if hasattr(post, "run_id") and post.run_id != current_run_id:
        return
    asyncio.ensure_future(queue.put(post))

sub_ids.append(
    runtime.forum.ephemeral.subscribe_run(...)
)
sub_ids.append(
    runtime.forum.persistent.subscribe(...)
)
```

第一个订阅是 run_id 级别的 ephemeral 订阅，捕获 `STREAM_DELTA`、`ACTION_STATE` 等实时流事件；第二个订阅是 persistent 订阅，捕获 `RUN_COMPLETED`、`FEEDBACK_TO_USER`、`NEED_CLARIFICATION` 等生命周期事件。两路都写入同一个 `queue`，SSE 生成器从这个队列里消费。

这个设计让 Agent 和 HTTP 层彻底解耦：Executor 不知道 SSE 是否已连接；SSE handler 不需要引用任何 Agent 对象。队列是内存中的节流阀，也是背压的自然边界。

---

## 3. 事件类型与协议格式

**3.1 Forum PostType**

Forum 的事件体系定义在 `app/kernel/forum/post_types.py`。对 SSE 层可见的 `PostType` 有：

| PostType | 生产者 | 语义 |
|---|---|---|
| `RUN_STARTED` | Orchestrator | 任务开始 |
| `STREAM_DELTA` | Executor | LLM token 流、工具状态、推理链 |
| `ACTION_STATE` | Executor | 步骤阶段变更（展示进度用） |
| `FEEDBACK_TO_USER` | Orchestrator | 结构化最终回复 |
| `NEED_CLARIFICATION` | Executor | 需要用户补充信息 |
| `STEP_FAILED` | Executor | 步骤失败 |
| `RUN_COMPLETED` | Orchestrator | 任务正常结束 |
| `RUN_CANCELLED` | Orchestrator | 任务被用户或超时取消 |

`HEARTBEAT`、`PLAN_READY`、`STEP_STARTED`、`STEP_COMPLETED` 等在 Forum 内部流转，不进入 SSE 流。

**3.2 OutputProtocol：PostType 到 SSE 事件的映射**

PostType 不能直接发给前端——前端期望的是 SSE 2.0 Block 协议。`app/kernel/agent/output_protocol/mapping.py` 是唯一的映射真相源（注释中明确引用「架构设计2.4 §9.3」），`app/kernel/agent/output_protocol/serializer.py` 的 `BlockSerializer` 是有状态的序列化器，消费 `ForumPost` 对象，返回 SSE 事件列表。

SSE 事件名常量定义在 `mapping.py`：

```
SSE_MESSAGE_START  = "message_start"
SSE_BLOCK_START    = "block_start"
SSE_BLOCK_DELTA    = "block_delta"
SSE_BLOCK_PATCH    = "block_patch"
SSE_BLOCK_END      = "block_end"
SSE_MESSAGE_END    = "message_end"
SSE_MESSAGE_ERROR  = "message_error"
SSE_HEARTBEAT      = "heartbeat"
SSE_TOOL_STATUS    = "tool_status"
```

一条完整的响应序列是：`message_start` → 若干 `block_start / block_delta / block_patch / block_end` → `message_end`。`message_start` 携带 `message_id = run_id` 和 `protocol_version: "2.0"`，前端以此绑定当前会话。

`STREAM_DELTA` 有五个 `chunk_type` 子分支：`content`（主文本，等同 `text`）、`reasoning`（推理链）、`code`（代码块）、`flash_reply`（轻量安抚回复）、以及特殊的 `map_tools`（地图 POI 卡片，由 `payload.tool_name=map_tools` 标识）。每个子分支产出不同的 `block_type` 并进入不同的过滤管道。

合法的 `block.type` 集合由 `VALID_BLOCK_TYPES` 冻结集定义：`text`、`map_card`、`product_card`、`action_card`、`image_card`、`reference_list`、`error_tip`、`user_info_card`。非法类型不进入 SSE 流，序列化器会在内部丢弃并记日志。

**3.3 SSE 帧格式**

每个 SSE 帧在 handler 层由 `_run_sse()` 函数格式化：

```
id:{run_id}:{seq}\nevent:{event_name}\ndata:{json_payload}\n\n
```

`id` 字段遵循 WHATWG SSE 标准，格式为 `{run_id}:{seq}`，其中 `seq` 是每个请求内独立的自增整数计数器。这个格式让断线重连时的客户端可以通过 `Last-Event-ID` 请求头携带最后收到的事件 ID，Handler 解析出 `run_id` 和 `seq` 后确定回放起点。

在 `message_start` 之前，handler 会先 `yield` 一个 `message_id` 事件，携带 `message_id`、`conversation_id`、`run_id` 和 `message_type`，供前端立刻绑定这次 run 的标识，无需等待 Agent 执行完才知道 ID。

---

## 4. 多端订阅：共享同一个队列契约

小懂的触发链路有四条：HTTP 前端、钉钉 IM Event（经 RocketMQ 转发）、APScheduler 定时任务、主动服务 `ProactiveExec`。第三章已经说明：进入 `Runtime.handle_message()` 之后路径完全一致。这个一致性在 SSE 层同样体现。

对于 Web 前端，链路是直接的：POST 请求建立 SSE 长连接，`StreamingResponse` 持续 `yield` 事件。

对于钉钉 IM，入口是 RocketMQ 消费者 `proactive_service_im_event_worker`，Agent 执行产生的 `FEEDBACK_TO_USER` 事件经由独立的通知渠道推送给钉钉 API，不走 SSE 连接——但 Forum 的 `PostType` 契约是相同的，消费方只是换了一个出口。

对于定时任务和主动服务，同理：Agent Loop 产出的 ForumPost 经由 Forum 广播，各消费方按自己的订阅策略取用。

这意味着 SSE 协议本质上是「Forum PostType 契约的 HTTP 长连接投影」。Forum 内部的事件模型是各端共享的，SSE 只是其中一个消费端。设计新的消费端（如 WebSocket、钉钉推送）无需改变 Agent 节点的发布逻辑，只需实现对 Forum 的订阅和各自的序列化适配。

---

## 5. 断线重连：序列号与回放

SSE 长连接在移动端或弱网环境下容易中断。WHATWG SSE 规范定义了 `Last-Event-ID` 机制：客户端断线后重连时，在请求头中携带上次收到的 `id` 字段值，服务端据此从中断点续传。

小懂的 `id` 字段格式 `{run_id}:{seq}` 为此提供了必要信息。Handler 在收到带 `Last-Event-ID` 的重连请求时，可以从 `id` 中解析出 `run_id` 和 `seq`，然后从 `forum.persistent.read(run_id, since_seq=seq)` 读取持久化的历史 PostType，经由 `BlockSerializer` 重播成 SSE 帧序列，追上当前进度。

现实中，回放能力受两个因素限制。一是 persistent channel 只存储被显式写入持久通道的 PostType（`FEEDBACK_TO_USER`、`RUN_COMPLETED` 等），`STREAM_DELTA` 等 ephemeral 事件不持久化，重连后无法逐字重放流式 token，只能回放最终结果。二是 `agent_run` 和 `agent_run_step` 表（轨迹持久化方案）按 `run_id` 和 `message_id` 建了索引，轨迹 API 可以提供结构化的历史数据，但粒度是步骤级，不是 token 级。

心跳机制是对抗代理断连的防线。`handler.py` 的 `_SSE_HEARTBEAT_INTERVAL_S` 默认 15 秒（通过环境变量 `SSE_HEARTBEAT_INTERVAL_S` 控制）：每次 `asyncio.wait_for(queue.get(), timeout=15)` 超时时，如果业务事件还未到达但整体超时阈值未到，handler 发一帧 `heartbeat: {}` 事件，让 Nginx（默认 60 秒无数据断连）保持连接存活。

分层超时逻辑分三档：首包超时（`SSE_FIRST_PACKET_TIMEOUT_S`，默认 30 秒，等待第一帧业务事件）、idle 超时（`SSE_IDLE_TIMEOUT_S`，默认 180 秒，收到首包后重置计时器）、以及 run task join 超时（`SSE_RUN_TASK_JOIN_TIMEOUT_S`，默认 45 秒，SSE 已发最后一帧后等待 Agent 收尾的上限）。三档独立控制，适配不同时长的业务场景（普通对话 vs. 视频生成 vs. 音乐生成）。

---

## 6. 轨迹持久化：队列之外的第二条通路

SSE 队列是瞬态的——消费完即消失，不记录。轨迹持久化是独立于 SSE 的第二条通路，设计详见 `docs/Agent轨迹数据持久化技术方案.md`。

`agent_run` 表记录一次完整执行的元数据：`run_id`、`message_id`（关联 `message_v2` 表）、`user_id`、`session_id`、`intent`、`plan_steps`（JSONB）、`status`（`success / failed / cancelled / clarification`）、`duration_ms`、`reasoning`（LLM 推理链文本）、`llm_context`（JSONB，完整上下文快照）。

`agent_run_step` 表记录每个步骤的细节：`step_id`（如 `s_schedule_1`）、`capability`、`action`、`params`、`depends_on`、`status`、`result_text`、`result_payload`、`error`（`FailureDetail` 结构）、`retry_count`、`started_at`、`completed_at`、`duration_ms`。

写入时机是 `orchestrator._finalize()` 调用时，采用 fire-and-forget 模式：

```python
asyncio.ensure_future(
    asyncio.to_thread(persist_agent_trajectory, **kwargs)
)
```

`asyncio.to_thread` 把同步 DB 写入移至线程池，不阻塞事件循环；`ensure_future` 不 await，主流程立即返回响应给用户。写入失败仅 log，不影响功能。

轨迹查询 API（`POST /v2/trajectory/by_message`、`/by_run`、`/by_session`、`/list`）让前端对话详情页、调试工具和运营看板可以独立于 SSE 连接查询历史执行记录。这两条通路在语义上互补：SSE 队列是实时的、短暂的；轨迹表是持久的、可回溯的。

---

## 7. 真实张力

这套设计解决了核心问题，但带来了三个真实的工程张力，值得如实记录。

**生产侧不知道消费者数量。** Executor 节点向 Forum ephemeral channel 发布 `STREAM_DELTA`，它不知道这条消息有几个消费者在订阅。在单 worker 部署下这不是问题，但在多实例部署时，每个 worker 进程有自己的 InMemoryForum，消息不跨进程共享。`app/kernel/forum/redis_forum.py` 已经预留了接口，注释明确标注「TODO: Replace delegate with Redis Streams/Pub/Sub implementation」，这是迁移到真实 Redis Pub/Sub 或 Streams 的扩展点，但当前版本尚未实现。这意味着横向扩容时，必须通过 sticky session 或 consistent hashing 将同一个 `run_id` 的 SSE 请求路由到同一个 worker 实例，否则队列为空，SSE 挂起直到超时。

**回放粒度与存储成本的矛盾。** 如果把所有 `STREAM_DELTA` 持久化，存储成本高，但断线重连时可以逐 token 回放。如果只持久化最终结果，存储成本低，但重连后用户会看到内容突然出现而非流式打字。当前方案选择后者：ephemeral 事件不持久，persistent 事件持久，重连只能回放结构化结果。这对大多数场景可以接受，但对流式打字的体验有降级。

**SSE 长连接的负载均衡。** 传统 HTTP 负载均衡按请求分发，SSE 是一条长连接，连接期间占用一个 worker 的 asyncio 协程槽。在并发用户高峰时，不均匀的连接分布会导致部分 worker 协程堆积而其他 worker 空闲。现有实现没有连接数感知的调度，依赖 Nginx upstream 的轮询策略，这在极端场景下会出现热点 worker。根本解法是引入连接计数感知的路由，但这超出了当前单 worker 部署的范围。

---

## 这一章想留下的一句话

> **SSE 协议不是 Agent 输出的终点，而是 Forum 事件契约在 HTTP 长连接上的一次投影**：Agent 节点只管向 Forum 发布 PostType，队列负责解耦，OutputProtocol 负责翻译，SSE handler 负责送达——每一层只做一件事，任何一层的替换都不影响其他层。

接下来请翻到 [第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/)，看配置、服务、MCP 工具如何在不重启进程的前提下完成热更新。

---

[目录](/xiaodong-methodology/) · 上一章：[第十七章 — 业务模块插件化](/xiaodong-methodology/17-plugins/) · 下一章：[第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/)
