---
title: "ContextBackbone：为 Agent 的每次模型调用构建上下文"
date: 2026-12-11 12:00:00
permalink: 2026/context-backbone/
sticky: 1
tags:
  - AI Agent
  - Context Engineering
  - Context Harness
categories:
  - AI Agent
---

在一次四轮的 GLM 工具调用实验里，Agent 需要回答三个问题。其中两个事实可以重新查文件，另一个代号只在第一轮对话里出现过。按最近轮次裁切后，Agent 在八次运行中只有四次答对全部事实，全历史组则是八次。被裁掉的那句话很短，重新查文件也找不回来。

ContextBackbone 从这个问题出发：每次调用模型前，由谁决定哪些信息必须留下，哪些值得回读，以及为这些信息付出多少 token 和等待时间？项目正在把这部分从 Agent Loop 中抽出来，做成可配置、可验证的上下文构建层。 [项目仓库](https://github.com/daoyuly/context-backbone) · [GLM 实验记录](https://github.com/daoyuly/context-backbone/blob/main/examples/vertical-slice/RUN-2026-12-08.md)

<!-- more -->

## 一个 Context，多种素材，一次调用一个 View

消息、系统指令、Skill、工具定义、会话状态、长期记忆和检索证据，都可以作为上下文素材来管理。素材可以是直接录入的值，也可以是带版本的引用。它们共享来源、作用域和生命周期的管理方式，保留各自的语义。系统指令的权威来自可信宿主，Skill 的说明按数据处理，工具定义能否出现在请求里和工具能否执行分别授权。

`Context` 持有构建可用的素材。每次 `Build` 固定目标、作用域和快照，产出一个只读 `View`，附带来源、选择记录和预算。宿主继续负责调用模型、执行工具与推进工作流。下面是当前文本原型的典型用法，`config` 由宿主提供作用域、快照、授权和计数能力。

```ts
import { createContext } from "context-backbone/context";

const context = createContext(config);
await context.add({ role: "user", content: question });

const outcome = await context.build({ goal: question });
if (!outcome.ok) throw new Error(outcome.error.code);

const { messages, provenance, budget } = outcome.result;
```

这段流程可以用于了解模型输入的构建结果。应用接入时还要处理 `build()` 预检阶段的异常。示例中的字符串目标用于本地编译，真实派发切片使用绑定可信来源的目标对象，并由宿主验证映射后的请求。 [可运行的 Context 示例](https://github.com/daoyuly/context-backbone/blob/main/examples/context-api.mjs) · [GLM Agent 示例](https://github.com/daoyuly/context-backbone/tree/main/examples/vertical-slice)

## Context Harness 如何决定这一轮保留什么

整体设计分成三项职责。**模型机制**提供匹配、排序、计划或压缩能力，规则、词法检索器和小模型可以承担其中的决策。**Context Engineering**维护素材、来源、授权、版本和协议。**认知资源管理**安排当前任务的工作集、输入与输出 token，以及补查和辅助模型的开销。工程约束划出可用范围，资源策略在范围内决定模型这轮看见什么。项目把这两项相互约束的职责称为 **Context Harness = Context Engineering × 认知资源管理**。

```text
消息、指令、Skill、工具、记忆、检索证据
                     ↓
Resolve → Compose → Fit → Finalize  →  View
                     宿主依据 View 映射、复核并发送模型请求
```

1. **Resolve** 固定目标、访问身份和快照，解析素材并建立授权候选目录。
2. **Compose** 按当前任务组织工作集。宿主声明需要完整保留的组，例如仍然活跃的工具调用及结果。相邻段落、同主题记忆和推断出的依赖作为可选证据参与排序。设计允许可信策略在发现证据缺口时发起一次有预算的补查。
3. **Fit** 为系统指令、工具 schema、协议开销和输出预留留出空间，再拟合可选证据。如果强制组放不下，构建返回预算错误。
4. **Finalize** 复核来源、授权、生命周期和协议，封存 View。宿主映射成实际模型请求后，再检查发送所需的授权与绑定。

小模型可以通过 `context-plan/v1` 对当前授权目录提出 `select` 和 `rank`。验证器检查候选引用、绑定和必需素材。小模型参与的范围有了清楚的边界，同一个选择策略也可以换成规则运行。扩展设计中的 Hook 提交受限变更，Observer 读取事件。多个 Hook 竞争改写一个字段时，宿主需要明确依赖或指定写入方。 [整体架构](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/25-model-harness-architecture-review.md) · [Build 扩展契约](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/16-build-extension.md)

## 记忆、RAG 和工作流怎样复用它

- **长期记忆**可以按问题的时间找回适用事实。用户变更收货地址后，询问上次寄到哪里和下次寄到哪里，需要选择不同版本。写入、更新和删除有独立的授权与版本边界。
- **RAG**可以用词法索引或 LanceDB 一类向量库发现候选。索引返回来源和版本引用，正文仍需回权威来源读取并重新授权。跨文档问题缺一条前提时，补查是否值得做，由证据缺口和剩余预算决定。
- **工作流**可以按阶段加载 Skill，并在阶段结束后让说明退出工作集。尚未完成的承诺和工具事务仍按适用条件保留。

这些是同一构建契约在不同场景中的用法。当前可运行的范围包括文本添加和构建、受限 Planner、进程内词法候选 Reader，以及示例级的可信目标和绑定派发。原生工具消息由 GLM 示例宿主映射。长期记忆后端、LanceDB 适配、通用 Skill 和插件运行时属于后续工作。 [实施状态](https://github.com/daoyuly/context-backbone/blob/main/docs/context-engineering-sdk/IMPLEMENTATION-STATUS.md)

## 怎么判断裁切有没有带来收益

| 实验 | 对照结果 |
|---|---|
| GLM 四轮工具 Agent，8 对运行 | 三项事实全对从全历史的 8/8 降到最近优先的 4/8。工具调用完全正确从 6/8 降到 2/8，冗余工具调用是主要差异。 |
| LongBench 与 HotpotQA 子集，独立 8 题、每个配置重复两次 | 词法排序宏 F1 为 47.32，目录加原文为 46.39。后者输入 token 少 25.8%，输出 token 更多，P95 从 19.61 秒升至 27.93 秒。 |

两组实验暴露了不同的代价。多轮 Agent 需要保护后续步骤依赖的事实和事务。长文档策略节省的输入可能被输出和等待时间部分抵消。后续先在真实工具循环里对齐实际请求预算，检查关键事实、工具操作和完整成本，再用独立评测决定先投入长期记忆、RAG、动态 Skill 还是插件体系。 [多轮 Agent 配对实验](https://github.com/daoyuly/context-backbone/blob/main/examples/vertical-slice/RUN-2026-12-08.md) · [长文本策略复测](https://github.com/daoyuly/context-backbone/blob/main/examples/longbench/SWEEP-2026-12-10.md)

想复现，可以从仓库的 `npm run example:context` 和 `npm run example:planner` 开始，再看真实 GLM 工具循环如何把上下文构建放进每一次模型调用。 [源码与设计文档](https://github.com/daoyuly/context-backbone/tree/main/docs)
