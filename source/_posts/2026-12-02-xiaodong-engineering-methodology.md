---
title: "小懂工程方法论"
date: 2026-12-02 15:00:00
# 高于现有最高置顶（行业规范 sticky: 100），首页固定第一位
sticky: 200
tags:
  - Agent
  - 软件工程
  - 小懂
categories:
  - 软件工程
description: 一个 toB 全能助手 Agent 的设计哲学与工程范式。从边界、Agent Loop、工具、记忆，到安全、可观测和工程门控。
toc: true
---

「小懂」是一个全能助手后端服务。这本方法论关心的，是怎么用工程手段把「越用越懂你」和「主动为你服务」做到能在生产环境里被反复信赖。它不是产品手册，而是一份工程沉淀：踩过的坑、做过的取舍、收敛下来的范式。

全书在这里：[小懂工程方法论](https://www.daoyuly.cn/xiaodong-methodology/)。

学习视频：[小懂工程方法论讲解](https://mxppxm.github.io/videos/xiaodong-methodology/)。

## 怎么读

- 想做一个新 Agent：从[序章](https://www.daoyuly.cn/xiaodong-methodology/00-preface/)按顺序读到[工程范式](https://www.daoyuly.cn/xiaodong-methodology/16-engineering-paradigms/)，跳过小懂特有的章节。
- 正在做多业务后端 Agent：把[业务模块插件化](https://www.daoyuly.cn/xiaodong-methodology/17-plugins/)到[调度器矩阵](https://www.daoyuly.cn/xiaodong-methodology/22-schedulers/)也读完。
- 做工程评审或架构对齐：先看[架构决策清单](https://www.daoyuly.cn/xiaodong-methodology/b-decisions/)和[工程范式](https://www.daoyuly.cn/xiaodong-methodology/16-engineering-paradigms/)。
- 核对文档和代码的差异：看[附录 C](https://www.daoyuly.cn/xiaodong-methodology/c-doc-code-diff/)。正文解释为什么，不替代代码本身。

## 目录

### 哲学与架构

- [序章 — 为什么要写这本方法论](https://www.daoyuly.cn/xiaodong-methodology/00-preface/)
- [第一章 — 六大设计哲学](https://www.daoyuly.cn/xiaodong-methodology/01-philosophy/)
- [第二章 — 整体架构](https://www.daoyuly.cn/xiaodong-methodology/02-architecture/)

### 核心机制

- [第三章 — Agent Loop](https://www.daoyuly.cn/xiaodong-methodology/03-agent-loop/)
- [第四章 — 工具系统](https://www.daoyuly.cn/xiaodong-methodology/04-tools/)
- [第五章 — 上下文与记忆](https://www.daoyuly.cn/xiaodong-methodology/05-context-memory/)
- [第六章 — 主动服务循环](https://www.daoyuly.cn/xiaodong-methodology/06-proactive/)

### 协作与扩展

- [第七章 — 多 Agent 协作](https://www.daoyuly.cn/xiaodong-methodology/07-multi-agent/)
- [第八章 — 权限与安全策略](https://www.daoyuly.cn/xiaodong-methodology/08-policy/)
- [第九章 — MCP 协议与动态发现](https://www.daoyuly.cn/xiaodong-methodology/09-mcp/)
- [第十章 — Skill 系统](https://www.daoyuly.cn/xiaodong-methodology/10-skill/)

### 进化与安全

- [第十一章 — 自进化架构](https://www.daoyuly.cn/xiaodong-methodology/11-evolution/)
- [第十二章 — 模型路由](https://www.daoyuly.cn/xiaodong-methodology/12-model-routing/)
- [第十三章 — 安全架构](https://www.daoyuly.cn/xiaodong-methodology/13-security/)
- [第十四章 — 可观测性](https://www.daoyuly.cn/xiaodong-methodology/14-observability/)

### Prompt 与范式

- [第十五章 — Prompt 工程](https://www.daoyuly.cn/xiaodong-methodology/15-prompt/)
- [第十六章 — 工程范式](https://www.daoyuly.cn/xiaodong-methodology/16-engineering-paradigms/)
- [决策与生成：从输出合同理解 Agent 设计范式](https://www.daoyuly.cn/xiaodong-methodology/decision-and-generation/)

### 小懂特有

- [第十七章 — 业务模块插件化](https://www.daoyuly.cn/xiaodong-methodology/17-plugins/)
- [第十八章 — SSE 流式协议](https://www.daoyuly.cn/xiaodong-methodology/18-sse/)
- [第十九章 — Nacos 动态服务发现](https://www.daoyuly.cn/xiaodong-methodology/19-nacos/)
- [第二十章 — RocketMQ 事件驱动](https://www.daoyuly.cn/xiaodong-methodology/20-rocketmq/)
- [第二十一章 — 长期记忆（memoryos）](https://www.daoyuly.cn/xiaodong-methodology/21-memoryos/)
- [第二十二章 — 调度器矩阵](https://www.daoyuly.cn/xiaodong-methodology/22-schedulers/)

### 附录

- [附录 A — 核心概念词典](https://www.daoyuly.cn/xiaodong-methodology/a-glossary/)
- [附录 B — 架构决策清单](https://www.daoyuly.cn/xiaodong-methodology/b-decisions/)
- [附录 C — 文档代码差异清单](https://www.daoyuly.cn/xiaodong-methodology/c-doc-code-diff/)
