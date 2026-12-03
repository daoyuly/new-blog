---
title: "第八章 — 权限与安全策略"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/) · 下一章：[第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/)

# 第八章 — 权限与安全策略

一个 Agent 的危险不在于它不够聪明，而在于它太过「配合」。当 LLM 接受了任何格式的指令、信任了任何来源的输入、把任何意图转化为行动，系统就失去了最后一道防线。小懂的安全策略，不是一道墙，而是一套关卡：每一层只做自己该做的那件事，串联起来，才构成从输入到副作用的完整护栏。

---

## 一、安全边界的形状

小懂的安全检查分布在请求生命周期的五个位置：

1. **输入消毒**（`SafetyInterceptor` 输入侧）：用户输入进入 LLM 之前，检测注入、参数篡改、PII 混入、上下文污染。
2. **策略评估**（`PolicyEngine`）：能力调用前，判断这次 `(capability, action)` 是否被当前实例授权。
3. **契约校验**（`execution_contract`）：Planner 输出的 plan 进入 Executor 前，对照预先声明的契约做结构性验证。
4. **敏感操作守卫 + 幂等控制**（`sensitive_actions` / `IdempotencyManager`）：执行前检测是否触发额外门槛，以及同一意图在窗口期内是否已执行。
5. **审计落库**（`audit` / `trigger_audit`）：每一次关键决策和副作用触发，生成不可篡改的记录，供事后回放与合规核查。

这五层不是串行堵塞的瀑布，而是职责分明的关卡。下面逐层展开。

---

## 二、输入消毒：`SafetyInterceptor`

`app/kernel/security/safety.py` 中的 `SafetyInterceptor` 是第一道关卡。它持有一个规则链，按序对输入文本执行检测，任一规则返回 `safe=False` 则整条链短路、请求被拦截。

规则链在初始化时组装：`InjectionDetectionRule`（提示词注入）、`ParameterTamperRule`（参数篡改）和 `TruthfulnessRule` 是默认成员。输入侧还提供了 `PIIInputRedactionRule`，对用户消息中夹带的身份证号、手机号等敏感字段做 NFKC 归一化后脱敏——全角数字「１１０」和带分隔符的变体都会被打平后匹配，防止绕过。

输出侧对应 `PIIOutputRedactionRule`，通过环境变量 `PII_OUTPUT_REDACTION_MODE` 控制三档行为：`off` 不启用、`shadow` 仅检测记录、`on` 改写脱敏。`force_mode` 参数允许 `memory_pii_guard`、`health_pii_guard`、`compression_pii_cleaner` 等调用方在不修改全局环境变量的前提下强制指定模式——这是一个典型的「特性开关精细化」设计：全局默认保守，局部场景可精准提权。

`sanitize_context_text()` 是输入侧的另一个工具，对注入 LLM prompt 的附属文本（`text_ref`、`page_context`、`recalled_memories`）做轻量清洗，不阻断请求，但剥离已知注入模式，减少 LLM 被旁路上下文操控的风险。

---

## 三、策略评估：`PolicyEngine`

`app/kernel/security/policy_engine.py` 的 `PolicyEngine` 解决一个简单问题：这个 Agent 实例，有没有权限调这个能力的这个动作？

`PolicyEngine` 内部维护一张 `_allowed` 字典，键为 `capability`，值为允许的 `action` 集合（`None` 表示该 capability 下所有 action 均被允许）。两个方法构成接口：`allow(capability, actions)` 在构建期注册授权，`check(capability, action)` 在运行期评估，命中则通过，未命中则抛出 `PolicyDeniedError(capability, action)`。

这一层的职责是：**组合根决定哪些能力组合被允许，运行时只做查表，不做推断**。`composition.py` 的构建期调用 `policy_engine.allow(...)` 完成装配；请求到达时，Orchestrator 在进入执行路径前调用 `check`，失败立即截断，不让任何未授权的 `(capability, action)` 进入下层。

`PolicyDeniedError` 携带了 `capability` 和 `action` 字段，调用方可以精准地将拒绝原因写入日志或返回给上层路由，而不是一个含糊的「调用失败」。

---

## 四、契约校验：`execution_contract`

`app/kernel/security/execution_contract.py` 是第一章哲学二「契约先行」的物理落地。

Planner 输出的每一条 plan 在进入 Executor 之前，必须通过契约校验：允许的 capability 集合、每个 action 的参数 schema、输出的结构化字段，均在契约中预先声明。不符合契约的 plan 直接 `reject`，不会污染 Executor 的执行队列。

契约校验带来三个工程上的收益：错误在编排层暴露（不在执行层炸），每一次校验失败都有埋点可反向调优 Planner 的 prompt，Executor 与 Planner 可以独立迭代而不需要互相协商边界。代价是契约需要随能力演进——新增 action 必须更新 contract schema——但这笔成本是可计划、可追踪的，而它换来的是「Planner 出了 Executor 不认识的工具」这类事故的彻底消失。

`app/kernel/agent/execution_contract.py` 是 agent 层的对应实现，与 security 层的契约定义共同构成约束闭环。两份文件的分工是：security 层定义约束规则，agent 层在执行路径上施加校验。

---

## 五、敏感操作守卫：`sensitive_actions`

`app/kernel/agent/sensitive_actions.py` 维护两张表：`SENSITIVE_ACTIONS` 和 `EMERGENCY_KEYWORDS`。

`SENSITIVE_ACTIONS` 是 `(capability, action)` 的白名单集合。`is_sensitive_action(capability, action)` 做两步匹配：精确命中 `(capability, action)` 或通配命中 `(capability, "*")`，任一满足即返回 `True`。被标注为敏感的动作，在 W2D-3 阶段由 `SkillRouter` 拦截，命中时直接返回 `NOT_AVAILABLE` 加上固定的用户可见文案，不再下发执行。

`EMERGENCY_KEYWORDS` 覆盖 110/120/119 及其谐音（「幺幺零」「幺二零」「幺幺九」）和中文严重词（急救、报警、求救、救命）。`detect_emergency_keyword()` 在匹配前先做 NFKC 归一化，数字短号用带词边界的正则匹配，并设置了单位词排除列表（「路」「斤」「大队」「米」），防止「110 路公交」「120 斤」被误杀——这是 DH-8 修复（2026-06-15）引入的精度改进。

`SENSITIVE_ACTIONS` 还是 CI 校验的数据源：`scripts/check_sensitive_actions.py` 扫描生产代码，防止新增的敏感动作未在白名单中声明。这将人工容易遗漏的合规检查变成了自动化门控。

`location_auth.py`（`app/kernel/security/location_auth.py`）是同一思路的地理域版本：`location_auth_mode()` 读取 `LOCATION_AUTH_MODE` 环境变量，三档控制（`off` / `shadow` / `enforce`）。涉及敏感地理操作时，agent 层在执行前查询当前模式，决定是放行、仅记录还是强制拦截。默认 `off` 保证上线初期零副作用，逐环境手动提升。

---

## 六、幂等控制：`IdempotencyManager` 与日程域幂等

LLM 会重试。用户会重发。网络会超时后重连。如果同一意图触发多次执行，创建两条一模一样的日程、发出两条推送通知、扣两次账，这类副作用的损失远比响应延迟更难弥补。

`app/kernel/security/idempotency.py` 的 `IdempotencyManager` 用 `check_and_set(key, user_id)` 做原子检查：同一 `(key, user_id)` 在 TTL 窗口内只有第一次返回 `True`（「你是第一个，去执行」），后续全部返回 `False`。TTL 默认 30 分钟，足够覆盖 Orchestrator `MAX_RETRIES=3` 的重试窗口和业务 clarification 流程，也可通过 `IDEMPOTENCY_TTL_SECONDS` 环境变量覆盖。

过期清理采用摊销策略：每次 `check_and_set` 触发一次增量清理，O(1) 均摊，不需要后台线程。`RedisIdempotencyManager` 是进程级内存存储的 Redis 升级版，用 `SET NX EX` 保证原子性，进程重启后状态不丢；Redis 不可用时自动降级到内存父类，保持接口语义不变。

日程领域有更细粒度的幂等需求，由 `app/kernel/agent/schedule_idempotency.py` 的 `ScheduleDedupGuard` 承担。它不依赖全局 key-TTL，而是在调用方传入的 `existing` 记录列表上做结构化比对：`TitleNormalizer.normalize()` 先对标题去空白、去标点、转小写（防止「开会」和「开 会」因空格差异产生重复创建），再与 `scheduled_at`（截断到秒、去除亚秒差异）联合比对，返回 `(is_new, dup_id)`。

`schedule_dedup_mode()` 用五档环境变量（`off` / `log` / `warn` / `shadow` / `on`）控制拦截力度，默认 `off`。`trigger_audit_mode()` 采用完全相同的五档模式，体现了团队在特性开关上的一致范式：**默认零副作用，逐环境手动提升，不可知值降级为 off**。

`app/kernel/agent/schedule_delete_fallback.py` 解决删除操作的对称问题。删除日程时，用户描述可能模糊（「删掉那个会议」），匹配结果分为四种策略：`EXACT_MATCH`（精确唯一命中，直接删）、`MULTIPLE_MATCHES`（多条命中，向用户展示列表澄清）、`FALLBACK_LIST`（零命中但有候选，返回最近 N 条供用户确认）、`NO_MATCH`（完全无候选，告知用户）。`DeleteResolution` 数据类将策略、命中 ID 集合、候选列表、用户可见文案打包为不可变结构，调用方直接渲染 `user_facing_text` 而不需要再做判断分支——这是「决策结果携带展示文案」的工程习惯，让模糊场景的降级有可预期的输出。

---

## 七、审计落库：`audit` 与 `trigger_audit`

`app/kernel/security/audit.py` 的定位是通用决策审计：关键路径上的每一次策略评估结果、敏感动作的触发记录、执行契约的 reject 事件，都可以通过审计接口写入持久存储，供事后回放与合规核查。

`app/kernel/agent/trigger_audit.py` 是日程触发链路的专项审计层（W3-10）。`TriggerAuditRecord` 是不可变数据类，字段包括 `record_id`（UUID4）、`schedule_id`、`user_id`、`fired_at`、`status`（`AuditStatus` 类型，枚举 `fired` 等状态）、`executed_truly`（bool，是否真实执行）和 `error_reason`。工厂函数 `create_audit_record()` 自动生成 `record_id`，调用方提供其余字段。

`executed_truly` 的语义与 `execution_contract.py` 中 `ExecutedAction.executed_truly` 完全一致：仅当下游通道回执成功时为 `True`；**禁止 LLM 自评填写**。这一约束是真实性契约（W2D-1）在审计层的延伸——LLM 说「已发送」不等于发送成功，只有通道回执才算数。

`trigger_audit_mode()` 同样走五档环境变量，`off` 为默认。`shadow` 模式生成记录并打日志但不持久化，适合上线前验证审计字段是否完整，不引入存储依赖。

---

## 八、真实张力

安全检查不是免费的。两个长期存在的工程张力值得正视。

**延迟成本**。每增加一层检查都有延迟。`SafetyInterceptor` 的正则匹配和 `PolicyEngine` 的字典查表开销极低，但 `IdempotencyManager` 的 Redis `SET NX` 在高并发下会引入网络 RTT。当前的选择是：纯内存计算的检查（注入检测、策略查表、契约校验）在请求路径上同步执行；需要外部 IO 的操作（Redis 幂等、审计落库）通过特性开关默认关闭或 `shadow` 降级，避免在未验证场景下引入强依赖。

**多节点分摊**。Agent Loop 中，Orchestrator、Planner、Executor、SkillRouter 各自是一个节点，同一条请求会流经多个节点。如果每个节点都重复做全量安全检查，既浪费又意味着检查逻辑散落在多处。小懂的解法是职责分层：`PolicyEngine` 检查在 Orchestrator 入口做一次，契约校验在 Planner 输出到 Executor 的边界做一次，敏感动作守卫在 SkillRouter 路由前做一次，审计在副作用节点之后做。每个节点只做该节点视角上才能做的检查，不重复，不遗漏，检查的位置和它防护的操作在物理上相邻。

---

这一章想留下的一句话：

> **安全不是最后的兜底，而是每一层决策边界上的成本最低处置**——在距离副作用最近的地方设检查点，在不确定处默认关闭，在需要时精准提权。

![安全检查点的顺序](/xiaodong-methodology/figures/08-policy.svg)


接下来进入 [第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/)，看小懂如何通过 Nacos 动态发现工具、热更新 MCP 客户端，以及这套机制如何与 Agent Loop 解耦。

---

[目录](/xiaodong-methodology/) · 上一章：[第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/) · 下一章：[第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/)
