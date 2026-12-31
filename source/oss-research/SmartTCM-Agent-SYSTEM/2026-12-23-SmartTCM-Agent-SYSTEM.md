---
title: "SmartTCM-Agent-SYSTEM 项目深度分析报告"
date: 2026-12-23 11:00:00
tags:
  - open-source
  - ai-repo
  - daily-research
  - deep-analysis
categories:
  - 开源项目研究
---

# SmartTCM-Agent-SYSTEM 项目深度分析报告

> 本报告由 OpenClaw 自动生成（AI 深度分析版）
>
> 研究日期: 2026-12-23
>
> 项目路径: /Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM

---

## 📊 项目概览

- **项目名称**: SmartTCM-Agent-SYSTEM
- **文件数量**: 938 个文件
- **主要插件**: 0 个

---

# SmartTCM-Agent-SYSTEM 深度分析报告

---

## 1. 项目概述

**SmartTCM-Agent** 是一个基于大语言模型构建的**前后端分离多智能体中医问诊系统**，采用 FastAPI（后端）+ Vue 3（前端）+ LangGraph（智能体编排）的技术组合，底层支持 DeepSeek（中医微调版）、TCM-LLM 等中医领域大模型。

**核心价值**：针对中医问诊场景的三大痛点——意图识别准确率低（细分场景识别 < 60%）、结构化/非结构化数据割裂、辨证推理不严谨（如“寒证荐寒凉药”）——提供“动态识别 → 知识融合 → 工具校验 → 实时响应”四层闭环解决方案。

**主要功能**：
- 中医多智能体动态意图识别（6 类核心场景）
- GraphRAG 中医混合知识检索（古籍 + 医案 + 药材图谱）
- 100+ 中医专属 Cypher 查询模板（Neo4j 知识图谱）
- 多轮辨证问诊追问（寒热→汗出→二便→舌苔→脉象）
- 多模态舌苔/面色分析
- 方剂推荐与药材配伍校验（十八反十九畏）

---

## 2. 技术栈分析

### 技术组件

| 层次 | 技术 | 用途 |
|------|------|------|
| 前端 | Vue 3 | 问诊交互界面 |
| 后端 | FastAPI | 实时服务接口 |
| 智能体编排 | LangGraph | 多智能体动态路由与状态流转 |
| 大模型 | DeepSeek（中医微调版）/ TCM-LLM | 意图识别、辨证推理、生成回复 |
| 知识图谱 | Neo4j + Cypher 模板 | 症状-证型-治法-药材关联 |
| 检索 | GraphRAG | 古籍、医案非结构化知识融合 |
| 多模态 | TCM-CV 类模型 | 舌苔图像解析 |

### 架构特点

1. **四层架构**：动态识别层（LangGraph 意图路由）→ 知识融合层（结构化 + 非结构化 + 图关联）→ 工具校验层（Cypher/方剂/配伍合规校验）→ 实时服务层（FastAPI 接口封装）。
2. **混合知识引擎**：Neo4j 图谱承载结构化关系（药材配伍、证候推导），GraphRAG 承载古籍原文与医案，二者在推理链路中协同——这是区别于纯 RAG 系统的关键设计。
3. **模板化查询层**：100+ 预定义 Cypher 模板将 90% 高频场景固化为“模板 + 参数填充”，避免 LLM 直接生成图查询的安全风险。

### 依赖关系

- LangGraph → LLM 推理（意图分类 + 节点内决策）
- GraphRAG → 向量库 + 图谱双路召回
- 校验模块 → 中医理论规则库（十八反十九畏等）作为 LLM 输出的硬约束
- 前端 → FastAPI 的 SSE/WebSocket 流式接口（推断）

---

## 3. 核心功能/组件分析

### 模块拆解

1. **意图识别网络（LangGraph）**
   6 个场景节点：闲聊类（动态情感分析调节语气）、辨证问诊类（多轮追问状态机）、古籍检索类（缓存优先，高频条文提速 50%）、医案参考类（语义匹配相似病例）、药材咨询类（图谱关联响应）、图文解析类（多模态接入）。识别准确率宣称提升至 90%+。

2. **辨证问诊状态机**
   按“寒热→汗出→二便→舌苔→脉象”的中医问诊逻辑顺序追问，本质是将**中医十问歌**程序化为 LangGraph 的状态转移图——领域知识直接编码进图拓扑。

3. **Cypher 模板库**
   如 `MATCH (s:Symptom)-[:INDICATES]->(sy:Syndrome) WHERE s.name IN [...]`，将图查询限定在安全参数化范围内。

4. **工具校验模块**
   对 LLM 生成的查询、推荐方剂做中医理论合规校验（配伍禁忌、寒热对证），是“LLM 生成 + 规则兜底”的双保险设计。

### 模块关系

意图识别节点（LangGraph）作为路由入口，按场景分发到不同的知识获取路径：辨证类走“图谱推理 + 追问”，古籍类走“缓存 + GraphRAG”，药材类走“Neo4j 关联查询”，最终统一经过校验模块后由 FastAPI 流式返回。

---

## 4. 技术实现亮点

1. **领域状态机化的多轮对话**：将中医问诊规范（望闻问切的问诊顺序）编码为 LangGraph 状态流转，使多轮追问有明确的领域逻辑而非 LLM 自由发挥，显著提升辨证信息补全的严谨性。
2. **意图识别 + 场景适配策略分层**：每类意图不只做分类，还携带独立的响应策略（情感分析/缓存优先/语义匹配/知识关联），是“路由 + 策略模式”的工程化落地。
3. **缓存优先的古籍检索**：高频条文（桂枝汤、麻黄汤等）预缓存，经典内容不走实时 RAG，兼顾延迟与成本。
4. **LLM + 规则双轨校验**：用确定性规则库（十八反十九畏、寒热对证）约束 LLM 输出，规避医疗场景幻觉——医疗 Agent 的关键安全设计。
5. **结构化与非结构化数据融合**：Neo4j（关系推理）+ GraphRAG（原文溯源）双引擎，支撑“辨证-查典-荐方”可溯源闭环。

---

## 5. 产品意义和应用场景

**解决的问题**：中医数字化系统中意图识别粗糙、知识孤岛、推理违反中医理论三大顽疾，特别是避免 AI 在医疗场景的配伍错误。

**目标用户**：中医爱好者与养生咨询用户（C 端）、中医诊所/门诊辅助问诊（B 端）、中医药教育与研究场景（古籍检索、医案学习）。

**应用场景**：
- 日常养生咨询（“春季如何养肝”）
- 症状辨证初诊（寒热虚实判断 + 多��信息补全）
- 古籍条文查询与学习
- 相似医案检索辅助临床决策
- 药材功效/禁忌/配伍咨询
- 舌苔图片上传辅助辨证

⚠️ 注意：此类系统需明确“辅助参考，不构成诊疗建议”的合规边界。

---

## 6. 借鉴点

### 技术层面
1. **领域逻辑编码进 Agent 图拓扑**：将专家流程（问诊顺序）固化为 LangGraph 状态机，可迁移到法律咨询、心理咨询等任何有规范流程的领域。
2. **模板化图查询约束 LLM**：不让 LLM 裸写 Cypher/SQL，而是“模板 + 参数抽取”模式，兼顾灵活性、安全性和可维护性。
3. **规则库兜底 LLM 输出**：高风险场景用确定性规则校验生成结果，是构建可信 Agent 的通用范式。
4. **高频知识预缓存 + 冷知识实时 RAG** 的分层检索策略。

### 产品层面
1. **细分意图分类驱动差异化交互策略**：每类意图有独立体验设计（追问式 vs 知识卡片式 vs 情感化回复），而非统一对话流。
2. **可溯源的知识来源**（古籍原文、医案出处）提升医疗类产品信任度。
3. **场景化指标定义**：不追求通用准确率，而定义“细分意图识别准确率”“检索提速 50%”等可验证的领域指标。

### 工程实践
1. **前后端分离 + 四层清晰分层**：识别/知识/校验/服务解耦，便于替换 LLM 底座。
2. **100+ 查询模板作为领域资产沉淀**：模板库是可复用、可测试的核心工程资产。
3. **多模型适配层设计**：DeepSeek/TCM-LLM 可切换，避免供应商锁定。
4. **938 个文件的完整度**：包含前端、文档、测试的完整工程化交付。

---

## 7. 待深入研究

1. **LangGraph 图结构具体实现**：节点/边定义、状态对象设计、条件路由函数如何实现 6 类意图分支，中断与恢复机制是否支持长对话。
2. **意图识别准确率 90%+ 的评测方法**：是否有标注测试集、混淆矩阵，特别是“寒证咨询 vs 热证用药”这类易混淆对的判定数据。
3. **GraphRAG 实现细节**：向量库选型、图谱与向量的融合召回策略、古籍数据的切分与索引方式。
4. **配伍校验规则库的完备性**：十八反十九畏如何形式化，是否覆盖妊娠禁忌、剂量上限等，校验失败时的降级策略。
5. **多模态舌苔解析链路**：TCM-CV 模型的接入方式、图像特征如何注入辨证推理上下文。
6. **缓存机制与知识时效性**：缓存失效策略、如何平衡提速 50% 与数据更新。
7. **合规与安全设计**：是否包含免责声明、急诊/危重症识别分流、用户隐私（病例数据）保护机制。

---

**总结**：SmartTCM-Agent 的核心贡献不在单一技术，而在“领域知识深度工程化”——将中医问诊规范、配伍禁忌、知识体系系统性编码进 Agent 架构的每一层，是垂直领域多智能体系统的一个较完整参考实现，其架构模式对法律、金融等高风险专业知识服务领域均有直接借鉴价值。---

## 📁 文件结构示例

```
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/.env_example
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/.DS_Store
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/core/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/response_codes.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/response_models.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/response_factory.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/utils.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/response_middleware.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/exception/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/exception/global_exception.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/response/exception/exceptions.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/entity/app_entity.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/dependencies/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/dependencies/dependency.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/logging_config.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/structlog_config.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/structlog_utils.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/logger.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/structlog_middleware.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/log_middleware.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/paginator/models.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/utils/paginator/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/controller/user_controller.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/controller/__init__.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/schema/conversation_schema.py
/Users/daoyu/Documents/ai-repo/SmartTCM-Agent-SYSTEM/app/src/schema/user_schema.py
...
(共 938 个文件)
```

---

*本报告由 OpenClaw 的 AI 深度分析系统生成*
*如有疑问或需要进一步分析，请联系研究者*
