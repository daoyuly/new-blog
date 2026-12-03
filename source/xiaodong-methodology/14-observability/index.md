---
title: "第十四章 — 可观测性"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十三章 — 安全架构](/xiaodong-methodology/13-security/) · 下一章：[第十五章 — Prompt 工程](/xiaodong-methodology/15-prompt/)

# 第十四章 — 可观测性

Agent 和普通 Web 服务最大的区别之一，是它的"计算"大量发生在 LLM 内部，而 LLM 是一个黑盒。一次请求进来，Orchestrator 要做 intent 识别、Planner 要出 plan、Executor 要调 MCP 工具、history_manager 要做上下文压缩 —— 每一步都可能耗时数百毫秒到数秒。如果这条链路上某个环节悄悄变慢了，或者某次 Prompt 改版引入了 regression，靠用户投诉来发现就已经太晚了。

小懂选择把可观测性当作与业务功能同等重要的一等公民。具体实现是三层并列：OpenTelemetry 负责分布式 trace 与 metrics；Langfuse 负责 LLM 调用的 prompt / response / usage 细节；structlog 体系负责业务日志的结构化与可检索性。三层各司其职，又通过 `trace_id` / `run_id` 串联，使得任意一条用户请求都可以从任意一层反向定位到全链路。

---

## 一、OpenTelemetry：分布式 trace 与 metrics

OTel 初始化的入口是 `app/infra/otel.py` 的 `init_opentelemetry()` 函数，在 `main.py` 的 lifespan 最靠前的位置调用，早于所有被 instrument 的组件。

初始化完成后，代码依次调用四个自动埋点函数：

- `instrument_fastapi(app)` —— 为 FastAPI 每一条路由自动创建 Span，无需手动埋点；
- `instrument_sqlalchemy()` —— 覆盖所有 SQLAlchemy 的 ORM 查询，记录 SQL 文本与耗时；
- `instrument_requests()` —— 覆盖 `requests` 库的 HTTP 调用，追踪对外部服务的依赖；
- `instrument_redis()` —— 覆盖 Redis 命令，使缓存操作的耗时在 trace 中可见。

这四个函数都采用相同的防御模式：先检查 `_opentelemetry_enabled` 全局开关，失败则 `logger.error("[type=otel_instrument_failed]:...")` 并跳过，不允许 OTel 初始化失败影响主进程。

在 Exporter 层，代码优先使用 gRPC 协议（`OTLPGrpcSpanExporter`），在 gRPC 包不可用时自动降级到 `OTLPHttpSpanExporter`。所有 Exporter 都被 `SafeOTLPSpanExporter` 包裹：当 export 失败时，只 warning 级打日志（60 秒节流一次），返回 `SpanExportResult.SUCCESS`，确保导出侧的网络抖动不会向上冒泡影响请求。

OTel 同时支持 Langfuse 作为第二条 trace 暗道：若 `LANGFUSE_OTEL_ENABLED=true`，则 `langfuse_otlp_http_exporter_settings()` 返回 Langfuse 的 OTLP endpoint 和 Basic Auth 头，OTel 的 `TracerProvider` 会挂载第二个 `BatchSpanProcessor`，将 trace 同时推送给 Langfuse，实现 trace 与 LLM 观测的统一视图。

Kernel 层在 `app/kernel/observability/metrics.py` 提供 Prometheus 指标的延迟初始化：`record_step(capability, status, duration_s)` 记录每个能力的执行耗时，`record_circuit_state(capability, state)` 记录断路器状态变化，`record_mcp_call(server, tool, status, duration_s)` 追踪 MCP 工具调用的分布。这些 Histogram / Counter / Gauge 在进程内按需注册，分布式聚合由运维侧通过 Prometheus Pushgateway 完成。

**一个已知约束**：OTel 的采样策略默认为 ALWAYS_ON，关键路径（Orchestrator → Planner → Executor）不能误配到 `TraceIdRatioBased` 采样率过低，否则低频但高价值的 trace 会被丢弃，复盘时找不到目标请求。

---

## 二、Langfuse：LLM 调用的完整观测

OTel 能告诉你"这一段耗时多久"，但无法回答"Prompt 输入了什么、模型输出了什么、花了多少 token"。这正是 Langfuse 要解决的问题。

`app/infra/langfuse.py` 提供两种上报路径：

**路径一：LangChain CallbackHandler 自动采集。**`get_langfuse_callback_handler()` 返回一个 `_PIIMaskCallbackHandler` 实例，它是 `langfuse.langchain.CallbackHandler` 的包装类，在 `on_llm_start`、`on_chat_model_start`、`on_llm_end` 三个回调中，先用 `PIIOutputRedactionRule._pii_rule` 对 prompt 和 response 做脱敏，再调用父类上报。这是小懂 PII 红线 #2 的核心落地点——"应用日志 / 可观测 trace 不得出现 L1 原文"。脱敏逻辑内部出现任何异常都会被 `except Exception` 兜住 fallback 到父类原行为，防止观测链故障阻塞 LLM 调用。

**路径二：手动上报点。**`create_trace(name, user_id, run_id, ...)` 创建一条 Langfuse Trace，`langfuse_generation_observation(trace_id, name, model, prompt, response, usage, ...)` 在 trace 下挂载一条 Generation，用于记录非 LangChain 链路（如直接调用 OpenAI SDK 的场景）的 LLM 调用详情。手动上报点同样经过 `_pii_rule.redact` 脱敏。

Token 用量的精确统计由 `app/kernel/observability/token_accumulator.py` 的 `TokenAccumulator` 负责。它在 `OrchestratorAgent.run_task()` 开始时通过 `create_run()` 创建运行上下文，每次 LLM 调用结束时调用 `add(LLMUsage)` 累加 `prompt_tokens`、`completion_tokens`、`cached_tokens`、`estimated_cost`；`run_task()` 结束时 `finalize()` 取出 `RunTokenSummary` 并通过 `persist_token_summary_to_db()` 写入 `message_v2` 表，字段包括 `total_tokens`、`estimated_cost`、`llm_call_count`、`model_usage`（JSON，按模型维度分组）。这份数据既是成本核算的依据，也是 Prompt 改版前后 token 消耗对比的数据基础。

**一个已知约束**：Langfuse `_langfuse_client.flush()` 在 lifespan shutdown 阶段的 `flush_langfuse()` 中调用。大流量下每次请求完成即有 generation 进队列，如果进程在高压时被强杀（`SIGKILL`），队列里未 flush 的数据会丢失。当前策略是在 lifespan 的优雅停机阶段优先 flush，并在 `NotifyHandler` 的 WARNING/ERROR 路径也会触发一次近实时写入，但这仍不是 zero-loss 保证。

---

## 三、structlog 体系：业务日志的结构化与可检索性

进程启动时，`app/infra/logger.py` 的 `setup_logging(log_dir)` 是第一个被调用的初始化函数，早于 OTel、早于 Langfuse。它配置了三条输出路径：

- `logs/app.log`（`RotatingFileHandler`，10MB × 20 轮转）：INFO 及以上全量记录；
- `logs/error.log`（10MB × 10 轮转）：ERROR 及以上单独落盘，运维告警时快速定位；
- `StreamHandler`：控制台输出，与文件格式完全一致。

日志格式固定为：

```
%(asctime)s [%(levelname)s] [trace_id=%(trace_id)s] [%(name)s] %(message)s
```

其中 `trace_id` 由 `TraceIdFilter`（`app/infra/trace_context.py`）自动注入——每条请求进入时将 OTel span 的 trace_id 写入线程 / asyncio context，日志输出时无需业务代码手动传递，自然带上了跨 OTel 和日志的关联键。

所有 `logger.error` 必须遵循项目 `log-standard` 技能约定的三段式：

```python
logger.error("[type=关键词]:模块.操作.结果 上下文字段=值", ..., exc_info=True)
```

关键词是小写下划线、不超过 30 字符的分类标识，例如 `[type=otel_instrument_failed]`、`[type=langfuse_init_failed]`、`[type=mcp_connect_failed]`。这个前缀使 Kibana / grep 可以精确按错误分类聚合，而不是靠模糊字符串匹配。`log-standard` 技能（`.claude/skills/log-standard/`）提供扫描和自动修复能力，在 code review 阶段作为质检门控运行。

性能埋点有专属标签。`app/kernel/observability/perf_trace.py` 的 `log_perf(stage, run_id, duration_ms, **fields)` 统一用 `[perf]` 标签写结构化日志：

```
[perf] stage=planner.intent run_id=xxx duration_ms=312
```

缓存层在 `emit_cache_event(namespace, state, run_id, duration_ms)` 中同时写 `[cache_event]` 日志并调用 `log_perf`，将缓存命中 / 未命中 / bypass 都纳入 perf 时间线。这使得任意一次请求的全阶段耗时，可以仅凭 `run_id` 从 `logs/app.log` 过滤重建。

---

## 四、运维告警：NotifyHandler 与钉钉

`logger.py` 中的 `NotifyHandler` 以 `ERROR` 级别挂载到 root logger，任何 `logger.error(...)` 调用都会触发 `notify_error(title, exc, detail, kind="logger")` 异步入队，最终推送到运维钉钉群。这是第十三章讲的 `notify_channel` 的自动触发路径——无需业务代码手动调用，日志本身就是告警源。

`NotifyHandler` 有两条防止递归的护栏：

1. `_SKIP_PREFIXES` 列表跳过 `app.infra.error_notify` 和 `app.plugins.notification_channel` 自身的 logger，防止通知链内部的 error 再次触发通知，形成无限递归；
2. 所有 `emit` 内部异常被 `except Exception: pass` 静默吞掉，通知失败不影响主链路。

此外，`app/kernel/observability/architect_v24_alerts.py` 提供细粒度的架构验证告警：`record_failure(key)` / `record_success(key)` 按 key 统计 5 分钟窗口内的错误率，超过阈值触发钉钉，且同 key 1 小时内最多告警 3 次，避免告警风暴。告警模式通过 `ALERT_ARCHITECT_V24_MODE` 环境变量控制（`off` / `log_only` / `on`），灰度上线新路径时可先设为 `log_only` 只记录不通知。

---

## 五、perf-analyze 与 case-driven-perf-postmortem：从日志反向复盘

可观测性的终极价值，在于能快速回答"这条请求慢在哪里"和"这条请求为什么走错了路径"。

`perf-analyze` 技能（`.claude/skills/perf-analyze/`）面向批量分析：读取 `logs/app.log`，按 `trace_id` / `run_id` 切分所有日志行，提取各阶段的 `[perf]` 时间戳，计算相邻 checkpoint 差值，标出 > 500ms 的热段，最终生成按瓶颈类型分类的性能报告写入 `docs/架构设计2.5/架构设计2.5-性能报告/`。关键 checkpoint 依次为：收到请求 → planner intent → planner plan → executor 启动 → MCP 工具调用 → 首 token → 完成。这条时间线上任何一段异常拉长都会在报告中被单独点出并附上已知解法（如：intent 热段 → 检查 query rewriter 是否绕过缓存；MCP 热段 → 检查工具发现是否触发冷启动）。

`case-driven-perf-postmortem` 技能（`.claude/skills/case-driven-perf-postmortem/`）面向单条请求的精准复盘：用户带着一句具体的 query 来反馈"这条慢了"或"这条走错路径了"，技能从 `logs/app.log` 定位对应的 `run_id`（用 query 中最独特的中文片段做精确 grep，不用整句，整句在结构化日志中常被字段切分），提取该 run_id 下全部阶段时间戳，构造纯文本耗时表，然后核对"应该走的路径"与"实际走的路径"是否吻合，找出路由错配点，最终给出 5 秒 SLO 内的修复方案。这个技能不写报告文件，直接产出结论——因为单 case 复盘要的是速度，不是文档。

---

## 六、session-log 与 wiki/debugging：人类可读的事故沉淀

自动化的 trace 和日志回答的是"发生了什么"，但一次重大事故还需要回答"为什么会这样"和"下次怎么防"。小懂的规范是：每次影响生产的重大事故，在 `wiki/` 目录下落一篇 session-log，记录事故的触发场景、根因定位过程、临时缓解手段、根本修复方案，以及这次事故对架构或规范的影响。

`wiki/` 目录静态挂载在 FastAPI 的 `/wiki` 路径下，按主题分目录（`architecture/`、`debugging/`、`session-log/` 等）。`wiki/debugging/` 下的文档是对高频问题的"事后诸葛亮"沉淀：一个问题如果在 3 次以上复盘中被独立发现，就值得在这里写一篇，让下一个遇到相同现象的人不需要重走完整的复盘流程。

session-log 的价值不在于格式，而在于"写给未来的自己"这个动机——当三个月后同样的症状再次出现，一篇结构清晰的事故记录会让定位时间从数小时压缩到数分钟。

---

## 七、PII 在可观测链路中的边界

三层观测体系共用同一条 PII 红线：**可观测 trace 和日志中不得出现用户原始输入的 L1 原文**。

具体落地：Langfuse 的 `_PIIMaskCallbackHandler` 在 `on_llm_start` / `on_llm_end` 中对 prompt 和 completion 做脱敏；`create_trace` / `langfuse_generation_observation` 的手动上报点先过 `_pii_rule.redact`；`app/kernel/observability/trajectory_persistence.py` 中的轨迹落库走 `PIIOutputRedactionRule`（PII C-2）。业务日志层由 `log-standard` 技能的 code review 门控保证，`user_correction_text` 等必然含用户原文的字段通过 `_hash_correction()` 仅落 SHA256 摘要前 16 hex 字符，不落原文。

这条红线的工程含义是：可观测性和隐私保护不是对立的，而是要在每个上报点做显式脱敏，让观测数据对运维可读、对用户无害。

---

## 这一章想留下的一句话

> **可观测性不是「加几行日志」，而是从 trace_id 到 Langfuse generation 到 run_id 级耗时表，让任意一次请求在生产中的全部行为都可以被事后重建。**

![一次请求的观测链路](/xiaodong-methodology/figures/14-observability.svg)


接下来进入 [第十五章 — Prompt 工程](/xiaodong-methodology/15-prompt/)，看小懂如何把 Prompt 当作"分层代码"来管理。

---

[目录](/xiaodong-methodology/) · 上一章：[第十三章 — 安全架构](/xiaodong-methodology/13-security/) · 下一章：[第十五章 — Prompt 工程](/xiaodong-methodology/15-prompt/)
