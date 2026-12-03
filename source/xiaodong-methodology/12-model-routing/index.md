---
title: "第十二章 — 模型路由"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/) · 下一章：[第十三章 — 安全架构](/xiaodong-methodology/13-security/)

# 第十二章 — 模型路由

> 多供应商不是可选项，是现实。每家模型的协议差异、定价差异、内容审核差异，迟早都会在生产环境里逐一兑现。

![模型调用收口到 kernel/llm](/xiaodong-methodology/figures/12-model.svg)


---

## 多供应商现实

小懂在线上同时接入了阿里云 DashScope（Qwen 系列）、DeepSeek、智谱 GLM、豆包（Doubao）等多家供应商。它们在 API 协议层面并不完全一致：DashScope 兼容 OpenAI 格式但在内容审核触发时返回 `data_inspection_failed` 错误码，而 OpenAI 系供应商则通过 `ContentPolicyViolationError` 异常类型传递；流式响应的 chunk 格式各家也有细节出入；token 计数字段的命名在部分供应商的响应体里存在偏差。

这些差异如果交给业务代码各自处理，代价是灾难性的。小懂的解法是将所有 LLM 调用统一收口到 `app/kernel/llm/` 层，由这一层负责吸收协议差异、路由决策、成本记账和降级。业务模块只感知语义化的模型别名，不感知供应商。

---

## Provider 路由：ProviderRegistry

路由的核心是 `app/kernel/llm/provider.py` 中的 `ProviderRegistry`。它是一个进程内单例，通过 `ProviderRegistry.instance()` 获取，首次调用时从 Nacos 注入的环境变量自动加载配置。

配置结构如下：

- `LLM_API_KEY` / `LLM_BASE_URL`：默认供应商（DashScope）的凭证
- `LLM_DEFAULT_MODEL`：缺省模型，默认为 `qwen-plus`
- `LLM_PROVIDERS=deepseek,moonshot`：声明额外供应商列表
- `LLM_PROVIDER_DEEPSEEK_API_KEY` / `LLM_PROVIDER_DEEPSEEK_MODELS=deepseek-chat,deepseek-reasoner`：各供应商的凭证与模型归属

`ProviderRegistry` 内部维护两张表：`_model_map`（模型名 → 供应商名）和 `_providers`（供应商名 → `ProviderConfig`），`ProviderConfig` 持有 `api_key`、`base_url`、`litellm_prefix` 三项，通过 `to_litellm_kwargs()` 转换为 litellm 的 `completion` 调用参数。`resolve("qwen-max")` 返回的路由对象携带 `litellm_model="openai/qwen-max"`，litellm 据此选择对应的 HTTP 后端。

除实际模型名之外，系统还维护了一张静态别名表 `LLM_MODEL_ALIASES`。别名按使用场景语义化命名：`planner_intent` 映射到 `qwen-plus`，`fast_thinking` 映射到 `qwen-flash`，`vision` 映射到 `qwen-vl-max`，`document_parse` 映射到 `qwen-long`。Planner、Orchestrator、各业务 Agent 通过别名指定模型，路由层将其解析为实际的供应商凭证组合。别名还可通过环境变量 `LLM_MODEL_ALIASES=fast:qwen-flash,summary:qwen-max` 在运行时覆盖，无需修改代码。

这里存在一条真实约束：部分模型是被特定业务模块硬锁的。穿搭模块的图片解析调用被锁定在 `glm-5.1`，更换供应商或模型版本存在合规风险。路由层不拦截这类调用，但这意味着这些调用不受全局 fallback 机制保护——这是一个已知的取舍，不是疏漏。

---

## Pricing：每次调用都有成本

`app/kernel/llm/pricing.py` 维护了一张静态定价表 `MODEL_PRICING`，以元/千 token 为单位记录各模型的 `input_price`、`output_price` 和 `cached_input_price`。当前表中包含 Qwen 系列（qwen-plus 输入 0.0008 元/千 token，qwen-flash 免费，qwen-max 输入 0.002 元/千 token）、DeepSeek 系列（deepseek-reasoner 输入 0.004 元/千 token，输出 0.016 元/千 token）、GLM 系列。未录入的模型跌回兜底定价 `_FALLBACK`（输入 0.002，输出 0.006）。

`estimate_cost()` 函数接受模型名、`prompt_tokens`、`completion_tokens`、`cached_tokens` 四个参数，分别计算非缓存输入、缓存命中输入、输出三段成本后求和，返回单次调用的元人民币估算值。

定价表支持运行时覆盖：通过环境变量 `LLM_PRICING_OVERRIDE=model:input_price:output_price[:cached_input_price]` 注入，`_load_env_overrides()` 在首次 `get_pricing()` 调用时惰性解析，无需重启服务。这为临时议价或供应商调价提供了零代码热更通道。

成本数据流向 Langfuse 追踪层，形成可观测的成本视图。每条 LLM 调用的 token 消耗和估算费用随 trace 上报，运营侧可按 `run_id` 或用户维度聚合，识别高成本会话路径。

---

## Usage 统计：token 累计

`app/kernel/llm/usage.py` 通过 `LLMUsage` 数据类和 `TokenAccumulator` 实现 token 累计。每次调用完成后，`report_usage()` 将 input tokens、output tokens 写入当前协程上下文关联的累加器。

上下文关联通过 `ContextVar` 实现：`set_current_run_id()` 将 `run_id` 绑定到当前异步任务，后续的 `report_usage()` 调用无需显式传递 `run_id`，自动从协程上下文读取。这一设计使 token 统计对调用方透明，同时避免了全局状态污染——不同用户的并发请求各自持有独立的 `run_id` ContextVar 值，互不干扰。

累计数据向上服务两个目的：一是配额控制，高频用户可在 `run_id` 维度设置 token 上限；二是成本复盘，结合 `estimate_cost()` 即可得出单次会话的模型消耗明细。

---

## Fallback：供应商挂掉时的降级链

`app/kernel/llm/fallback.py` 实现了 Fallback 机制。配置通过 `LLM_FALLBACK_CHAINS` 环境变量注入，格式为冒号分隔的模型链，逗号分隔多条链：

```
LLM_FALLBACK_CHAINS=qwen-plus:deepseek-chat,qwen-flash:qwen-flash:deepseek-chat
```

`get_fallback_models("qwen-plus")` 返回 `["deepseek-chat"]`，调用方在主模型失败后依次尝试链中的备选模型。`FallbackConfig` 还持有 `delay` 字段（默认 0.5 秒），在切换前给上游系统留出恢复窗口。

切换决策由 `should_attempt_fallback()` 统一执行，规则分三层：

1. 瞬态错误（`litellm.Timeout`、`RateLimitError`、`InternalServerError`、`ServiceUnavailableError`、`APIConnectionError`）无条件切换。
2. 内容审核错误（`ContentPolicyViolationError` 或 DashScope 的 `data_inspection_failed`）仅在下一个备选模型属于不同供应商时切换——同一供应商换模型大概率面对相同的审核词库，切换只浪费 RTT。
3. 其他错误（400 schema 错误、401 鉴权失败）不触发切换，因为换模型解决不了这类问题。

这一分层判断体现了一个工程原则：fallback 不是「出错就换」，而是「在换模型有可能解决问题时才换」。

`log_fallback_event()` 在每次切换时记录原始模型、目标模型、触发异常、尝试次数，形成可追溯的降级日志。

---

## 与缓存基础设施的边界

`app/kernel/cache/` 仍是统一缓存骨架：`keys`、`codec`、`redis_cache`、`inproc_cache`、singleflight。语义缓存有一条红线没变：key 必须带 `user_id`，禁止跨用户复用改写结果或规划结果。

2026-07-22（T-12）起，两处曾经直接减少 LLM 调用的缓存**整体下线**：

- Query Rewriter 缓存（`query_rewriter_cache.py` / `CACHE_QR_ENABLED`）
- Planner intent+plan 缓存（`planner_cache.py` / `CACHE_PLAN_ENABLED`）

SSE 上的 `plan_cache_hit` 只为前端兼容保留，恒为 `false`。还在用这套骨架的是 MCP 工具缓存、历史缓存、memory recall 缓存、env context 缓存、当日概览。不要再把「W2B 默认 off、随时可开」当成现状。

---

## Singleflight：同一查询高并发时只打一次 upstream

流量峰值期间，相同 query 的多个并发请求可能同时触达缓存层并同时 miss，进而同时发起 LLM 调用，形成惊群。`app/kernel/cache/redis_cache.py` 的 `RedisCache.singleflight()` 方法用 Redis `SETNX` 原子操作解决这个问题。

并发语义分三阶段：

1. 首次到达的协程通过 `setnx` 抢占槽位（写入 `_INFLIGHT_SENTINEL = b"__inflight__"`），然后执行 `work_fn()`，完成后将结果写入 Redis 并返回。
2. 后续并发协程 `setnx` 失败，进入轮询等待（默认 `poll_interval=0.1s`，上限 `wait_seconds=2.0s`），读到非 sentinel 的结果后返回。
3. 若等待超时，后续协程本地执行 `work_fn()`，结果不写入 Redis——保护性降级：宁可多算一次也不无限阻塞。

`get()` 方法在读取时将 sentinel 值视为 miss（`if raw == _INFLIGHT_SENTINEL: return None`），防止调用方拿到占位标记。work_fn 抛出异常时，占位 key 被立即 `delete()`，确保后续请求不会永远等待一个失败的计算。

singleflight 解决的是缓存击穿，不是模型路由本身。它留在 `RedisCache` 里给仍在使用缓存骨架的调用方。已经下线的 Query Rewriter / Planner 缓存不再消费它。

---

## inproc_cache 与 redis_cache 的边界

`app/kernel/cache/inproc_cache.py` 的 `InProcCache` 是纯进程内 TTL 缓存，基于 `dict` + `threading.RLock` 实现，支持 LRU 淘汰（`max_size` 默认 1024 条）和前缀批量失效（`invalidate_namespace(prefix)`）。它不依赖任何外部服务，延迟极低，但多进程不共享。

`RedisCache` 是跨进程共享的分布式缓存，支持 TTL、singleflight、四态埋点（hit/miss/stale/bypass），代价是网络 RTT 和 Redis 可用性依赖。

适用边界：进程内短周期、可丢弃的结果走 `InProcCache`；需要跨进程共享的结果走 `RedisCache`。Query Rewriter 改写和 Planner 规划不再走 Redis 语义缓存。跨进程失效仍主要靠 TTL。

---

## 两条流式响应的约束

流式 token 不做缓存回放。缓存骨架只覆盖可整段复用的结构化结果；对话主路径的 token 流不在此列。Planner / Query Rewriter 连结构化缓存也已下线，更没有流式缓存。

---

## Key 序列化的稳定性

`app/kernel/cache/keys.py` 通过 `make_key(namespace, *components)` 统一构造缓存 key，`PROTOCOL_VERSION = 1` 作为版本号内嵌在命名空间常量里（如 `NS_QUERY_REWRITE = "qr:v1:"`），升级时需同步迁移所有 key。`make_fingerprint(*args)` 将多个参数序列化为 JSON 后取 `sha256[:32]`，JSON 序列化保证了相同语义输入的 key 稳定性——乱序的 dict 会产生不同 fingerprint，调用方需要在传入前保证参数的规范化顺序，这是 `keys.py` 对调用方的隐式约定。

---

## 这一章想留下的一句话

> **模型路由不是「选一个模型调用」，而是「在供应商差异、成本约束、并发压力、缓存命中、降级链条五个维度同时做正确的决策」**。每一层都有可能让整个决策失效，所以每一层都需要独立的守卫。

接下来进入 [第十三章 — 安全架构](/xiaodong-methodology/13-security/)，看小懂如何在策略引擎、幂等控制、审计日志三个层面构筑系统的安全边界。

---

[目录](/xiaodong-methodology/) · 上一章：[第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/) · 下一章：[第十三章 — 安全架构](/xiaodong-methodology/13-security/)
