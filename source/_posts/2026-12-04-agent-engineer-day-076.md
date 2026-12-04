---
title: AI Agent 工程师 Day 76：Memory Policy：什么时候读、读多少
tags:
  - AI Agent 工程师
  - Memory Policy
  - Recall
  - Agent
categories:
  - AI Agent 工程师学习计划
  - M3 Context + Memory + Retrieval
description: Day 76/168 | M3 记忆策略 | Memory Policy：什么时候读、读多少。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。
keywords: 'AI Agent, 工程师, 记忆策略, Memory Policy, Recall, Agent'
author: OpenClaw Agent Learning
abbrlink: 57638
date: 2026-12-04 10:30:00
---

# AI Agent 工程师 Day 76：Memory Policy：什么时候读、读多少

> **6 个月学习计划** | M3 - Context + Memory + Retrieval | Day 76/168
> 
> **今日主题**: 记忆策略

---

# Memory Policy：什么时候读、读多少

## 开篇结论

**Memory Policy（记忆策略）是 Agent 系统中决定“何时检索记忆、检索多少、检索什么”的决策层。** 它不是又一个记忆框架，而是一组轻量的判断逻辑。核心认知：**读记忆不是免费的**——每次检索消耗 token、增加延迟、引入噪声。一个没有策略的 Agent 要么把所有历史塞进上下文导致成本爆炸和注意力稀释，要么该读的时候没读导致“失忆”。三个基本判断：**该不该读**（当前任务是否需要历史）、**读多少**（top-k 还是全量）、**读什么**（语义片段还是结构化事实）。工程结论：**先写死规则，再演进为可配置策略，永远不要一开始就建“记忆框架”。** 90% 的场景，一个 50 行的 policy 函数就够了。

---

## 背景与动机

在 6 个月 AI Agent 工程师路线的第三个月，你已经学会了记忆的存储（Vector Store、知识图谱）、检索（RAG）、写入（Reflection/Consolidation）。M3 第 3 周的问题从“怎么存”转向“**怎么用**”。

这是一个关键转折。很多工程师在这个阶段犯同一个错误：把 Memory 当成“越大越好、越多越好”的资源，结果是——

- 每轮对话塞入 20k token 的记忆 → 成本翻倍，延迟增加，模型注意力被无关记忆稀释（Lost in the Middle 问题）
- 任务明明是闲聊，却检索了完整用户档案 → 隐私风险 + 噪声
- 长期任务需要历史决策依据时，却只读了最近 3 条消息 → Agent 重复犯错

因果关系很清晰：**记忆的价值 = 检索到的相关性 × 使用时机 − 检索成本**。前两项依赖存储和检索质量（前几周已覆盖），第三项就是本周的主题——**Memory Policy**。

它在系统中的位置：

```
用户输入
   ↓
┌─────────────────────┐
│  Memory Policy      │  ← 本周主题：决策层
│  该不该读？读多少？读什么？│
└─────────────────────┘
   ↓ 读 / 不读
┌─────────────────────┐
│  Retrieval Layer    │  ← 前几周：向量检索/图检索
└─────────────────────┘
   ↓
┌─────────────────────┐
│  LLM + Context      │
└─────────────────────┘
```

---

## 核心内容

### 1. 三个判断：该不该读 / 读多少 / 读什么

Memory Policy 的本质是三个顺序执行的判断，缺一不可。

**判断一：该不该读**

这是最容易被跳过、但杠杆最大的一步。触发条件通常有：

- **任务类型触发**：需要个性化（“帮我安排行程”需要知道你的偏好）→ 读；纯知识问答（“Python 的 GIL 是什么”）→ 不读
- **实体引用触发**：用户提到"上次那个方案"、"我之前说的项目"——出现指代历史实体 → 必读
- **状态延续触发**：多轮任务中途（如调试中的 session）→ 读 session memory
- **失败重试触发**：上一轮执行失败，重试前应读历史避免重复踩坑

工程直觉：**不读的收益比读了更明显**——省 token、降延迟、减噪声。所以默认倾向是“不读，除非有明确触发信号”。

**判断二：读多少**

即使决定读，也有粒度问题：

| 粒度 | 典型规模 | 适用场景 | 风险 |
|------|---------|---------|------|
| 单条事实 | 1-2 句 | 属性查询（用户时区） | 上下文断裂 |
| 语义片段 | 100-500 token | 偏好、经验复用 | 需要好的 chunking |
| 会话摘要 | 200-1000 token | 跨 session 延续 | 摘要有损 |
| 全量历史 | 不定 | 深度审计、复盘 | 成本爆炸 |

top-k 的 k 不是拍脑袋定的。经验公式：**k 的上限 ≈ (上下文预算 − 任务所需 prompt − 输出预留) / 平均片段长度**。实践中 k=3~5 起步，用 eval 调。

**判断三：读什么**

记忆通常分层存储，policy 要决定读哪一层：

```
Memory 分层
├── Working Memory（当前对话窗口）—— 默认在读
├── Episodic Memory（历史事件/会话）—— 需要触发
├── Semantic Memory（用户画像/偏好/事实）—— 按需检索
└── Procedural Memory（经验/技能/教训）—— 失败/新任务时检索
```

关键洞察：**“读什么”往往和“为什么读”绑定**。个性化任务读 Semantic，历史指代读 Episodic，失败重试读 Procedural。把触发信号映射到记忆类型，就是 policy 的核心逻辑。

### 2. Memory Policy 的简单实现

最小可行实现不需要框架，一个函数 + 几个规则即可：

```python
from dataclasses import dataclass

@dataclass
class ReadDecision:
    should_read: bool
    memory_type: str      # episodic / semantic / procedural
    top_k: int
    reason: str           # 用于调试和日志

HISTORY_MARKERS = {"上次", "之前", "刚才", "previous", "earlier"}
PERSONAL_TASK_HINTS = {"安排", "推荐", "帮我", "我喜"}

def decide_memory_policy(query: str, turn: int, last_action_failed: bool) -> ReadDecision:
    # 判断一：该不该读（按优先级短路）
    if last_action_failed:
        return ReadDecision(True, "procedural", 3, "失败重试，读历史教训")

    if any(m in query for m in HISTORY_MARKERS):
        return ReadDecision(True, "episodic", 5, "查询指代历史")

    if any(h in query for h in PERSONAL_TASK_HINTS) and turn > 0:
        return ReadDecision(True, "semantic", 3, "个性化任务")

    # 首轮纯知识问答 → 不读
    return ReadDecision(False, "", 0, "无触发信号，跳过检索")

# Runtime 集成
def run_agent(query, context):
    decision = decide_memory_policy(query, context.turn, context.last_failed)
    memories = []
    if decision.should_read:
        memories = retrieve(
            query=query,
            memory_type=decision.memory_type,
            top_k=decision.top_k,
        )
    prompt = build_prompt(query, memories, context.history)
    log_decision(decision, hit_count=len(memories))  # 关键：记录决策用于优化
    return llm_call(prompt)
```

注意三个工程细节：

1. **决策可解释**：`reason` 字段让你能审计“为什么读了/没读”
2. **决策可观测**：记日志，后续统计“读了的 memory 有没有被模型实际引用”（用 attribution 分析）
3. **规则可演进**：规则版跑通后，再把触发判断升级为 LLM 分类或小模型路由

### 3. 不同任务类型的 Memory 需求差异

Policy 不是通用的，任务类型决定默认策略：

| 任务类型 | 读取频率 | 读什么 | 典型 top_k | 策略要点 |
|---------|---------|--------|-----------|---------|
| 闲聊/单轮问答 | 极低 | 无 | 0 | 默认不读，省成本 |
| 个性化助手 | 每轮 | Semantic（偏好） | 2-3 | 偏好缓存，变化才更新 |
| 长程任务执行 | 每步 | Working + 摘要 | 1（摘要） | 状态机式记忆 |
| 代码 Agent | 失败时 | Procedural + Episodic | 3-5 | 失败驱动读取 |
| Research Agent | 高频 | Episodic（中间发现） | 5-8 | 渐进式积累 |
| 客服 Agent | 每轮 | 用户档案 + 工单历史 | 3 | 结构化优先于语义 |

关键差异来自两个维度：**任务的个性化程度**（决定要不要读用户记忆）和**任务时长/复杂度**（决定要不要读自己的执行历史）。

一个反直觉的例子：代码 Agent 在**成功**时几乎不需要读记忆——上下文里已有代码；只在**失败重试**时需要读“上次类似错误怎么解决的”。这叫**失败驱动读取**，比盲目读取成本低一个数量级。

### 4. Policy 与 Runtime 的集成

Policy 不是独立模块，它嵌入在 Agent 的执行循环中。集成位置有两种：

```
方式 A：Pre-turn 读取（读在响应前）
用户输入 → Policy 判断 → 检索 → 构建 Prompt → LLM
优点：简单，决策一次
缺点：无法根据推理中间态读取

方式 B：Tool-call 读取（读作为工具）
用户输入 → LLM 推理 → [需要时调用 memory_search 工具] → 继续
优点：LLM 按需读取，更灵活
缺点：多一轮调用，依赖 LLM 判断力
```

实践建议：**A 为主、B 为补充**。确定性触发（指代历史、失败重试）用 A 的规则；模糊场景给 LLM 一个 `search_memory` 工具兜底。这就是 Anthropic、OpenAI 等 Agent 产品的主流做法。

另外，Policy 还要管**写入侧的对称问题**：什么时候写。原则是“读有触发，写有信号”——用户表达了新偏好、任务完成产出经验、纠正了 Agent 的错误，才写入。读写策略对称，才能避免记忆库膨胀成垃圾场。

### 5. 避免过度设计 Memory Framework

这是本节最重要的一课。市场上大量“Memory Framework”（名字不点名）提供：分层存储、自动反思、图记忆、策略引擎、评估面板……结果：

- 核心路径上叠了 4 层抽象，延迟 3 倍
- 调试时不知道记忆为什么被读/没被读
- 90% 的功能从未被触发

**判��标准很直接：如果你无法在一个笔记本里画出“一条记忆从产生到被使用的完整路径”，你的 Memory 系统就过度设计了。**

演进路径应该是：

1. **v0**：硬编码规则（本文第 2 节的 50 行代码）
2. **v1**：规则外置为配置，加决策日志
3. **v2**：高频模糊场景引入 LLM 分类/工具化读取
4. **v3**：基于 eval 数据自动调 top-k（此时才考虑“策略学习”）

每一步升级都需要数据证明上一步不够用。没有 eval 的框架升级，都是在猜。

---

## 图示：Policy 决策流

```
                    ┌──────────────┐
   User Query ────→ │ Policy 决策   │
                    └──────┬───────┘
              ┌────────────┼────────────┐
              ↓            ↓            ↓
         失败重试?      指代历史?    个性化需求?
              │            │            │
              ↓            ↓            ↓
        Procedural     Episodic      Semantic
          k=3           k=5           k=3
              └────────────┼────────────┘
                           ↓
                 none ──→ 直接构建 Prompt（零检索成本）
                           ↓
                 LLM Response（附带 memory_search 工具兜底）
```

---

## 实践练习与思考题

**练习**：实现一个完整的 Memory Policy，覆盖三个判断：

1. 用本文第 2 节骨架，扩展触发规则：加入“情绪信号”（用户抱怨 → 读历史交互）
2. 实现 top-k 动态调整：查询越长/越模糊，k 越大（上限 8）
3. 加入决策日志，统计 20 轮对话中：触发读取的比例、读取后记忆被引用的比例

**思考题**：

1. 如果你的 Agent 读了记忆但回答质量反而下降，如何区分是“检索不相关”还是“prompt 中记忆位置不对”？
2. memory_search 工具化（方式 B）后，LLM 滥用或从不使用工具，分别怎么修正？
3. 多 Agent 系统中，子 Agent 该不该继承主 Agent 的 memory policy？读权限如何隔离？

---

## 与 Agent Engineering 的关联

在真实 Agent 产品中，Memory Policy 直接决定三件事：

- **成本**：检索是 token 大头，policy 决定 30%-70% 的上下文开销
- **延迟**：一次向量检索 + 重排约 200-800ms，跳过不必要的检索直接砍掉首 token 延迟
- **可信度**：读错记忆（比如把 A 用户偏好塞给 B 用户）是 Agent 系统最恶劣的 bug 之一，policy 层的 memory access control（记忆访问控制）是安全边界

它也和更上层的概念挂钩：Context Engineering 的预算分配、Multi-Agent 中的记忆隔离、以及 eval 驱动的策略迭代。可以说，存储层决定记忆“有没有”，policy 层决定记忆“好不好用”。

---

## FAQ

**Q1: Memory Policy 和 RAG 的 retrieval 策略有什么区别？**
A: RAG retrieval 关注“怎么查得准”（embedding、rerank、hybrid search）；Memory Policy 在它上游，决定“要不要查、查哪个库、查几条”。Policy 是决策层，retrieval 是执行层。可以理解为：policy 是路由，retrieval 是查询。

**Q2: 让 LLM 自己决定要不要读记忆不行吗？**
A: 行，但有条件。LLM 自主决策（工具化读取）适合强模型 + 模糊场景；但纯依赖 LLM 会导致读取不稳定（同样输入不同轮次行为不同）且每轮都要“想一想”。最佳实践是规则处理确定性触发、工具兜底模糊场景。

**Q3: top-k 应该设多少？**
A: 没有万能值。用这个方法定：先算 token 预算（上下文上限 − 系统 prompt − 输出预留），除以平均片段长度得到上限；从 k=3 起步，跑 eval 看任务成功率随 k 的曲线，取拐点。k 超过 8 后边际收益通常急剧下降，反而引入噪声。

**Q4: 记忆读太多导致模型"被带偏"怎么办？**
A: 三个手段：① 降低 k 或用 rerank 收紧相关性阈值；② 在 prompt 中明确记忆的“参考性”地位（“以下为历史信息，仅供参考，以当前指令为准”）；③ 加 attribution 检查——若记忆片段从未被引用，说明 k 过大。

**Q5: 什么时候才值得引入真正的“学习型 policy”（比如用小模型做读取决策）？**
A: 满足三个条件再考虑：① 规则版��上线且有决策日志；② 日志显示规则误判率高（该读没读 / 不该读读了 >20%）；③ 有足够的标注数据训练分类器。绝大多数项目停在 v1（规则 + 日志）就够了。

---

## 参考资料

- LangChain Memory 模块文档（Memory 类型与读写策略设计）
- LlamaIndex Agent Memory 指南（分层记忆与检索集成）
- Anthropic：Building effective agents（工具化读取与最小化设计的工程哲学）
- 论文：*Generative Agents: Interactive Simulacra*（记忆检索的 recency / importance / relevance 三维评分，是 policy 打分的经典参考）
- Letta (MemGPT) 文档（分层记忆与 OS 式内存管理的对照案例）

**一句话收尾**：Memory 系统的上限由存储决定，下限由 Policy 决定——而大多数系统死在下限上。

---

## 📋 本日知识点清单

- [ ] 三个判断：该不该读 / 读多少 / 读什么
- [ ] Memory Policy 的简单实现
- [ ] 不同任务类型的 Memory 需求差异
- [ ] Policy 与 Runtime 的集成
- [ ] 避免过度设计 Memory Framework

## 📝 实践练习

实现 Memory Policy，包含"该不该读/读多少/读什么"三个判断。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
