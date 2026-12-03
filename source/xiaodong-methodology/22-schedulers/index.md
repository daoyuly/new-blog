---
title: "第二十二章 — 调度器矩阵"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第二十一章 — 长期记忆（memoryos）](/xiaodong-methodology/21-memoryos/) · 下一章：[附录 A — 核心概念词典](/xiaodong-methodology/a-glossary/)

# 第二十二章 — 调度器矩阵

> **2026-10-12 现状**：`ConversationSummaryScheduler`、`NewsCrawlerScheduler` 的类已不在代码里，lifespan 也不再创建它们。`TagWeightScheduler` 仍会实例化，但不 `start()`。下面正文里对前两者的描述是当时的设计，不是现行启动表。现行启动以本节表格为准。

![现行启动与已不在的调度类](/xiaodong-methodology/figures/22-schedulers.svg)


## 现行启动（lifespan）

| 组件 | 触发 | 默认 |
|---|---|---|
| `DailyOverviewPrewarmScheduler` | 进程内定时 | 启动 |
| `TagWeightScheduler` | 类仍在 `news/services/tag_weight_scheduler.py` | 只创建，不 start |
| `start_scheduled_tasks_worker` | Redis 队列 | 尝试启动，失败降级 |
| 用户画像日刷新 | dev/fat/prod，Dev 每小时 :15/:45，FAT/Prod 每日 19:45 | 这些环境才启 |
| 每日晚间回顾 | 关怀 Host 起来之后 | 配置不全则跳过 |
| `start_proactive_service_im_event_worker` | RocketMQ | `PROACTIVE_SERVICE_ENABLED` 默认 `false` 则不启 |
| `start_rocketmq_usage_habit_worker` | RocketMQ | 同上 |
| `start_proactive_exec_worker` | Redis List（`BLPOP`，`proactive:exec:queue`） | 同上。不是 RocketMQ |
| 媒体异步生成 Worker | 队列 | `MEDIA_GEN_ASYNC_WORKER_ENABLED` 默认 `true` |
| 小懂口袋加工 Worker | 队列 | Worker 默认可关，Host 仍尝试启动 |
| `SUMMARY_SCHEDULER_ENABLED` | flag 仍在 | 默认 `false`，lifespan 未挂对应调度类 |

调度器按时间自己醒；Worker 堵在队列上。这个区分还在。变的是谁还被挂进 `main.py`。

```mermaid
flowchart TD
    A["lifespan"] --> B["定时任务 Worker，Redis 队列，尝试启动"]
    A --> C{"PROACTIVE_SERVICE_ENABLED"}
    C -->|"false，默认"| D["IM Event 不启"]
    C -->|"false，默认"| E["Usage Habit 不启"]
    C -->|"false，默认"| F["主动执行不启"]
    C -->|"true"| G["IM Event，RocketMQ"]
    C -->|"true"| H["Usage Habit，RocketMQ"]
    C -->|"true"| I["主动执行，Redis List BLPOP"]
```

## 目录

1. [调度器与 Worker：两种时间观](#调度器与-Worker：两种时间观)
2. [矩阵全景](#矩阵全景)
3. [ConversationSummaryScheduler：凌晨三点的压缩](#ConversationSummaryScheduler：凌晨三点的压缩)
4. [NewsCrawlerScheduler：创建但不启动](#NewsCrawlerScheduler：创建但不启动)
5. [TagWeightScheduler：创建但不启动](#TagWeightScheduler：创建但不启动)
6. [start_scheduled_tasks_worker：用户级定时任务](#start-scheduled-tasks-worker：用户级定时任务)
7. [lifespan 注册：并列而非依赖](#lifespan-注册：并列而非依赖)
8. [调度器与 RocketMQ Worker 的触发源差异](#调度器与-RocketMQ-Worker-的触发源差异)
9. [反向优雅停机](#反向优雅停机)
10. [三个真实张力](#三个真实张力)

---

## 调度器与 Worker：两种时间观

在小懂的进程内，有两类后台组件经常被混淆，但它们的触发源完全不同。

**调度器（Scheduler）** 按时间驱动。它持有一个内部时钟，在 cron 表达式或固定间隔到来时主动唤醒，执行一次任务，然后再次休眠。触发信号来自时间本身，外部没有任何生产者。`ConversationSummaryScheduler`、`NewsCrawlerScheduler`、`TagWeightScheduler` 都属于这一类。

**Worker** 按事件驱动。它堵在队列上，有消息才消费。`start_scheduled_tasks_worker` 和 `start_proactive_exec_worker` 用的是 Redis List。IM Event 和 Usage Habit 订的是 RocketMQ Topic。主动执行这三条要开关打开才启动，见文首表格。后文若把三条都写成 RocketMQ，那是 2026-06 前后的说法。

这一区分的工程意义在于：调度器的执行节奏由自身决定，需要考虑漂移与多副本抢占；Worker 的执行节奏由上游决定，需要考虑背压与重试。两者在 `main.py` 的 `lifespan` 里并列注册，但生命周期管理方式各有侧重。

---

## 矩阵全景

> 下表是 2026-06 成稿时的矩阵，类路径已失效。现行启动看文首表格。

| 编号 | 组件 | 触发方式 | 默认启动 | 所在文件 |
|------|------|----------|----------|----------|
| 1 | `ConversationSummaryScheduler` | 每日凌晨 3:00（上海时区） | 是 | `app/modules/conversation_message/services/scheduler.py` |
| 2 | `NewsCrawlerScheduler` | 每 12 小时 | 否（创建，不 start） | `app/modules/news/services/crawler_scheduler.py` |
| 3 | `TagWeightScheduler` | 每 30 分钟 | 否（创建，不 start） | `app/modules/news/services/tag_weight_scheduler.py` |
| 4 | `start_scheduled_tasks_worker` | Redis 队列 BLPOP | 是（受环境变量控制） | `app/modules/scheduled_task/service.py` |

调度器 2 和 3 在进程启动时仅完成对象创建，等待运维侧手动调用 `start()` 方可真正运行。这是一个刻意的设计选择，后文会展开。

---

## ConversationSummaryScheduler：凌晨三点的压缩

`ConversationSummaryScheduler` 定义在 `app/modules/conversation_message/services/scheduler.py`，职责是在用户流量最低谷对长会话执行批量压缩。

实现上，它不依赖 APScheduler，而是自行维护一个 `asyncio.Task`。`start()` 方法在当前事件循环上创建任务，任务内部计算距下一个凌晨 3:00 的秒数，`await asyncio.sleep(seconds_until_3am)` 挂起；醒来后调用 `loop.run_in_executor(None, self._update_all_user_summaries_sync)` 在线程池中执行同步 ORM 批量操作，避免阻塞事件循环；执行完毕后再 `sleep(3600)` 防止时钟漂移导致同一天重复执行，随后循环到下一轮。

时区锁定为上海时间（`_tz_beijing`），与第一章「时间走统一服务」哲学一致。凌晨 3:00 是经验值：此时 SSE 连接数最低，数据库读写压力最小，批量 LLM 摘要请求不会与在线流量竞争限速。

`stop()` 调用 `self._task.cancel()`，asyncio 会在下一个 `await` 点注入 `CancelledError`，任务捕获后干净退出。

---

## NewsCrawlerScheduler：创建但不启动

`NewsCrawlerScheduler` 定义在 `app/modules/news/services/crawler_scheduler.py`，每 12 小时（43200 秒）调用一次外部新闻爬取接口。实现结构与 `ConversationSummaryScheduler` 相似：`asyncio.Task` + 固定间隔 `sleep` 循环。

在 `main.py` 的 `lifespan` 里，第 92 行仅调用了构造函数：

```python
news_crawler_scheduler = NewsCrawlerScheduler()
# 注意：这里没有 .start()
```

这是刻意的。新闻爬虫一旦启动就会立即向外部 API 发起网络请求，在 dev 和本地环境下会产生真实的外部流量和费用。把创建与 `start` 拆开，意味着 dev 副本不会意外触发爬数据，`start()` 的调用权保留给运维侧，通过管理接口或部署配置显式启用。

尽管未启动，`news_crawler_scheduler` 对象在 lifespan 结束时仍然调用了 `stop()`。这是防御性设计：未启动的 `Task` 为 `None`，`stop()` 内部需要做判空保护，调用无副作用，但保持了所有调度器统一走 `stop()` 的对称性。

---

## TagWeightScheduler：创建但不启动

`TagWeightScheduler` 定义在 `app/modules/news/services/tag_weight_scheduler.py`，每 30 分钟（`TAG_WEIGHT_UPDATE_INTERVAL_SECONDS`）对所有用户的兴趣标签权重做一次批量更新，同时调用 `_merge_similar_tags_for_all_users` 合并语义相近的标签。

与 `NewsCrawlerScheduler` 相同，`main.py` 第 95 行只做了创建，未调用 `start()`：

```python
tag_weight_scheduler = TagWeightScheduler()
# 同样没有 .start()
```

理由一样：标签权重更新需要遍历全量用户记录，在 dev 环境下跑这个既浪费资源，也会对测试数据造成干扰。30 分钟的触发频率在生产环境是合理的，但对 dev 调试来说完全没有必要。

`_run_every_30_minutes` 内部设有 `TASK_RETRY_INTERVAL_SECONDS` 的异常重试间隔，单次失败不会导致整个调度链路熔断。

---

## start_scheduled_tasks_worker：用户级定时任务

`start_scheduled_tasks_worker` 定义在 `app/modules/scheduled_task/service.py`，是四个组件里唯一一个纯队列消费者。它以守护线程（`daemon=True`）启动，线程名为 `ScheduledTasksWorker`，内部循环调用 Redis `BLPOP` 拉取用户创建的定时任务消息，并行执行（受 `_WORKER_MAX_CONCURRENCY` 限制），通过 HTTP 回调业务接口完成实际操作。

与调度器的关键差异：

- 触发源是 Redis 队列，而不是内部时钟。调度器主动唤醒，Worker 被动消费。
- 并发模型是线程，而不是 asyncio Task。这是因为 Worker 内部存在同步阻塞的 `BLPOP` 调用，放在异步事件循环里会阻塞其他协程。
- 停止机制是 `threading.Event`（`_stop_event`），而不是 `asyncio.Task.cancel()`。`stop_scheduled_tasks_worker()` 设置 `_stop_event`，Worker 在当前 `BLPOP` 超时后检测到信号，干净退出主循环。

受环境变量 `SCHEDULED_TASK_WORKER_ENABLED` 控制，默认为 `true`。在 `.env.local` 中设置为 `false` 可以在本地开发时跳过启动。

---

## lifespan 注册：并列而非依赖

`main.py` 的 `lifespan` 在 88–98 行按以下顺序注册四个组件：

```python
summary_scheduler = ConversationSummaryScheduler()
summary_scheduler.start()                    # 第 88-89 行：立即启动

news_crawler_scheduler = NewsCrawlerScheduler()  # 第 92 行：仅创建
tag_weight_scheduler = TagWeightScheduler()       # 第 95 行：仅创建

start_scheduled_tasks_worker()               # 第 98 行：启动队列 Worker
```

这四个组件之间没有启动顺序依赖。它们并列运行，各自管理自己的时钟或队列，互不感知对方是否已经就绪。注册顺序的唯一约束是：调度器需要在 `yield` 之前完成创建，以便在 `yield` 之后的优雅停机阶段能够拿到对象引用并调用 `stop()`。

这与 MCP bootstrap 形成对比——MCP 必须在 Runtime 创建之后、`proactive_exec_worker` 启动之前，有严格的先后关系。调度器矩阵没有这种依赖，这正是它们作为独立后台任务的优点：任何一个挂掉不会直接连累其他组件。

---

## 调度器与 RocketMQ Worker 的触发源差异

小懂进程里同时跑着两类异步消费链路，它们容易被混为一谈：

**调度器（时间触发）**：`ConversationSummaryScheduler`、`NewsCrawlerScheduler`、`TagWeightScheduler`，以及 `start_scheduled_tasks_worker`（严格来说是队列触发，但概念上归入这一类管理）——这些组件的运行时钟在进程内部。

**三条消费 Worker（2026-12-03 现行）**：`start_proactive_service_im_event_worker` 和 `start_rocketmq_usage_habit_worker` 订阅 RocketMQ。`start_proactive_exec_worker` 堵在 Redis List 上，不订 Topic。三条都还要 `PROACTIVE_SERVICE_ENABLED=true` 才启动，代码默认 `false`。把第三条也写成 RocketMQ 的段落，是更早的写法，以这张表为准。

上面「调度器」这一段里的 `ConversationSummaryScheduler`、`NewsCrawlerScheduler` 是 2026-06 的设计，类已经不在代码里。现行启动看文首表格。三条消费 Worker 排在 Runtime 和 MCP bootstrap 之后，因为主动执行要调用已经就绪的 `handle_message`。行号以当时的 `main.py` 为准，文件变过之后不要用行号对。

但进入 Runtime 之后，两类触发源的执行路径是完全一致的：`Runtime.handle_message` → Agent Loop → Plugin。触发源的差异只存在于 Runtime 入口之前，内核对此一无所知，这正是「内核与业务分离」的边界所在。

---

## 反向优雅停机

`lifespan` 在 `yield` 之后进入反向停机阶段，按与启动相反的顺序依次停止：

```python
summary_scheduler.stop()         # 第 182 行
news_crawler_scheduler.stop()    # 第 185 行
tag_weight_scheduler.stop()      # 第 186 行
```

`start_scheduled_tasks_worker` 对应的 `stop_scheduled_tasks_worker()` 亦在此阶段被调用，设置 `_stop_event`，Worker 线程在当前 `BLPOP` 超时（默认几秒）后感知到信号并退出。

三个基于 asyncio Task 的调度器在 `stop()` 中调用 `task.cancel()`，asyncio 在下一个 `await` 点（通常是 `asyncio.sleep`）注入 `CancelledError`。对于 `ConversationSummaryScheduler`，如果停机信号到来时正在执行 `run_in_executor` 的同步 ORM 批量操作，asyncio 的取消不会立即中断线程池里的同步代码——线程会跑完当前批次再退出。这是 Python asyncio 取消语义的固有限制，也是为什么批量操作要控制单次时长的原因之一。

---

## 三个真实张力

### 1. 多副本下的调度器抢占

小懂以多副本方式部署时，每个副本都会启动 `ConversationSummaryScheduler`，同一时间对同一批用户并行执行摘要压缩。当前代码没有 leader 选举或分布式锁机制，多副本情况下同一用户的摘要可能被重复写入。

实践上，运维侧通过将摘要调度器限定在单副本（或将调度器单独抽成一个 cron Job 容器）来规避这一问题。但这个规避方案依赖运维纪律，不是代码层面的保证。正确的解法是在 `_update_all_user_summaries_sync` 入口处引入基于 Redis 的分布式锁，持锁副本执行，其他副本跳过。这是当前架构的已知欠账。

### 2. 调度漂移与时区一致性

`ConversationSummaryScheduler` 计算「距下一个凌晨 3:00 的秒数」依赖服务器本地时间，这里使用了 `_tz_beijing`（Asia/Shanghai）显式转换，与第一章「时间走统一服务」的哲学对齐。如果容器宿主机的系统时区配置为 UTC，但代码层面强制用 pytz 转换，则不会出错。但如果某个副本的 Python 运行时时区与上海不一致（例如，错误地依赖了 `datetime.now()` 而不是 `datetime.now(tz=_tz_beijing)`），凌晨 3:00 的触发时间就会漂移到意料之外的时刻。

`TagWeightScheduler` 每 30 分钟触发，间隔固定，不依赖绝对时间，因此没有时区漂移问题，但存在累积漂移：每次执行耗时本身（比如 2 分钟）都会让下一个周期的实际触发时间推后，长期运行后触发点与整点逐渐错开。

### 3. 定时任务失败的重试与告警

`start_scheduled_tasks_worker` 在任务执行失败（HTTP 回调非 2xx）时，当前代码会记录日志并继续消费下一条，不做重试入队。这意味着用户创建的定时任务如果因下游服务抖动失败，就静默丢失了。

`TagWeightScheduler` 在异常时会 `sleep(TASK_RETRY_INTERVAL_SECONDS)` 后重试，这是比较安全的做法。`NewsCrawlerScheduler` 的异常处理是否足够健壮，需要结合 `bocha_api_call_count` / `fail_count` 的指标上报来判断；现有代码已有计数，但尚未接入告警通道。

这三个张力并不是架构缺陷的清单，而是小懂在快速迭代阶段有意接受的技术债——它们被看见、被记录，等待资源允许时偿还。

---

## 这一章想留下的一句话

> **创建与启动拆开，是调度器矩阵最小的设计决策，却包含了对「dev 环境不应复现生产副作用」这一原则最朴素的坚持。**

--- 

参见附录词典：[../附录/A-核心概念词典.md](/xiaodong-methodology/a-glossary/)

---

[目录](/xiaodong-methodology/) · 上一章：[第二十一章 — 长期记忆（memoryos）](/xiaodong-methodology/21-memoryos/) · 下一章：[附录 A — 核心概念词典](/xiaodong-methodology/a-glossary/)
