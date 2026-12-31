---
title: "OpenManus 项目深度分析报告"
date: 2026-12-21 11:00:00
tags:
  - open-source
  - ai-repo
  - daily-research
  - deep-analysis
categories:
  - 开源项目研究
---

# OpenManus 项目深度分析报告

> 本报告由 OpenClaw 自动生成（AI 深度分析版）
>
> 研究日期: 2026-12-21
>
> 项目路径: /Users/daoyu/Documents/ai-repo/OpenManus

---

## 📊 项目概览

- **项目名称**: OpenManus
- **文件数量**: 183 个文件
- **主要插件**: 0 个

---

# OpenManus 开源项目深度研究报告

## 1. 项目概述

OpenManus 是由 MetaGPT 核心团队打造的通用 AI Agent 开源项目，定位为 Manus（封闭式商业 Agent 产品）的开源平替。项目在 Manus 发布后 **3 小时内完成原型**并开源，迅速获得社区关注（数万 Star），是 LLM Agent 领域现象级项目。

核心价值在于：**无需邀请码，即可拥有能“执行任意想法”的自主智能体**——它不仅能对话，还能实际操作浏览器、编写并运行代码、操作文件系统，完成端到端任务闭环。

主要功能列表：
- **自主任务执行**：接受自然语言指令，规划并执行多步骤任务
- **浏览器自动化**：基于 Playwright 的网页浏览、搜索、信息采集
- **代码执行沙箱**：生成并运行 Python 代码（含沙箱隔离模式）
- **多 Agent 架构**：Manus（ReAct 主 Agent）、Planning（规划分解）、SWE（软件工程场景）、DataAnalysis（数据分析）等
- **MCP 集成**：支持 Model Context Protocol 扩展工具生态
- **多模态支持**：视觉理解（截图解析）辅助浏览器决策
- **浏览器可视化操作**：OpenManus-Web 版可实时观察 Agent 操作浏览器

## 2. 技术栈分析

| 层级 | 技术 |
|---|---|
| 语言 | Python 3.12+ |
| Agent 框架 | 自研轻量 Agent 抽象（`app/agent/`），未依赖 LangChain 等重框架 |
| 浏览器自动化 | Playwright（含 headless 与可视化模式） |
| LLM 接入 | litellm（统一多模型网关：GPT/Claude/Qwen/GLM 等） |
| 工具协议 | MCP（Model Context Protocol） |
| 沙箱 | Docker 容器化代码执行 |
| Web 端 | Vue3 + TypeScript（openmanus-web） |
| 验证 | pydantic v2 数据校验 |

**架构特点**：
- 极简分层：`Agent（思考循环）→ Tools（执行）→ LLM（推理）`
- 工具采用**注册器模式**（ToolCollection + @register_tool 装饰器），热插拔
- ReAct 循环（Reasoning → Acting）作为核心执行范式
- 依赖关系简单克制——这是“3小时原型”哲学的延续，避免了 LangChain 式的抽象泄漏

## 3. 核心功能/组件分析

```
app/
├── agent/          # Agent 实现
│   ├── base.py     # BaseAgent：ReAct 循环、记忆管理、状态机
│   ├── manus.py    # 主 Agent，整合全部工具
│   ├── planning.py # PlanningAgent：任务分解 + TODO 动态追踪
│   ├── swe.py      # 软件工程 Agent（浏览器+终端+编辑）
│   └── data_analysis.py
├── flow/           # FlowControl：多 Agent 调度编排
├── tools/          # 工具层
│   ├── browser.py  # Playwright 封装 + 视觉动作空间
│   ├── python_execute.py
│   ├── terminal.py / file_simplify.py / web_search.py
│   ├── mcp.py      # MCP 工具动态加载
│   └── tool.py     # ToolCollection 注册器基类
├── prompt/         # 与代码同结构的提示词工程（按语言、Agent 分文件）
├── schema.py       # AgentState 状态机
└── config.py       # pydantic Settings 多模型配置
```

**组件关系**：PlanningAgent 生成 TODO → Manus Agent 逐步执行（调用工具）→ ToolCollection 分发到具体工具 → 结果写回 Memory 供下一轮推理。FlowControl 支持多 Agent 路由（规划→执行→汇总）。

## 4. 技术实现亮点

1. **“无框架”的极简 Agent 抽象**：约百行的 BaseAgent 即实现完整 ReAct 循环，证明复杂框架并非必需，可控性和可读性更优
2. **工具注册器模式**：`@register_tool` 装饰器 + ToolCollection，实现工具零侵入接入与 MCP 工具统一建模（MCP 远程工具被包装为本地 Tool 对象）
3. **浏览器视觉动作空间**：将截图 + 编号元素标签（set_of_marks）输入 VLM，实现类似 Claude Computer Use 的视觉操作
4. **动态 Planning 模式**：PlanningAgent 的 TODO 列表作为结构化状态持续更新��而非一次性规划
5. **Prompt 工程与代码同构组织**：`prompt/manus.py` 对应 `agent/manus.py`，多语言 prompt 分离，可维护性极佳
6. **pydantic 严格校验配置与工具参数**，工具的 `execute` 参数 schema 直接来自类型注解

## 5. 产品意义和应用场景

**解决的问题**：Manus 邀请码一码难求、闭源黑箱；OpenManus 提供透明、可改造的自主 Agent 基座。

**目标用户**：
- Agent 研究者/学习 者（代码量小，是绝佳教学样本）
- 想自建自动化工作流的企业与开发者
- 想做 Agent 产品原型的创业团队

**应用场景**：信息搜集与报告生成（浏览器+搜索）、数据分析（沙箱 Python）、自动化软件工程任务、办公文档处理、通用任务自动化。

## 6. 借鉴点

**技术层面**：
1. 极简 ReAct 实现范式：`while state: think → act` 状态机 + Memory 列表，可复制到任何自研 Agent
2. 工具注册器 + 参数 schema 自描述，实现 LLM function calling 与工具的解耦
3. MCP 工具适配层设计：将外部协议工具归一化到本地 Tool 抽象

**产品层面**：
1. **借势开源策略**：3小时复刻 Manus，蹭热点速度即传播力
2. 多语言 README（中/韩/日）+ Discord + HuggingFace Demo，全球化社区运营模板
3. 衍生项目矩阵（OpenManus-RL 做 GRPO 强化学习微调），从工具到研究生态的扩展路径

**工程实践**：
1. Prompt 与代码同构的目录组织，Prompt 也需版本管理
2. pydantic Settings + 环境变量 + 多模型 YAML 配置，LLM 供应商解耦
3. Docker 沙箱执行用户代码，安全性优先的默认设计

## 7. 待深入研究

1. **Memory 与上下文压缩机制**：长任务下 Agent 记忆如何截断/摘要，是否会导致循环失败？
2. **FlowControl 多 Agent 编排细节**：规划-执行 Agent 的交接协议与失败恢复策略
3. **浏览器视觉决策可靠性**：set_of_marks 元素标注的实现与准确率，与真实点击坐标的对齐方式
4. **OpenManus-RL 的 GRPO 训练管线**：Agent 轨迹如何转化为可训练数据，与 SFT 的对比
5. **沙箱安全边界**：terminal/python 工具的权限控制、文件系统隔离的具体实现
6. **成本与效率**：单任务 token 消耗、视觉模型调用频次，及与商业 Manus 的差距分析

**总体评价**：OpenManus 的价值不在工程完备性，而在于以最小可读实现揭示了自主 Agent 的核心范式（ReAct + 工具 + 规划），是当前学习 Agent 架构的最佳开源教材之一。---

## 📁 文件结构示例

```
/Users/daoyu/Documents/ai-repo/OpenManus/CODE_OF_CONDUCT.md
/Users/daoyu/Documents/ai-repo/OpenManus/记忆系统设计与实现深度分析.md
/Users/daoyu/Documents/ai-repo/OpenManus/README_ja.md
/Users/daoyu/Documents/ai-repo/OpenManus/run_mcp.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/config.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/__init__.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/llm.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/utils/files_utils.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/utils/__init__.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/utils/logger.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/react.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/swe.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/toolcall.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/__init__.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/sandbox_agent.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/browser.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/mcp.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/data_analysis.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/base.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/agent/manus.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/mcp/server.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/mcp/__init__.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/logger.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/swe.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/toolcall.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/__init__.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/visualization.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/browser.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/mcp.py
/Users/daoyu/Documents/ai-repo/OpenManus/app/prompt/planning.py
...
(共 183 个文件)
```

---

*本报告由 OpenClaw 的 AI 深度分析系统生成*
*如有疑问或需要进一步分析，请联系研究者*
