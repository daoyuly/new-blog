---
title: "第五章 — 上下文与记忆"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第四章 — 工具系统](/xiaodong-methodology/04-tools/) · 下一章：[第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/)

# 第五章 — 上下文与记忆

> Agent 的记忆分两层。这次请求和当前会话放在 `app/kernel/context/`。跨会话的偏好和事实放在 memoryos（`app/plugins/memory/`），2026-07-17 起这是唯一长期记忆引擎。本章讲上下文层怎么拼 prompt；memoryos 的契约见 [第二十一章](/xiaodong-methodology/21-memoryos/)。

开关的现行默认值（2026-10-12，以 `os.environ.get` / `flags.py` 为准，文件头注释若写 off 以代码默认值为准）：

| 开关 | 代码默认 |
|---|---|
| `HISTORY_LONG_TURN_SUMMARY_MODE` | `on` |
| `CONTEXT_COMPACT_ENABLED` | `true` |
| `BUDGET_ALLOCATOR_ENABLED` | `true` |
| `RECALL_BUCKETS_CONSUME_MODE` | `full` |
| `CONTEXT_PREFIX_STABLE_MODE` | `full` |
| `CONTEXT_PLANE_MODE` | `shadow` |
| `TOPIC_AUTHORITY_LOCK` | `on` |
| `IDENTITY_MEMORY_PARTITION` | `on` |

---

## 为什么上下文管理是一个工程问题

每次 Agent 调用 LLM，都要回答同一个问题：**这次该往 prompt 里塞什么？**

问题听起来简单，但现实是残酷的。一个真实用户的对话历史里有：文字、图片、上传的 PDF、上次遗留的待澄清、来自 IM 的转发消息、从 Milvus 召回的长期记忆片段、用户画像、系统时间、POI 坐标……全塞进去，上下文窗口爆炸，首 token 延迟拉到 10 秒以上；但不塞，Agent 就"不记得"刚才说过什么。

小懂的 `app/kernel/context/` 是被这个张力逼出来的。每一个文件，都对应着一次"差点把上下文打爆"的具体事故。

---

## 上下文构建器：ContextBuilder

入口是 `app/kernel/context/builder.py` 中的 `ContextBuilder` 类。

它的核心设计是**分层注册、优先级裁剪、可观测输出**。每一个信息来源（系统 prelude、用户画像、历史摘要、召回片段、当前输入）都以一个独立的 `ContextLayer` 对象注册进来，每个 layer 带有 `priority`、`role`、`cacheable` 与 `cache_layer` 四个属性。`build()` 方法执行时，先按 `(cache_layer 排序, priority, name)` 对所有 layer 排序，再逐层估算 token 并与 `token_budget` 比较：

- `priority <= 2`（高优先级）的 layer 超出预算时，尾截内容强制保留；
- `priority > 2` 的 layer 超出预算时，整体丢弃，layer 名称进入 `truncated_layers`。

最终 `build()` 返回 `ContextWindow`，里面有 `messages`、`total_tokens`、`truncated_layers` 与 `cache_breakpoint_idx`。`cache_breakpoint_idx` 记录了最后一个 cacheable system message 在 merged messages 里的索引 —— 这是 prompt cache 的关键锚点（详见后文 prefix_stable 一节）。

相邻同角色的消息会经 `_merge_adjacent` 合并，避免 OpenAI/Anthropic API 对连续同角色 message 的限制。token 计数优先使用 tiktoken（误差 <5%），降级到 CJK-aware 启发式估算（中文 1 字 ≈ 0.67 token，ASCII 4 字符 ≈ 1 token）。

---

## 工作记忆：WorkingMemory

`app/kernel/context/working_memory.py` 的 `WorkingMemory` 是单次 `run_task` 生命周期内的短期暂存区。

`Orchestrator.run_task()` 开始时创建，会话结束时通过 `drain_for_consolidation()` 取出全部条目，异步整合入长期记忆。`WorkingMemoryEntry` 有 `key / category / content / confidence / source_step_id` 五个字段，`category` 取值为 `entity | intent | fact | context`。

`WorkingMemory` 还承担**话题追踪**：`set_topic()` / `get_topic_history()` 记录有序话题列表，用于检测"用户中途绕开后回溯"的场景，辅助 Planner 决定是否重新拉取相关上下文。

`to_context_text()` 方法导出为可注入 LLM 的文本块，格式是 `[当前会话记忆]` 打头的条目列表。`WorkingMemory` 仅在单个 asyncio 协程内持有，无需加锁。

---

## 历史管理：ConversationHistoryManager

`app/kernel/context/history_manager.py` 的 `ConversationHistoryManager` 是所有 Agent 短期记忆的基础设施，由 `MemoryAgent` 在响应 `CONTEXT_REQUEST` 事件时调用。

核心策略是**阈值分叉**：

```
总轮次 ≤ COMPRESS_THRESHOLD（默认 10）：原文直接返回
总轮次 > COMPRESS_THRESHOLD：三级压缩
```

三级压缩的具体步骤是：

1. **滑动窗口**：保留最近 `KEEP_RECENT`（默认 6）轮原文；
2. **LLM 摘要**：中间部分用 `qwen-flash` 轻量模型压缩为按话题分组的摘要，带 `[对话摘要]` 前缀；
3. **更早的轮次不再在这里写进 cognitive**。跨会话写入走 memoryos ingest，失败不阻塞本轮。本章不把历史压缩和长期记忆写成同一次调用。

摘要部分实现了 **count-aware 缓存**（`_SummaryCache`）：缓存 key 是 conversation_id 或 user_id，value 记录生成时的消息数。查询时按 `diff` 判断：diff ≤ 5 直接复用，5 < diff ≤ 30 做增量摘要（`_do_incremental_summary`），diff > 30 或无缓存则全量摘要。这条策略在长对话场景下减少了大量无效 LLM 调用。

`_format_messages()` 在将 DB 行转为 `[{role, content}]` 格式时，会通过 `history_attachment_inject.build_injection_block()` 把附件文本追加到 user 消息末尾，同时识别 `query_file_urls` 字段，在历史里注入 `[用户上传了文档: xxx]` 提示。这是多模态附件在历史里"复活"的机制 —— 附件原始数据可能已经从上下文里移除，但历史记录里的名称提示让 LLM 在后续轮次仍能感知到那份文件的存在。

为消除同一请求内 Planner supplement（最近 10 轮）和 MemoryAgent（完整历史）对同一用户的重复 DB 查询，模块内置了 `_RawMessageCache`，15 秒 TTL，会话级 key 隔离。

`format_recent_turns_for_planner()` 是 Planner 专用的精简入口：拉最近 N 轮，折叠相邻重复 query，每条助手回复截断到 200 字，不经 LLM 摘要，延迟可控。

---

## 单轮裁剪：long_turn_clip

`app/kernel/context/long_turn_clip.py` 处理的是另一个维度的问题：单条消息过长。

当对话历史里某条 user 消息超过 2000 字符，或某条 assistant 回复超过 1200 字符（操作回复含「已创建/已删除/日程」等关键词时放宽到 2000 字符），`clip_message_content()` 会用 `head[:400] + …[clip:N chars]… + tail[-200:]` 的格式替换原内容。

这个策略的存在意义是：不去压缩整段历史，而是在每一条过长消息内部做"头尾保留，中间标记省略"。这样 LLM 仍能感知到消息的开头意图和结尾结论，同时不因一条异常长的历史消息把整个 token 预算打穿。

开关是 `HISTORY_LONG_TURN_SUMMARY_MODE`，`long_turn_clip.py` 的 `os.environ.get` 默认是 `on`（同文件上方注释仍写 off，以 getenv 为准）。`off` 时 `clip_messages()` 原样返回。

---

## 压缩策略：compression / compact

`app/kernel/context/compression.py` 提供两种策略，都实现了 `CompressionStrategy` 抽象基类：

- `SlidingWindowStrategy`：保留最近 N 轮，system 消息始终保留。适合轻量 Agent（Monitor、简单查询）。
- `ConsolidationStrategy`：旧对话摘要为精炼文本，保留最近 K 轮原文。适合重交互 Agent（Orchestrator、Planner）。

`ConsolidationStrategy` 里有一个细节值得记录：**操作回复豁免机制**（`COMPRESSION_OPERATION_EXEMPT_MODE`）。命中「已创建/已删除/已修改」等完成态动词的 assistant 消息，在 `on` 模式下会从摘要输入里剔出、原文插入 summary 与 recent 之间。原因是这类消息承载着"执行锚点" —— 「已创建了周五下午三点的会议」这句话一旦被摘要模型吞掉改写，Agent 在后续轮次会对自己的执行结果产生幻觉。同时，压缩前会经过 `compression_pii_cleaner.clean_messages_batch()` 清洗 PII，确保摘要内容不携带敏感信息落盘。

`app/kernel/context/compact.py` 是显式压缩入口。它复用 `ConsolidationStrategy`，产出 `CompactResult`。`CONTEXT_COMPACT_ENABLED` 的 getenv 默认是 `true`；置 `false` 是回滚通道。

---

## Token 预算：token_counter + BudgetAllocator

`app/kernel/context/token_counter.py` 提供 `estimate_tokens()` 和 `trim_to_token_budget()`。前者 CJK-aware，后者用二分法按同一 counter 反推前缀位置 —— 字符级 ratio 截断对中英混排不准，二分是唯一可靠的方式。

`app/kernel/context/budget.py` 的 `BudgetAllocator` 是更精细的按意图配比机制。它维护了一张 `INTENT_CONTEXT_PROFILE_WEIGHTS` 权重表，定义了六种 profile（`nav / chitchat / data_op / consult / compound / executor_step`）对应五个分区（`transcript / memory / plan_history / env / query_ref`）的 token 占比上限。`intent_to_profile()` 将 Planner 产出的 intent 映射到 profile，`BudgetAllocator.fit()` 按分区预算截断注入内容并在尾部追加 `[truncated:N tokens]` 标记。

这张权重表回答的是：同样的 token 预算，导航、闲聊、咨询不该吃同一份历史和记忆。`BUDGET_ALLOCATOR_ENABLED` 的 getenv 默认是 `true`（`budget.py` 文件头注释仍写默认 false，以 getenv 为准）。置 `false` 回到截断语义。

---

## 多路召回：recall_buckets

`app/kernel/context/recall_buckets.py` 处理召回内容的**消费侧桶选择**。桶来自 memoryos 召回之后的整理，不再来自 cognitive 的 12 种 MemoryType。不同意图 profile 吃的桶不同：

```
nav          → {} 空集（不注入）
data_op      → {preference, fact}
consult      → {preference, episodic, summary}
chitchat     → {preference, episodic, fact}
compound     → {preference, episodic, fact}
executor_step → {preference}
```

`select_buckets()` 按 profile 过滤桶并记 `memory_inject` 埋点。`RECALL_BUCKETS_CONSUME_MODE` 有 `off / shadow / canary / full` 四档，getenv 默认 `full`。召回进 prompt 之前还有一层应用侧选取：`app/plugins/memory/recall_select.py` 拒污、按本轮任务打分、`top_k=3`（`MEMORY_RECALL_SELECT_MODE` 默认 `on`）。「和 query 向量像」不等于「这轮用得上」。

---

## 检索前改写：query_rewriter

`app/kernel/context/query_rewriter.py` 的 `rewrite_query()` 在 Planner 收到用户输入之前触发。

触发条件是：输入 ≤ 40 字且有对话历史且不是轻互动 query（你好/谢谢/晚安等）。满足条件时，用 `qwen-flash` 在 5 秒超时内将短/模糊输入改写为自包含查询。改写失败时降级返回原始输入。

改写结果有三道防御：
1. 含换行或长度超原文 3 倍 → 判定 LLM 把历史回答注入了改写，回退原文；
2. 含 `Done: / NAVIGATE: / open_page` 等系统内部术语 → 回退；
3. 引入了「日程/日历/行程/计划」而原文不含 → 判定语义注入了日程偏见，回退。

改写结果还会经过一步 Python 确定性处理：`resolve_relative_dates()` 把「下周三」「后天」换成带具体日期的标注。相对日期交给模型推，会漂；交给 `time_service`，是确定的。

Query Rewriter 的 Redis 缓存（原 `CACHE_QR_ENABLED` / `query_rewriter_cache.py`）已于 2026-07-22 与 Planner 缓存一起下线，不再有这条短路。

---

## Prefix Stable 与 Prompt Cache

`app/kernel/context/prefix_stable.py` 和 `app/kernel/context/stable_serialize.py` 是相辅相成的两个组件，服务于 Anthropic prompt cache（`cache_control: ephemeral`）。

问题的本质是：如果 prompt 的前缀每次有微小差异，模型 cache 就永远 miss，计费和延迟都白白损失一轮。导致差异的原因有两类：一是 messages 拼接顺序不稳定，二是 prompt 里的 JSON 序列化结果因 Python dict 插入序漂移而不一致。

`stable_serialize.py` 的 `stable_dumps()` 用 `sort_keys=True` 保证字典序，`separators=(",", ":")` 紧凑无空格，`ensure_ascii=False` 中文不转义。所有拼进 prompt 的 dict/list 必须走这个函数，不能直接用 `json.dumps()`。

`prefix_stable.py` 的 `assemble_planner_messages()` 用 `ContextBuilder` 把 planner 的 intent / plan 路径按稳定前缀到动态尾部组装，`cache_breakpoint_idx` 对准最后一个可缓存的 system message。`CONTEXT_PREFIX_STABLE_MODE` 的名称和默认值只定义在 `flags.py`，默认 `full`。非法值在运行时回退 `off`。

同目录还有两件已经接上的上下文约束，不要和 prefix cache 混成一件事：`CONTEXT_PLANE_MODE` 默认 `shadow`（投影层旁路对比，默认不改读出口）；`TOPIC_AUTHORITY_LOCK` 默认 `on`（上一句消费话题，挡住 fast intent 把话题带跑）；`IDENTITY_MEMORY_PARTITION` 默认 `on`（「我是谁」只读已提交画像，不用近因召回编身份）。

---

## 三个真实张力

回顾整个 `app/kernel/context/` 目录，可以识别出三个贯穿所有组件设计的结构性张力。

**一：信息全要进 vs token 上限。** 解决方案是分层注册 + 优先级裁剪（`ContextBuilder`）+ intent 感知的分区配比（`BudgetAllocator`）。高优先级层被截断而非丢弃，低优先级层超出预算直接整体跳过并记录 `truncated_layers`，让上层可观测地知道哪些信息没有进入这次 LLM 调用。

**二：首 token 延迟 vs 召回完整。** 多处跳过守卫减少了不必要的 Milvus 查询：轻互动 query 跳过（`is_light_interaction_query`）、env_data 已就绪跳过（`env_data_satisfies_query`）、短 query + 足够对话历史跳过、纯知识问句跳过（`_is_pure_knowledge_question`）、fast_router 探针命中跳过。这些守卫的存在不是因为召回不重要，而是因为**对于特定输入类型，召回内容和回答质量之间的相关性实测接近于零**，花 2-4 秒召回的是噪声。

**三：多模态附件如何在历史里复活。** 附件原始二进制不可能反复注入历史，但用户后续轮次可能要求"总结刚才那个 PDF"。`history_manager._format_messages()` 通过 `query_file_urls` 注入 `[用户上传了文档: xxx]` 标记，`history_attachment_inject.build_injection_block()` 处理 `attachment_text` 字段，让 LLM 在历史里能感知附件的存在，即使附件内容本身已不在窗口里。

---

## 与长期记忆层的边界

`app/kernel/context/` 管的是**这一次请求和当前会话**：历史、压缩、预算、改写、前缀稳定。

memoryos 管的是**跨会话**召回和写入。读路径在 Orchestrator：记忆先跑，预算内把 `recalled_memories` / `recalled_buckets` / `preferences` 塞进规划上下文，超时则规划不带长期记忆。写路径是 memoryos 的 `write`（ingest 受理，不表示已经落稳）。中间没有 `_fuse_to_memory()`，也没有 cognitive 的 `MemoryManager.emit()`。

两层不要混：上下文层可以丢；长期记忆层失败必须降级成空召回，不能把主对话打挂。契约和降级见 [第二十一章](/xiaodong-methodology/21-memoryos/)。

---

## 这一章想留下的一句话

> **上下文管理不是"把所有信息都塞进去"，也不是"按 token 数截断"，而是"在每次 LLM 调用前，证明这次要注入的每一段信息，对这个 intent、这个 profile、这个请求类型，是值得花 token 的"。**

接下来，请翻到 [第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/)。

---

[目录](/xiaodong-methodology/) · 上一章：[第四章 — 工具系统](/xiaodong-methodology/04-tools/) · 下一章：[第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/)
