---
title: "附录 C — 文档代码差异清单"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[附录 B — 架构决策清单](/xiaodong-methodology/b-decisions/)

# 附录 C — 文档代码差异清单

**上一份快照**：2026-07-17。**本轮校正**：2026-10-12，对照 `app/composition.py`、`app/kernel/flags.py`、`main.py` 与 memoryos / thinking_pipeline 实现，改了方法论正文。

![差异清单的时间线](/xiaodong-methodology/figures/c-diff.svg)


发现新差异请追加，不要覆盖下面的时间线。正文与代码再不一致时，以代码为准。

---

## 2026-07-17 条目的处置

### §1 认知记忆引擎

当时：第 21 章仍按 `app/plugins/memory/cognitive/` 来写，并称 77 个 py 文件还在、`composition.py` 固定 `cognitive_engine=None`。

已消解（2026-10-12）：第 21 章改写为 memoryos 单引擎。cognitive 源码已不在该目录。`cognitive_engine=None` 这行也不再是现状。

### §2 RedisForum / D-23

当时已在第 7 章和附录 B 标为撤回。2026-10-12 复核：`bootstrap.py` 仍固定 `InMemoryForum()`。`redis_forum.py` 还在仓库里，未挂进运行链路。本条保持撤回，没有复活。

### §3 内核反向 import

当时 44 行。2026-10-12 非测试代码为 **60** 行，最多的是 `orchestrator_agent/context.py`、`history_manager.py`、`default_skills.py`。第一章和第二章已改口，不再写「被破坏的次数为零」。**代码债务还在。**

### §4 「25+ / 34 / 15 / 13」

已消解（2026-10-12）：正文改为 40 个模块目录、17 个 `plugin.py`、`_CAPABILITY_META` 11 个键。其中 `page_perception` 只有元数据，`register_all_plugins` 没有同名 plugin。旧的 13 键（含 `health_consulting` / `media_creation` / `meeting` / `scheduled_task`）已不在元数据里；新增 `time`、`im_chat`。媒体生成写在 `general` 的 actions 上。SkillRouter 的 `media_creation` 守卫在能力未注册时不生效。

### §5 第五章开关默认值

已消解（2026-10-12）：正文改为代码 getenv / `flags.py` 的默认值。`HISTORY_LONG_TURN_SUMMARY_MODE=on`，`CONTEXT_COMPACT_ENABLED=true`，`BUDGET_ALLOCATOR_ENABLED=true`，`RECALL_BUCKETS_CONSUME_MODE=full`，`CONTEXT_PREFIX_STABLE_MODE=full`。`budget.py` 与 `long_turn_clip.py` 的文件头注释仍可能写 off，读代码时以 getenv 为准。

`CACHE_QR_ENABLED` 不再是「默认 true 的活缓存」：Query Rewriter 缓存已于 2026-07-22 下线。

### §6 第十一章自进化档位

2026-07-17 已在第 11 章加档位表。**2026-10-12 没有逐项重读那 8 个 flag。** 读第 11 章时仍以表内 `current_mode` 对照 `flags.py`，不要把「文件还在」当成「默认开着」。

### §7 W2B 缓存默认值

已消解（2026-10-12）：不是「默认 true」和「默认 off」之争。W2B-1 / W2B-2 已下线。附录 B ADR-11 状态已改，并新增 ADR-17。`plan_cache_hit` 恒 `false`。

### §8 质量债务基线

`datetime.now()`：2026-10-12 在 `app/` 非测试代码命中为 0（当时是 5）。哲学四已改。

`except Exception` 与 `asyncio.create_task` 的数量级治理，本轮没有重数，也没有单独开章。第十六章补了四条门控（反例、语言活交给模型、Falsifier、在途过程数据），不代替这两项计数。

---

## 2026-10-12 新识别、正文已改但仍要记住的事实

| 项 | 事实 |
|---|---|
| 思考管线 | 意图外层是 `run_race_on` 四路赛跑。`MUSCLE_MEMORY_ENABLED` 默认 `false`。`SLOW_TASK_SPECULATIVE_MODE` 默认 `on` |
| 长期记忆 | 规划前注入，超时 `MEMORY_CONTEXT_BOUND_MS` 默认 1500ms。`write` 的 accepted 不是落库成功 |
| 主动服务 | `PROACTIVE_SERVICE_ENABLED` 默认 `false`，三条 Worker 不启动 |
| 调度器 | `ConversationSummaryScheduler`、`NewsCrawlerScheduler` 类已不在。`TagWeightScheduler` 只创建不 start。第 22 章后文仍保留当时设计，文首表格才是现行启动 |
| 上下文 | `TOPIC_AUTHORITY_LOCK` 与 `IDENTITY_MEMORY_PARTITION` 默认 `on`。`CONTEXT_PLANE_MODE` 默认 `shadow` |

---

## 本轮没有逐行重审的章节

第七至十章、第十三至十五章、第十八至二十章、第十一章档位表、附录 B 第三节的 2.6 遗留位。这些章节里若还有类名和默认值，先 grep 再信。

---

## 2026-12-02 第五章补记

新增「上下文投影与话题锁定」，对照的是当天的 `context_projection.py`、`topic_state_controller.py`、`turn_frame.py`、`plane/mode.py`、`flags.py`，以及闲聊 `respond.py` 里交接指令的接法。

和 2026-09-11 任务记录的差别要留在这里，避免按旧方案改回去：

- 话题锁打开后，不再用 `active_topic` 覆盖近轮，也不再清空 summary / gap。`topic_lock_casual_history_sections`、`consume_topic_lock_history`、`topic_lock_minimal_transcript` 都把已有历史原样交回。
- Turn Frame 的话题权威是本轮原话或任务句，不是持久化主题。
- `CONTEXT_PLANE_MODE` 仍是 `shadow`。旁路 diff 不是读出口已经切过去。

第五章前面的压缩、预算、召回、改写各节，这次没有重审。

---

## 2026-12-03 读者七问的校正

对照当天代码改了正文。旧段落不再当作现行事实。

| 问 | 代码事实 |
|---|---|
| Forum 与 SSE | `bootstrap.py` 固定 `InMemoryForum()`。SSE 是同进程 `subscribe_run` → `asyncio.Queue`。`redis_forum.py` 未挂载。独立扩缩容的前提（跨进程日志已挂上，且 handler 按游标读）不成立 |
| 三条 Worker | IM Event、Usage Habit 是 RocketMQ。主动执行是 Redis List `BLPOP`。三者都要 `PROACTIVE_SERVICE_ENABLED=true`，默认 `false` |
| Planner | 默认 `THINKING_PIPELINE_RACE_MODE=on` 的四路赛跑。`off` 才退回 fast→slow 串行 |
| SkillRouter | 无 tag 层。缺 `general` 时保留原 capability，不取首个已注册能力。置信度 0.3 会被 Orchestrator 以 `< 0.5` 跳过派发。媒体改写还要求 `media_creation` 已注册 |
| SSE 重连 | 帧序号是连接内计数，不是 `post.seq`。不读 `Last-Event-ID`。另一进程不能续上。轨迹表是步骤记录 |
| 主动执行崩溃 | `BLPOP` 之后、`mark_running` 之前崩溃：payload 已出队，行仍是 `PENDING`。没有扫描重入队。`ReliableTaskQueue` 没接到这条链路。口袋加工会构造它，但那个 Worker 默认不启 |
| 主动反馈 | 只开主动服务开关不会让拒绝立刻减少同类提醒。`CORRECTION_MEMORY_MODE` 默认 `off`。`bandit_mode()` 固定 `off`。机会层疲劳在独立的 proactive-service，不由这个开关打开 |

第 18 章、第 20 章此前写在「没有逐行重审」里。上面这几条已经按代码改过。同日在第 3、4、6、7、18、20、22 章补了现状流程图和时序图：SSE 同进程、赛跑入口、SkillRouter、拒绝不降权、主动执行崩溃窗口、三条 Worker 的启动条件。图描述的是已落地行为，不是拟议方案。其余没点名的段落仍以 grep 为准。

---

## 维护约定

1. 新差异追加在末尾，保留识别日期。
2. 正文改掉之后，在对应条目加「已消解」和日期，不删原委。
3. 数字（目录数、import 行数、flag 默认值）以当次 grep 为准，过期就改，不要沿用上一次的 44 / 34 / 13。

---

[目录](/xiaodong-methodology/) · 上一章：[附录 B — 架构决策清单](/xiaodong-methodology/b-decisions/)
