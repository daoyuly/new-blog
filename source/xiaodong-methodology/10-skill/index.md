---
title: "第十章 — Skill 系统"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/) · 下一章：[第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/)

# 第十章 — Skill 系统

> Capability 是「做什么」的答案，Skill 是「怎么做」的答案。这两个问题必须分开，因为它们的变化速度和变化来源完全不同。

![Capability 与 Skill 分开](/xiaodong-methodology/figures/10-skill.svg)


---

## 一个没想清楚之前的状态

小懂在 Capability / Plugin 体系稳定之后，很长一段时间内，Agent 的工作方式是硬编码的：Planner 用什么 prompt 做意图识别，Executor 用什么 prompt 做任务计划，日程节点用什么 prompt 解析用户指令 —— 这些都是 Python 常量，写死在 `planner_agent/slow_thinking.py` 和各个 `prompts/*.py` 里。

这带来一个结构上的不对称：业务侧要调整「能力」，改 `_CAPABILITY_META` 一行元数据就够了；但业务侧要调整「Agent 怎么做」——比如让日程理解节点用不同的措辞规范、比如让意图识别对某类用户有不同的偏好权重 —— 就必须修改 Python 代码、走完整的发布流程。

Skill 系统是为了填平这个不对称而引入的。它不是取代 Capability，而是给 Capability 的内部逻辑提供一个**可替换、可版本化、可从外部加载**的托管层。

---

## Skill 是什么

Skill 是可以被注入到 Agent 或 Capability 内部的「工作方式」单元。

在代码里，最基础的 Skill 表示是 `SkillEntry`，定义在 `app/kernel/agent/skills.py`。它有几个核心字段：

- `skill_id`：使用 `"<agent>.<function>"` 命名约定，例如 `planner.intent`、`planner.plan`、`schedule.interpret`、`schedule.respond`，这套约定让按 id 精确查找和按意图范围查找可以无缝互换
- `version`：语义化版本号，如 `"1.0.0"` / `"2.0.0"`，支持多版本共存与精确版本回退
- `prompt_template`：Jinja2 模板字符串，是 Skill 的核心内容
- `applies_to`：声明这个 Skill 覆盖哪些 intent 范围，例如 `["planner"]`、`["chat", "plan"]`

一个 Skill 不承载业务路由的目标（那是 Capability 的职责），它承载的是**到达目标之后，Agent 用什么方式去完成它**。

---

## SkillRegistry：注册、版本与检索

`SkillRegistry`（`app/kernel/agent/skills.py`）是基础的 Skill 管理器。它提供三种访问路径：

- `register(entry)`：注册一条 Skill。同一 `skill_id` 可以多次注册不同版本，内部维护版本历史，每次 `register` 的新版本成为默认最新版
- `get(skill_id, version=None)`：精确检索。不带 version 时返回最新版本，带 version 时从历史中精确取回（用于灰度验证或回滚对比）；不存在时抛 `KeyError`
- `try_get(skill_id)`：安全检索，不存在时返回 `None`，供调用方优雅降级
- `find_by_intent(intent_name)`：按 `applies_to` 字段做范围查找，返回第一个覆盖了目标 intent 的 Skill
- `known_intents()`：聚合所有已注册 Skill 的 `applies_to` 字段，返回整个 Registry 所知道的意图名称集合

`known_intents()` 的存在意味着 Registry 本身就能自描述 —— 系统不需要在别处维护一份 intent 的枚举，Registry 就是那份枚举。

从 `test_skills_registry.py` 里可以看到这套接口的行为边界：同 id 注册两个版本之后，`get()` 返回最新，但 `get(version="1.0.0")` 仍然能取到 v1；`find_by_intent("plan")` 返回 `applies_to` 包含 `"plan"` 的那条 Skill，而不是必须完全匹配 `skill_id`。这给了调用方两种不同粒度的查找方式，可以按需选用。

---

## SkillHub：技能集合与 Slot 映射

如果说 `SkillRegistry` 解决的是「怎么存、怎么找单条 Skill」，那么 `SkillHub`（`app/kernel/agent/skill_hub.py`）解决的是「一个 Agent 实际要用的所有 Skill，怎么组装成一个可工作的整体」。

SkillHub 引入了几个新的数据结构：

**`SkillSlot`**：Manifest 内部的单个工作槽位。每个 Slot 有一个 `slot_id`、一个 `prompt_template`（可以包含 `{{ ref:<name> }}` 占位符引用外部 reference 文件），以及 `variables` 声明（这个 prompt 里用到了哪些运行时变量，如 `available_capabilities`、`conversation_history`）。

**`SkillManifest`**：一个完整技能包的描述单元。它包含 `skill_id`（如 `"intent-planner"`）、`version`、`display_name`、`description`、`scope`、`applies_to`、多个 `SkillSlot`（存在 `slots` 字典里，key 是 slot 名称）、`references`（外部文件内容的键值对）、以及 `mixins`（允许把其他 Manifest 的某个 Slot 内容注入到自己的模板里）。

**`SkillHubService`**：管理所有 Manifest 的服务层。核心操作有：
- `initialize(defaults)`：接收 `SkillManifest` 列表完成初始化
- `get_manifest(skill_id)`：按 id 取回 Manifest
- `resolve_slots(manifest)`：把 Manifest 的所有 Slot 展开成 `{slot_name: rendered_prompt}` 的字典，过程中处理 `{{ ref:<name> }}` 替换和 mixin 注入
- `build_registry()`：把所有 Manifest 展开成 `SkillEntry`，构建出可供 Agent 直接查询的 `SkillRegistry`

`resolve_slots` 的防护机制值得注意：mixin 注入有循环检测，如果 Manifest A 的 mixin 指向了自身，`resolve_slots` 会跳过这条注入而不是陷入无限递归；如果 mixin 指向的 source Manifest 不存在，同样跳过而不报错，保证不会因为一条 mixin 配置错误让整个 Hub 崩溃。

以 `"intent-planner"` 为例：它有 `intent` 和 `plan` 两个 Slot，分别对应意图识别 prompt 和计划生成 prompt。调用 `resolve_slots` 之后得到的是两个渲染完成的 prompt 字符串，Planner Agent 直接取用，不再需要从 Python 常量里找。

---

## SKILL.md 包加载：skillhub/ 目录约定

`SkillPackageLoader`（`app/kernel/agent/skill_package_loader.py`）的职责是把 `skillhub/` 目录树翻译成 Manifest 可消费的 references 字典。

目录约定如下：

```
skillhub/
  <skill_id>/
    SKILL.md                  — 技能文档（YAML frontmatter + Markdown 正文）
    references/
      <ref_name>.md           — 参考文件
  traits/
    <category>/
      <name>.md               — SkillTrait 定义文件
```

`load_references(skill_id)` 扫描 `skillhub/<skill_id>/references/` 目录下的所有 `.md` 文件，返回 `{filename_stem: file_content}` 字典。这个字典被填入 `SkillManifest.references`，之后 `resolve_slots` 在渲染模板时，把 `{{ ref:<name> }}` 替换为对应 reference 的文件内容。

这条机制让「修改 Agent 的工作方式」变成了一次**纯文本文件的编辑**：业务侧改 `skillhub/planner/references/intent-prompt.md`，下次服务启动时 `SkillPackageLoader` 重新加载，Planner 就用新的意图识别 prompt 工作。整个过程不触碰任何 Python 代码。

`default_hub_skills.py` 的工厂函数里有一段典型的加载模式，以 `_intent_planner()` 为例：

```python
refs = SkillPackageLoader().load_references("planner")
intent_prompt = refs.get("intent-prompt", "").strip() or INTENT_SYSTEM_PROMPT
```

优先用 `skillhub/planner/references/intent-prompt.md` 的内容，文件不存在或为空时 fallback 到 Python 常量 `INTENT_SYSTEM_PROMPT`。这个 fallback 链保证了 skillhub 目录残缺或首次部署时，系统仍然可以用代码内置的 prompt 正常工作。加载结果通过 `logger.info` 记录 `intent_source=skillhub` 或 `intent_source=fallback`，让运维能从日志里确认当前实际用的是哪份 prompt。

`test_skill_hub.py` 的 `test_casual_chat_injects_skillhub_skill_md` 用例验证了完整注入链：`skillhub/casual-chat/SKILL.md` 的正文被加载进 `chat` manifest 的 references，`resolve_slots` 之后 `respond` slot 的内容里不再有 `{{ ref: }}` 占位符，而是真正的 SKILL.md 文字；同理，`test_scheduled_task_injects_task_intention_restoration` 验证了 `skillhub/task-intention-restoration/SKILL.md` 注入到 `scheduled-task-advisor` manifest 的 `scheduled_task.interpret` references。

---

## SkillTrait：可复用的横切片段

`SkillHub` 还引入了 `SkillTrait`，用于管理跨 Manifest 共享的 prompt 片段。与 mixin（引用另一个 Manifest 的整个 Slot）不同，Trait 是更细粒度的横切注入 —— 典型案例是 CRUD 规范片段，它需要出现在日程的 interpret slot 里，也需要出现在记事本的 interpret slot 里，但它本身不属于任何一个具体的 Manifest。

`TraitLoader`（同在 `skill_hub.py`）从 `skillhub/traits/<category>/<name>.md` 扫描加载所有 Trait，每个文件的 YAML frontmatter 定义 trait_id、priority、applies_to 等元数据，frontmatter 之后的正文是 prompt_template。

`default_traits()` 函数（`app/kernel/agent/default_hub_skills.py`）收集系统默认的 CRUD traits，从 `skillhub/` 对应文件加载，失败时 fallback 到 `app/kernel/agent/base_prompts` 里的 Python 常量。

---

## DB Loader：运行时动态加载与覆盖

`SkillDbLoader`（`app/kernel/agent/skill_db_loader.py`）解决的是另一类问题：如果需要给**特定用户**定制 Skill，或者需要在**不重启进程**的前提下动态更新某条 Skill，应该怎么做。

数据源是统一表 `user_agent_context`（`kind='skills'`），JSONB 字段 `content` 存储 Skill 快照列表。

`SkillDbLoader` 的设计要点：

- **进程内 L2 缓存**：用 `_cache` + `_cache_ts` 实现，默认 TTL 为 `_CACHE_TTL_SECONDS`，LRU 驱逐防止无限膨胀（超出 `_MAX_CACHED_KEYS` 时移除最久未访问的条目）
- **按 user_id + agent_type 隔离**：缓存 key 由这两个维度组合，不同用户之间完全隔离
- **用户无记录时返回空列表**：由调用方（`composition.py` 里的 `register_all_plugins`）决定是否 fallback 到系统默认 SkillRegistry
- **Jinja2 SandboxedEnvironment 渲染**：`render_skill_prompt(template, variables)` 使用沙箱环境渲染，防止模板注入攻击

从 `composition.py` 的 `register_all_plugins` 签名里可以看到 `skill_loader` 参数：若传入，`ScheduleAgentSubagent` 会在每次请求时用 `load_for_user(user_id)` 把用户级 Skill 叠加在系统默认 SkillRegistry 之上。这条路径支持「同一个 Agent，不同用户用不同工作方式」的场景，而且整个叠加逻辑对 Agent 透明 —— Agent 只看到一个合并后的 SkillRegistry，不需要关心数据来自哪里。

---

## 默认技能：开箱即用的系统集

`default_skills.py` 和 `default_hub_skills.py` 是两条平行的默认集合，对应 SkillHub 体系的两个层次。

`build_default_skill_registry()`（`default_skills.py`）构建轻量的 `SkillEntry` 级别 Registry，包含 `planner.intent`、`planner.plan`、`schedule.interpret`、`schedule.respond`、`schedule.suggest` 等基础条目，prompt 模板从 Python 常量 import，作为无任何外部依赖时的保底 Registry。

`default_hub_manifests()`（`default_hub_skills.py`）构建完整的 `SkillManifest` 级别集合，工厂函数列表为 `_FACTORIES = (_intent_planner, _casual_chat, _smart_schedule_advisor, _pagination_guide, _scheduled_task_advisor)`，覆盖五个核心技能包，版本 `"2.0.0"`，每个都尝试从 `skillhub/` 加载、失败时降级到代码常量。`SkillHubService.build_registry()` 把这五个 Manifest 展开后，生成的 Registry 里包含 `planner.intent`、`planner.plan`、`chat.respond`、`chat.tool_respond`、`schedule.interpret` 等全量条目。

`composition.py` 在 `register_all_plugins` 里接受可选的 `skill_hub` 参数：传入时走 SkillHub 路径，为 `None` 时 fallback 到 `build_default_skill_registry()`。这保证了系统在 SkillHub 尚未完全初始化（比如启动早期、或测试环境中不想拉 skillhub 文件）时，仍然能用内置 Registry 正常运转。

---

## SkillRouter：技能的路由入口

`SkillRouter`（`app/kernel/agent/skill_router.py`）是 Skill 系统对外暴露的路由接口，供 Agent 节点在运行时查找当前应该用哪条 Skill。它持有 `SkillRegistry` 的引用，通过 `find_by_intent`、`get` 等方法把 Agent 的内部请求转化为具体的 Skill 检索。

SkillRouter 与 `plugin_adapter/` 里的 `SkillRouter`（媒体 / 执行器层面的路由）是不同层次的概念：前者是「从 Registry 里找到对应 Skill」，后者是「把执行请求路由到对应 Capability」。两者都叫 router，但一个在 prompt 层面工作，一个在意图路由层面工作，是分工明确的两个组件。

---

## Capability 与 Skill 的本质区别

这是 Skill 系统最容易被混淆的地方，值得单独厘清。

**Capability** 是意图路由的目标。Planner 识别出意图，Orchestrator 把意图映射到一个 Capability（日程、记事本、穿搭……），然后 Executor 调用这个 Capability 的 action。Capability 回答的问题是「这件事交给谁来做」。

**Skill** 是 Capability 内部的可替换逻辑。在 Capability 确定之后，具体执行节点的 prompt 从哪里来、用什么版本、是否针对当前用户定制 —— 这是 Skill 的问题。Skill 回答的问题是「这件事具体怎么做」。

从依赖方向上看：Capability 是入口，不依赖 Skill；Skill 被 Capability 内部的 Agent 节点消费。在 `composition.py` 的 `register_all_plugins` 里，`skill_hub` 是和 `skill_loader` 并列的构造参数，而不是 Capability 定义的一部分 —— 这不是偶然的设计，而是有意把「能做什么」和「怎么做」的关注点分离在不同层。

一个直观的类比：Capability 是「门诊科室」，Skill 是「这个科室的诊疗规范手册」。换一本手册，科室还是那个科室，但医生的诊断流程可以完全不同。

---

## 真实价值：不改代码即可调整工作方式

Skill 系统的工程价值，不在于它引入了多少新的抽象，而在于它把「修改 Agent 工作方式」这件事的成本从**代码变更 + 发布流程**降到了**修改一个 Markdown 文件**。

具体路径是：修改 `skillhub/<skill_id>/references/<ref>.md` → 重启服务（或将来支持热加载）→ `SkillPackageLoader.load_references()` 读入新内容 → `SkillManifest.references` 更新 → `resolve_slots` 渲染出新的 prompt → Agent 节点用新的工作方式运行。

整个链路里，产品侧、运营侧、甚至非工程师都可以直接编辑 `.md` 文件、走 Git PR 流程，而不需要理解 Python 代码结构。灰度也因此变得更容易：在 `SkillDbLoader` 路径下，可以通过往 `user_agent_context` 里写入特定用户的 Skill 快照，让 A/B 测试精确到单个用户维度，而其他用户完全不受影响。

这条能力是 Skill 系统存在的最终理由。

---

## 这一章想留下的一句话

> Capability 是「能做什么」的静态声明，Skill 是「怎么做」的动态配置 —— 把这两个问题分开，才能让 Agent 的能力边界由架构把守，而工作方式由业务自主演进。

接下来的一章将探讨小懂如何在不停机的前提下让整个系统持续演进：[第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/)。

---

[目录](/xiaodong-methodology/) · 上一章：[第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/) · 下一章：[第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/)
