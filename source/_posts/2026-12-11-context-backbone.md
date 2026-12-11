---
title: "介绍 ContextBackbone，为 Agent 构建可验证的上下文"
date: 2026-12-11 12:00:00
permalink: 2026/context-backbone/
sticky: 1
description: "一个面向 Agent 开发者的 TypeScript 项目，把消息、指令、工具、记忆和检索证据组织成每次模型调用的上下文。本文介绍设计理念、快速上手、真实评测与路线图。"
tags:
  - AI Agent
  - Context Engineering
  - Context Harness
categories:
  - AI Agent
---

**ContextBackbone 是一个面向 Agent 开发者的 TypeScript 项目。它把上下文构建放在每次模型调用之前，让你知道模型看到了什么、为什么看到，以及这次调用的输入预算花在哪里。** 你可以保留现有的 Agent Loop，从文本消息开始接入，逐步加入候选选择和来源校验。 [GitHub 源码](https://github.com/daoyuly/context-backbone) · [快速上手](#quickstart)

<!-- more -->

![ContextBackbone 架构图。消息、指令、Skill、工具、记忆和检索证据经过解析、编排、预算拟合和封存，由宿主校验后发给模型。](/2026/context-backbone/architecture.png)

## 为什么值得试用

Agent 在第四轮可能需要第一轮的一个短代号，同时还要读一份很长的工具返回。按最近几轮保留会漏掉代号，把历史全部塞进去又会占掉本轮的空间。借助 ContextBackbone，可以把“保留哪些信息”变成显式策略，再对照实际结果检查这条策略。

- **调试一次调用。** 读构建结果里的消息、来源和预算，追到一条证据来自哪里、是否被选中。排查答案漂移时，可以先检查证据有没有进请求。
- **在现有循环里试验。** 从 `add()` 和 `build()` 开始。宿主继续调用模型和执行工具，候选选择可以从规则换成受约束的 Planner。
- **把预算和可靠性放在一起。** 在同一批任务上切换上下文策略，同时核对关键事实、工具调用、模型用量和耗时。上下文少了多少，只是其中一项结果。 [API 设计](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/15-context-api.md)

## 核心理念和设计亮点

**模型机制 + Context Engineering + 认知资源管理** 是项目的三项设计职责。模型机制负责匹配、排序或提出选择。Context Engineering 管理来源、版本、作用域和授权。认知资源管理负责为当前任务安排工作集、输出空间和额外计算。后两项共同组成 Context Harness，素材的工程约束决定了策略可以在哪些范围内选择。

1. **一套素材模型。** 消息、动态 Skill、工具定义、长期记忆和 RAG 证据可以进入同一个构建流程，每种素材保留自己的权限和生命周期。工作流切到下一阶段时，可以卸下前一阶段的说明，同时保留仍然有效的约束。
2. **像编译一样构建上下文。** Resolve 解析并授权候选，Compose 组织本轮工作集，Fit 在预算内保留必要内容，Finalize 复核并封存 View。设计中，工具调用和结果成组保留。相关段落、同主题记忆和推断出的依赖参与可选预算。
3. **模型提出计划，运行时校验。** 当前 `context-plan/v1` 只接受对本轮候选的选择和排序。运行时校验候选 ID、目录绑定和必需素材。默认向 Planner 披露候选标识和类型等字段，正文由宿主显式开启。
4. **从选材追到实际发送。** View 关联来源、预算和诊断。示例中的宿主将 View 映射为 Provider 请求并复核请求体绑定。这样可以区分上下文选择、协议映射和模型回答三个环节的问题。 [架构设计](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/25-model-harness-architecture-review.md) · [Planner 契约](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/18-context-planner.md)

## 一条消息在 Context 里会经历什么

当前已跑通的是**会话内文本消息**的生命周期。假设用户第一轮给出了一个项目代号，后面几轮才用到它。

1. **写入并产生新版本。** 宿主用 `context.add()` 加入用户或助手的文本。每次成功写入都会生成新的版本。并发写入时，调用方可以传入 `expectedRevision`，避免基于过时版本追加消息。
2. **为本轮固定快照。** `context.build()` 在异步读取开始前固定当前消息集合和快照。构建期间新写入的消息，等下一次 Build 再参与选择。
3. **决定哪些消息进入本轮 View。** 宿主可以声明本轮必需的消息，例如后续操作依赖的项目代号。可选 Planner 在已授权的候选里选择和排序，核心复核必需项并检查预算。成功结果随本轮封存，宿主在实际发送前再核对请求。
4. **下一轮重新选择。** 一条消息可以在第二轮被省略，第三轮又被选入，因为原始消息仍留在当前 Context 的进程内集合中。若某项内容设置了到期时间，并被交给底层编译器，过期会使这次编译返回生命周期错误。 [Context 实现](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/15-context-implementation.md) · [生命周期设计](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/07-lifecycle-processing.md)

对于跨轮工作流，下一步是让宿主按任务和阶段管理素材。例如在审批阶段加载审核 Skill，进入执行阶段后让它退出工作集，同时保留仍然生效的审批结论。素材更新、删除、分支持久化以及按任务、阶段或单次调用失效，都属于后续设计。 [顶层 API 设计](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/15-context-api.md)

<a id="quickstart"></a>

## 快速上手

用 Node.js 20 或更高版本，从 GitHub 克隆仓库运行本地示例。

```bash
git clone https://github.com/daoyuly/context-backbone.git
cd context-backbone
npm ci
npm run example:context
npm run example:planner
```

第一个示例输出编译后的消息。第二个用本地规则充当 Planner，展示候选选择如何写进构建报告。这两条命令无需模型密钥。想看实际的工具循环，可以继续运行仓库里的 GLM 切片。 [Context 示例](https://github.com/daoyuly/context-backbone/blob/main/examples/context-api.mjs) · [GLM Agent 运行说明](https://github.com/daoyuly/context-backbone/tree/main/examples/vertical-slice)

当前 `createContext()` 提供内存文本构建，宿主配置作用域、快照、授权和计数。原生工具消息的映射由示例宿主承担。当前版本通过源码试用，适合验证接入和选择策略。 [实施状态](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/IMPLEMENTATION-STATUS.md)

## 实测效果

![GLM 四轮工具 Agent 的 8 对运行。全历史和最近优先裁切的三项事实全对分别为 8/8 和 4/8，工具调用完全正确分别为 6/8 和 2/8。](/2026/context-backbone/glm-results.png)

**多轮工具调用。** 在 GLM 的 8 对运行中，最近优先裁切组以 3,000 字符为预算。两项可以从文件查回的事实较容易恢复，只出现于早期对话的代号丢失得更多。工具调用差异主要来自冗余调用。接下来的策略会优先检查旧对话中的关键事实和仍在使用的工具事务。 [GLM 配对实验](https://github.com/daoyuly/context-backbone/blob/main/examples/vertical-slice/RUN-2026-12-08.md)

**长文档问答。** 在 LongBench 与 HotpotQA 的独立复测子集上，词法排序的宏 F1 为 **47.32**，目录加原文为 **46.39**。目录组的输入 token 少 **25.8%**，输出更多，P95 从 **19.61 秒**升至 **27.93 秒**。这是 8 道题、每种配置各重复两次的探索结果。它给出了一个可复查的取舍，小样本里的输入节省伴随着更高的尾延迟。 [策略复测记录](https://github.com/daoyuly/context-backbone/blob/main/examples/longbench/SWEEP-2026-12-10.md)

## 接下来做什么

1. **把多轮工具 Agent 接入做顺。** 补齐原生工具协议、真实请求计量和宿主适配，用重复实验验证关键事实保留、工具正确性和接入耗时。
2. **验证哪些策略值得成为默认配置。** 固定模型和预算，对照词法选择、证据缺口补查和抽取式压缩，再测小模型 Planner 的额外收益与成本。
3. **用场景数据确定扩展顺序。** 用跨会话问答检验长期记忆，用跨文档证据任务检验 RAG，用工作流通过率检验动态 Skill。通用插件接口以实际接入和替换成本为依据。 [公开评估计划](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/22-public-benchmark-evaluation.md)

如果你正在做会调用工具的多轮 Agent、RAG 或工作流，欢迎试跑示例，并在 Issue 中分享一次上下文丢失的复现、你的预算和期望保留的证据。想跟进实现进展，可以给项目点个 Star。 [访问 GitHub 仓库](https://github.com/daoyuly/context-backbone) · [提交 Issue](https://github.com/daoyuly/context-backbone/issues)
