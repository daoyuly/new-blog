---
title: "附录 A — 核心概念词典"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/) · 下一章：[附录 B — 架构决策清单](/xiaodong-methodology/b-decisions/)

# 附录 A — 核心概念词典

> 本词典按主题分类，收录贯穿全书的核心概念。每条术语包含定义、在小懂里的具体角色、以及对应章节的索引。术语随代码演进，以代码为准。

![术语以代码为准](/xiaodong-methodology/figures/a-glossary.svg)


---

## A — 内核（Kernel）

### Kernel

`app/kernel/` 下的所有代码统称内核。内核是与业务无关的 Agent 基础设施，承载 Agent 编排、上下文管理、LLM 路由、安全策略、缓存、可观测性等横切关注点。内核的核心约束是：**它永远不能 `import app.modules.*`**。这条约束保证了内核可以独立迭代、独立测试，业务模块的增删不影响内核代码。

对应章节：[第二章](/xiaodong-methodology/02-architecture/)

---

### Runtime

`app/kernel/runtime/` 提供的进程级单例，通过 `get_or_create_runtime(injector)` 获取。Runtime 承载三件事：`shared.registry`（CapabilityRegistry）、`user_context_store`（per-user 上下文容器）、`user_group`（多用户隔离）。HTTP 请求、RocketMQ Worker、定时任务、ProactiveExec 均通过 `runtime.handle_message()` 进入同一个 Agent Loop 入口，确保触发源不同但内部路径完全一致。

对应章节：[第二章](/xiaodong-methodology/02-architecture/)

---

### UserContextStore / UserGroup

`UserContextStore` 是 Runtime 内部的 per-user 上下文容器，以 `user_id` 为键存储每个用户当前会话的请求状态。`UserGroup` 负责多用户隔离——确保一个用户的 Agent 执行不会污染另一个用户的上下文。两者都是 Runtime 的组成字段，不对业务模块直接暴露。

对应章节：[第二章](/xiaodong-methodology/02-architecture/)、[第七章](/xiaodong-methodology/07-multi-agent/)

---

### Composition Root（组合根）

`app/composition.py` 是整个项目里唯一知道所有业务模块的文件，扮演依赖注入的组合根角色。它声明 `_CAPABILITY_META`、遍历收集各模块的 `plugin.py` 并向 `CapabilityRegistry` 注册、装配跨模块依赖（`MCPClientManager`、`MemoryManager` 等单例的构造注入）。它是 kernel 依赖方向规则的唯一合法例外——允许 `import app.modules.*`。

对应章节：[第二章](/xiaodong-methodology/02-architecture/)、[第十七章](/xiaodong-methodology/17-plugins/)

---

## B — Agent 编排

### Orchestrator

`OrchestratorAgent`（`app/kernel/agent/orchestrator_agent/orchestrator.py`）是 Agent Loop 的总指挥。它负责生命周期管理：召回认知记忆注入上下文、调度 Planner 出计划、把计划分发为 DAG 步骤给 Executor。Orchestrator 不出具体的工具调用，它只管「这个 run 需要做什么、按什么顺序做」。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)

---

### Planner

`PlannerAgent`（`app/kernel/agent/planner_agent/planner.py`）负责意图识别和生成执行计划。它通过三级意图识别管线把用户自然语言转化为结构化意图（`intent`），再生成 DAG 格式的执行计划。Planner **出意图，不出工具调用**——它输出的是 `(capability, action, params)` 的语义描述，不是 `function_call`。这是小懂工具系统设计里最核心的分工决策。Planner 通过 `CapabilityRegistry.list_for_planner()` 动态获取能力清单，清单不写入 prompt 模板。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)、[第四章](/xiaodong-methodology/04-tools/)

---

### Executor

`ExecutorAgent`（`app/kernel/agent/executor.py`）是受 `execution_contract` 约束的执行者。它接受经过 SkillRouter 规范化的 `ResolvedCapability`，调用对应的工具或业务 Agent，处理执行结果并向 Forum 发布 `STEP_COMPLETED` 或 `STEP_FAILED` 事件。Executor 不作业务判断，不修改执行计划，它只负责「把这一步做完」。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)、[第八章](/xiaodong-methodology/08-policy/)

---

### AgentLoop

`AgentLoop`（`app/kernel/agent/agent_loop.py`）是迭代控制器，包裹 Orchestrator → Planner → Executor 的完整调用栈。它提供两层超时保护：单次迭代超时（默认 30 秒）和全局总超时。每次迭代前还会检查上下文 token 用量，超过预算的 80% 时调用压缩再继续。终止原因记录在 `AgentLoopResult.terminated_by`，可通过 Langfuse 检索，是线上超时事故的第一溯源入口。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)

---

### SkillRouter

`SkillRouter`（`app/kernel/agent/skill_router.py`）是 Planner 意图与 Executor 工具调用之间的缓冲层。它实现四级降级机制：精确名称匹配 → 标签匹配 → 别名匹配 → 通用兜底（general）。SkillRouter 消化 Planner 的不精确输出，保证 Executor 永远拿到一个在 Registry 中存在的合法 capability 名称。即便 Planner 完全换掉（换模型、换策略），SkillRouter 和 Executor 不需要任何改动。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)、[第四章](/xiaodong-methodology/04-tools/)

---

### OutputProtocol

`output_protocol/`（`mapping.py` + `serializer.py`）是 Forum 内部事件与前端 SSE Block 协议之间的适配层。它把 `PostType` 流映射为 `message_start → block_start → block_delta → block_end → message_end` 的 SSE 2.0 事件序列。OutputProtocol 只做格式转换，不做业务判断，不做内容生成。合法 block 类型（`text / map_card / product_card / action_card / image_card / reference_list / error_tip / user_info_card`）在 `VALID_BLOCK_TYPES` 中枚举，非法类型不进入 SSE 流。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)、[第十八章](/xiaodong-methodology/18-sse/)

---

### execution_contract

`app/kernel/agent/execution_contract.py` 与 `app/kernel/security/execution_contract.py` 共同定义的执行契约。Planner 输出的每一条 plan 必须通过契约校验才能进入 Executor——契约规定了允许的 capability 集合、每个 action 的参数 schema、输出的结构化字段。契约先行带来三个收益：错误早暴露（不合规 plan 直接 reject）、可观测的失败（每次校验失败有埋点）、可放心并行（Executor 与 Planner 可独立迭代）。

对应章节：[第一章](/xiaodong-methodology/01-philosophy/)、[第八章](/xiaodong-methodology/08-policy/)

---

## C — 工具与能力

### Capability

一条已注册的业务能力的完整描述单元，携带 `name / description / tags / actions / priority / source / input_hint` 等字段。`source` 字段区分本地 Agent（`"local"`）和 MCP 工具（`"mcp"`），但 Planner 对此透明——两者在能力清单里完全等价，Planner 看不到背后的实现差异。

对应章节：[第四章](/xiaodong-methodology/04-tools/)

---

### CapabilityRegistry

`app/kernel/plugin_adapter/registry.py` 提供三组核心接口：`register(capability)` 注册能力、`get(name)` 精确检索、`list_for_planner()` 序列化为轻量 `CapabilityDescriptor` 列表供 Planner 动态注入 prompt。Registry 是能力系统的单一来源，MCP 工具与本地 Plugin 经由各自的 bootstrap 流程统一注册于此。

对应章节：[第四章](/xiaodong-methodology/04-tools/)、[第九章](/xiaodong-methodology/09-mcp/)

---

### _CAPABILITY_META

`app/composition.py` 顶部定义的模块级常量，键为 capability name，值为包含 `description / tags / actions / input_hint / priority` 五字段的字典。它是整个路由系统唯一的权威来源——任何业务模块，只要其键名在此缺席，Planner 就看不见它，**元数据缺失等同于能力不存在**。这条设计让「能力清单不入 prompt 模板」成为可能：Planner 的 prompt 里只有「形状」，具体的能力列表在运行时从 Registry 动态拼入。

对应章节：[第一章](/xiaodong-methodology/01-philosophy/)、[第十七章](/xiaodong-methodology/17-plugins/)

---

### Module / Plugin

`app/modules/` 下的每个业务子目录是一个 Module，通常包含 `nodes / prompts / handler / service / plugin.py`。`plugin.py` 实现 Plugin 协议，暴露 `name`（与 `_CAPABILITY_META` 键对齐）和 `register(registry)` 方法。`composition.py` 遍历所有 Plugin 完成注册。Module 是业务逻辑的承载单元，Plugin 是它向内核注册自身的接口契约。

对应章节：[第二章](/xiaodong-methodology/02-architecture/)、[第十七章](/xiaodong-methodology/17-plugins/)

---

### Skill / SkillHub / SkillRegistry

Skill 是比 Capability 更细粒度的「工作方式」描述，以 `SkillManifest` 为单位，包含多个 `SkillSlot`（渲染完成的 prompt 模板）和外部 `references` 文件内容。`SkillHub`（`app/kernel/agent/skill_hub.py`）管理所有 Manifest，`resolve_slots()` 把模板和引用文件拼装为可直接注入 Agent 的 prompt 字符串。`SkillRegistry`（`app/kernel/agent/skills.py`）提供按 id 或意图名检索单条 Skill 的能力，支持版本管理。Skill 与 Capability 的本质区别：Capability 决定「调哪个服务」，Skill 决定「用什么方式工作」。

对应章节：[第十章](/xiaodong-methodology/10-skill/)

---

## D — 上下文与记忆

### working_memory

`app/kernel/context/working_memory.py` 提供的当前请求内的短期状态容器，存储本次 run 内各节点共享的临时数据（如当前步骤输入、工具输出快照）。它与 `history_manager` 的区别是：working_memory 存活于单次 run，run 结束即释放；history_manager 跨 run 持久化。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### ConversationHistoryManager（history_manager）

`app/kernel/context/history_manager.py` 管理跨轮的对话历史。它提供增量追加、按 token 预算截断、与 `compression` 模块协作的长历史压缩三条能力。内部维护 `cache_breakpoint_idx`，标记哪些轮次已经进入 Prompt Cache 的稳定前缀，避免压缩时破坏缓存命中。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### compression / compact

`app/kernel/context/compression.py` 与 `compact.py` 提供历史压缩能力。当对话历史超过 token 预算阈值时，调用 LLM 对早期轮次进行摘要压缩，保留语义信息但减少 token 占用。`AgentLoop` 在每次迭代前检测用量，超过 80% 即触发 `ContextCompressor.maybe_compress()`，防止多轮工具调用把上下文窗口打爆。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### recall_buckets

`app/kernel/context/recall_buckets.py` 提供多路并行召回能力，将向量检索结果按来源类型（如对话记忆、用户画像、事实记忆）分桶合并，再由上层统一注入上下文。分桶设计让不同来源的召回结果可以独立控制数量和优先级，而不是一刀切的 top-k。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### query_rewriter

`app/kernel/context/query_rewriter.py` 在检索前把短 query 改写成自包含查询。Redis 结果缓存（`CACHE_QR_ENABLED`）已于 2026-07-22 下线，相同 query 会再次调用模型。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### prefix_stable

`app/kernel/context/prefix_stable.py` 负责维护 Prompt Cache 的稳定前缀。系统 prompt、能力清单、长期记忆注入等内容按固定顺序排列，保证连续请求的前缀字节一致，使供应商侧的 KV Cache 命中率最大化。打乱顺序或动态插入内容会破坏前缀稳定性，是 prompt cache 命中率下降的首要原因。

对应章节：[第五章](/xiaodong-methodology/05-context-memory/)

---

### memoryos / MemoryEngine

长期记忆的唯一引擎。`app/plugins/memory/facade.py` 的契约是 `write` / `recall` / `health`。`write` 的 `accepted` 只表示远端受理。`recall` 失败返回 `gave_up`。应用侧 `recall_select.py` 再按本轮任务选取，默认 top 3。cognitive 的 `MemoryInjector`、`MemoryCommand`、`rules.yaml` 已随 2026-07-17 下线，不要再按那些名字改代码。

对应章节：[第二十一章](/xiaodong-methodology/21-memoryos/)

---

## E — 多 Agent 协作

### Forum / scoped_forum

`app/kernel/forum/` 提供跨 Agent 的通信基础设施。`SharedForum` 有三条通道：`PersistentChannel`（持久化，支持重放审计）、`EphemeralChannel`（内存瞬态，用于流式 token 增量）、`RequestChannel`（提供 request-response 语义）。`UserScopedForum`（`user_scoped_forum.py`）是 `SharedForum` 的用户隔离装饰器，在每次 `post()` 时自动注入 `user_id`，确保跨 Agent 消息不会丢失用户归属。`ForumPost` 是所有通信的统一载体，携带 `run_id / user_id / post_type / payload / prev_hash` 等字段。

对应章节：[第七章](/xiaodong-methodology/07-multi-agent/)

---

### Subagent（子 Agent）

小懂的子 Agent 有三种形态：`BusinessAgentSubagent`（业务模块自带的 Agent，支持 per-user 个性化缓存）、`AgentSubagent`（通用 LLM + 工具任务的包装器）、`MCPSubagent`（接入远端 MCP 工具的子 Agent）。三种形态的统一调度入口在 Orchestrator 的 DAG 分发阶段，执行结果均通过 Forum 事件返回，不共享调用栈。

对应章节：[第七章](/xiaodong-methodology/07-multi-agent/)

---

## F — 工具协议

### MCP（Model Context Protocol）

MCP 是小懂接入外部工具的标准协议，通过 FastMCP 2.14 + langchain-mcp-adapters 实现。小懂的 MCP 客户端在 composition 阶段通过 `MCPClientManager` 注入到各 Agent，在 lifespan 阶段通过 `bootstrap_mcp()` 完成工具发现，通过 `setup_mcp_watcher()` 监听 Nacos 变更事件做热更新。MCP 工具注册后与本地 Plugin 能力在 Planner 视角下完全等价。

对应章节：[第九章](/xiaodong-methodology/09-mcp/)

---

### MCPClientManager

`app/kernel/plugin_adapter/mcp_client_manager.py` 的 `MCPClientManager` 是 injector 单例，每个 MCP Server 对应一把 `asyncio.Semaphore`（上限由 `max_connections` 配置，默认 5）。它不维护长连接池，每次 `session()` 创建新的 transport 客户端，在信号量约束下并发安全。内部维护 `tool_name → server_name` 工具索引，供调用时快速定位目标 Server。传输层支持 `streamable_http` 和 `sse` 两种协议。

对应章节：[第九章](/xiaodong-methodology/09-mcp/)

---

### Nacos

小懂在 Nacos 里承担三个角色：配置中心（数据库连接串、API Key 等通过 `NacosEnvLoader` 拉取写入 `os.environ`）、服务地址管理（外部微服务地址动态下发）、MCP 工具注册中心（`NacosMCPDiscovery` 调用 Nacos 3.x MCP Registry API 发现工具并热更新）。`FAST_ENV` 环境变量控制五套环境（local / dev / fat / uat / prod）的 Nacos 连接。Nacos 不可用时静默降级，进程继续以本地 `.env` 兜底启动。

对应章节：[第九章](/xiaodong-methodology/09-mcp/)、[第十九章](/xiaodong-methodology/19-nacos/)

---

### FastMCP

小懂所依赖的 MCP 服务端/客户端 SDK，版本 2.14，配合 langchain-mcp-adapters 接入 LangChain 工具链。FastMCP 负责协议的 transport 层实现（SSE / streamable_http），langchain-mcp-adapters 把 MCP 工具描述转换为 LangChain ToolNode 可调用的格式。

对应章节：[第九章](/xiaodong-methodology/09-mcp/)

---

## G — 安全与合规

### policy_engine

`app/kernel/security/policy_engine.py` 的 `PolicyEngine` 解决「这个 Agent 实例有没有权限调这个能力的这个动作」这一问题。它维护 `_allowed` 字典，`allow(capability, actions)` 在 composition 构建期注册授权，`check(capability, action)` 在运行期做查表，命中则通过，未命中则抛 `PolicyDeniedError(capability, action)`。组合根决定哪些能力组合被允许，运行时只做查表，不做推断。

对应章节：[第八章](/xiaodong-methodology/08-policy/)

---

### sensitive_actions

`app/kernel/agent/sensitive_actions.py` 维护 `SENSITIVE_ACTIONS`（`(capability, action)` 白名单）和 `EMERGENCY_KEYWORDS`（急救类词汇与紧急号码检测）两张表。被标注为敏感的动作由 SkillRouter 拦截，命中时直接返回 `NOT_AVAILABLE`，不下发执行。`EMERGENCY_KEYWORDS` 匹配前做 NFKC 归一化，并设置单位词排除列表防止误杀（「110 路公交」等）。`scripts/check_sensitive_actions.py` 在 CI 阶段扫描生产代码，将合规检查变为自动化门控。

对应章节：[第八章](/xiaodong-methodology/08-policy/)

---

### idempotency

`app/kernel/security/idempotency.py` 的 `IdempotencyManager` 防止同一意图在时间窗口内重复执行。基于 `(user_id, capability, action, params_hash)` 四元组计算幂等键，写入 Redis 后在 TTL 内阻止相同请求再次下发执行。日程域还有独立的业务层幂等：基于 `(user_id, title, start_time)` 三元组防止重复创建同名日程。

对应章节：[第八章](/xiaodong-methodology/08-policy/)

---

### audit

`app/kernel/security/audit.py` 与 `trigger_audit` 函数负责每一次关键决策和副作用触发的落库记录，生成不可篡改的审计链（每条记录携带 `prev_hash`），供事后回放与合规核查。`trigger_audit_mode` 支持 `off / shadow / on` 三档，shadow 档只记日志不落库，是灰度验证期的标准配置。

对应章节：[第八章](/xiaodong-methodology/08-policy/)

---

### 多层 PII Cleaner

PII 清洗分布在数据生命周期的四个位置，各有独立模块和环境变量开关：压缩前清洗（C-6）、入认知记忆前清洗（C-4）、健康场景专用清洗（C-5）、轨迹落库前清洗（C-3）。四个模块共享五档模式设计：`off / shadow / canary / on / full`，每次调用时 per-call 读取环境变量，支持运行时热切换，shadow → on 的升级不需要重启服务。

对应章节：[第十三章](/xiaodong-methodology/13-security/)

---

### trajectory_redactor

轨迹落库前 PII 清洗（C-3）的执行主体，对 Agent 执行轨迹中的用户输入、LLM 输出、工具调用参数进行 PII 脱敏后再写入持久化存储。这是四层 PII 清洗中离存储层最近的一层，也是最后一道防线。

对应章节：[第十三章](/xiaodong-methodology/13-security/)

---

### truthfulness_rule / TruthfulnessRule

`app/kernel/security/` 下的反幻觉规则层，检测 LLM 输出中的不确定性表达、无来源的断言、与已知事实矛盾的陈述。命中时在输出前追加免责声明或直接拒绝输出，防止系统以确定口吻传播未经验证的信息。

对应章节：[第十三章](/xiaodong-methodology/13-security/)

---

### safety / SafetyInterceptor / ErrorPresenter

`SafetyInterceptor` 在用户输入进入 LLM 之前做输入消毒：检测 prompt 注入、参数篡改、PII 混入、上下文污染。`ErrorPresenter`（`app/kernel/security/error_presenter.py`）维护 10 类错误的中文模板，业务侧所有错误文案统一走此出口。`SystemErrorFilter` 是最后过滤网，检测用户可见文本里是否含有英文异常类名、Traceback 标记或内部 ID 模式，命中即替换为中文模板，防止内部信息泄露成为安全面。

对应章节：[第八章](/xiaodong-methodology/08-policy/)、[第十三章](/xiaodong-methodology/13-security/)

---

## H — 流式输出与事件

### SSE（Server-Sent Events）

小懂的流式输出协议。Agent Loop 产生的 ForumPost 经 OutputProtocol 序列化为 SSE 2.0 Block 模型。现行路径是进程内 `InMemoryForum` 的订阅回调，写进这条连接自己的 `asyncio.Queue`，再由 `StreamingResponse` 推给前端。Redis 不在这段路上。帧上的 `id` 是连接内序号，不是 Forum 帖子的 `seq`。SSE 是 Forum 事件在 HTTP 长连接上的一个消费端。钉钉推送不走这条 SSE。

对应章节：[第三章](/xiaodong-methodology/03-agent-loop/)、[第十八章](/xiaodong-methodology/18-sse/)

---

### Redis 队列 / Agent 轨迹

流式帧不进 Redis List。ephemeral 帖留在本进程，handler 用 `asyncio.Queue` 取走，不使用 `BLPOP`，也不按 `Last-Event-ID` 回放。主动执行才使用 Redis List（`proactive:exec:queue`），那是另一条队列。轨迹表是步骤级记录，和这条 SSE 分开写，补不回已经断开的 token。

对应章节：[第十八章](/xiaodong-methodology/18-sse/)

---

### ProactiveExec / RocketMQ Worker / Active Touch

三条后台事件链路：`proactive_service_im_event_worker`、`rocketmq_usage_habit_worker`、`proactive_service_exec_worker`。它们进入 `runtime.handle_message()` 之后与 HTTP 请求走同一套 Agent。`PROACTIVE_SERVICE_ENABLED` 默认 `false` 时 lifespan 不启动这三条。主动执行不把系统指令写进 memoryos 用户记忆。

对应章节：[第二十章](/xiaodong-methodology/20-rocketmq/)

---

### ReliableTaskQueue

`app/modules/proactive_service_exec/` 下规划中的通用可靠队列组件，设计目标是将当前 `proactive:exec:queue` 的 at-most-once 语义升级为 at-least-once + 幂等消费。当前实现为 Redis List `RPUSH / BLPOP`，已知限制标注在代码注释中，待 ReliableTaskQueue 补全后替换。

对应章节：[第二十章](/xiaodong-methodology/20-rocketmq/)

---

## I — 缓存与模型路由

### W2B 缓存 / singleflight

`app/kernel/cache/` 是缓存骨架。`InProcCache` 是进程内 TTL 缓存。`RedisCache` 跨进程，带 singleflight。Query Rewriter 缓存和 Planner 规划缓存已于 2026-07-22 下线；还在用的是 MCP 工具、历史、memory recall、env context、当日概览。`plan_cache_hit` 恒为 `false`。

对应章节：[第十二章](/xiaodong-methodology/12-model-routing/)

---

### Provider 路由 / Pricing / Fallback

`app/kernel/llm/` 的 `ProviderRegistry` 按模型名称路由到对应供应商（DashScope / DeepSeek / GLM 等）。`pricing.py` 维护静态定价表（元/千 token），支持通过环境变量 `LLM_PRICING_OVERRIDE` 运行时热覆盖。Fallback 链路在供应商不可用时自动降级到下一个供应商；Circuit Breaker（`app/kernel/plugin_adapter/circuit_breaker.py`）在连续失败后熔断，防止雪崩。成本数据流向 Langfuse，形成可观测的成本视图。

对应章节：[第十二章](/xiaodong-methodology/12-model-routing/)

---

## J — 可观测性

### OTel（OpenTelemetry）

`app/infra/otel.py` 的 `init_opentelemetry()` 是 lifespan 最靠前的初始化，依次对 FastAPI / SQLAlchemy / requests / Redis 四个组件做自动埋点。Exporter 优先 gRPC，不可用时降级 HTTP，均被 `SafeOTLPSpanExporter` 包裹——导出失败只 warning 级日志，不向上冒泡影响请求。支持同时推送 Langfuse 作为第二条 trace 暗道（`LANGFUSE_OTEL_ENABLED=true`）。Kernel 层的 `metrics.py` 提供 Prometheus 指标延迟初始化，覆盖能力执行耗时、断路器状态、MCP 调用分布。

对应章节：[第十四章](/xiaodong-methodology/14-observability/)

---

### Langfuse

LLM 调用的完整观测平台，记录每次调用的 prompt / response / token usage / 成本估算。`create_trace()` 和 `langfuse_generation_observation()` 是主要埋点入口，Langfuse Generation 与 OTel Span 通过 `trace_id` 串联，实现 trace 与 LLM 观测的统一视图。可按 `run_id` 或用户维度聚合，识别高成本会话路径。

对应章节：[第十四章](/xiaodong-methodology/14-observability/)

---

### structlog / perf-analyze / case-driven-perf-postmortem

`app/infra/logger.py` 配置三条日志输出（`app.log / error.log / StreamHandler`），格式固定含 `trace_id` 自动注入字段。所有 `logger.error` 遵循 `[type=关键词]:模块.操作.结果` 三段式约定，性能埋点统一用 `[perf]` 标签、缓存事件用 `[cache_event]` 标签，使任意请求可仅凭 `run_id` 从 `logs/app.log` 过滤重建全阶段耗时。`perf-analyze` 技能从日志自动提取阶段耗时识别瓶颈；`case-driven-perf-postmortem` 技能针对单条 query 按 `run_id` 定位实际执行路径，与预期路径对照，输出 5s SLO 内的修复方案。

对应章节：[第十四章](/xiaodong-methodology/14-observability/)

---

## K — 自适应进化

### correction_memory

`app/kernel/agent/correction_memory.py` 的 `CorrectionMemory` dataclass 显式携带 `user_id` 和 `agent_id` 两个隔离维度，记录用户对 Agent 行为的纠错（原行为 → 期望行为）。写入前校验 `corrected` 字段不为空。`CORRECTION_MEMORY_MODE` 环境变量控制开关（默认 off），支持运行时热切换，不需要重启进程。

对应章节：[第十一章](/xiaodong-methodology/11-evolution/)

---

### bandit_routing

`app/kernel/agent/` 下的 Bandit 路由模块，基于能力执行成功率历史动态调整路由权重，在多个可用能力之间实现探索与利用的平衡。`MonitorAgent` 订阅 Forum 的 `STEP_COMPLETED / STEP_FAILED` 事件，`record_step(cap, status, duration)` 写入指标，这些数字是 Bandit 权重调整的原始输入。`BANDIT_MODE` 环境变量控制（默认 off）。

对应章节：[第十一章](/xiaodong-methodology/11-evolution/)

---

### self_consistency

对关键决策（如 intent 识别）多次采样并投票，提升路由鲁棒性。适用于模型对某类 query 置信度不稳定的场景，以多次调用换取结果一致性。额外的 token 成本在架构设计上是有意为之的取舍，由 `SELF_CONSISTENCY_MODE` 控制。

对应章节：[第十一章](/xiaodong-methodology/11-evolution/)

---

### feedback_strategy / intent_speculative

`FeedbackStrategy`（`app/kernel/agent/feedback_strategy.py`）判断当前时机是否应向用户发送反馈，基于五条优先级规则（澄清需求、不可重试失败、全部完成、末节点完成、中间状态不反馈）。`intent_speculative` 根据历史使用习惯在正式请求到来前预热可能的意图处理路径，降低首 token 延迟。两者均有独立的 Feature Flag，默认 off。

对应章节：[第十一章](/xiaodong-methodology/11-evolution/)

---

## L — 运维与调度

### 调度器与后台 Worker

时间驱动和队列驱动仍然分开。2026-10-12：`ConversationSummaryScheduler` 与 `NewsCrawlerScheduler` 已不在代码里。`TagWeightScheduler` 只创建不启动。默认会起来的包括当日概览预热、（dev/fat/prod 的）用户画像刷新、媒体异步 Worker。主动服务三条 Worker 默认不启动。现行表见第二十二章文首。

对应章节：[第二十二章](/xiaodong-methodology/22-schedulers/)

---

### time_service / now_shanghai

`app/shared/time_service/` 是系统唯一合法的时间来源。`now_shanghai()` 替代 `datetime.now()`，返回上海时区的当前时刻。模块还提供中文日期解析（「明天上午十点」→ datetime）和时区归一化。pre-commit 阶段有 lint 检查防止裸 `datetime.now()` 合入。容器跑在 UTC 而用户在上海，一次裸调用就能埋下定时任务整体晚 8 小时的事故。

对应章节：[第一章](/xiaodong-methodology/01-philosophy/)

---

> **提示：** 本词典是对各章节内容的二次提炼，定义以代码为准。如发现术语与代码实现不符，以代码为准，欢迎在对应章节提出修订。

---

[目录](/xiaodong-methodology/) · 上一章：[第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/) · 下一章：[附录 B — 架构决策清单](/xiaodong-methodology/b-decisions/)
