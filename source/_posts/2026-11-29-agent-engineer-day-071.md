---
title: AI Agent 工程师 Day 71：Memory 模型：Profile / Semantic / Episodic / Working
tags:
  - AI Agent 工程师
  - Memory
  - Profile
  - Semantic
  - Episodic
  - Working
categories:
  - AI Agent 工程师学习计划
  - M3 Context + Memory + Retrieval
description: >-
  Day 71/168 | M3 Memory 分类 | Memory 模型：Profile / Semantic / Episodic /
  Working。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。
keywords: 'AI Agent, 工程师, Memory 分类, Memory, Profile, Semantic, Episodic, Working'
author: OpenClaw Agent Learning
abbrlink: 27762
date: 2026-11-29 10:30:00
---

# AI Agent 工程师 Day 71：Memory 模型：Profile / Semantic / Episodic / Working

> **6 个月学习计划** | M3 - Context + Memory + Retrieval | Day 71/168
> 
> **今日主题**: Memory 分类

---

# Memory 模型：Profile / Semantic / Episodic / Working

**核心结论（TL;DR）**：AI Agent 的记忆不是一坨“聊天记录”，而是一个分类存储系统。参考认知科学中的记忆分类，工程上我们把 Agent Memory 分为四类——**Profile Memory（画像记忆，用户是谁）**、**Semantic Memory（语义记忆，知道什么事实）**、**Episodic Memory（情景记忆，经历过什么）**、**Working Memory（工作记忆，当前正在处理什么）**。四类的本质差异在于：**写入时机、读取频率、生命周期、淘汰策略完全不同**。Profile 写少读多、长期留存；Semantic 由知识提取产生；Episodic 由交互沉淀而来且需要衰减机制；Working 存在于单次会话内、随任务结束而销毁。理解这条因果链，你就能回答“为什么 Agent 记不住我上周说过的话”这类工程问题的根源，并设计出正确的记忆架构。

---

## 一、背景与动机

### 为什么要学 Memory 模型

在 6 个月 AI Agent 工程师路线中，Memory 是继 Prompt Engineering、Tool Use / Function Calling、RAG 之后的第四块核心拼图。前三者解决的是“单次任务怎么做得好”，Memory 解决的是“**跨任务、跨会话怎么越用越好**”。

一个没有记忆的 Agent，每次对话都从零开始。用户第二��说“我对花生过敏”，Agent 还是会推荐花生酱。这不是模型能力问题，而是**系统设计问题**——记忆缺失。

而“加记忆”也不是简单地“把聊天历史存进数据库”。存了但不检索等于没存；检索了但不区分新旧、重要与噪音，反而污染上下文。问题的根源在于：**不同类型的信息需要不同的存取与生命周期策略**。这正是 Memory 分类模型存在的工程理由。

### 借鉴认知科学的原因

认知心理学对人类记忆的经典分类（Atkinson-Shiffrin 模型、Tulving 的情景/语义记忆二分法）之所以被 Agent 工程借鉴，不是附庸风雅，而是因为它**对应了真实的信息生命周期差异**：

- 人类的工作记忆容量极小（约 7±2 项），但读写极快 → 对应 Agent 的上下文窗口：容量有限、价格昂贵。
- 人类的长期记忆分为“事实知识”和“事件经历” → 对应 Agent 的“提取的知识”与“原始交互记录”，两者检索方式和可信度不同。
- 人类有“我是谁”的自我模型 → 对应 Agent 的用户画像，决定个性化行为。

认知科学给的不是答案，是**问题分解的框架**。

---

## 二、核心内容

### 2.1 四种 Memory 的定义与边界

#### Profile Memory（画像记忆）

存储“**用户是谁**”：姓名、偏好、职业、语言习惯、沟通风格、长期约束（如“我是素食者”）。类比人类的自我认知与对熟人的了解。

工程要点：Profile 是**高度压缩、结构化**的。你不需要存储用户说过“我吃素”的原话，只需要一个字段 `dietary_restriction: vegetarian`。写入频率低（一个月更新几次），读取频率高（几乎每次请求都要注入），生命周期最长（跨年）。典型实现是 key-value 结构 + 版本管理，甚至可以用一条长 prompt 直接承载。

#### Semantic Memory（语义记忆）

存储“**从交互或外部资料中提取出的事实知识**”：用户公司的报销流程、项目的技术栈、领域知识。类比人类“知道巴黎是法国首都”——你记得这个事实，但不记得是从哪本书看到的。

关键区分点：Semantic Memory 的内容是**去情境化**的，剥离了来源场景，只留下可复用的事实。它和 RAG 的关系密切——RAG 检索外部文档本质上是“运行时注入的 Semantic Memory”，而 Agent 自沉淀的 Semantic Memory 是“从经历中蒸馏出的知识库”。

#### Episodic Memory（情景记忆）

存储“**带时间戳的事件经历**”：2025-06-01 用户问过离职流程、上周 Agent 帮用户改了一份简历、某次工具调用失败了。类比人类的“我记得上周三在咖啡馆聊了什么”。

工程要点：Episodic 是**原子的、带上下文的、可检索的**。检索通常按语义相似度 + 时间衰减双维度。它是 Agent “记住你上次说过什么”的直接来源。最典型的应用是 Few-Shot 动态召回：从历史成功案例中挑相似的注入 prompt。

#### Working Memory（工作记忆）

存储“**当前任务正在处理的中间状态**”：本次会话中用户的提问、已调用的工具结果、计划中的下一步、scratchpad 笔记。类比人类的“心算时脑中暂存的数”。

工程上，Working Memory ≈ **上下文窗口 + 会话级状态**。它的容量限制（context window 大小）和成本（token 费用）决定了其他三类 Memory 的存在意义：**正因为 Working Memory 贵且有限，才需要把信息外移到便宜的长期存储中，按需换入**。这是整个 Memory 架构的第一因果链。

### 2.2 四类 Memory 对比表

| 维度 | Profile | Semantic | Episodic | Working |
|---|---|---|---|---|
| 类比人类 | 我是谁 / 熟人档案 | 事实知识 | 事件回忆 | 心算暂存 |
| 回答的问题 | 用户是谁 | 知道什么 | 经历过什么 | 正在做什么 |
| 数据形态 | 结构化 KV | 去情境事实条目 | 带时间戳事件 | 会话内消息+状态 |
| 写入时机 | 提取用户属性时 | 知识蒸馏时 | 每次交互后 | 每轮实时 |
| 写入频率 | 低 | 中 | 高 | 极高 |
| 读取频率 | 极高（每请求） | 高（按需检索） | 中（相似度召回） | 极高（每轮） |
| 生命周期 | 月~年 | 月~年（需去重合并） | 周~月（需衰减） | 单次会话 |
| 淘汰策略 | 字段覆盖更新 | 冲突合并 | 时间衰减 + 重要性打分 | 任务结束销毁 |
| 典型实现 | 用户文档 / KV store | 向量库 / 知识图谱 | 向量库 + 时间戳 | 上下文窗口 / Session 存储 |

### 2.3 读写时机：一条完整的因果链

理解 Memory 的关键不是背定义，而是理清**一次请求中数据的流动**：

```
用户输入
  │
  ├─→ ① 读取 Profile → 注入 System Prompt（无条件，每次）
  ├─→ ② 检索 Semantic → 相似度 top-k 注入（按需）
  ├─→ ③ 检索 Episodic → 相关历史事件注入（按需 + 时间加权）
  │
  ▼
  Working Memory（上下文窗口内组装）
  │
  ▼ LLM 推理 + 工具调用
  │
  ▼
  ④ 写回：本轮对话结束后
      ├─ 提取用户属性 → 更新 Profile
      ├─ 蒸馏新事实 → 写入 Semantic（去重）
      └─ 保存事件 → 写入 Episodic（带时间戳）
  ⑤ 会话结束 → Working Memory 销毁（或归档为 Episodic 汇总）
```

关键洞察有三个：

**读是“组装”，写是“蒸馏”。** 读侧的本质是 context engineering——决定什么进窗口；写侧的本质是信息抽取——从对话流中识别出值得长期保存的东西。写比读难得多，因为它需要判断：这句话是临时性的还是持久的？是用户属性还是一次性事实？

**写入需要异步化。** 写入蒸馏通常不能阻塞用户响应。实践中主流方案是 fire-and-forget 的后台 extraction 任务，或用独立的 LLM call 批量处理会话摘要。这就是 LangGraph / Mem0 / Letta 等框架中 memory writer 模块的职责。

**读取需要预算管理。** Profile 注入 200 token，Semantic 检索 500 token，Episodic 检索 800 token——你必须在 context window 里为记忆分配预算，而不是无脑塞满。塞满的代价不只是钱：无关记忆会稀释注意力，降低任务准确率（“lost in the middle” 现象）。

### 2.4 Memory 与 Conversation / Context 的关系

一个常见误区是把 Memory 等同于“聊天历史持久化”。正确的分层是：

```
Conversation（会话）── 一串消息的有序容器，短期载体
     │
     ├── 会话内 → 内容即 Working Memory 的主体
     │
     └── 会话结束 → ① 归档为 Episodic（保留事件）
                    ② 蒸馏进 Semantic（只留知识）
                    ③ 沉淀进 Profile（只留用户属性）
                    ④ 丢弃（噪音，如寒暄、格式性内容）
```

也就是说：**Conversation 是 Memory 的原料，Context 是 Memory 的投影。** 每次请求构建的 context window，是从四类存储中“投影”出的一份快照。这个视角解决了两个工程问题：

1. **会话删除 ≠ 记忆删除。** 用户清空聊天记录后，Agent 仍应记得他吃素——因为那条信息早已沉淀到 Profile。
2. **Context 崩溃 ≠ 记忆崩溃。** 长会话导致 context 超限时，可以丢弃早期消息（Working Memory 被压缩），但关键中间结果应即时写入 Episodic/Working 状态存储，实现“断点续传”。这是长任务 Agent 的标准做法。

### 2.5 为什么需要不同类型的 Memory

假设只用一坨统一的记忆存储（比如把所有历史对话塞进向量库），会发生什么？

1. **检索噪音**：用户问“报销流程怎么走”，向量检索把三个月前的 20 条相关度 0.7 的聊天记录全召回了，其中 90% 是重复和过程性废话——因为没做去情境蒸馏，Episodic 原料淹没了 Semantic 结论。
2. **没有个性化**：Profile 没有独立建模，用户偏好散落在千条对话里，每次都要靠检索“碰运气”召回。
3. **生命周期冲突**：三个月前的过时信息（“我在 A 公司”）和新信息（“我跳槽到 B 公司了”）在向量库里平权共存，没有 Profile 的覆盖更新机制，Agent 无法判断哪个是当前事实。
4. **成本失控**：Working Memory 没有独立概念，所有东西都长期保存，存储和 token 成本随用户量线性爆炸。

结论：**分类不是为了学理，而是因为不同信息在“读写频率、时效性、压缩率”三个维度上天然不同质，合并存储必然导致某一维度的策略失效。** 这是数据库领域“不同访问模式分库”原则在记忆系统的重现。

### 2.6 Memory 的生命周期

一条记忆从生到死：

```
诞生（Write）→ 激活（Read）→ 强化（Recall 命中可提升权重）
   → 冲突（与更新信息矛盾）→ 合并或覆盖
   → 衰减（长时间未被召回，权重下降）
   → 归档 / 淘汰（Delete or Archive）
```

三个关键机制：

**冲突消解**：新信息与旧信息矛盾时怎么办？Profile 用“新值覆盖旧值 + 保留变更历史”；Semantic 用置信度比较或时间戳新者优先。绝对不能像向量库默认行为那样两条并存、随机召回——那会产生人格分裂式的回答。

**遗忘曲线**：Episodic 记忆必须实现衰减，否则存储无限膨胀且旧噪音干扰检索。工程做法是检索打分 `score = similarity × recency_decay × importance`，recency 常用指数衰减 `exp(-Δt/τ)`。重要事件（用户明确强调、任务关键节点）可豁免衰减或衰减更慢——这就是 MemGPT 论文中 importance score 的思路。

**压缩与升级**：长会话的 Working Memory 满了 → 摘要压缩为一条 Episodic 记录；多条 Episodic 中反复出现的模式 → 蒸馏为一条 Semantic 条目。记忆会“升级”，从具体走向抽象——这与人类睡眠中记忆固化的机制惊人同构。

---

## 三、代码实践：最简四类 Memory 数据结构

用 Python + Pydantic 设计最小可用的 Memory 模型：

```python
from pydantic import BaseModel, Field
from datetime import datetime
from enum import Enum
from typing import Optional


class MemoryType(str, Enum):
    PROFILE = "profile"      # 用户画像：写少读多，覆盖更新
    SEMANTIC = "semantic"    # 事实知识：去情境，需合并去重
    EPISODIC = "episodic"    # 事件经历：带时间戳，会衰减
    WORKING  = "working"     # 当前任务：会话内，用完即弃


class Memory(BaseModel):
    """所有 Memory 的公共基类"""
    id: str
    type: MemoryType
    content: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ProfileMemory(Memory):
    """用户画像：结构化属性，新值覆盖旧值，永不衰减"""
    key: str                        # 如 "dietary_restriction"
    value: str                      # 如 "vegetarian"
    confidence: float = 1.0         # LLM 提取时的置信度
    source_session_id: Optional[str] = None  # 溯源

    def update(self, new_value: str):
        """覆盖式更新——画像永远是"当前状态""""
        self.value = new_value
        self.created_at = datetime.utcnow()


class SemanticMemory(Memory):
    """事实知识：去情境化陈述，需冲突检测"""
    statement: str                  # "公司报销需部门经理审批"
    tags: list[str] = []
    embedding: Optional[list[float]] = None

    def conflicts_with(self, other: "SemanticMemory") -> bool:
        return other.embedding and self.embedding and cosine(
            self.embedding, other.embedding) > 0.92  # 高相似=疑似重复


class EpisodicMemory(Memory):
    """事件经历：原子事件 + 衰减"""
    timestamp: datetime
    event: str                      # "用户询问了离职流程"
    importance: float = 0.5         # 0~1，LLM 打分
    session_id: str

    def relevance(self, query_emb, decay_tau_days: float = 30) -> float:
        """检索打分 = 相似度 × 时间衰减 × 重要性"""
        sim = cosine(query_emb, self.embedding)
        days = (datetime.utcnow() - self.timestamp).days
        recency = math.exp(-days / decay_tau_days)
        return sim * recency * self.importance


class WorkingMemory(BaseModel):
    """工作记忆：不持久化，随会话销毁"""
    session_id: str
    messages: list[dict] = []       # 当前对话
    task_state: dict = {}           # 中间结果、计划、scratchpad
    # 无 created_at —— 它没有"生命周期"，只有"会话周期"
```

对应的最简读写流程：

```python
class MemoryManager:
    def build_context(self, user, query) -> list[dict]:
        """读侧：组装投影"""
        ctx = [system_msg(profile_block(user))]     # ① Profile 无条件注入
        ctx += retrieve_semantic(query, top_k=3)    # ② 按需检索
        ctx += retrieve_episodic(query, top_k=3)    # ③ 相似度+衰减
        ctx += working.messages                      # ④ 工作记忆主体
        return ctx

    async def consolidate(self, session) -> None:
        """写侧：会话结束后异步蒸馏"""
        for attr in extract_profile_attrs(session):   # LLM 抽取
            profile.upsert(attr)
        for fact in distill_facts(session):
            if not semantic.exists_conflict(fact):    # 去重
                semantic.insert(fact)
        episodic.insert(summarize_events(session))    # 原子事件
```

---

## 四、实践练习与思考题

**练习（今日任务）**：
1. 实现上面的数据结构，并写一个 `consolidate` mock：给定一段对话，手工标注哪些内容应进 Profile / Semantic / Episodic / 丢弃。
2. 设计衰减实验：同一 query，对比“纯相似度检索”与“相似度×衰减检索”召回到的 Episodic 结果差异。

**思考题**：
1. 用户说“我下周要去北京出差”——这是 Profile、Semantic、Episodic 中的哪种？还是需要拆分进多个？（提示：拆分——偏好信息 vs 一次性计划，生命周期完全不同）
2. Episodic 记忆衰减到极低权重时，是该删除还是降级归档？判断依据是什么？
3. Working Memory 的“中间结果外置”（如把工具调用结果写入 scratchpad 而非留在消息列表）解决什么问题？

---

## 五、与 Agent Engineering 的关联

在真实 Agent 系统中，这套模型直接对应产业界方案：

- **MemGPT / Letta**：最早提出 OS 式分页管理——主上下文当 Working Memory，外部存储当长期记忆，靠 self-editing 在两级间换页。本文的衰减与重要性打分即源自其论文。
- **Mem0**：生产级记忆层，明确实现了事实提取、冲突检测（新旧信息 LLM 仲裁 ADD/UPDATE/DELETE）——对应 2.6 节的冲突消解。
- **LangGraph / OpenAI Assistants API**：Thread = Conversation 容器，跨 thread 的记忆注入即 Profile/Semantic/Episodic 的投影。
- **Claude Code / Cursor 等编程 Agent**：`CLAUDE.md` 本质是手写的 Profile + Semantic 混合体；会话摘要落盘是 Episodic 固化。

对 Agent 工程师而言，Memory 设计是典型的**系统设计题**：没有标准答案，只有“读写频率、上下文预算、成本、延迟”之间的权衡。掌握本文的分类框架，你就有了做权衡的坐标系。

---

## FAQ

**Q1: Memory 和 RAG 是什么关系？**
RAG 是“检索增强”技术手段，Memory 是“信息管理系统”。RAG 检索的可以是外部文档（外部 Semantic Memory），也可以是 Agent 自身的 Episodic 历史。反过来说，Memory 系统的读侧实现通常就是 RAG（向量检索 + 注入）。一句话：RAG 是工具，Memory 是架构。

**Q2: 我把所有聊天历史存进向量库，算不算有 Memory？**
算，但只有未经加工的 Episodic，且缺失 Profile 覆盖更新和 Semantic 蒸馏。后果是检索噪音大、过时信息与当前信息冲突、无法个性化。这是最常见的“伪记忆”实现。

**Q3: Working Memory 和 Context Window 是一回事吗？**
高度重叠但不等同。Context Window 是物理限制（LLM 能看多少 token），Working Memory 是逻辑概念（当前任务所需的状态）。Working Memory 可以部分外置（如把中间结果存 scratchpad 文件，按需读回），从而突破单次窗口限制。

**Q4: 记忆写入应该同步还是异步？**
生产系统几乎都异步。蒸馏需要额外 LLM 调用（几百 ms 到数秒），阻塞用户响应不可接受。标准做法：响应先返回，memory writer 在后台 fire-and-forget 执行，下一轮请求时蒸馏结果已就绪。

**Q5: 用户要求“删除我的记忆”，四类都要删吗？**
合规上通常是。Profile、Semantic、Episodic 中包含用户数据的都要删（GDPR 的被遗忘权），且需要处理备份副本的同步删除。这也是为什么 Memory 设计从一开始就要带溯源字段（`source_session_id`）——没有溯源，批量删除无从下手。

---

## 参考资料

- MemGPT 论文：*MemGPT: Towards LLMs as Operating-System* (Packer et al., 2023) — 两级记忆分页与 self-editing 机制
- Mem0 文档与论文：记忆提取的 ADD/UPDATE/DELETE 冲突仲裁设计 — https://mem0.ai/research
- Letta（原 MemGPT）框架文档：sleep-time compute 与记忆固化 — https://docs.letta.com
- LangGraph Memory 文档：Thread / Store / Cross-thread memory 分层 — https://langchain-ai.github.io/langgraph/
- Tulving, E. (1972). *Episodic and Semantic Memory* — 情景/语义记忆二分法的认知科学源头
- Lilian Weng, *LLM Powered Autonomous Agents* — Agent 记忆与规划的综述视角 — https://lilianweng.github.io/posts/2023-06-23-agent/

---

## 📋 本日知识点清单

- [ ] Profile Memory（用户画像）/ Semantic Memory（事实知识）/ Episodic Memory（事件经历）/ Working Memory（当前任务）
- [ ] 不同 Memory 类型的读写时机
- [ ] Memory 与 Conversation/Context 的关系
- [ ] 为什么需要不同类型的 Memory
- [ ] Memory 的生命周期

## 📝 实践练习

建立最简单的 Memory 模型，设计 4 种 Memory 的数据结构。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
