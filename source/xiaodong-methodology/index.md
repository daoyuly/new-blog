---
title: "小懂工程方法论"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
# 小懂工程方法论

> 这是 2026-12-03 更新后的公开副本。章节之间的链接已改成站内地址；指向小懂仓库内部文档和源码的链接改为说明，不再跳转。

> 一个 toB 全能助手 Agent 背后的设计哲学与工程范式
>
> 产品使命：**越用越懂你，主动为你服务**

![全书四部分](/xiaodong-methodology/figures/cover.svg)

「小懂」是一个全能助手后端服务 —— 它通过 FastAPI 暴露 REST / SSE 接口，承载日程、定时任务、记事本、会议纪要、健康咨询、穿搭、新闻、主动服务等业务能力（2026-10-12：`app/modules/` 40 个目录，17 个 `plugin.py`；`_CAPABILITY_META` 11 个键，其中 `page_perception` 没有同名 plugin，Planner 实际看不到它。口径见 [附录 C](/xiaodong-methodology/c-doc-code-diff/)），并通过 MCP 协议接入越来越多的外部工具。这本方法论关心的，是怎么用工程手段把「越用越懂你」与「主动为你服务」这两件听起来朴素的事，做到一个能在生产环境里被反复信赖的形态。

这本方法论不是一份产品手册，而是一份**工程沉淀**：把我们在小懂上踩过的坑、做过的取舍、最终收敛下来的范式，整理成可以被参考、被挑战、被迁移的文档。它面向的是另一个正在做 Agent 的工程师，希望你看完之后能少走我们走过的弯路。

---

## 一、哲学与架构

把一个 Agent 系统当成「工程项目」而不是「Demo」之后，第一件事是想清楚边界。

- [序章 — 为什么要写这本方法论](/xiaodong-methodology/00-preface/)
  小懂的真正复杂度在哪里？为什么 toB Agent 不能照搬 ChatGPT 的工程范式？
- [第一章 — 六大设计哲学](/xiaodong-methodology/01-philosophy/)
  做 Agent 之前必须想清楚的六件事：内核与业务分离、契约先行、能力清单不入 prompt、时间走统一服务、状态外置、像人一样的快慢思考与肌肉反射。
- [第二章 — 整体架构](/xiaodong-methodology/02-architecture/)
  四层 + 插件：kernel / modules / shared / infra + plugins。组合根（composition.py）和应用生命周期。

## 二、核心机制

让 Agent 跑起来需要三件事：一个稳定的循环、一组能被 LLM 可靠调用的工具、一段被精心管理的上下文。

- [第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/)
  Orchestrator + Planner + Executor + SkillRouter + OutputProtocol 的一次完整执行流程。
- [第四章 — 工具系统](/xiaodong-methodology/04-tools/)
  CapabilityRegistry、Plugin、SkillRouter 四级降级如何让业务能力（`_CAPABILITY_META` 11 键，Planner 可见的是已注册 adapter 的那一部分）被稳定路由。
- [第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/)
  working_memory、history_manager、compression 管这次请求；上下文投影和话题锁定决定这一轮进谁的窗口。跨会话长期记忆走 memoryos，不再走已下线的 cognitive。
- [第六章 — 主动服务循环](/xiaodong-methodology/06-proactive/)
  「信息感知 → 分析洞察 → 制定服务任务 → 执行任务 → 用户反馈 → 改进服务」六阶段闭环，让"主动"不变成"骚扰"。

## 三、协作与扩展

单 Agent 解决简单问题，复杂任务需要多 Agent 与外部工具协作，并在自动化与安全之间保持平衡。

- [第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/)
  Supervisor、子 Agent、Forum 跨 Agent 讨论与投票，如何分工而不混乱。
- [第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/)
  policy_engine、sensitive_actions、idempotency、location_auth：自动化与安全的边界设计。
- [第九章 — MCP 协议与动态发现](/xiaodong-methodology/09-mcp/)
  FastMCP + Nacos 动态发现 + 热更新，如何用标准接口扩展能力边界。
- [第十章 — Skill 系统](/xiaodong-methodology/10-skill/)
  SkillHub、SkillRegistry、SKILL.md 包加载，如何让 Agent 学会业务侧的工作方式。

## 四、进化与安全

Agent 需要在生产环境里持续变好，但每一次「变好」都要在用户许可、安全约束、可观测性的护栏之内。

- [第十一章 — 自进化架构](/xiaodong-methodology/11-evolution/)
  correction_memory、bandit_routing、self_consistency：让 Agent 从失败中学习。
- [第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/)
  Provider 路由、pricing、fallback。W2B 骨架还在；Query Rewriter 缓存与 Planner 缓存已于 2026-07-22 下线。
- [第十三章 — 安全架构](/xiaodong-methodology/13-security/)
  多层 PII Cleaner、trajectory_redactor、truthfulness_rule、通知熔断。
- [第十四章 — 可观测性](/xiaodong-methodology/14-observability/)
  OTel + Langfuse + structlog + perf-analyze：如何看清一个 Agent 在做什么。

## 五、Prompt 与范式

Prompt 是 Agent 的源代码，工程范式是这套源代码的「编程语言」。

- [第十五章 — Prompt 工程](/xiaodong-methodology/15-prompt/)
  分层 prompt 体系、动态注入、能力描述不硬编码到 prompt 里的工程化路径。
- [第十六章 — 工程范式](/xiaodong-methodology/16-engineering-paradigms/)
  从小懂里抽出来的六条工程范式，以及设计准入、bug 修复、shadow 子系统、发布副作用和 `DECISION` 留痕规则。
- [专题 — 决策与生成的 Agent 设计范式](/xiaodong-methodology/decision-and-generation/)
  从输出契约、预期损失与拒判理论出发，结合小懂的工具参数、多轮继承和执行回执，讨论模型分工及其验收方式。

## 小懂特有

下面这部分不是 Agent 工程的通用议题，而是小懂在 toB / 多业务 / 长会话 / 多通道场景下沉淀出来的几个特定解法 —— 它们替代了 Alice 那本书里的「产品观」部分，但同样值得作为「迁移参考」收录。

- [第十七章 — 业务模块插件化](/xiaodong-methodology/17-plugins/)
  `_CAPABILITY_META` + Plugin + composition.py，新增一个业务能力只需要三步。
- [第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/)
  进程内 Forum → asyncio.Queue → SSE handler。Redis 不在这条流上。
- [第十九章 — Nacos 动态服务发现](/xiaodong-methodology/19-nacos/)
  配置、服务、MCP 工具统一从 Nacos 发现与热更新。
- [第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/)
  IM Event 和 Usage Habit 走 RocketMQ；主动执行走 Redis List。三条都受 `PROACTIVE_SERVICE_ENABLED` 门控，默认不启。
- [第二十一章 — 长期记忆（memoryos）](/xiaodong-methodology/21-memoryos/)
  单引擎 memoryos：ingest / recall、预算超时、召回选取。文件名保留旧路径；cognitive 已下线，只留史料。
- [第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/)
  APScheduler + 定时任务 Worker + 摘要 / 新闻 / 标签权重 四个调度器的并列与协同。

## 附录

- [附录 A — 核心概念词典](/xiaodong-methodology/a-glossary/)
  kernel、capability、plugin、skill、planner、orchestrator、forum 等术语速查。
- [附录 B — 架构决策清单](/xiaodong-methodology/b-decisions/)
  关键 ADR、版本演进锚点、已撤回决策、当前未决遗留位。
- [附录 C — 文档代码差异清单](/xiaodong-methodology/c-doc-code-diff/)
  各章正文与当前代码不一致点的可 grep 台账，读到某章前先查这里。

---

## 怎么读这本方法论

- **想做一个新 Agent**：从「一、哲学与架构」按顺序读到「五、Prompt 与范式」，跳过「小懂特有」。
- **正在做一个类似小懂的多业务后端 Agent**：把「小懂特有」也一并读完。
- **想做一次工程评审 / 架构对齐**：先看附录 B「架构决策清单」与第十六章「工程范式」；涉及新抽象时，再按 `docs/IMPORTANT-架构反思.md`（仓内文档，博客不公开）、`docs/IMPORTANT-原创架构研发十二戒.md`（仓内文档，博客不公开） 和 `wiki/工程规范/技术方案设计图规范.md`（仓内文档，博客不公开） 执行架构设计门控。架构审计使用 `architecture-design-audit` Skill。
- **想看具体的代码落点**：每一章都给出了对应的源码路径与关键类名，可以从文档跳到 `app/kernel/`、`app/modules/`、`app/composition.py` 实际验证。

---

## 关于版本

本方法论主体成稿于 2026-06-22。2026-10-12 曾按当时的代码与已落地设计校正能力口径、思考管线赛跑、memoryos 单引擎、W2B-1/W2B-2 下线、lifespan 与调度器现状；未逐条重审的 2.6 遗留位留在附录 B 第三节，并在 [附录 C](/xiaodong-methodology/c-doc-code-diff/) 标明。

2026-12-02 更新范围：补全第十六章的架构设计、故障修复、shadow 子系统、发布期间副作用与 `DECISION` 门控，并修正文档入口。同日按现行代码补了第五章「上下文投影与话题锁定」。9 月方案里「锁上后清空 summary / gap」已经退回，以第五章为准。

2026-12-03 按读者七问改了第 2、3、4、6、7、18、20、22 章和序章、词典：SSE 走进程内 Forum；主动执行是 Redis List；Planner 默认四路赛跑；SkillRouter 不取首个能力；拒绝提醒在默认开关下不会立刻降权。条目在附录 C。其余章节没有逐行重审。

一般原则不变：**文档与代码不一致时，以代码为准** —— 这本方法论解释「为什么」，不替代「是什么」。发现新的差异请补进附录 C，让下一位读者受益。
