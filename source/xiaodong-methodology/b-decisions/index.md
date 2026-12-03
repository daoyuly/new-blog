---
title: "附录 B — 架构决策清单"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[附录 A — 核心概念词典](/xiaodong-methodology/a-glossary/) · 下一章：[附录 C — 文档代码差异清单](/xiaodong-methodology/c-doc-code-diff/)

# 附录 B — 架构决策清单

本附录收录小懂在架构演进过程中形成的关键决策（ADR）、各代版本的定性锚点、以及截至撰写日期仍处于未决状态的遗留位。文档以工程时间轴为主线，便于在代码评审、方案评估或新成员入组时快速定位上下文。

![决策的三种状态](/xiaodong-methodology/figures/b-decisions.svg)


---

## 一、已落地的关键 ADR（按时间倒序）

### ADR-20　上下文投影选窗口，话题状态不改写历史

| 项目 | 内容 |
|---|---|
| 决策 | 进规划前用确定性规则选投影模式（澄清 / 续接 / 轻互动 / 标准）。话题状态只记录主题、关系和版本，短指代的 Fast 新域采纳可以被挡住。历史正文保持原预算。`ContextPlane` 默认 `shadow`，不切读出口。身份分区独立开关 |
| 动机 | 「深入说一下」跟错更早的长回复；「我是谁」被近因论文填上。随后用 `active_topic` 覆盖近轮、清空 summary / gap，又把多轮人名和约束一起丢了 |
| 代价 | 短指代仍是规则，不是模型判断。shadow 日志不能当成投影已经生效。话题状态 CAS 失败时，本轮只用请求内快照 |
| 当前状态 | 2026-12-02：`TOPIC_AUTHORITY_LOCK` 默认 `on`，`CONTEXT_PLANE_MODE` 默认 `shadow`，`IDENTITY_MEMORY_PARTITION` 默认 `on`。入口 `context_projection.py`、`topic_state_controller.py`、`turn_frame.py`、`plane/`。详见[第五章](/xiaodong-methodology/05-context-memory/) |

### ADR-19　意图判定改为四路赛跑，肌肉记忆默认关

| 项目 | 内容 |
|---|---|
| 决策 | `_recognize_intent` 在规则门闩、闲聊判定、thinking route、fast intent 之间真并行，由 Jury 出 winner；复杂或超时进入 slow_thinking。`MUSCLE_MEMORY_ENABLED` 默认 `false`。`SLOW_TASK_SPECULATIVE_MODE` 默认 `on` |
| 动机 | 串行 L1→L2→L3 把简单句的延迟绑在最慢一档上；向量肌肉记忆的效果审计结论是替换，而不是继续默认开启 |
| 代价 | 多一路就多一个误采纳面（话题锁、跨能力、IM 意图都要单独挡住）。赛跑关掉时必须还能退回 fast→slow |
| 当前状态 | 已落地，入口 `thinking_pipeline/service.py` 的 `run_race_on`。flash_reply 的 3 秒门控仍是另一条反射，不负责意图分档 |

### ADR-18　长期记忆只留 memoryos

| 项目 | 内容 |
|---|---|
| 决策 | 2026-07-17 起长期记忆单引擎。`MemoryEngine` 只有 write / recall / health。cognitive 源码下线 |
| 动机 | 自研 cognitive 在 shadow 中空转：下游用不到召回，裸成功计数发现不了 |
| 代价 | 「什么值得记住」的策略主要在 memoryos 服务端和应用侧 `recall_select`，进程内不再有 YAML 规则引擎 |
| 当前状态 | `MEMORYOS_ENABLED` 默认 `true`；缺 `MEMORYOS_HOST` 则引擎为 None，读侧降级。规划前注入，预算 `MEMORY_CONTEXT_BOUND_MS` 默认 1500ms |

### ADR-17　下线 Query Rewriter 缓存与 Planner 缓存

| 项目 | 内容 |
|---|---|
| 决策 | 2026-07-22（T-12）删除 W2B-1 / W2B-2。缓存骨架保留给 MCP 工具、历史、memory recall、env context、当日概览 |
| 动机 | 语义缓存命中把过期意图交回去，比少一次模型调用更贵 |
| 代价 | 短 query 改写和规划不再有 Redis 短路。`plan_cache_hit` 仅为协议兼容，恒 `false` |
| 当前状态 | 已下线。不要再按 ADR-11 的「默认 off、可打开」操作这两个开关 |

### ADR-16　L1 intent\_defs 排他规则 + L3 SkillRouter 媒体守卫

| 项目 | 内容 |
|---|---|
| 决策 | Planner 的 L1 规则层引入 `intent_defs` 排他列表，防止同一请求被多条规则同时命中；SkillRouter 在 L3 新增媒体类 guard，阻止非媒体能力被媒体生成意图误路由 |
| 动机 | 媒体生成正则窗口从 8 字扩至 16 字后，长定语句频繁触发 `media_creation` 路由误判，影响普通对话回复质量 |
| 代价 | 排他规则增加 L1 分支复杂度；media 正则硬化（commit `72b4b608`）锁定 28 个回归用例，每次扩意图都需回归该用例集 |
| 当前状态 | 排他规则已落地。媒体守卫的代码还在 `skill_router.py`，但 `media_creation` 不在 2026-10-12 的 `_CAPABILITY_META` 里，未注册则守卫不改写。文生图 / 音乐 / 视频在 `general` 的 actions 中 |

---

### ADR-15　§8.2 延迟门控（3s wait-gate）

| 项目 | 内容 |
|---|---|
| 决策 | flash\_reply 模型立即启动并完整生成，但对外推送前等待 3s 门控：若深度流首个 content delta 在 3s 内到达则丢弃 flash 帧，不落库；否则 flush 全文 |
| 动机 | 安抚帧与深度内容几乎同时到达前端时反成噪音，尤其 navigate/time 等 <100ms 快意图会被"安抚晚于答案"刺穿 |
| 代价 | 门控状态机挂在 `thinking_pipeline`；§8.1 落库条件需从 `flash_task.done()` 改为"已向 SSE 推送过至少一帧"；需维护 `flash_emitted` 标志位 |
| 当前状态 | 已落地（commit `bb0581fe`）；`FLASH_REPLY_GATE_ENABLED` 默认 off，灰度中 |

---

### ADR-14　ProactiveExec 跳过写认知记忆

| 项目 | 内容 |
|---|---|
| 决策 | 主动服务执行链路在调用 Runtime 时跳过把系统指令写入长期记忆和用户画像 |
| 动机 | 主动指令由系统触发，不是用户说的话，写进去会把画像带偏。对端现为 memoryos，不是 cognitive |
| 代价 | 主动服务与普通对话共用 `handle_message` 路径，需在调用侧额外传标志位；逻辑分散于 `proactive_service_exec/nodes/` |
| 当前状态 | 已落地（commit `698a3ad8`）；attachments 字段契约（instruction\_len 来源）仍为 2.6 遗留位 §2.3 |

---

### ADR-13　§8.1 flash\_reply 三层兜底落库

| 项目 | 内容 |
|---|---|
| 决策 | flash\_reply 持久化前经过三层脱敏兜底：memory\_leakage → pii → system\_error，任意一层触发即阻止落库，独立列 `message_v2.flash_reply_content` 承载文案 |
| 动机 | flash 回复直接面向用户且无二次审核，一旦含 PII 或系统错误文案落入对话历史，后续历史召回会持续复现 |
| 代价 | 增加每次 flash 调用的同步校验耗时；`get_simple_conversation_messages_with_page` 需额外拼装 `flashReplyContent` 字段 |
| 当前状态 | 已落地（commit `c6df2bc1` + `36c01c65`，2.5 周期交付） |

---

### ADR-12　ReliableTaskQueue 通用可靠队列组件独立期落地

| 项目 | 内容 |
|---|---|
| 决策 | 在基础设施层（`app/infra/`）实现通用可靠队列组件 RTQ，使用 Redis `BRPOPLPUSH` + 对账协程（reconciler）提供 at-least-once 语义，独立于任何业务模块完成自测 |
| 动机 | 现存 6 处基于原生 `BLPOP` 的进程内队列缺乏重试、对账和去重能力，proactive\_exec 的推送丢失问题反复出现 |
| 代价 | RTQ 目前处于"独立期"，未接入任何业务；code-review 遗留 M1-M5/L1-L4 等 11 个修复点需在第一个业务接入前处理 |
| 当前状态 | 组件已落地（commit `8c60929c`）；业务接入路线图在 2.6 待办中，由业务方/运维拍板启动阶段 1 |

---

### ADR-11　W2B 统一缓存层 + singleflight 严格并发控制

| 项目 | 内容 |
|---|---|
| 决策 | 在 `app/kernel/cache/` 建立统一缓存基础设施（keys / codec / redis\_cache / inproc\_cache / observability），singleflight 限制同一 key 最多 5 个并发穿透，所有缓存特性默认 off，通过 env 开关逐步灰度 |
| 动机 | Query rewriter、Planner intent+plan、历史 per-turn、env\_context、MCP 工具结果、memory recall 分散在各自模块中各自处理，无统一失效机制，缓存击穿无保护 |
| 代价 | 所有消费方需改为走 cache wrapper，不能直接调底层服务；singleflight 5 线程上限需根据实际 QPS 调整 |
| 当前状态 | 骨架已落地。W2B-1（Query Rewriter 缓存）与 W2B-2（Planner 缓存）于 2026-07-22 下线，见 ADR-17。其余消费者仍走 `app/kernel/cache/` |

---

### ADR-10　MCPClientManager 提前到 composition 阶段注入（废弃 attach\_memory\_manager）

| 项目 | 内容 |
|---|---|
| 决策 | `MCPClientManager` 通过 `injector` 在 `composition.py` 装配阶段注入到 `ScheduleAgent` 等业务 Agent；`main.py` 的 MCP bootstrap 只做工具发现和热更新监听，废弃历史遗留的 `attach_memory_manager` 后置 hack（P1-12） |
| 动机 | 后置 hack 需要在 lifespan 启动序列中人工排序，稍有错位就导致 Agent 持有空 manager；injection 在构造期完成，类型安全 |
| 代价 | composition.py 需持有对 MCPClientManager 的直接引用，组合根依赖边增加 |
| 当前状态 | 已落地；`attach_memory_manager` 从 `main.py` 移除，lifespan 注释中明确标注"不要再写 attach 类后置 hack" |

---

### ADR-09　MCP 工具发现走 Nacos 动态注册，不走静态列表

| 项目 | 内容 |
|---|---|
| 决策 | MCP 工具通过 `nacos_mcp_discovery` 动态发现，`bootstrap_mcp` + `setup_mcp_watcher` 在 lifespan 内完成首次发现并监听热更新，工具列表变更无需重启进程 |
| 动机 | 静态注册要求每次新增/修改 MCP 工具都发版，外部工具集变更频率远高于核心服务 |
| 代价 | 工具集在进程启动时可能短暂为空（发现延迟）；Nacos 宕机时 MCP 工具发现降级为上次缓存 |
| 当前状态 | 已落地，为生产主路径 |

---

### ADR-08　多层 PII Cleaner 分场景隔离

| 项目 | 内容 |
|---|---|
| 决策 | PII 清洗分为 input 入口清洗、LLM context 注入前清洗、output 出口清洗三层，不同场景（flash\_reply / fast\_reply / 历史落库）各自走对应层级，不共用一条路径 |
| 动机 | 单一 PII cleaner 无法区分"送给 LLM 的上下文"与"回复给用户的文案"对 PII 敏感度的不同要求；过度清洗影响 LLM 推理质量，欠清洗有合规风险 |
| 代价 | 异常路径需独立维护（commit `68a43257` code review P1 修复了 PII cleaner 异常路径复原问题） |
| 当前状态 | 已落地，入口/中间/出口三层均有覆盖 |

---

### ADR-07　ConversationHistoryManager 三级压缩

| 项目 | 内容 |
|---|---|
| 决策 | 历史消息压缩分三级：L1 单轮过长 clip（`HISTORY_LONG_TURN_SUMMARY_MODE`）、L2 多轮摘要（`ConsolidationStrategy`）、L3 手动 `/compact` 显式入口，压缩前保留执行锚点关键词不被摘要吞掉 |
| 动机 | 长会话 token 超限是最高频的 production incident；单一摘要策略会丢失"已开启/完成/提交"等执行锚点，导致 Agent 误判历史操作状态 |
| 代价 | W2A-10 执行锚点豁免逻辑（commit `7c6eed4e` + `d1888365`）需维护关键词白名单，扩展锚点类型时要同步更新 |
| 当前状态 | 已落地；关键词集在 2026-06 扩充后趋于稳定 |

---

### ADR-06　SkillRouter 四级降级链

| 项目 | 内容 |
|---|---|
| 决策 | `SkillRouter.resolve_capability(intent)` 按序尝试四级：exact match → intent\_parse → tag\_match → fallback，每级失败才落到下一级，L3 新增媒体守卫（ADR-16）在 tag\_match 阶段拦截误路由 |
| 动机 | 单级匹配对拼写变体和近义意图的覆盖率不足；多级降级让路由在不牺牲精度的前提下提升召回 |
| 代价 | 四级链增加路由耗时（约 1-5ms）；每级降级都会打日志，高 QPS 下日志量需关注 |
| 当前状态 | 已落地，媒体守卫随 commit `cca2aee0` 补入 |

---

### ADR-05　状态外置（Redis / PostgreSQL / Milvus / Nacos / 对象存储）

| 项目 | 内容 |
|---|---|
| 决策 | 进程内只放计算，所有状态写入外部存储：会话历史→ PostgreSQL（message\_v2）、向量记忆→ Milvus、配置与工具注册→ Nacos、缓存→ Redis、多媒体附件→ 对象存储（TOS）|
| 动机 | 进程崩溃或横向扩容时，任何进程内状态都会丢失或产生不一致；外置后多副本共享同一真理源 |
| 代价 | 所有外部依赖均为硬依赖，无本地 fallback；本地开发需要外部服务全部就绪 |
| 当前状态 | 生产主路径，无例外 |

---

### ADR-04　time\_service 中央时钟（禁止裸 datetime.now()）

| 项目 | 内容 |
|---|---|
| 决策 | 所有时间操作强制走 `app/shared/time_service/`：`now_shanghai()` 替代 `datetime.now()`，内置中文日期解析和时区归一化；pre-commit lint 阻止裸调用合入 |
| 动机 | 容器运行在 UTC，用户在上海时区（UTC+8），裸 `datetime.now()` 导致"定时任务整体晚 8 小时"类 P0 事故 |
| 代价 | 外部依赖（time\_service）注入到几乎所有模块，单元测试需 mock now\_shanghai |
| 当前状态 | 已落地并有 pre-commit 守卫 |

---

### ADR-03　能力清单不入 prompt（`_CAPABILITY_META` 运行时动态注入）

| 项目 | 内容 |
|---|---|
| 决策 | prompt 模板只写占位符 `{{capabilities}}`，运行时由 `CapabilityRegistry.list_for_planner()` 动态填充；`_CAPABILITY_META` 是能力的唯一真理源，Planner 路由只读该元数据 |
| 动机 | 能力从 8 个增长到 25+ 后，静态写入 prompt 导致每加一个能力都需全量回归，且不同场景（悬浮球/主对话）所需能力子集不同，prompt 出现分叉 |
| 代价 | `_CAPABILITY_META` 缺失等同于能力不存在；新增能力必须同时更新 `composition.py` 元数据和 `main.py` 路由注册，两处缺一不可 |
| 当前状态 | 已落地，为架构强约束 |

---

### ADR-02　execution\_contract 契约先行

| 项目 | 内容 |
|---|---|
| 决策 | Planner 输出的 Plan 必须经过 `execution_contract` 校验后才能交给 Executor 执行；LLM 输出不能直接成为执行指令 |
| 动机 | LLM 输出的不可靠性（幻觉、格式漂移）若直接传递到执行层，会产生不可预期的副作用；契约层将不可靠隔离在 prompt 层 |
| 代价 | 增加一次校验开销；契约结构变更时 Planner prompt 与 contract schema 需同步更新 |
| 当前状态 | 已落地，是内核安全边界的核心机制 |

---

### ADR-01　内核与业务分离（composition.py 为唯一组合根）

| 项目 | 内容 |
|---|---|
| 决策 | `app/kernel/` 不感知任何业务模块；`app/composition.py` 是整个项目唯一知道所有业务模块的文件，扮演依赖注入的组合根；`kernel` 禁止 import `modules`，由静态检查 + code review 双守卫 |
| 动机 | 曾试行"自动扫包 + 每个模块自注册"方案，运行两个月后因启动顺序不可预测、灰度能力无法隔离、新人难以定位注册路径而回退 |
| 代价 | 新增业务能力必须在 `composition.py` 显式登记，不能静默生效；遗漏登记导致能力完全不可见 |
| 当前状态 | 已落地，为架构强约束；集中登记使灰度发布时"进程内实际激活的能力集"始终可读 |

---

## 已撤回决策

<a id="已撤回决策"></a>

### D-23　RedisForum 作为多 worker Forum 底层【REVOKED 2026-07-16】

| 项目 | 内容 |
|---|---|
| 原决策 | `RedisForum` 作为 `SharedForum` 的多 pod / 多 worker 部署阶段底层，单 worker 期先委托 `InMemoryForum`；接口契约已完整，未来"只需替换底层即可平滑多 worker 化" |
| 撤回原因 | 生产环境中被诊断为线上"重复推送"事故根因；已下线并将全局 backend 固定为 `InMemoryForum` |
| 当前状态 | `redis_forum.py` 保留于仓库但未挂入运行链路；`InMemoryForum` 为唯一活跃实现，**多 pod 跨进程语义失效为已知 tradeoff，不再作为过渡态** |
| 后续路径 | 多 worker 化不再以"替换 Forum 底层"为路径；候选方案包括 Redis Streams + consumer group、事件总线外置等，需要新方案而非复活 D-23 |
| 相关章节 | [第七章 § Forum：跨 Agent 的通信基础设施](/xiaodong-methodology/07-multi-agent/#Forum：跨-Agent-的通信基础设施) |

---

## 二、版本演进锚点

| 版本 | 时期 | 代表阶段特征 | 标志性交付 |
|---|---|---|---|
| **架构 2.2** | 早期稳定期 | 内核与业务边界确立，composition.py 组合根落地，`_CAPABILITY_META` 体系成型；能力数量 <15，prompt 静态注入问题已暴露但尚在容忍范围 | 四层架构（kernel/modules/shared/infra）定型；静态检查守卫 kernel→modules 单向依赖 |
| **架构 2.3** | 上下文工程期 | 重点解决长会话 token 超限；ConversationHistoryManager 三级压缩机制落地；多轮摘要 ConsolidationStrategy 初版 | W2A 系列上下文优化；HISTORY\_LONG\_TURN\_SUMMARY\_MODE 等上下文裁剪开关 |
| **架构 2.4** | 意图路由与思考管道期 | Planner 意图判定体系重构；思考管道（thinking\_pipeline）ML SHORTCUT 路径引入；PII 多层隔离完整落地；W2B 统一缓存基础设施全线铺开（W2B-0 至 W2B-6）；BootstrapLoader 投影矩阵设计 | commit `a9e5c942`（W2B-0 骨架）至 `8110ad0f`（W2B-6 收官）；媒体生成意图正则系列修复 |
| **架构 2.5** | 快速回复与主动服务期 | flash\_reply §8.1 落库（独立列 `message_v2.flash_reply_content` + 3 层兜底）；BootstrapLoader 投影矩阵"通电"（commit `c17ee361`）；proactive\_service\_exec 链路完整落地；RTQ 通用可靠队列组件独立期落地 | `36c01c65`（flash 独立列）；`8c60929c`（RTQ）；proactive 守门拦截 + 结果落库 |
| **架构 2.6** | 收尾与遗留治理期 | §8.2 延迟门控落地；L1 排他规则 + L3 媒体守卫修复意图误判；ProactiveExec 跳过把系统指令写入长期记忆 | `cca2aee0`；`bb0581fe`；`698a3ad8` |
| **2026-07 至 10** | 单引擎记忆、赛跑、缓存瘦身 | cognitive 下线；四路思考赛跑；W2B-1/W2B-2 下线；上下文前缀稳定默认 full；话题锁与身份分区默认 on；主动服务 Worker 默认关 | 见 ADR-17 / ADR-18 / ADR-19；`app/kernel/flags.py` |

---

## 三、2026-06 归档的遗留位（2026-10-12 未逐条重审）

下面的表来自 2.6 归档，**不是** 2026-10-12 的开放问题清单。其中若干触发条件已经过期或对象已不存在（例如媒体守卫所依赖的 `media_creation` 能力未在 `_CAPABILITY_META` 注册，BootstrapLoader 相关项需另对照代码）。未到新的变量隔离证据之前，不要按这些行直接开工。

### 3.1 BootstrapLoader 接线遗留（5 项，来源：`9d90a88b`）

| 编号 | 描述 | 优先级 | 触发条件 |
|---|---|---|---|
| BL-1 | `user_assets` 静态绑定 —— group 构造期一次性绑定，用户资产中途变更不感知 | HIGH | 进化系统（soul\_override 动态下发）接入时 |
| BL-2 | `agent_type="default"` 一刀切 —— 多场景（悬浮球/主对话）需要差异化 agent\_type | MEDIUM | 悬浮球独立 agent 方案立项时 |
| BL-3 | 两套 prompt 装载路径并存 —— `BootstrapLoader` 路径与旧 SOUL 注入路径尚未对齐，B 文件内容为准 | MEDIUM | 立即：§2.3 SOUL 内容口径对齐（约 1 文件） |
| BL-4 | `casual_chat` P5-4 短路语义偏离 `_GOAL_TO_TIER` 映射表 | LOW | 闲聊分层行为异常率 >5% 时 |
| BL-5 | 双锁 double-check 期间 `user_assets` 重复 IO —— 同 user 并发冷启动时后端被多打 N-1 次 | MEDIUM | 监控显示 `ctx_store.get` QPS 异常高时 |

### 3.2 意图链路遗留（来源：`f2e389f5`）

| 编号 | 描述 | 触发条件 |
|---|---|---|
| IL-1 | `chat.llm_router` 在 `pure_chat` 已定型后仍消耗一次 qwen-flash（A1） | 跑 1 周日志确认收益后动 |
| IL-2 | `query_rewriter` `rewritten=false` 仍消耗一次 qwen-flash（A2） | 同上 |
| IL-3 | `muscle_reflex` 对媒体生成类缺预置 manifest，每次均回落 LLM（A3） | 立即：加 muscle manifest |
| IL-4 | L1 ML API（`predict_general_chat`）日志 `race_winner` 全为 L2，ML API 形同关停（B1） | 立即：排查 `GENERAL_CHAT_ML_API_URL` 与 P95 延迟 |

### 3.3 主动服务执行遗留（来源：`8ff916a6`，2026-06-22 归档）

| 编号 | 描述 | 触发条件 |
|---|---|---|
| PE-1 | 客户端幂等责任移交 —— 当前服务端做幂等，上量前需上游签字确认责任归属 | 上量前 |
| PE-2 | 结果守门字符串白名单 → 结构化 `result_type` 字段，减少误拦 | 守门误拦率 >3% 时 |
| PE-3 | `attachments` 字段契约（`instruction_len` 来源）缺正式文档和 schema 校验 | 多通道接入 attachments 前 |

### 3.4 RTQ 业务接入遗留

| 编号 | 描述 | 触发条件 |
|---|---|---|
| RTQ-1 | M1-M5 code-review 修复点（envelope 稳定性 / mark\_running race / dedup TTL 错配等） | 接入第一个业务前 review |
| RTQ-2 | 6 处现存 `BLPOP`/进程内队列分阶段迁移到 RTQ | 业务方/运维拍板启动阶段 1 |

### 3.5 性能优化遗留（来源：`1ae2b4b5`）

| 编号 | 描述 | 触发条件 |
|---|---|---|
| PO-1 | outfit 子图二次 invoke 去重 | 立即 |
| PO-2 | `ctx_stage2` 并发验证（C1） | 立即 |
| PO-3 | schedule prompt 精简 | 业务方拍板裁剪段 |
| PO-4 | tool\_call 缓存命中率评估（B2） | 等 1 周日志数据 |

### 3.6 闲聊重构 Round 2 真未完成项（来源：`214f5322`）

| 编号 | 描述 | 触发条件 |
|---|---|---|
| CC-1 | P1.5 Skill Guard 重写器 —— `guard_violation` 超阈值后触发 | 监控阈值 |
| CC-2 | `goal_classify` 正向情绪边界调优 | 误判 ≥10 条/周 |
| CC-3 | 极短深度问题误判为闲聊 | 同上 |

---

本清单是工程上下文，不是产品 roadmap，以最新 `docs/架构设计/` 目录文档与 `git log` 为准。

---

[目录](/xiaodong-methodology/) · 上一章：[附录 A — 核心概念词典](/xiaodong-methodology/a-glossary/) · 下一章：[附录 C — 文档代码差异清单](/xiaodong-methodology/c-doc-code-diff/)
