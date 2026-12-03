---
title: "第四章 — 工具系统"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/) · 下一章：[第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/)

# 第四章 — 工具系统

> 让一组会继续变长的业务能力被 LLM 稳定路由，需要的不是更好的 prompt，而是一套有结构的注册、发现与降级机制。2026-10-12：`_CAPABILITY_META` 11 个键，Planner 只看见启动时真正 `register_capability` 的那些。

![SkillRouter 的三级解析](/xiaodong-methodology/figures/04-tools.svg)


---

## 工具系统的起点：一个注册表

小懂的工具系统以 `app/kernel/agent/capability.py` 中的 `CapabilityRegistry` 为核心。它是整个系统里**唯一权威的能力索引**：所有业务 Plugin、所有 MCP 动态工具、所有 Skill 包，只要没有进入这个注册表，对 Planner 来说就不存在。

`CapabilityRegistry` 维护两个内部索引：

- `_capabilities: dict[name, Capability]`：主索引，按能力名称直接命中
- `_tag_index: dict[tag, list[name]]`：倒排索引，支持基于标签的模糊路由

每个注册进来的能力都被封装为 `Capability` 对象。`Capability` 既携带 Executor 执行时需要的 `adapter`（`SubagentAdapter` 实例），也携带 Planner 路由时需要的认知元数据——`description`、`tags`、`actions`、`input_hint`、`planner_hints`、`priority`。这两份信息共存于同一个对象，这是设计上有意为之的：**能力的「是什么」和「怎么调」不分离存储，就不会出现注册了能力但忘记填元数据、或者填了元数据但没挂 adapter 的半吊子状态**。

### 三组核心接口

注册表对外暴露三组主要接口，分别服务于三个不同的消费方：

**register / register_capability（写入侧）**

`register_capability(capability, fallbacks)` 是推荐的注册方式，接受一个完整的 `Capability` 对象。注册时会同步更新倒排索引 `_tag_index`，如果同名能力已存在则先清理旧的标签索引再替换。系统还保留了向后兼容的 `register(adapter, fallbacks)` 方法，从 `SubagentAdapter` 的 `PluginManifest` 自动推导出 `Capability`，让旧调用方无感迁移。

**list_for_planner（Planner 消费侧）**

`list_for_planner()` 返回 `list[CapabilityDescriptor]`，按 `priority` 字段降序排列。`CapabilityDescriptor` 是 `Capability.to_descriptor()` 产出的轻量摘要，只包含 `name`、`description`、`tags`、`actions`、`input_hint`、`planner_hints`，不暴露 `adapter` 引用。这份摘要在运行时被序列化为文本注入 Planner 的 prompt 占位符 `{{capabilities}}`，取代了早期把 25 个能力描述硬编码进 prompt 的做法（详见第一章哲学三）。`input_hint` 字段的存在是有具体考量的：完整的 JSON Schema 参数声明对 token 消耗过高，`input_hint` 是一段自然语言摘要，token 成本低、语义引导效果可控。

**resolve / get_capability（Executor 执行侧）**

`resolve(capability)` 按名称返回 `SubagentAdapter`，直接用于 Executor 发起实际调用；`get_capability(name)` 返回完整的 `Capability` 对象，SkillRouter 用它做合法性校验（比如验证 action 是否在声明的 `actions` 列表中）。

---

## Plugin 协议：每个业务模块如何接入

每个业务模块在 `app/modules/<name>/plugin.py` 里定义一个 Plugin 类。Plugin 没有基类约束，靠协议约定：

1. `name`：字符串，与 `_CAPABILITY_META` 键名一致
2. `manifest`：一个 `PluginManifest` 实例，声明版本、能力标识、side_effect_level、超时时长
3. `execute(step, run_context, *, on_stream)`：异步方法，返回 `SubagentResult`
4. `health_check()`：异步方法，返回 `bool`

以 `app/modules/schedule/plugin.py` 的 `SchedulePlugin` 为例，它的 manifest 声明如下：

```python
_MANIFEST = PluginManifest(
    name="schedule",
    version="1.0.0",
    capabilities=["schedule"],
    side_effect_level="write",
    timeout_sec=30.0,
)
```

`execute` 方法从 `step` 字典中取出 `action`，分发到 `ScheduleGatewayService` 的对应方法（`create_event`、`query_events`、`update_event`、`delete_event`），最终返回 `SubagentResult(status="success"|"failure", payload={...})`。Plugin 本身不感知 Planner，不感知 SkillRouter，不感知 Registry——它只做一件事：拿到 `step`，执行业务逻辑，返回结构化结果。

`app/modules/outfit/plugin.py` 的 `OutfitPlugin` 结构相同，只是 `side_effect_level="read"`，内部调用的是 `OutfitDirectService`。这种一致性不是偶然——它是 Plugin 协议让多个业务模块可以被同一套机制统一管理的前提。

---

## _CAPABILITY_META：真理之源

Plugin 类本身只管执行，不管「描述自己是什么」。描述的职责集中在 `app/composition.py` 的 `_CAPABILITY_META` 字典里。这是整个系统对能力语义的**唯一集中声明**。

每个能力条目的结构如下（以 `schedule` 为例）：

```python
"schedule": {
    "description": "日程管理：创建、查询、修改、删除日程/会议/活动...",
    "tags": ["schedule", "calendar", "remind", "meeting", "appointment"],
    "actions": ["create", "query", "update", "delete"],
    "input_hint": "日程管理：创建、查询、修改、删除日程/会议/活动...",
    "priority": 90,
},
```

部分能力还附带 `planner_hints`，用来向 Planner 声明该能力的约束和特殊处理规则——例如 `scheduled_task` 声明了 `repeat_rule` 只能表达固定粒度的重复周期，无法处理「每周一三五」这类多星期几组合，需要下游拆分。这类约束如果藏在 Plugin 的 execute 方法里，Planner 不可见，会导致生成不合法的 plan；如果硬编码进 Planner prompt，每次变动都要动 prompt。放进 `_CAPABILITY_META`，运行时随 `list_for_planner()` 一并透出，是代价最低的做法。

`_CAPABILITY_META` 和 Plugin 类的关系，呼应的正是第一章的哲学三：`_CAPABILITY_META` 是「内容」，Planner prompt 里只放「形状」（`{{capabilities}}`）。缺少 `_CAPABILITY_META` 条目的 Plugin 虽然可以被注册，但会走兼容路径，元数据为空，Planner 对它几乎不可见——**元数据缺失等同于能力不存在**，这一点在 `register_all_plugins` 的实现里有直接体现。

---

## SkillRouter 的解析顺序

Planner 输出的 plan 里，每一个 step 都携带一个 `capability` 字段。Planner 是一个 LLM，它不总能精确地输出 Registry 里已注册的能力名称。`app/kernel/agent/skill_router.py` 的 `SkillRouter` 在派发之前介入。Tag 路由已经删除，不要再按四级降级读。和第 3 章同一条。

`SkillRouter.resolve_capability(capability, action, intent)` 按下面三级尝试：

**Level 1：精确匹配（exact）**

直接在 Registry 里查找 `capability` 字段的值。命中且 `source != "mcp"` 时立即返回，`confidence=1.0`。之所以排除 `source="mcp"` 的精确命中，是因为 PolicyEngine 只注册 subagent 级能力名（如 `schedule`），不含 MCP 工具级能力名（如 `scheduleAgent_createSchedule`），用 MCP 工具名做精确匹配会绕过策略校验。

**Level 2：Intent 解析（intent_parse）**

Planner 有时会把 capability 和 action 连写成一个字符串，比如 `schedule_create`。`_parse_intent` 方法通过下划线切分提取出 capability 部分（`schedule`）和 action 部分（`create`），分别在 Registry 里验证合法性——能力存在、且 action 在该能力的 `actions` 声明列表中。命中时 `confidence=0.9`，`source="intent_parse"`。

**Level 3：Fallback**

上面都没有命中时，Registry 里有 `general` 就改成 `general`，没有就把原来的 capability 字符串留下。不取第一个已注册能力。`source="fallback"`，置信度 0.3。

Orchestrator 看到 `_resolve_confidence < 0.5` 就不派发，这条步骤记 `STEP_FAILED`。fallback 因此不会真的执行闲聊或某个随便挑出来的能力。

媒体守卫在 `resolve_step()` 的末尾，不在这三级里面。三件事同时成立才把 capability 改成 `media_creation`，并把置信度写成 0.85：当前解析结果是 `general` 或 `general_chat`；用户原句命中媒体生成强信号；Registry 里已经注册了 `media_creation`。没注册就不动。这和第三章的写法一致。检索类请求不走这条改写。

```mermaid
flowchart TD
    A["resolve_capability"] --> B{"精确匹配，且 source 不是 mcp"}
    B -->|"命中"| C["置信度 1.0"]
    B -->|"未命中"| D{"intent 解析"}
    D -->|"action 冲突"| E["置信度 0.0"]
    D -->|"能力已注册且 action 合法"| F["置信度 0.9"]
    D -->|"未命中"| G{"general 已注册?"}
    G -->|"是"| H["改成 general，置信度 0.3"]
    G -->|"否"| I["保留原 capability，置信度 0.3"]
    C --> J{"低于 0.5?"}
    E --> J
    F --> J
    H --> J
    I --> J
    J -->|"是"| K["STEP_FAILED，不派发"]
    J -->|"否"| L{"结果是 general，且媒体强信号，且 media_creation 已注册?"}
    L -->|"是"| M["改写为 media_creation，置信度 0.85，允许派发"]
    L -->|"否"| N["按当前解析结果派发"]
```

整条降级链的最终结果是 `ResolvedCapability` 对象，携带 `capability`、`action`、`confidence`、`source` 四个字段，向上暴露给 Orchestrator 的 `_dispatch_ready_layer`，同时也作为可观测数据点写入 step 的 `_resolve_confidence` 和 `_resolve_source` 字段，为后续的路由质量分析提供依据。

---

## 工具的三个来源

进入 `CapabilityRegistry` 的能力并非只来自 `app/modules/` 的 Plugin。从 `source` 字段可以看出系统设计上预留的三条入口：

**业务 Plugin（source="system"）**

由 `app/composition.py` 的 `register_all_plugins` 在启动时显式注册，不是扫包自发现。名字命中 `_CAPABILITY_META` 的 plugin 合并 description / tags / actions / hints；没有元数据的走兼容注册，不进 Planner 清单。悬浮球不注册独立 capability，请求走主对话管线。

**MCP 动态工具（source="mcp"）**

`app/kernel/plugin_adapter/mcp_bootstrap.py` 在 lifespan 阶段执行工具发现，把通过 Nacos 发现的 MCP 工具也以 `register_capability(capability)` 的方式注入同一个 `CapabilityRegistry`，`source` 标记为 `"mcp"`。热更新时，`mcp_bootstrap` 先清理所有 `source="mcp"` 的旧注册，再重新发现并写入。对 Planner 来说，MCP 工具和业务 Plugin 完全透明——它们都出现在 `list_for_planner()` 的返回列表里，能力来源的差异被 Registry 隔离在了内部。需要注意的是，SkillRouter 的 Level 1 会跳过 `source="mcp"` 的直接精确命中，原因已在上文说明；MCP 工具通常通过 tag 路由或作为下级 Agent 内部工具被调用，而不是作为顶层路由目标。

**Skill 包（source="skillhub"）**

SkillHub 是另一个维度的工具扩展机制，详见第十章。此处仅点到：`Capability.source` 字段的设计预留了 `skillhub` 枚举值，Skill 包可以在运行时动态插入 Registry，与 Plugin 和 MCP 工具共享同一套路由和降级机制。

---

## 为什么 Planner 不直接出工具调用

这是整个工具系统设计里最值得单独说清楚的一个决策。

最初的版本里，Planner 直接输出 `function_call`，Executor 拿到之后直接发给对应服务。这种写法在工具数量少的时候没有问题，但随着工具增长到 50+，随着 MCP 工具在运行时才知道签名，它的代价就暴露出来了：

- Planner 会编造不存在的工具名
- Planner 会省略必填参数
- 工具签名一旦变化，Planner prompt 必须同步更新，不然立即出错
- prompt 里塞满工具签名，token 成本飙升，推理质量下降

小懂把这一层切成了两段职责：**Planner 出意图**（capability + action + params 的语义描述），**Executor 出工具调用**（受 execution_contract 约束的实际 function call）。SkillRouter 是连接两段的缓冲层——它消化 Planner 的不精确输出，保证 Executor 永远拿到一个合法的、Registry 中存在的 capability 名称。

这种分工带来的一个副作用是：即便 Planner 完全换掉（比如换模型、换提示策略），Executor 和 SkillRouter 不需要任何改动，因为它们只消费经过 SkillRouter 规范化之后的 `ResolvedCapability`，不直接消费 Planner 的原始输出。

---

## 一次工具调用失败的降级路径

假设 Planner 输出了一个 Registry 里没有的 capability：

1. 精确匹配 miss。
2. intent 解析也对不上已注册能力和它的 action 列表。
3. Fallback：有 `general` 就写成 `general`，没有就保留原字符串。置信度都是 0.3。
4. Orchestrator 因置信度低于 0.5 跳过派发，这一步变成 `STEP_FAILED`，而不是执行「第一个已注册能力」，也不是静默改去闲聊。

动作冲突是另一条出口：`source="action_conflict"`、置信度 0.0，同样不会派发。媒体改写只有在 `media_creation` 已注册、且前面的解析落在 `general` 上时，才会把置信度抬到 0.85 并放行。

---

这一章想留下的一句话：**工具系统的核心不是工具本身，而是那个让 LLM 的不精确输出和可靠执行之间保持解耦的注册-路由-降级机制。**

---

下一章：[第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/)

---

[目录](/xiaodong-methodology/) · 上一章：[第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/) · 下一章：[第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/)
