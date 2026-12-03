---
title: "第十五章 — Prompt 工程"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十四章 — 可观测性](/xiaodong-methodology/14-observability/) · 下一章：[第十六章 — 工程范式](/xiaodong-methodology/16-engineering-paradigms/)

# 第十五章 — Prompt 工程

Prompt 是 Agent 的源代码。对于一个有 25 个以上业务能力、每天处理数以万计真实对话的系统，这句话的分量远比它听起来的重。一个格式错误的输出约束、一个被遗漏的边界说明、一个措辞略微含糊的能力描述——任意一处微小的偏差，都可能在某个特定的用户输入下让整条链路走偏。小懂的 Prompt 工程，从来不是写几行"你是一个 AI 助手"就算完。它是一套有明确分层、有运行时组装规则、有版本与灰度管控的子系统。

![Prompt 放形状，运行时填内容](/xiaodong-methodology/figures/15-prompt.svg)


---

## 一、分层体系：四层加一道守卫

小懂的 Prompt 体系分为四个主要层次，从内核到业务、从静态到动态依次展开，最外侧还挂着一道安全守卫。

**第一层：base_prompts（系统级基础能力）**

`app/kernel/agent/base_prompts.py` 是跨业务域的通用 Prompt 常量库。它不属于任何具体模块，存放的是所有带 CRUD 操作的 Agent 都需要遵守的行为规范——创建时不得编造未经工具返回的 ID 或时间；查询时若结果超出单页上限，必须先给统计摘要再截断展示；删除前须按既定话术确认；多条匹配时用编号列表展示并提示"请回复数字选择"。这些约束以常量形式存在，由 `SkillHub` 和 `SkillRegistry` 在构建技能包时按需引用。之所以把它们集中在内核层而不是散落在各业务模块里，正是「内核不感知业务」哲学的反面：业务可以共享内核规范，但内核绝不向下反向依赖任何业务模块。

**第二层：Planner（意图识别与任务规划）**

Planner 是整个调度链路里 Prompt 最密集的环节，也是责任最重的地方。它被拆成两条路径：

快思考路径（`app/kernel/agent/planner_agent/fast_thinking.py`）用轻量模型在 1-3 秒内处理看起来简单的单一意图输入。其核心是 `FAST_INTENT_SYSTEM_PROMPT`，这个常量以 Skill ID `planner.fast_intent` 注册到 `SkillRegistry`，在 `default_skills.py` 的 `_planner_fast_intent_skill()` 中完成绑定。快思考路径没有多余的上下文注入，目的是让 LLM 在最短时间内给出一个高置信度的意图分类；一旦识别结果的置信度低于全局阈值 `CONFIDENCE_THRESHOLD`，或者检测到多意图信号，就立刻退出，把任务交给慢思考。

慢思考路径（`app/kernel/agent/planner_agent/slow_thinking.py`）承接复杂、多意图、语义模糊的输入。它的 Prompt 构建由 `_build_intent_prompt()` 和 `_build_plan_prompt()` 两个函数负责，分别对应意图识别阶段和任务规划阶段。这两个函数的核心入参都是 `available_capabilities: str`——能力清单在运行时从外部注入，函数本身只声明占位符的位置，不硬编码任何具体能力的描述。

**第三层：模块业务 Prompt**

每个业务模块在自己的目录下维护专属的 Prompt 模板，与 `nodes/` 目录并列。日程模块的 `app/modules/schedule/skill_prompts.py` 是其中最复杂的一个，覆盖了 `interpret`（语义解析）、`respond`（回复生成）、`suggest`（智能建议）三个 LLM 节点。该文件的模块文档明确说明了它与 `prompts.py` 的关系：`prompts.py` 定义基础常量作为 `SkillRegistry` 的 fallback；`skill_prompts.py` 定义增强版，通过 `SkillHub` 注册后覆盖基础版本，融入了完整的业务规则、边界处理和多轮交互策略。

闲聊模块（`app/modules/casual_chat/`）的 Prompt 组装逻辑集中在 `nodes/respond_helpers/prompt_assembly.py`。该文件的核心设计是把含有四个易变占位符（`env_info`、`preference`、`context`、`history`）的模板拆成静态骨架与动态尾段两部分——静态骨架用于构建可被 LLM provider 缓存的系统消息前缀（L0 cacheable system），动态尾段在每次请求时重新拼装。这与 `prefix-stable` 机制配合，在不损失灵活性的前提下最大化 prompt cache 命中率，直接降低每次请求的推理延迟和 token 费用。

**第四层：output_protocol（输出协议）**

`app/kernel/agent/output_protocol/` 解决的问题不是"让 LLM 输出什么内容"，而是"让 LLM 的输出落进结构化字段，使下游能可靠解析"。这个子系统以 `BlockBase`（`blocks/base.py`）为基础，定义了 `id`、`type`、`status`、`meta` 四个公共字段，派生出 `text`、`action_card`、`image_card`、`map_card`、`product_card`、`reference_list`、`user_info_card`、`error_tip` 等具体 block 类型。`serializer.py` 实现了 `PostType → Block SSE` 的有状态状态机，把内部 `ForumPost` 按 `mapping.py` 里的 `MappingProxyType` 转成前端可直接消费的 SSE 事件序列（`message_start` → `block_start` → `block_delta` → `block_end` → `message_end`）。从 Prompt 工程视角来看，`output_protocol` 是 Prompt 约束的"执行机构"——它把 Prompt 里关于输出格式的指令，翻译成运行时可验证的结构化数据。

**守卫层：跨能力保护与安全兜底**

`app/kernel/agent/planner_agent/cross_capability_guard.py` 在意图识别之后、能力路由之前扮演守卫角色，负责检测跨能力冲突和越权路由。这一层的存在是因为 Prompt 本身无法做到数学意义上的精确约束——LLM 总有小概率生成不符合预期的意图标签，守卫层提供了确定性兜底。

---

## 二、动态注入：Prompt 只声明形状，内容由运行时填

第一章哲学三已经说清楚了这个设计的来由：当 Planner Prompt 硬编码 25 个能力描述时，单这段文字就占了 3500+ token，而且每新增一个能力都要重新回归测试全部 25 个，因为新能力的措辞可能影响 LLM 对其他 24 个的判断。解决方案是把 Prompt 里的"内容"抽出来，只保留"形状"。

慢思考路径里，`_build_intent_prompt()` 和 `_build_plan_prompt()` 的模板里只写 `{{capabilities}}`；在实际调用时，`available_capabilities` 由 `CapabilityRegistry.list_for_planner()` 在运行时拼出，传入这两个函数。这意味着新增一个业务能力，只需在 `app/composition.py` 的 `_CAPABILITY_META` 里追加一条元数据，Planner Prompt 本身一行都不改。

同样的范式贯穿上下文构建的其他维度。慢思考路径（`slow_thinking.py`）在组装 user 侧消息时，会依次注入多路上下文：

- **环境信息**：`format_env_context_for_prompt(env_context or {})` 把当前时间、设备位置、模型族等环境数据格式化后追加到 user 消息尾部。时间来自 `build_current_time()`，位置坐标来自本地配置（本地开发默认北京西城 116.36611/39.91231），均不硬编码到 Prompt 模板里。

- **召回记忆**：`recalled_memories` 从 `context` 字典中取出后，先经过 `recall_buckets.select_buckets()` 的分桶过滤（按意图 profile 决定注入哪些桶），再经 `BudgetAllocator.fit("memory", ...)` 做 token 预算裁剪，最后以"参考上下文"标签追加到 user 消息。整个注入路径受 `RECALL_BUCKETS_CONSUME_MODE` 环境变量控制（canary/full），未开启时退化到 `recalled[:1500]` 的简单截断。

- **会话上下文**：`planner_context_injection.py` 的 `append_planner_session_context()` 负责把上一轮执行摘要（`plan_history` 最后一条）和最近 10 轮对话节选（`conversation_transcript`，最多 8000 字符）拼入 user 消息。这个函数还接受 `verbosity` 参数，按 lite / standard / full 三个档位控制注入量——fast 路径用 lite 只注入 user_input 和 outcome；plan 阶段用 full 额外注入 reasoning 字段。

- **待澄清状态**：若 `context` 中存在 `pending_clarification`，函数会附加一段路由判定规则，告诉 LLM 如何区分"用户在补全上一轮追问"和"用户发起了新意图"，以及边界情况下宁可续接也不要丢失上下文的优先原则。

快思考路径也遵循同样的模式，只是注入量更少。`_W15_INTENT_TAIL_HINT` 这段额外提示被放在 user 区动态尾部、不接触 system 消息，明确注释写着"不破坏 system prompt 缓存前缀（W0-1/W0-2 前缀稳定约定）"。这条细节揭示了一个工程取舍：system 消息的稳定性直接影响 LLM provider 侧的 prompt cache 命中率，动态内容必须放到 user 区才能在二者之间取得平衡。

---

## 三、SkillRegistry 与版本管理

Prompt 模板在小懂里以"Skill"为单位管理。`app/kernel/agent/default_skills.py` 定义了系统默认技能集，采用 `"<agent>.<function>"` 命名约定，使按 ID 查找不产生歧义：`planner.fast_intent`、`planner.intent`、`planner.plan`、`schedule.interpret`、`schedule.respond`、`schedule.suggest`、`chat.respond`、`chat.tool_respond`、`pagination.guide`，每个 Skill ID 对应一个 `SkillEntry`，携带 `skill_id`、`version`（默认 `sys-1.0.0`）、`applies_to`、`prompt_template` 四个字段。

`resolve_template()` 是 Prompt 模板的统一解析入口：先查 `SkillRegistry` 是否有匹配的覆盖版本，找不到时退化到模块常量。`SkillDbLoader` 负责从数据库加载用户自定义或实验版本的 Prompt，叠加在系统默认版本之上。这个机制天然支持灰度：可以只对部分用户加载新版 Prompt，观察效果后再全量下推，而不需要改动任何代码。

---

## 四、同一份模板适配不同能力子集

「能力清单不入 Prompt」的另一个价值在第一章只被简短提及，这里展开说。`CapabilityRegistry.list_for_planner()` 在生成能力清单时，调用方可以传入过滤条件，决定暴露哪些能力的描述。这意味着同一份 Planner Prompt 模板，在悬浮球场景下只暴露 5 个轻量能力，在全功能对话界面下暴露全部 25 个，在某个 A/B 实验分支里暴露带有不同描述措辞的同一批能力——三种场景共享同一个模板文件，差异完全来自运行时传入的 `available_capabilities` 字符串。

这个设计让 Prompt 的"骨骼"与"血肉"分离。骨骼是那些稳定的结构：角色定义、输出格式约束、判定规则、边界处理；血肉是随场景变化的内容：能力清单、用户偏好、历史摘要、当前环境。前者进 system 消息且尽量不变，后者进 user 消息且每次组装。

---

## 五、真实存在的三重张力

任何经历过生产打磨的 Prompt 工程师都会遇到以下三个矛盾，小懂也不例外。

**张力一：越长越准，越长越慢。** 慢思考路径在注入完能力清单、环境信息、召回记忆、会话节选、澄清状态之后，单次推理的 token 消耗显著高于 fast 路径。`BudgetAllocator` 的存在正是对这个张力的直接回应——它给记忆注入设了预算上限，防止召回内容在某些多轮会话场景下把 context window 撑满，挤占 LLM 真正需要推理的空间。

**张力二：每加一条约束，就可能压制另一条。** CRUD 规范里"字段缺失时主动追问"和"不得编造未经工具返回的事实"是两条相互支撑的规则，但在某些输入下它们会产生竞争：LLM 可能为了"不编造"而拒绝追问，也可能为了"追问完整"而在追问内容里隐含了编造的字段提示。`cross_capability_guard.py` 的存在部分来自对这类 Prompt 内部竞争的观察——当 Prompt 层的约束不够精确时，需要在下游加一层确定性判断来补位。

**张力三：多模态与多语言下的 Prompt 复用。** 闲聊模块的 `CHAT_RESPONSE_PROMPT` 和 `CHAT_TOOL_RESPONSE_PROMPT` 分别对应有工具结果和无工具结果两个分支，说明即使是"闲聊"这个看似单一的能力，在不同的上下文条件下也需要不同的 Prompt 骨架。当系统向多语言或多模态扩展时，这个维度会进一步膨胀。`prompt_assembly.py` 里 `_resolve_prompt()` 的降级逻辑（优先 SkillRegistry 覆盖版，找不到时退到模块常量）是目前对这个问题的防御性设计：至少保证任何路径都有一个可用的模板，而不会在 Prompt 解析阶段抛出空指针。

---

这一章想留下的一句话：**Prompt 里只放形状，内容由运行时注入——这不是一个技巧，而是唯一能让 25 个能力在同一套模板下共存且互不干扰的工程路径。**

---

下一章：[第十六章 — 工程范式](/xiaodong-methodology/16-engineering-paradigms/)

---

[目录](/xiaodong-methodology/) · 上一章：[第十四章 — 可观测性](/xiaodong-methodology/14-observability/) · 下一章：[第十六章 — 工程范式](/xiaodong-methodology/16-engineering-paradigms/)
