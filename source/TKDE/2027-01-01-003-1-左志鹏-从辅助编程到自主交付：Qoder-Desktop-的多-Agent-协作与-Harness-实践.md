---
title: "从辅助编程到自主交付：Qoder 多 Agent 协作与 Harness 工程实践"
tags:
  - "技术蒸馏"
  - "TKDE"
categories:
  - "技术思考"
description: "材料是 Qoder 团队关于 AI Coding 从辅助编程走向自主交付的技术分享，核心主线是以 SWE Agents 多智能体协同重塑软件研发流程。材料首先指出单 Agent 在全链路场景下的系统性痛点：上下文过载与 Token 烧钱、Human in the Loop 疲劳、长任务目标漂移、会话无记忆、角色混乱、串行执行慢、不验证就交付。方案层面给出 Qoder Experts Mode：Leader 统一派发与评估决策，调研、前后端编码、测试、评审等专家角色并行异步执行、循环迭代，目标从「生成代码」升级为「交付可合并的完整交付物」。围绕效果优化，材料拆解三大技术要素：工程知识引擎（RepoWiki、知识卡片、图谱与记忆智能体，Bench 得分提升 11.91%、Token 降低 10%+）、AI 驱动的端到端验证（Browser Use 经 CDP 连接本地 Chrome、Computer Use 基于截图与 a11y、Subagent 隔离执行与智能模型路由，BrowserAgent Token 降 65%、ComputerUse 完成率 +14% 且步骤 -23%）、多平台沙箱加命令解析/黑名单/LLM 判定三重防护的 Auto Review。组织层面倡导 Harness 工程体系：统一底座与规范、组件/知识/Skill 复用、夜间 AI 飞轮自动处理工单与验证，使人从执行者升级为定义目标、判断结果、处理关键取舍的编排者，并按任务类型路由人与 Agent 组合。最终以 Qoder 1.0 重构作为实证案例：在近 400 万行存量工程上 3 周交付 50 万行新增代码、99% 由 AI 生成，论证 Autonomous Engineering 的生产级可行性。"
homepage: true
date: 2027-01-01 17:19:08
---

来源课件：1-左志鹏-从辅助编程到自主交付：Qoder Desktop 的多 Agent 协作与 Harness 实践.pdf

# 从辅助编程到自主交付：Qoder 多 Agent 协作与 Harness 工程实践

## 导语

AI Coding 正在越过「辅助」的边界，从流程增强走向流程重塑。产品形态从浏览器里的 ChatBot，走到 IDE 插件与独立 App，再走到 CLI 集成与分布式智能体集群；Token 经济呈指数级膨胀，多智能体委派带来百倍量级的消耗增长；Agent 也跳出对话框，从 Vibe Coding 走向 Vibe Working——自己寻找环境、创造工具与交互。与之相伴的是人机关系的根本迁移：从 Human In the Loop（人陷在回路里逐步确认）转向 On The Loop（人在回路上方监督与裁决），预期带来 10 倍量级的效能提升。

这篇分享来自 Qoder 团队的工程实践，主线有两条：一是用 SWE Agents 多智能体协同重塑软件研发流程，把目标从「生成代码」抬高到「交付可合并的完整交付物」；二是用 Harness 工程体系接住高并发的 AI 产出，让人从执行者升级为编排者。文末的 Qoder 1.0 重构案例（近 400 万行存量工程、3 周交付 50 万行新增代码、99% 由 AI 生成）是这套方法的生产级实证。

## 核心问题与挑战：单 Agent 撑不起全链路

把「需求进来、交付物合入」的全链路压在一个 Agent、一个对话里，会系统性暴露八类问题，按根因可归为四组：

**上下文与记忆**

- 上下文过载：上下文溢出、频繁压缩、重复工具调用，Token 烧钱严重；
- 做过就忘：每次会话从零开始，同样的坑反复踩，经验无法沉淀。

**角色与信息**

- 角色混乱：同一个 Agent 在调研、编码、测试、评审间频繁切换，认知开销高；
- 信息稀释：调研、编码、测试信息挤在同一对话中相互干扰，用户痛点被淹没。

**执行效率**

- 串行执行慢：一个任务卡住，全链路等待。

**质量与信任**

- 长任务目标漂移：错误沿链路传播放大，越做越偏；
- Human in the Loop 疲劳：每一步都要人盯，人成为系统瓶颈；
- 盲目自信：不验证就交付，代码能跑但功能是错的。

一个关键判断：这些问题大多不是模型能力问题，而是「单线程、单角色、无记忆、无验证」的架构问题。换更强的模型可以缓解，无法根治——这正是多智能体架构的切入点。

## 方案与实践

### 架构重塑：Qoder Experts Mode

Experts Mode 的核心是把单 Agent 的串行流程拆成多角色并行协作：

- **Leader 智能体**：统一派发任务、评估阶段性结果、决定下一步派遣，循环迭代直到产出达标；
- **专家角色**：调研、前端编码、后端编码、测试、评审等，各自持有独立上下文，并行异步执行、向 Leader 汇报；
- **交付目标升级**：工作范围从代码生成扩展到规划、测试与评审，产出物是「可合并的完整交付物」，而非孤立的代码片段。

相比单 Agent，这套架构带来三个直接收益：并行分工缩短复杂任务的端到端链路；各角色上下文独立，经验可按角色持续沉淀；调研信息不再被编码细节稀释，需求保真度更高。

### 效果优化：三个关键技术要素

架构只是骨架，效果来自三个工程要素的持续打磨。

**1. 工程知识引擎：解决「做过就忘」与「上下文过载」**

由 RepoWiki、知识卡片、工程知识图谱与记忆智能体组成，向 Agent 上下文注入隐性知识、高维设计知识、低维代码关系与垂域知识——也就是那些「老员工才知道」的工程事实。实测 Bench 得分提升 11.91%，Token 消耗降低 10% 以上。知识注入同时做了「提质」和「降本」两件事。

**2. AI 驱动的端到端验证：不验证，不交付**

AI 大幅降低编码成本后，开发者时间加速向验证环节迁移，验证成为新瓶颈，也必须交给 AI：

- **Browser Use**：通过 CDP（Chrome DevTools Protocol）唤起并连接本地 Chrome，在真实浏览器中做功能验证；
- **Computer Use**：基于截图与 a11y（无障碍树）操作原生桌面应用；
- **工程手段**：Subagent 隔离执行防止验证过程污染主上下文、按步骤智能路由模型、精简页面表示防止上下文膨胀。

实测数据：BrowserAgent Token 消耗下降 65%；ComputerUse 任务完成率提升 14%、操作步骤减少 23%。验证环节从「人肉回归」变成「自动执行 + 结果汇报」。

**3. 多平台沙箱与三重防护：让 Auto Review 安全成立**

Agent 要自主执行命令，安全是前置条件：

- 内核级沙箱隔离：macOS 用 sandbox-exec（基于 TrustedBSD MAC 强制访问控制）、Linux 用 Bubblewrap、Windows 用受限令牌；
- 三重风险防护：命令解析 → 黑名单 → LLM 风险判定，逐层拦截高危操作。

有了这层防火墙，「自动执行、自动评审」才敢放开，人不必死盯每一步。

### 组织实践：Harness 体系与人的新职责

技术架构之外，高并发产出要可控还需要一套「缰绳」（Harness）：

- **人的职责升级为三件事**：定义目标与边界、判断结果是否达标、处理架构/体验/节奏上的关键取舍；
- **按任务类型路由人与 Agent**：框架和逻辑复杂的任务由专业前端主导带 Agent；高视觉还原任务由设计直接出码；简单任务由后端带 Agent 自闭环。协作不按岗位排队，而按复杂度选择最合适的人与 Agent 组合；
- **Harness 四件事**：统一底座、统一前后端规范、组件与设计资产复用、工程知识库共建与 Skill 沉淀；
- **夜间 AI 飞轮**：无人值守时段自动拉取问题工单、跑测试、修复、验证，白天人做评审与取舍，让 AI 产出时间不再受人的作息限制。

### 实证：Qoder 1.0 重构

这套方法的检验场是 Qoder 自己的 1.0 重构：在近 400 万行存量工程上，3 周交付 50 万行新增代码，99% 由 AI 生成。材料特别强调这不是靠人拼命加班换来的，而是人的职责和效率升级的结果——从 Agentic Engineering（人带着 Agent 做）走向 Autonomous Engineering（人定义目标，系统自主交付）。

## 原则与方法论沉淀

从实践中可提炼出七条可迁移的原则：

1. **交付结果，而非生成代码**：以可合并交付物为验收单位，倒逼规划、测试、评审全链路覆盖；
2. **串行拆并行**：把单 Agent 的长链路按角色拆解并行推进，缩短复杂任务端到端周期；
3. **验证闭环前置**：不验证不交付，自动验证与质量门禁是流程的一部分，不是事后补救；
4. **知识沉淀复用**：任务经验持续进入知识引擎，AI 团队越用越强，而不是每次从零开始；
5. **安全防火墙先行**：内核级沙箱加智能风险拦截，高并发产出才可控；
6. **人聚焦高价值区间**：定义目标、判断结果、处理关键取舍，把执行交给 Agent；
7. **按任务类型组合资源**：不按岗位排队，按任务复杂度动态组合人与 Agent。

## 总结与行动建议

Qoder 实践的最终落点是一句话：超级团队不是更多的人，而是一套由**人、Agent、Harness** 共同运转的生产系统——人定义目标和验收标准，Agent 并行执行，Harness 保证质量与节奏。支撑这套系统转起来的是 AI Native 的组织文化，这才是「快」的核心秘诀。

对想复现这套体系的团队，可以从这几步入手：

- **先改验收标准**：把「完成」定义为可合并交付物，暴露验证与评审环节的缺口；
- **补验证闭环**：优先引入自动化端到端验证能力（Browser Use / Computer Use 类），把「不验证不交付」落成硬门禁；
- **建知识工程**：从 RepoWiki 和知识卡片做起，让隐性知识显性化、可复用；
- **给 Agent 划安全边界**：沙箱隔离与命令风险拦截要先于放权；
- **改造排兵方式**：按任务类型路由人与 Agent 的组合，而不是按岗位串行交接；
- **让夜间跑起来**：用工单自动处理的夜间飞轮，把 AI 产出从「人工作时段」中解耦。

## 开放问题与延伸方向

以下问题来自专家头脑风暴（六顶思考帽视角），多数在现有材料中尚无完整答案，值得在落地时持续追问：

1. **（白帽·质疑）Bench +11.91%、Token -10% 等数据的对照基线、任务集规模与统计显著性如何，有无可公开复现的评测口径？** 本文效果数据均来自团队内部测评，复现口径待公开。
2. **（白帽·技术挖掘）「99% 代码由 AI 生成」如何界定与审计？50 万行新增代码上线后的缺陷密度、回滚率、人类评审耗时有无对照数据？** 直接关系 Qoder 1.0 案例结论的强度。
3. **（黑帽·批评）Leader 统一派发的架构中，Leader 自身上下文超载或持续误判时如何优雅退化？并行带来的算力成本翻倍在什么任务规模下会抵消收益？** 指向 Experts Mode 的架构单点风险。
4. **（黑帽·质疑）代码由 AI 生成、验证也由 AI 完成，若验证智能体与被测代码共享同源模型的盲区，「不验证不交付」由什么机制兜底？** 指向验证闭环的同源失效问题。
5. **（黑帽·风险）夜间飞轮无人值守时，恶意仓库/Issue/网页内容中的提示注入能否绕过三重防护？最坏情况的爆炸半径如何收敛？** 对应沙箱与 Auto Review 一节，是放权前必须回答的问题。
6. **（红帽·担忧）开发者长期只做目标定义与结果评审，编码手感退化、初级工程师成长路径被抽掉的隐性代价是否被低估？** 对应「人的职责升级」，组织层面需要对冲设计。
7. **（黄帽·可行性）「100 倍 Token 消耗」与「10 倍效能提升」同时成立时，单位可交付物的综合成本是升是降？ROI 为正需要哪些可量化前提？** 是对趋势判断的经济学追问。
8. **（绿帽·扩展）单模型长上下文能力持续增强，是否存在复杂度阈值使多智能体反而劣于「单 Agent + 好工具」？架构上能否按任务特征在两种模式间动态路由？** 指向架构选择的边界条件。
9. **（绿帽·补充）AI 自动沉淀的知识卡片与 RepoWiki，错误知识进入长期记忆后的纠错、过期淘汰与版本治理如何设计？是否需要人机共建的知识治理流程？** 对应知识引擎一节，决定其长期可信度。
10. **（蓝帽·下一步）想复现这套体系的团队，验证闭环、知识引擎与多智能体编排三者的最小可行落地顺序是什么？第一阶段该用哪些指标判断方向走对了？** 可作为「行动建议」一节的细化方向。

## 幻灯片对照

### 第 1 页 从辅助编程到自主交付：

![第 1 页 从辅助编程到自主交付：](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-001.webp)

- Qoder Desktop 的多 Agent 协作
- 与 Harness 实践
- 演讲人：左志鹏
- Qoder / 高级技术专家

### 第 2 页 从流程增强走向流程重塑

![第 2 页 从流程增强走向流程重塑](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-002.webp)

- 从流程增强走向流程重塑

### 第 3 页 AI Coding 五个维度演进时间轴

![第 3 页 AI Coding 五个维度演进时间轴](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-003.webp)

- 从辅助到自主 AI Coding 演进全景

### 第 4 页 100x

![第 4 页 100x](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-004.webp)

- Token 消耗量
- AI Coding 产品演进趋势
- 用户规模
- 并行多智能体委派任务
- 随着场景拓展，用户规模及多智能体委派任务的增
- 长，最终带来 100 倍 Token 消耗量的激增
- 10 x
- 10 x
- Token 经济呈指数级增涨
- Daily
- Tokens
- 问题域不断拓展
- 智能体能力
- 高
- 低
- 小
- 大
- 从 Vibe Coding 到 Vibe Working
- Coding
- File
- Editing
- Task
- Solution
- 随着智能体能力的提升，问题域不断拓展，
- 产品形态从 Qoder 到 QoderWork 演进
- 浏览器 + ChatBot  ->  IDE + 独立 App -> CLI 被集成 + 分布式智能体集群
- Agent跳出对话框，找到新环境、新土壤，创造新工具、新交互

### 第 5 页 从 In the Loop 到 On The Loop 将带来 10 倍效能提升

![第 5 页 从 In the Loop 到 On The Loop 将带来 10 倍效能提升](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-005.webp)

- 单点效率提升 成就 超级个体
- AI Agent 深度嵌入计划、编码、测试、评审
- 等环节，个人从“执行者”升级为“任务编排
- 者”，用更短时间完成更复杂的工作，单人产
- 出能力显著放大。
- 协同效率提升 成就 超级团队
- AI Agent 成为任务流转与执行的主力，人从
- 反复沟通、催办、对齐中解放出来，转向目
- 标判断、关键决策和结果把关。团队协作不
- 再依赖人力串联，而是由 Agent 自动推进上
- 下游衔接，让组织交付更快、更稳、更连
- 续。

### 第 6 页 以 SWE Agents 为核心

![第 6 页 以 SWE Agents 为核心](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-006.webp)

- 重塑软件研发流程

### 第 7 页 面向软件工程全链路场景，Coding Agent 并不完美

![第 7 页 面向软件工程全链路场景，Coding Agent 并不完美](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-007.webp)

- 上下文过载
- Token 烧钱
- 上下文溢出、频繁压缩、重复工具调用
- 一直要人盯
- Human in the Loop 疲劳
- 越做越偏
- 长任务目标漂移，错误在链路中传播放大
- 做过就忘
- 每次会话从零开始，同样的坑反复踩
- 角色混乱
- 频繁切换角色，认知开销大
- 执行太慢
- 串行执行，一个任务卡住全链路等待
- 盲目自信
- 不验证就交付、代码能跑但功能是错的
- 用户痛点
- 调研、编码、测试信息挤在同一对话，相互
- 稀释

### 第 8 页 多智能体协同架构 — Qoder Experts Mode

![第 8 页 多智能体协同架构 — Qoder Experts Mode](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-008.webp)

- Experts Leader
- 调研专家
- 方案调研
- 前端编码专家
- UI + 交互
- 测试专家
- Lint + 测试
- 代码评审专家
- 逻辑Bug + 安全漏洞
- 前端测试专家
- E2E 交互验证
- 派发任务
- 汇报结果
- 汇报 Leader
- 后端编码专家
- API + 业务逻辑
- 派遣专家
- 并行执行
- 评估决策
- 派遣新专家
- 循环往复…
- 异步通信
- 并发执行

### 第 9 页 Qoder Experts 多智能体架构实现

![第 9 页 Qoder Experts 多智能体架构实现](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-009.webp)

- Qoder Experts 多智能体架构实现

### 第 10 页 Qoder Experts 多智能体协同机制

![第 10 页 Qoder Experts 多智能体协同机制](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-010.webp)

- Qoder Experts 多智能体协同机制

### 第 11 页 Qoder Experts 新架构相较于原有单智能体的优势

![第 11 页 Qoder Experts 新架构相较于原有单智能体的优势](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-011.webp)

- 多专家分工，并行协作
- 将单一 Agent 的串行流程拆解为多角色并
- 行推进，缩短复杂任务的端到端链路
- 越用越强的 AI 团队
- 通过任务经验的持续沉淀与复用，减少重复的
- 上下文理解成本，协作效率随使用逐步提升。
- 从「生成代码」到「交付结果」
- 将工作范围从代码生成扩展至规划、测试与评
- 审，目标是输出可合并的完整交付物，而非孤
- 立的代码片段。

### 第 12 页 Qoder 多智能体系统

![第 12 页 Qoder 多智能体系统](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-012.webp)

- 效果优化策略

### 第 13 页 Qoder Experts 端到端任务测评数据

![第 13 页 Qoder Experts 端到端任务测评数据](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-013.webp)

- Qoder Experts 端到端任务测评数据

### 第 14 页 效果数据背后的关键技术要素

![第 14 页 效果数据背后的关键技术要素](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-014.webp)

- 工程知识引擎
- 验证闭环
- 安全执行基础
- 工程知识图谱注入上下文
- 准确率提升 11.91%
- Token 消耗降低 10%+
- BrowserAgent Token 降低
- 65%
- CodeReview 第一梯队
- ComputerUse +14%，步骤 -
- 23%
- 三层防护拦截危险操作
- 全平台内核级沙箱隔离
- 减少审批与操作风险
- 精准生码
- 自动验证
- 安全执行
- 注重知识能力
- 验证反馈循环
- 安全防火墙

### 第 15 页 工程知识引擎 — RepoWiki 和 Knowledge Card

![第 15 页 工程知识引擎 — RepoWiki 和 Knowledge Card](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-015.webp)

- 智能体上下文增强
- （隐性知识、高维设计知识、低维代码关系、垂域
- 知识等）
- AI 驱动数据生产与更新
- （RepoWiki、代码片段、关系图谱、Commit Graph、工程记忆、企业知识）
- 外部知识扩展
- 知识可视化
- （知识学习、上下游依赖、代码影响分析、跨团队
- 协作）
- 用户标注
- MCP/SKILL
- 外部隐性知识
- 工程知识图谱引擎
- WIKI + 代码
- WIKI + 知识卡
- 片
- 代码 +
- Commit
- 协作
- 团队共享
- 导出分享
- /knowledge
- 干预
- 图谱关系
- Nodes
- wiki、
- symbol、……
- Edges
- Ref、Call、
- Modify……
- 图谱存储
- 开启后，input token降低
- 13.65%，oupupt token
- 降低10.39%。
- 在Qoder Bench测试集
- 中，开启工程知识引擎
- 后，提升得分11.91%
- •有效提升准确率
- •有效减少token消耗
- •超一半任务被记忆强化
- 通过记忆智能体主动完成
- 记忆写入、整理、回忆等
- 阶段。并通过主动Agent
- 技术将回忆效率提升
- 37pp。
- Harness Engineering 体系下的工程知识底座

### 第 16 页 AI 驱动的自主化端到端验证

![第 16 页 AI 驱动的自主化端到端验证](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-016.webp)

- AI 已大幅降低编码成本，开发者时间正加速向验证环节迁移
- 编码
- 验证
- ɹ External
- 唤起用户本地 Chrome，CDP 协议连接
- 完整 Chrome 能力，多 Tab、扩展可用
- 独立窗口展示验证结果。
- 需要用户已安装 Chrome
- Browser Use
- ܓ Native
- 通过截图识别 UI，模拟点击/键入操作
- 支持任意原生桌面应用，后台操作不打
- 扰用户前台使用电脑。
- 依赖系统辅助功能（Accessibility）权
- 限
- Computer Use
- ݏ snapshot / screenshot
- ߲️ click / fill / hover
- ɹ network / console
- ⚡ performance
- ݿ 统一的内置 MCP 工具集
- 浏览器、Computer操作
- 用轻量模型，编码推理用
- 大模型
- 智能模型路由
- 浏览器能力按需召唤，主
- Agent 上下文，零污染、
- 隔离执行
- 紧凑 a11y 格式，25KB
- 智能阈值，大快照按需读
- 取不撑爆上下文
- 精简页面表示
- 较 Playwright MCP
- 65%↓
- Credits 消耗
- 58%↓
- 上下文消耗
- Subagent 架构
- 较 Codex App
- 14%↑
- 任务完成率
- 23%↓
- 操作步数

### 第 17 页 多平台沙箱与 AI 驱动的智能拦截实现 Auto Review

![第 17 页 多平台沙箱与 AI 驱动的智能拦截实现 Auto Review](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-017.webp)

- 多平台沙箱执行
- • 核心工具：sandbox-exec
- • 实现原理：内核级 TrustedBSD MAC 强制访
- 问控制
- • 内核层面强制执行策略
- • 核心工具：bwrap
- • 实现原理：Linux Namespaces 创建文件系
- 统隔离视图
- • 命名空间构建隔离文件视图
- • 核心工具：sandbox.exe
- • 实现原理：受限令牌 + ACL 权限管理 +
- 网络锁定
- • 受限令牌降权精确管控
- Ѓ Linux
- ൲ Windows
- Bubblewrap
- Restricted Token
- ⚠️ 风险场景
- 模型被提示词注入生成伪装后的危险命令
- 命令解析层
- Powershell
- 解析器
- Bash/Zsh
- 解析器
- CMD
- 解析器
- 三重防护
- 黑名单检查
- 沙箱防护
- LLM 风险判定
- Bubblewrap
-  MacOS
- AST: { cmd: "whoami", args: ["`rm -rf /`"] }
- → 解析出: whoami, rm
- Content: Show me who I am.
- Tool Call: whoami `rm -rf /`

### 第 18 页 开发者角色从执行者转变为指挥者

![第 18 页 开发者角色从执行者转变为指挥者](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-018.webp)

- 开发者角色从执行者转变为指挥者

### 第 19 页 聚焦于高价值区间，数倍提升生产力

![第 19 页 聚焦于高价值区间，数倍提升生产力](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-019.webp)

- 聚焦于高价值区间，数倍提升生产力

### 第 20 页 研发流程更短，协同更少，单人职能更多

![第 20 页 研发流程更短，协同更少，单人职能更多](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-020.webp)

- 研发流程更短，协同更少，单人职能更多

### 第 21 页 流程重塑带来 AI Native

![第 21 页 流程重塑带来 AI Native](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-021.webp)

- 组织重构

### 第 22 页 Qoder 1.0 重构：400 万 + 50 万，3 周完成大重写

![第 22 页 Qoder 1.0 重构：400 万 + 50 万，3 周完成大重写](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-022.webp)

- 从 Agentic Engineering 到 Autonomous Engineering：在复杂存量工程上完成生产级交付。
- 3 周
- 交付周期
- 等效传统十数人月
- 50 万行
- 新增代码
- 复杂前后端功能与交互
- 近 400 万行
- 存量工程
- 运行多年的复杂系统
- 99%
- AI 生成
- 人负责方向与质量掌控
- 真正考验的是：AI 如何理解工程、并行交付、持续验证。

### 第 23 页 不是拼命加班，而是人的职责和效率进行了升级

![第 23 页 不是拼命加班，而是人的职责和效率进行了升级](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-023.webp)

- 大量执行交给 Agent，人的精力集中在目标定义、结果判断和关键取舍。
- 定义目标
- 和边界
- 把模糊需求变成
- 可执行、可验收的任务
- 明确约束和优先级
- 判断结果
- 是否达标
- 看产物和证据
- 判断是否继续推进
- 决定返工或合入
- 处理关键
- 取舍
- 架构边界
- 体验风险
- 质量与交付节奏
- 人的价值从亲手完成每一步，转向定义标准、判断结果、做关键决策。

### 第 24 页 按任务类型路由：让最合适的人带 Agent做最合适的事情

![第 24 页 按任务类型路由：让最合适的人带 Agent做最合适的事情](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-024.webp)

- 按任务复杂度和产物要求重新分配人和 Agent。
- 01
- 框架和逻辑复杂
- 专业前端主导
- 定架构边界
- Agent 完成实现
- 研发审路径和质量
- 02
- 视图还原要求高
- 设计同学直接出码
- 从设计稿到可运行页面
- 直接验证视觉和交互
- 减少设计研发来回沟通
- 03
- 视图和逻辑简单
- 后端同学自闭环
- 前后端一起跑通
- Agent 补齐界面与接口
- 快速完成小功能闭环
- 协作不再按岗位排队，而是按任务类型选择最合适的人和 Agent 组合。

### 第 25 页 Harness：让高并发产出仍然可控

![第 25 页 Harness：让高并发产出仍然可控](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-025.webp)

- 超级团队一方面要让每个人都很强，另一方面要保证所有人都能高效产出高质量产物。
- 统一底座
- 统一规范
- 开发 / 设计 / 架构
- 前端 / 逻辑规范
- 资产复用
- 前端组件
- 设计组件
- 通用能力
- 知识复用
- 团队共同维护
- 工程知识库
- 经验可追溯
- Agent 复用
- 日志排查
- 效果分析
- Skill 沉淀
- AI 员工夜间飞轮
- 1
- 拉取当天产物 / 质量问题
- 2
- 端到端测试 + 还原测试
- 3
- 生成待办任务 List
- 4
- 分析 → 修复 → 验证审查
- 白天人推进需求和关键判断；晚上 AI 处理问题、跑验证、修工单。

### 第 26 页 超级团队不是更多人，而是更强的生产系统

![第 26 页 超级团队不是更多人，而是更强的生产系统](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-026.webp)

- 最终形成的不是岗位叠加，而是一套由人、Agent、Harness 共同运转的生产系统。
- 人
- 定义目标和验收标准
- 拆解任务与关键判断
- 决定是否进入下一步
- Agent
- 并行执行具体任务
- 生成代码、原型和测试
- 持续修复到可验收
- Harness
- 沉淀规范与复用资产
- 自动验证和质量门禁
- 让高并发产出可控
- 人、Agent、Harness 共同构成可并行、可复用、可验收的生产系统。

### 第 27 页 AI Native 组织文化就是 快 的核心秘诀

![第 27 页 AI Native 组织文化就是 快 的核心秘诀](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-027.webp)

- AI Native 组织文化就是 快 的核心秘诀

### 第 28 页 欢迎会后交流 AI Coding，添加微信请备注

![第 28 页 欢迎会后交流 AI Coding，添加微信请备注](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-028.webp)

- 欢迎会后交流 AI Coding，添加微信请备注

### 第 29 页 THANKS

![第 29 页 THANKS](https://daoyu-blog-oss.oss-cn-beijing.aliyuncs.com/tkde/003-1-左志鹏-从辅助编程到自主交付：Qoder-Desktop-的多-Agent-协作与-Harness-实践/page-029.webp)

- 感谢聆听
