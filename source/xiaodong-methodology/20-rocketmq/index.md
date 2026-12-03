---
title: "第二十章 — RocketMQ 事件驱动"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/) · 下一章：[第二十一章 — 长期记忆（memoryos）](/xiaodong-methodology/21-memoryos/)

# 第二十章 — RocketMQ 事件驱动

> 三条消费链路并列运行，同一个 Runtime 入口，截然不同的触发源。

![三条消费链路和崩溃窗口](/xiaodong-methodology/figures/20-rocketmq.svg)


---

## 背景：为什么需要三条独立链路

小懂的消息来源不止一个。用户通过 IM 发来的聊天转发、用户在 App 上的行为事件、以及后台排期好的主动服务指令，这三类触发源在 topic、消费组、业务语义上彼此无关，但它们最终都需要进入同一个 Agent Loop 产生回复或执行结果。

最简单的做法是把三类事件扔进同一个 RocketMQ 队列，用 tag 区分。但这意味着任何一条链路的消费堆积都会影响其他链路，一个慢消费场景会让三种业务的 SLA 绑定在一起。更重要的是，三条链路有不同的启停需求：IM 事件链路在功能测试时可能需要单独禁用，使用习惯链路在 dev 环境默认关闭，主动服务执行链路的启动则有严格的前置依赖。

于是小懂选择了最直白的方案：三个独立 topic、三个独立消费组、三段独立的 start/stop 生命周期代码，在 `main.py` 的 `lifespan` 里按序注册，互不干扰。

---

## 链路一：proactive_service_im_event（IM 转发消息）

这是三条链路里历史最早、业务逻辑最重的一条。

`app/modules/proactive_service_im_event/consumer.py` 是入口。它用 `RocketMQConfig.from_env(prefix="ROCKETMQ_EVENT")` 从 Nacos / 环境变量读取配置，构造一个 `RocketMQConsumerRunner`，把 `RocketMQEventService.handle_event` 注入为消息回调。`RocketMQConsumerRunner` 本身是 `app/infra/rocketmq/consumer.py` 里的通用封装：内部起一个 daemon 线程，通过 `PushConsumer` 连接 RocketMQ，异常时按 `retry_delay_seconds` 等待后重连，消息回调里的 `RetryableConsumeError` 映射为 `RECONSUME_LATER`，其余异常同样重试而不丢弃。

除 MQ 消费线程之外，`proactive_service_im_event` 还通过 `service.start_scheduler_worker()` 在本地起了一个调度与摘要 worker，负责处理消息里的日程相关事件。这个本地 worker 与 MQ 消费线程一同在 `stop_proactive_service_im_event_worker()` 里被关闭。两者的生命周期由模块自己管理，对外只暴露 `start` 和 `stop` 两个函数。

---

## 链路二：rocketmq_usage_habit（Active Touch 使用习惯）

`app/modules/rocketmq_usage_habit/consumer.py` 在结构上与 IM 链路镜像对称，但显式要求独立配置。配置前缀是 `ROCKETMQ_USAGE_HABIT`，topic 必须显式配置 `ROCKETMQ_USAGE_HABIT_TOPIC`，代码中明确标注「不参与 `ROCKETMQ_TOPIC` 兜底」。这是一条有意为之的强制约束：避免运维在多集群环境下漏配 topic 之后，用习惯事件悄悄连进聊天消息的集群，造成数据串扰。若 `topic` 字段为空，consumer 启动时会打印 `[type=rocketmq_usage_habit_error]` 错误并拒绝启动，而不是静默跳过。

这条链路的 `_WORKER_NAME = "RocketMQUsageHabitWorker"` 与 IM 链路的 `"RocketMQEventWorker"` 在线程名上也分开，方便在线程 dump 里区分。`UsageHabitEventService.handle_event` 接管具体的业务处理，包括记录用户操作习惯、更新使用频次等，最终写入用户画像相关的存储。

---

## 链路三：proactive_service_exec_worker（主动服务执行，方案三）

这条链路在实现上与前两条差异最大，值得单独说清楚。

### 不走 RocketMQ，走 Redis List

前两条链路的触发源在 RocketMQ，消息由外部系统投递。主动服务执行的触发源是小懂自身的 HTTP 接口（`app/modules/proactive_service_exec/handler.py`）：业务侧调用接口，handler 把 payload 通过 `ProactiveExecQueue.put()` 推入 Redis List `proactive:exec:queue`，Worker 用 `BLPOP` 取出后调用 `runtime.handle_message`。

`app/modules/proactive_service_exec/queue.py` 实现了这个队列。key 由 `PROACTIVE_EXEC_QUEUE_KEY` 配置，默认 `proactive:exec:queue`。入队 `RPUSH`，消费 `BLPOP`，语义是 at-most-once。注释写明这是已知风险，等 `ReliableTaskQueue` 补上。那次替换还没接到这条链路上。

Worker 在 `BLPOP` 拿到 payload 之后才调用 `mark_running`（CAS：`PENDING → RUNNING`）。进程如果在取出之后、改状态之前崩溃，payload 已经离开 Redis List，库里的行仍是 `PENDING`。现行代码没有扫描待执行记录、没有重新入队，也没有把这条记成丢失。进程还活着、并且异常被 `except` 接住时，才会 `mark_failed`。停机排空只处理当时还在跑的任务，不补这次窗口。

```mermaid
sequenceDiagram
    participant API as 入队接口
    participant Redis as Redis List
    participant Worker as 主动执行 Worker
    participant DB as 执行记录
    API->>DB: 写入 PENDING
    API->>Redis: RPUSH payload
    Worker->>Redis: BLPOP，payload 离开队列
    alt 取出后、改状态前进程崩溃
        Note over Worker,DB: 行仍是 PENDING，没有扫描，也不会重新入队
    else 进程还在
        Worker->>DB: mark_running，CAS 要求前态是 PENDING
        Worker->>Worker: handle_message
        Worker->>DB: SUCCESS 或 FAILED
    end
```

### Worker 的核心逻辑

`app/modules/proactive_service_exec/worker.py` 的 `_worker_loop` 是一个 asyncio 协程。它把同步阻塞的 `queue.blpop()` 放进 `loop.run_in_executor` 执行，取到 payload 后用 `asyncio.create_task` 派发到受 `asyncio.Semaphore` 限流的 `_run_one` 协程，最大并发数由 `PROACTIVE_EXEC_MAX_CONCURRENCY` 控制，默认为 4。

`_run_one_impl` 的核心调用是：

```python
runtime = await get_or_create_runtime()
result_text, run_id = await asyncio.wait_for(
    runtime.handle_message(
        user_id=user_id,
        session_id=conversation_id,
        message=instruction,
        attachments=attachments,
    ),
    timeout=timeout_s,
)
```

`handle_message` 是与 HTTP 接口完全一致的 Agent Loop 入口。主动服务执行走的不是旁路，而是正路——同一个 Orchestrator、同一个 Planner、同一个 SkillRouter。这是「状态外置」哲学在异步触发场景下的直接体现：内核不关心调用方是谁，只关心传进来的 message 和 user_id。

`attachments` 里注入了 `"proactive_exec": True` 和 `"instruction_len"` 两个字段，供 `resolve_plan_request_timeout` 计算动态超时，以及供后续的路由逻辑判断当前是主动服务上下文。

### 状态机与结果落库

`ProactiveExecResultService`（`app/modules/proactive_service_exec/service.py`）承载状态机操作与结果推送。状态流转是：`PENDING → RUNNING → SUCCESS / FAILED`，每一步用 CAS（UPDATE WHERE status = 前态）保证幂等。

```mermaid
stateDiagram-v2
    [*] --> PENDING: 落库并 RPUSH
    PENDING --> RUNNING: mark_running 成功
    RUNNING --> SUCCESS: 结果可推送
    RUNNING --> FAILED: 异常被接住，或停机排空超时
    PENDING --> PENDING: BLPOP 之后进程崩溃，payload 已丢
```

最后一条不是一次成功的状态迁移。它标出崩溃之后记录停在哪里：仍然是 `PENDING`，队列里已经没有这份 payload。

`mark_running` 的 CAS miss 表示同一个 `instruction_id` 已被另一个 Worker 实例取走（或被对账标记为 EXPIRED），当前协程直接返回，不重复执行。`complete_and_push` 里的 `_is_pushable_result` 守门函数会过滤掉 `"Planning timed out"`、`"success"` 等 orchestrator 内部哨兵字符串，防止把运行时错误文案直接推给用户。不可推送的结果会走 `mark_failed(notify=False)` 静默落库，不向用户发 IM。

执行结果通过 `broadcast_im_message`（`BroadcastImMessageType.PROACTIVE_ASSIST`）推送给用户，同时通过「方案 A」将结果回写到 `message_v2` 表的占位行，让用户在主对话历史里也能查到本次执行结果。

---

## 主动指令为何跳过认知记忆

这是一个值得单独说的决策。普通用户对话结束后，认知记忆引擎会从对话内容中提取兴趣、偏好、事实，写入用户的认知画像和闲聊向量库。主动服务执行的 Agent Loop 路径上，这个写入步骤被显式跳过。

原因很直接：主动服务执行的 `instruction` 是业务侧系统根据规则或策略生成的，不是用户自己说的话。如果把「帮用户完成了一次签到」或「推送了一条天气提醒」这类主动服务记录写入认知画像，用户画像会逐渐被系统指令污染，下次 Planner 读到的「用户偏好」里可能混入大量来自主动服务的噪声。

`attachments["proactive_exec"] = True` 这个字段的作用就在于此：认知记忆引擎在写入前检查当前上下文是否带有这个标志，带有则跳过提取步骤。这条规则的来源可以追溯到提交 `698a3ad8`（`feat(proactive_service_exec): 跳过写记忆`）。

---

## 启动顺序：为什么 proactive_exec_worker 必须在 MCP bootstrap 之后

`main.py` 的 lifespan 里，三条链路的启动顺序是：

```
start_proactive_service_im_event_worker()   # 步骤 7
start_rocketmq_usage_habit_worker()         # 步骤 8
bootstrap_mcp + setup_mcp_watcher           # 步骤 9（含 get_or_create_runtime）
start_proactive_exec_worker()               # 步骤 10
```

前两条 RocketMQ 链路没有 runtime 依赖，可以提前启动。它们的 `handle_event` 内部有自己的服务逻辑，不直接调 `runtime.handle_message`（或者在调用时会延迟获取 runtime）。

第三条链路不同。`_worker_loop` 一旦启动就可能立即取到队列里的 payload，然后调 `get_or_create_runtime()`。如果此时 runtime 还没被 MCP bootstrap 初始化完成，Worker 拿到的是一个工具未发现完毕的 Runtime，MCP 工具对 Planner 而言不存在，能力路由会退化甚至报错。因此 `start_proactive_exec_worker()` 必须放在 MCP bootstrap 块之后，代码注释里也明确写了这一约束：「必须在 runtime 就绪后启动，因此放在 MCP bootstrap 块之后」。

---

## 反向优雅停机

lifespan 退出阶段的 stop 顺序与启动顺序完全对称，但方向相反：

```
stop_proactive_exec_worker()                # 最先停：有 in-flight drain，需要时间
stop_proactive_service_im_event_worker()    # 其次
stop_rocketmq_usage_habit_worker()          # 最后
```

proactive_exec_worker 的停机逻辑最为复杂。`stop_proactive_exec_worker()` 设置 `_stop_event`，`_worker_loop` 在下一次 BLPOP 超时后（最多 `_BLPOP_TIMEOUT_S = 1s`）感知到停止信号，退出主循环并进入 `_drain_in_flight`。

`_drain_in_flight` 会等待所有 in-flight 的 asyncio.Task 自然结束，最长等 `_inflight_drain_timeout_s`（默认 60 秒）。60 秒内结束的任务正常收尾；超时未结束的任务，会被强制 `mark_failed("worker shutdown timeout")` 并 cancel，避免这条记录停在 `RUNNING`。这只覆盖进程还活着、并且走进停机排空的任务。取出之后、改状态之前的崩溃不在这里。主动执行这条链路上没有对账协程把 `PENDING` 重新入队。

外层 `stop_proactive_exec_worker` 还有额外 10 秒的外层 `wait_for` 兜底，防止 `_drain_in_flight` 本身卡住导致 lifespan 永不退出。

RocketMQ 两条链路的停机相对简单：`RocketMQConsumerRunner.stop()` 设置 `threading.Event` 并 join 消费线程（等待最多 5 秒），消费线程在当前消息处理完成后退出，不再接受新消息。

---

## ReliableTaskQueue：通用可靠队列组件

`app/infra/reliable_queue/queue.py` 是独立落地的通用可靠队列组件，用于替代 `ProactiveExecQueue` 目前的 at-most-once BLPOP 方案。

它的核心是把原子性做到入队和消费两侧：

- **入队侧**：`SETNX dedup_key` → `INSERT PENDING` → `LPUSH pending`，任一步骤失败都有补偿删除，避免 dedup key 长期锁住同一个 `biz_id`。
- **消费侧**：`BRPOPLPUSH pending → processing`，消息原子地从待消费 List 移到处理中 List，崩溃时对账协程可以从 processing List 里捞回超时任务重新投递。消费完成或失败后用 `LREM` 从 processing 删除。

`ReliableTaskQueue` 提供同步 `run_worker` 和异步 `run_consumer`。对主动执行这条链路，它仍是计划中的迁移，不是已经接上的队列。`ProactiveExecQueue` 继续用 BLPOP。

口袋加工 Worker 会构造 `ReliableTaskQueue`，但 `FILE_POCKET_WORKER_ENABLED` 默认不是 `on`，那个 Worker 默认不跑。不能从「组件文件已经存在」推出「主动执行崩溃后会重新入队」。

---

## 真实张力

**消费失败的死信策略**。`RocketMQConsumerRunner` 在回调抛出非 `RetryableConsumeError` 异常时返回 `RECONSUME_LATER`，依赖 RocketMQ Broker 的重试队列。但重试次数耗尽后消息会进入死信 topic，目前没有消费死信 topic 的 worker，失败的 IM 消息在生产环境是静默丢弃的。这是一个已知的工程债，监控侧通过 Broker 控制台的死信队列大小告警做兜底。

**同一用户高并发触发的去重**。当同一用户短时间内触发多条主动服务指令，`ProactiveExecQueue` 没有内置去重机制，多条 payload 会并发进入 Worker 被同时执行。`ProactiveExecResultService.mark_running` 的 CAS 在 DB 侧保证了同一 `instruction_id` 只有一个 Worker 能推进，但不同 `instruction_id` 的并发执行仍可能在同一 session 内产生上下文竞争。`ReliableTaskQueue` 的 `dedup_ttl_seconds` 参数提供了 biz_id 级别的短窗口去重，是未来缓解这个问题的正确路径。

**异步触发与同步会话在 SSE 上的差异**。HTTP 对话请求通过 SSE 把 Agent Loop 的流式输出实时推到前端（详见第十八章）。主动服务执行走的是同一个 `handle_message`，但调用方不是 HTTP 请求，没有 SSE 连接在等待。`runtime.handle_message` 的返回值是最终的文本结果，Worker 拿到结果后通过 `broadcast_im_message` 推 IM、通过 `message_v2` 回写对话历史。前端看到的是一次「突然出现」的助手回复，而不是流式输出。这个体验差异是主动服务场景的固有特征，不是 bug。

---

## 这一章想留下的一句话

> **三条链路在触发源、协议、并发模型上各有不同，但进入 Runtime 之后的路径完全一致 —— 这才是「内核与业务分离」在异步触发场景下最具体的体现**。

接下来进入 [第二十一章 — 认知记忆引擎](/xiaodong-methodology/21-memoryos/)，那是小懂耦合度最高、设计最复杂的子系统。

---

[目录](/xiaodong-methodology/) · 上一章：[第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/) · 下一章：[第二十一章 — 长期记忆（memoryos）](/xiaodong-methodology/21-memoryos/)
