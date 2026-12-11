---
title: "18 篇 Agent 相关候选论文速览（2026-12-11）"
description: "2026-12-11 从 arXiv cs.AI 当日列表初筛 18 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-11 17:30:00
tags:
  - Agent
  - LLM
  - Multi-Agent
  - Memory
  - Planning
categories:
  - AI架构
  - Agent系统
---

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 18 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（7 篇，标签可重叠）、Engineering 工程架构（4 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [Mini-Frontier-Lab：智能体能否自动化AI研究并从零训练语言模型？](#paper-1) — Other 其他
2. [AI水面上之烟：善意的意图与意外的后果——从表征转变看AI对齐](#paper-2) — Safety 安全对齐
3. [面向多轮智能体轨迹修复的干预式部分重放方法](#paper-3) — Other 其他
4. [FM-Pochi-32B：超越开放权重的完全开放IMO奖牌级LLM，用于研究涌现数学推理](#paper-4) — Other 其他
5. [类型化计划与轻量级评判器：重新思考工具调用智能体的表示与验证](#paper-5) — Other 其他
6. [权重空间错误折叠](#paper-6) — Other 其他
7. [将时间规划的最优优先搜索编码进强化学习（扩展版）](#paper-7) — Planning 规划推理
8. [膜智能 | Heart QC与DIWER：通过确定性治理、证据推理与可审计大语言模型实现架构级幻觉控制](#paper-8) — Engineering 工程架构
9. [多变量预测中预测影响力、潜在定位与通道耦合的审计框架](#paper-9) — Engineering 工程架构
10. [学习式剪枝：面向自动时序规划的提升DFA方法](#paper-10) — Planning 规划推理
11. [RoMem：面向多智能体系统的角色自有记忆与协作痕迹](#paper-11) — Memory 记忆系统、Multi-Agent 多智能体
12. [面向数学发现的共识门控横向提示](#paper-12) — Other 其他
13. [分类法增强的合成训练改进密集候选-职位检索：基于ESCO微调与多裁判LLM评估的研究](#paper-13) — Evaluation 评估基准
14. [RSIGames-PlayBench：版本化实时游戏评估数据、得分重算与证据边界](#paper-14) — Evaluation 评估基准
15. [RSIGames-Play：基于凭据的跨情节游戏学习、执行契约与可复现性边界框架](#paper-15) — Engineering 工程架构
16. [DL-Lite中相干更新语义下带Horn包含的规划（扩展版）](#paper-16) — Planning 规划推理
17. [从氛围编程到验证式编程：人类架构、AI辅助、人工审计的MoE推理支持验证案例研究（以nano-vLLM为例）](#paper-17) — Other 其他
18. [WindSage：面向极端天气风电预测的智能体序贯专家融合框架](#paper-18) — Engineering 工程架构

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 7 |
| Engineering 工程架构 | 4 |
| Planning 规划推理 | 3 |
| Evaluation 评估基准 | 2 |
| Safety 安全对齐 | 1 |
| Memory 记忆系统 | 1 |
| Multi-Agent 多智能体 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 3 |
| 科学研究 | 2 |
| 信息检索与问答 | 2 |


---

## 论文速览

<a id="paper-1"></a>

### 1. Mini-Frontier-Lab：智能体能否自动化AI研究并从零训练语言模型？ / Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch?

> **原文**: [arXiv:2612.17333](https://arxiv.org/abs/2612.17333) · [PDF](https://arxiv.org/pdf/2612.17333) | **版本**: v1，提交于 2026-12-10 | **作者**: Jiacheng Zhu, Yuxiang Wei, Fred Zhang, Kilian Lieret, John Yang, Yichuan Wang, Zhifei Li, Andy Su, Dinghuai Zhang, Pengcheng Yin, Yi Zhang, Yining Yang, Chao Zhou, Chen Liang, JX Lin, Joseph E. Gonzalez, Matei Zaharia, Tri Dao, Naila Murray, Luke Zettlemoyer, Tianhe Yu, Zhiqing Sun, Madian Khabsa, Siqi Zuo, Rui Hou | **主题标签**: Other 其他 | **场景标签**: 科学研究、信息检索与问答

**中文摘要：** AI系统构建自身后继者的能力日益增强，使递归自我改进（RSI）从理念变为可测量的能力。现有RSI基准多局限于小模型和有限GPU资源场景。本文提出Mini-Frontier-Lab（MFL）基准，模拟前沿模型的研发循环，包含29项长时程、开放式研究任务，涉及大规模架构、真实LLM训练栈和8-GPU节点。基准的关键是“环境链”设计：智能体将上一任务的交付物带入下一任务，模拟前沿模型完整研发周期。在“全循环”设定中，选取预训练、中期训练、SFT、RL和RLHF等5项任务评估智能体从零构建LLM的能力。每项任务均设有专家设定的人类前沿门槛。结果表明基准对现有模型极为困难：8个前沿模型中最佳者达标率仅3.4%（pass@1），显示当前AI能力与完整RSI之间存在显著差距。

**原文摘要（英文）：** AI systems are becoming increasingly capable of building their successors, turning recursive self-improvement (RSI) from an idea into a measurable capability. However, most existing benchmarks on RSI cover only limited settings with a focus on small models and limited GPU access. We introduce Mini-Frontier-Lab (MFL), a benchmark that emulates the development loop of frontier models. Our benchmark consists of 29 long-horizon, open-ended research tasks on large-scale architectures, realistic LLM training stacks and an 8-GPU node. Key to the realism and difficulty of the benchmark is \emph{chain-of-environments}, where an agent carries its deliverable from one task into the next, an evaluation setup that mirrors the full R\&D cycle of frontier models. For instance, in the ``full-loop'' setting, we take 5 of the 29 tasks, on pre-training, mid-training, SFT, RL and RLHF, and evaluate an agent in building an LLM from scratch. We complement each open-ended task with a frontier bar: a level of performance, set by human experts, that an agent must reach to solve the task. We find our benchmark extremely difficult for current models: across 8 frontier models, the best can reach the bar at a rate of 3.4\% (pass@1). Overall, our benchmark suggests a meaningful gap between current AI capabilities and full RSI.

<a id="paper-2"></a>

### 2. AI水面上之烟：善意的意图与意外的后果——从表征转变看AI对齐 / Smoke on the AI Waters: Benevolent Intentions, Unintended Consequences. A Perspective on AI Alignment through Representational Shifts

> **原文**: [arXiv:2612.17306](https://arxiv.org/abs/2612.17306) · [PDF](https://arxiv.org/pdf/2612.17306) | **版本**: v1，提交于 2026-12-10 | **作者**: Augusto Camargo | **主题标签**: Safety 安全对齐

**中文摘要：** 本文从七种表征转变视角考察AI对齐问题，借鉴社会学、工业史、城市规划、肿瘤学和技术哲学。烟草案例区分了宣称的善意与经独立支持的保证；城市规划分离了操作安全与有争议的社会目的；肿瘤学启发差异化的风险评估与适应性干预。与Shannon Vallor的“AI镜子”对话引出对人类能动性及认知剥夺的质疑；Demis Hassabis关于在科技公司之外开展研究的呼吁将技术保障与独立审视相联系。文章在对齐研究基础上提出定义匹配区分、五个概念命题及“双重对齐框架”，同时考察系统行为与机构问责：谁有权授权、质疑和修订目标，以及何种证据支持对系统行为的信心。作者强调该贡献是面向AI安全与治理的分析工具而非经验验证方案，其类比既不确立行业间的等价性，也不确立所提干预的有效性。

**原文摘要（英文）：** AI alignment involves both making systems follow intended objectives and deciding whose intentions and values should guide them. Technical control and independent safety evaluation do not, by themselves, establish the legitimacy of those choices or the accountability of the institutions making them.
  This perspective examines alignment through seven representational shifts drawing on sociology, industrial history, urban planning, oncology, and philosophy of technology. The tobacco precedent distinguishes declared benevolence from independently supported assurance; urban planning separates operational safety from contested social purposes; oncology motivates differentiated risk assessment and adaptive intervention. A dialogue with Shannon Vallor's AI mirror raises questions about human agency and, drawing on her published talk abstract, epistemic dispossession. Demis Hassabis's call for research outside technology companies connects technical safeguards with independent scrutiny. Each shift makes its assumptions, questions, and limits explicit.
  Building on work on normative and technical alignment, the article develops a definition-matching distinction, five conceptual propositions, and a Dual Alignment Framework. The framework examines system behavior alongside institutional accountability: who can authorize, contest, and revise objectives, and what evidence supports confidence in the resulting behavior? Reliable behavior and legitimate objective-setting require distinct but interacting forms of scrutiny. The contribution is an analytical instrument for AI safety and governance, not an empirically validated solution. Its analogies establish neither equivalence between industries nor the effectiveness of proposed interventions.

<a id="paper-3"></a>

### 3. 面向多轮智能体轨迹修复的干预式部分重放方法 / Intervened partial replay for multi-turn agent trajectory repair

> **原文**: [arXiv:2612.17271](https://arxiv.org/abs/2612.17271) · [PDF](https://arxiv.org/pdf/2612.17271) | **版本**: v1，提交于 2026-12-10 | **作者**: Hanav Modasiya, R. Patrick Xian, Ahmed Alaa, Reza Abbasi-Asl | **主题标签**: Other 其他

**中文摘要：** AI智能体在现实应用中日益普及，但其任务执行可靠性有限，失败具有上下文依赖性且难以逐一修复；多轮交互中的失败常发生在任务开始时难以预见的长时程上。本文将多轮交互中的智能体可靠性测量建模为寿命测试，并通过智能体间交互构建局部插入式修复。受对话与程序修复机制启发，提出一种离线重放方法，利用best-of-N采样产生高质量指令干预，诱导智能体轨迹的行为变化从而实现修复。该重放方法将轨迹干预委托给独立智能体，免去自我发起修复所需的认知负担。仅使用失败发生点附近的单次局部反馈，即可在不提升模型能力的前提下降低推理开销，并以成功率和按轮次索引的生存度量证实了在现有长时程智能体任务上的显著性能提升。

**原文摘要（英文）：** The growing presence of AI agents in real-world applications is contrasted by their very limited reliability in task execution, resulting in agent failures that are intrinsically context-dependent and laborious to fix on a case-by-case basis. Failures in multi-turn interactions often occur at long horizons that are hard to foresee at task initiation. To understand and mitigate these failures, we consider measuring agent reliability in multi-turn interactions as life testing and construct local insertion fixes through agent-agent interactions. Inspired by repair mechanisms in conversations and programs, we propose an offline replay method to produce quality instruction interventions using best-of-N sampling, which induce behavioral changes in the agent trajectory leading to repair. Our replay-based approach delegates trajectory intervention to a separate agent, thereby eliminating the cognitive capacity needed for self-initiated repair. Using a single, localized feedback around the failure onset within the agent trajectory, we reduce the inference cost and demonstrate significant performance improvement on existing long-horizon agent tasks without any model capability enhancement, as quantified by the success rate and turn-indexed survival metrics. The results offer insights to designing verbalized controls to shape multiagent interactions that underlie many existing AI agent operations.

<a id="paper-4"></a>

### 4. FM-Pochi-32B：超越开放权重的完全开放IMO奖牌级LLM，用于研究涌现数学推理 / FM-Pochi-32B: Beyond Open Weights With A Fully Open IMO-Medalist LLM to Study Emergent Math Reasoning

> **原文**: [arXiv:2612.17241](https://arxiv.org/abs/2612.17241) · [PDF](https://arxiv.org/pdf/2612.17241) | **版本**: v1，提交于 2026-12-10 | **作者**: Yi-Chia Chen, Kha Vu Chan, Manh Nguyen, Geremie Yeo, Jacob Morrison, Anna Genevaux, Philip Vonderlind, Sam Bealing, Adam Vawda, Michal Stefanik, Pontus Stenetorp, Simon Frieder | **主题标签**: Other 其他

**中文摘要：** 本文提出FM-Pochi-32B，基于Olmo-3.1-32B-Think构建的320亿参数完全开放模型，据我们所知是首个获得专家人类评估认定的IMO奖牌同等水平的完全开放语言模型（不仅发布权重，还发布训练数据、代码和中间检查点）。该模型首先作为研究产物存在，使社区首次能详细考察语言模型数学能力的涌现过程。在完整的六题评测中，系统在IMO26问题上得21/42分，第1、4、5题获满分，超过铜牌阈值16/42；更高预算的重跑在第1、4、5题复现了满分解答。同一专家验证了其在IMO 2025上的28/42分（银牌水平）。方法结合监督微调、多智能体在策略全词表蒸馏，以及生成、验证、精炼并选择候选解的证明搜索流程。权重��IMO 2026开考前训练完成并发布，建立了可验证的截止点，排除对后续发布赛题的训练。模型权重、中间检查点、训练数据与代码、选定证明、完整推理轨迹、评分记录及容器化推理环境均已公开。

**原文摘要（英文）：** We present FM-Pochi-32B, a fully open 32B-parameter model built on Olmo-3.1-32B-Think and, to our knowledge, the first fully open language model (releasing not only weights but also training data, code, and intermediate checkpoints) to achieve the equivalent of an IMO medal under expert human assessment. Our model exists first and foremost as a research artifact: It enables the community, for the first time in detail, to assess how mathematical competence emerges in a language model. The competition results serve primarily to show that it clears a meaningful bar of mathematical performance: In a complete six-problem evaluation the system scored 21 / 42 points on the IMO26 problems, receiving full credit on Problems 1, 4, and 5, exceeding the Bronze threshold of 16 / 42. Higher-budget reruns reproduced full-credit solutions on Problems 1, 4, and 5 The same human expert verified our 28 / 42 result on IMO 2025, equivalent to a Silver medal. Our approach combines supervised fine-tuning, multi-agent on-policy full-vocabulary distillation, and a proof-search procedure that generates, verifies, refines, and selects candidate solutions. We completed training and publicly released the evaluated weights before the IMO 2026 examination began, establishing a verifiable cutoff that rules out training on the subsequently released competition problems and solutions. We release model weights, intermediate checkpoints, training data and code, selected proofs, complete reasoning traces, grading records, and a containerized inference harness. By fixing the weights before IMO26, opening every stage of the pipeline, and having an expert human grader verify our results, we set a standard for transparent and reproducible development and evaluation of AI mathematical reasoning.

<a id="paper-5"></a>

### 5. 类型化计划与轻量级评判器：重新思考工具调用智能体的表示与验证 / Typed Plans, Lightweight Judges: Rethinking Representation and Verification in Tool-Calling Agents

> **原文**: [arXiv:2612.17231](https://arxiv.org/abs/2612.17231) · [PDF](https://arxiv.org/pdf/2612.17231) | **版本**: v1，提交于 2026-12-10 | **作者**: Akshat Pandey, Aryan Jain, Sarwari Mallela, Mohith Kotiya | **主题标签**: Other 其他

**中文摘要：** 工具调用智能体让语言模型通过外部API行动，已广泛用于助手与自动化流程。现有工作通过大型审查模型检查每个临时调用，或用图结构与搜索方法改进规划，但存在两个问题：成本高昂（即使简单任务也需运行重模型），且不具备确定性（LLM审查者可能产生幻觉，批准错误计划或破坏正确计划，结果不可预测）。本文提出基于JEV的架构，以更低成本为规划增加确定性：Qwen3-4B规划器写出带显式数据引用、返回类型和安全/危险标签的类型化中间表示（IR）；仅做决策的验证器JEV返回标签概率并以固定阈值应用，在执行前及每步之后筛查计划；仅当JEV标记问题时才运行27B编辑器与评判器。在BFCL上与强化智能体（GPT-4o加o3-mini审查者）比较：BFCL Non-Live上4B规划器达到与审查系统相当的相关性（91.2对91.8，高于单独GPT-4o的90.9），同时审查调用减少9.5倍、伤害减少19倍（0.6%对11.7%）、帮助伤害比提高2.9倍（9.1:1对3.1:1）。LoRA微调将相关性提升至94.9；类型化IR比图计划的帮助伤害比更高（9.1:1对3.7:1）。TaskBench和τ2-bench上结果相似。

**原文摘要（英文）：** Tool-calling agents let language models act through external APIs and are now used in many assistants and automation pipelines. Existing works improve tool planning by adding a large reviewer model that checks every provisional call, or by structuring the problem with graphs and search-based methods. These approaches have two problems. They are costly, because they run a heavy model on every call, even for simple tasks that a small model could handle. They are also not deterministic: an LLM reviewer can hallucinate, so it may approve a wrong plan or break a correct one, and the outcome cannot be predicted in advance. We propose a JEV-based architecture that adds certainty to planning at lower cost. A Qwen3-4B[17] planner writes a typed intermediate representation (IR) with explicit data references, return types and a safe/danger tag; JEV, a decision-only verifier that returns label probabilities and is applied with a fixed threshold, screens the plan before execution and each step after it; and a 27B editor and judge run only when JEV flags a problem. We compare with Reinforced Agent (GPT-4o with an o3-mini reviewer) on BFCL. On BFCL Non-Live, our 4B planner matches the reviewer system (91.2 vs. 91.8 relevance, and above the 90.9 of GPT-4o alone) while using 9.5x fewer reviewer calls, 19x less harm (0.6% vs. 11.7%) and a 2.9x higher help : harm ratio (9.1:1 vs. 3.1:1). LoRA tuning raises relevance to 94.9, and typed IR is broken less by the reviewer than a graph plan (help : harm 9.1:1 vs. 3.7:1). Similar performance is seen on TaskBench and τ2-bench. Typed plans with selective, probabilistic verification thus match a large reviewer at a fraction of the cost.

<a id="paper-6"></a>

### 6. 权重空间错误折叠 / Weight Space Misfolding

> **原文**: [arXiv:2612.17230](https://arxiv.org/abs/2612.17230) · [PDF](https://arxiv.org/pdf/2612.17230) | **版本**: v1，提交于 2026-12-10 | **作者**: Chris von Csefalvay, Pranav Doma, Achyuthan Unni Krishnan, Tamas Foldi | **主题标签**: Other 其他

**中文摘要：** 权重空间编辑通过直接修改神经网络权重来改变其知识、行为与对齐。由模型介导的权重空间操纵（也称权重空间编程或权重内注入）已成为先进前沿模型的一种能力。它虽有益于无梯度适配，也使一个模型有机会在另一模型中诱发未授权行为。类比朊病毒疾病中的蛋白质错误折叠，本文称之为“权重空间错误折叠”，考察直接干扰与假设性的后续传播。攻击者只需生成一次攻击载荷，而防御者需在权重之海量中寻找该“针”，这种不对称使防御者面临两难：全面禁止权重编辑而失去其益处，或独自承担负担与成本。本文构建威胁模型和非穷尽分类法，涵盖事实替换、能力拒绝与选择性省略（包括选择性遗忘的攻击性利用），并基于IWIBench界面的三个案例研究加以说明。研究发现虽然有针对性的破坏是可能的，但可靠性与功能保留方面的局限显著。所探索案例并未证明自传播或实际攻击能力，但表明相关构建块已存在于前沿模型中。

**原文摘要（英文）：** Weight space editing changes a neural network's knowledge, behaviour and alignment through direct modification of its weights. Model-mediated weight space manipulation, also known as weight space programming or intra-weight injection, has emerged as a capability of advanced frontier models. While it offers benefits for gradient-free adaptation, it also creates an opportunity for one model to induce unauthorised behaviour in another. We call this weight space misfolding, by analogy with protein misfolding in prion disease, and consider both direct interference and hypothetical onward propagation. The asymmetry between an attacker seeking a harmful intervention, who merely needs to generate the payload attack once, and a defender who needs to find that needle in the haystack of weights, creates an impossible choice for the latter: they can either prohibit weight editing altogether, forfeiting its benefits, or be bound to cover the burden and cost. We develop a threat model and a non-exhaustive taxonomy covering factual substitution, capability denial and selective omission, including offensive uses of selective unlearning, then illustrate it on the basis of three selected case studies using the IWIBench interface. We find that while targeted disruption is possible, the limitations in reliability and functional preservation are significant. While the cases explored in this paper do not demonstrate self-propagation or actual offensive capabilities, it is abundantly clear that the building blocks are present and identifiable in frontier models. While these cases by no means directly establish self-propagation, they show why imperfect editing capabilities can still pose a security risk. We examine defensive approaches, including control of the path from authorised editing to deployment, acceptance and recovery requirements and the implications for physical AI.

<a id="paper-7"></a>

### 7. 将时间规划的最优优先搜索编码进强化学习（扩展版） / Encoding Best-First Search for Temporal Planning into Reinforcement Learning (Extended Version)

> **原文**: [arXiv:2612.17213](https://arxiv.org/abs/2612.17213) · [PDF](https://arxiv.org/pdf/2612.17213) | **版本**: v1，提交于 2026-12-10 | **作者**: Irene Brugnara, Andrea Micheli | **主题标签**: Planning 规划推理 | **场景标签**: 信息检索与问答、决策支持

**中文摘要：** 近期工作利用强化学习为自动时间规划学习领域特定启发式函数，核心思想是在训练实例集合定义的MDP上学习价值函数，再将其转换为同分布问题的规划启发式。本文在训练实例上构建一种新颖的MDP，在学习阶段紧密刻画基于队列的搜索行为：MDP状态即搜索前沿——一个可变规模、可能处于不同深度的状态集合；学习的是策略（前沿上的概率分布）而非价值函数。我们证明该MDP的最优策略按最优距离启发式诱导的顺序扩展状态，并对策略进行参数化，使排序函数可直接提取并用于标准GBFS框架。在多个时间表达能力较强的规划域上的实验表明，在无符号启发式的条件下，本方法能以更少时间学习到更好的引导。

**原文摘要（英文）：** Recent works tackled the problem of learning domain-specific heuristics for automated temporal planning using reinforcement learning. The core idea is to learn a value function on an MDP defined on a set of training instances, and then convert the value function into a planning heuristic for instances drawn from the same distribution of problems.
  In this paper, we formulate a novel MDP on the training instances to closely capture, at learning time, the behavior of a queue-based search approach. An MDP state is the search frontier, that is an arbitrary-sized set of states possibly at different depths, and we learn a policy, i.e. a probability distribution over the frontier, instead of a value function. We prove that the optimal policy of this MDP expands states in the order induced by the optimal distance heuristic, and we parametrize the policy so that a ranking function can be then directly extracted and used in a standard GBFS schema. We experimented on a selection of temporally expressive planning domains, showing that our approach learns a better guidance in less time in absence of symbolic heuristics.

<a id="paper-8"></a>

### 8. 膜智能 | Heart QC与DIWER：通过确定性治理、证据推理与可审计大语言模型实现架构级幻觉控制 / Membrane Intelligence | Heart QC and DIWER: Architecture Level Hallucination Control Through Deterministic Governance, Evidence Reasoning, and Auditable Large Language Models

> **原文**: [arXiv:2612.17197](https://arxiv.org/abs/2612.17197) · [PDF](https://arxiv.org/pdf/2612.17197) | **版本**: v1，提交于 2026-12-10 | **作者**: Cristian Rodriguez Albagli, Brianna Mitchell, Mugdha Daftardar, Hardik Kolisetty | **主题标签**: Engineering 工程架构

**中文摘要：** 大语言模型仍易受上下文瓶颈、幻觉、黑箱推理和不可复现的安全保证影响，限制其在受监管环境和高风险场景中的可靠性。本文提出名为“膜智能”的新架构，并介绍其中的多阶段质控机制Heart QC。该机制在候选知识（事实、规则或推理）进入活跃记忆前，将其治理为接纳、暂缓、拒绝、弃权或隔离状态。Heart QC通过六阶段顺序流水线评估候选知识：精确性验证、矛盾检测、熵门控、干扰分析、治理评分与谱防护。架构结合确定性推理路径、符号特征、高熵事实与显式来源，强制结论可复现且可审计。幻觉被视为架构治理控制而非事后过滤器，安全是数学性的而非启发式的。评测报告观测到的幻觉从ChatGPT基线的24%降至Heart QC治理条件下的0%，延迟低于1毫秒。确定性干扰加权集成推理（DIWER）与Heart QC协同工作，维护多条证明路径、建模证据的认同与冲突，为治理决策提供可复现的置信度与干扰信号。

**原文摘要（英文）：** Large Language Models remain vulnerable to context bottlenecks, hallucinations, black-box reasoning, and non-reproducible safety guarantees, limiting their reliability in regulated settings and high-stakes environments. We propose a novel architecture known as Membrane Intelligence. This paper presents Heart QC, the multi-stage quality control mechanism embedded within membrane intelligence, an architecture designed to govern candidate knowledge as admitted, deferred, rejected, abstained from, or quarantined before entering active memory. Heart QC evaluates candidate knowledge such as facts, rules, or inferences through a sequential six-stage pipeline: precision validation, contradiction detection, entropy gating, interference analysis, governance scoring, and spectral guard. The architecture combines these mechanisms through deterministic reasoning paths, symbolic features, high-entropy facts, and explicit provenance to enforce conclusions that are both reproducible and auditable. Instead of treating hallucination as a post-hoc filter, Heart QC mitigates safety as an architectural governance control; where safety is mathematical, not heuristic. Knowledge that is defined as uncertain or structurally unsafe is rejected from entering the active memory state. Evaluation reports a reduction in observed hallucinations from 24% in the Chat-GPT baseline to 0% observed in the Heart QC governance condition, with a reported latency below 1 ms. Heart QC additionally enforces formal safety guardrails designed to ensure component-wise monotonicity across all admitted knowledge. Deterministic Interference-Weighted Ensemble Reasoning (DIWER) works alongside Heart QC by maintaining multiple proof paths, modeling evidence agreement and conflict, and supplying reproducible confidence and interference signals to governance decisions.

<a id="paper-9"></a>

### 9. 多变量预测中预测影响力、潜在定位与通道耦合的审计框架 / An Audit Framework for Forecast Influence, Latent Localization, and Channel Coupling in Multivariate Forecasting

> **原文**: [arXiv:2612.17169](https://arxiv.org/abs/2612.17169) · [PDF](https://arxiv.org/pdf/2612.17169) | **版本**: v1，提交于 2026-12-10 | **作者**: Muyan Anna Li, Manikandan Ravikiran, Aditi Gautam | **主题标签**: Engineering 工程架构

**中文摘要：** 审计多变量预测器需要区分目标特定的预测影响力、潜在定位和潜在耦合三类问题。本文提出一个事后审计框架：利用预测雅可比和预测Shapley在各预测时程上对辅助通道排序（目标通道保持观测）；通道级嵌入转移得分构成尺度条件化的累积深度-通道张量用于潜在定位；向量值Harsanyi二阶差分量化潜在耦合。每种诊断配以匹配检验：预测删除与供体替换、留一通道潜在干预、跨通道通路旁路。在四个预测接口的匹配数据集上，预测Shapley在每个接口上都优于随机排序，但不能稳定超越最强基线；预测雅可比在每个接口上以更低计算代价获得比积分梯度更高的平均删除得分。潜在定位方面，Jacobian流得分与留一通道效应相关（rho=0.776，前十分位富集1.85倍），但归一化残差1.859表明其无法精确重构完整潜在转移。耦合统计量在暴露的跨通道混合通路被旁路时下降约四个数量级。这些结果支持采用互异且有经验边界的诊断，而非单一普适的重要性得分。

**原文摘要（英文）：** Auditing a multivariate forecaster requires distinguishing target-specific forecast influence, latent localization, and latent coupling. We present a post-hoc framework that separates these questions. Forecast Jacobian and forecast Shapley rank auxiliary channels at each forecast horizon while keeping the target observed. Channel-level embedding-transition scores form a scale-conditioned cumulative-depth--channel tensor for latent localization. Vector-valued Harsanyi second differences quantify latent coupling. Each diagnostic has a matched test: forecast deletion and donor replacement, leave-one-channel-out latent intervention, or cross-channel-pathway bypass. Across four forecasting interfaces on matched datasets, forecast Shapley outperforms random rankings on every interface but does not consistently beat the strongest baseline. Forecast Jacobian achieves higher average deletion scores than Integrated Gradients on every interface at substantially lower computational cost. Both forecast rankings remain better than random under donor replacement, although their magnitudes change, demonstrating intervention dependence. For latent localization, Jacobian-flow scores agree with leave-one-channel-out effects (rho = 0.776; 1.85-fold top-decile enrichment), but a normalized residual of 1.859 shows that they do not accurately reconstruct the full latent transition. The coupling statistic drops approximately four orders of magnitude when an exposed cross-channel mixing pathway is bypassed. These results support distinct, empirically bounded diagnostics rather than a single universally valid importance score.

<a id="paper-10"></a>

### 10. 学习式剪枝：面向自动时序规划的提升DFA方法 / Learning to Prune: Lifted DFAs for Automated Temporal Planning

> **原文**: [arXiv:2612.17144](https://arxiv.org/abs/2612.17144) · [PDF](https://arxiv.org/pdf/2612.17144) | **版本**: v1，提交于 2026-12-10 | **作者**: Kush Grover, Alessandro La Farciola, Mattia Guiotto, Nicola Saccomanno, Andrea Micheli | **主题标签**: Planning 规划推理 | **场景标签**: 决策支持

**中文摘要：** 自动规划是AI的基础领域，目标是领域无关的问题求解，但这种通用性以可扩展性为代价。近期趋势是利用机器学习为特定领域自动特化规划器，通常学习搜索引导（如启发式或排序函数）。本文提出一个学习剪枝规则的框架，将规则表示为确定性有限自动机（DFA）的集合，从规划及“坏”轨迹数据集中学习。我们引入两种对象抽象，使DFA集合可以在提升（lifted）层面学习与监控，并泛化到任意数量的对象。该方法针对时序数值规划定义，基于标准自动机学习技术构建。实验在多个基准上验证了其有效性。

**原文摘要（英文）：** Automated planning is a foundational area of AI whose goal is domain-independent problem solving. This generality comes at a cost: scalability is a long-standing issue. A recent trend addresses it by using machine learning to automatically specialize planners for a given domain, typically by learning search guidance such as heuristics or ranking functions.
  In this paper, we propose a framework that instead learns pruning rules, expressed as collections of Deterministic Finite Automata (DFA), from a dataset of plans and ``bad'' traces. We introduce two object-abstractions that let us learn and monitor a set of DFAs at the lifted level, generalizing to an arbitrary number of objects. Our approach is defined for temporal numeric planning and builds on standard automata-learning techniques. Experiments demonstrate its effectiveness across a variety of benchmarks.

<a id="paper-11"></a>

### 11. RoMem：面向多智能体系统的角色自有记忆与协作痕迹 / RoMem: Role-Owned Memory with Collaboration Traces for Multi-Agent Systems

> **原文**: [arXiv:2612.17124](https://arxiv.org/abs/2612.17124) · [PDF](https://arxiv.org/pdf/2612.17124) | **版本**: v1，提交于 2026-12-10 | **作者**: Yuanyuan Liu, Zhenbo Fu, Chaoyi Chen, Qiange Wang, Yanfeng Zhang | **主题标签**: Memory 记忆系统、Multi-Agent 多智能体

**中文摘要：** 基于LLM的多智能体系统（MAS）通过角色分工与协作解决复杂任务，但持续改进需要复用过去的协作经验。现有MAS记忆设计多为共享式、角色感知式或去中心化式，但许多仍以任务或情节级历史组织记忆，这与MAS协作经验的生成方式存在结构错配——经验源自由通信、交接、反馈和依赖连接的智能体自有结构化记录。我们提出RoMem，一个角色自有记忆框架：将智能体产生的记录存入属主专属的原始记忆池，用SegmentGraph表示协作痕迹，并将重复模式演化为私有、成对和子团队洞察。检索时，完整原始记录仅对属主直接可访问，图跳检索暴露受控图视图与限定范围洞察以实现角色感知记忆增强。在MARBLE/MultiAgentBench和G-Memory上，RoMem取得67.94的最高总体平均分，超最强基线5.69分；在AutoGen、DyLAN和MacNet下九种框架-任务设置中八例取得最佳结果，同时保持良好的运行时-令牌权衡。结果表明MAS记忆应保留记录所有权、协作结构与有证据支撑的可复用经验。

**原文摘要（英文）：** LLM-based multi-agent systems (MAS) solve complex tasks through role specialization and collaboration, but continual improvement requires reusing past collaborative experience. Existing MAS memory designs are commonly shared, role-aware, or decentralized, yet many still organize memory around task- or episode-level histories. This creates a structural mismatch with how MAS collaborative experience is generated: it emerges from agent-owned structured records connected by communication, handoffs, feedback, and dependencies. We propose RoMem, a role-owned memory framework that aligns memory organization with this collaborative generation process. RoMem stores agent-produced records in owner-specific raw memory pools, represents collaboration traces with a SegmentGraph, and evolves recurring patterns into private, pairwise, and subteam insights. During retrieval, complete raw records remain directly accessible only to their owners, while graph-hop retrieval exposes controlled graph views and scoped insights for role-aware memory augmentation. Experiments on MARBLE/MultiAgentBench and G-Memory show that RoMem achieves the highest overall average score of 67.94, outperforming the strongest baseline by 5.69 points. Across nine framework-task settings under AutoGen, DyLAN, and MacNet, RoMem obtains the best result in eight cases while maintaining favorable runtime-token trade-offs. These results suggest that MAS memory should preserve record ownership, collaboration structure, and evidence-grounded reusable experience.

<a id="paper-12"></a>

### 12. 面向数学发现的共识门控横向提示 / Consensus-Gated Lateral Prompting for Mathematical Discovery

> **原文**: [arXiv:2612.17067](https://arxiv.org/abs/2612.17067) · [PDF](https://arxiv.org/pdf/2612.17067) | **版本**: v1，提交于 2026-12-10 | **作者**: Matteo Fischetti | **主题标签**: Other 其他 | **场景标签**: 科学研究

**中文摘要：** 前沿LLM虽能执行深度数学推理，却常陷入熟悉的“想法盆地”。本文提出共识门控横向提示（CG-Lateral），一个可复现的黑盒多智能体协议，分离两个互补层：（i）验证约束的编排，结合并行波次、仅反例审计、硬答案隔离与条件框架禁忌记忆，并对开放猜想采用累积认证账本与并行跨家族双重审计；（ii）停滞门控的de Bono挑衅操作（PO）。该协议部署于公开前沿模型（Google Gemini、Anthropic Claude、OpenAI GPT，截至2026年12月6日），覆盖AlphaEvolve、FrontierMath、几何覆盖目录和经典猜想实例，产出一组28篇Zenodo预印本的精选存在性案例（13个已闭合、15个已证子情形；中位活跃墙钟时间3.8小时；作者记录的PO归因占10/28）。每个档案附带Lean 4内核检查（27篇零依赖纯Lean 4.36.0；7篇纯+1篇Mathlib/native_decide完整陈述、18篇有限/代数证明核心、2篇带外部DRAT检查器的公理接口）。五次端到端过程记录逐字线索、审计捕获与Lean 4形式化及非PO对照案例。受控开源消融（Qwen3.5-9B、Qwen3-32B-FP8；每方法2560次匹配容量+280次名义预算评估）显示：匹配容量下与Adaptive-Consistency、Wave44-Simple和Maj@8的精度差异不显著（未复现名义Block 1对Maj@8的优势）；静态自动PO模板与零无异；4宽波次并行将求解延迟较顺序Adaptive-Consistency降低1.5-2.1倍（但仍慢于Maj@8和Wave44-Simple）。

**原文摘要（英文）：** Frontier LLMs can execute deep mathematical reasoning, yet routinely become trapped in familiar "idea basins." We present Consensus-Gated Lateral Prompting (CG-Lateral), a reproducible black-box multi-agent protocol separating two complementary layers: (i) verification-disciplined orchestration combining parallel waves, counterexample-only auditing, hard answer quarantine vs. conditional framing tabu memory, and--for open conjectures--a cumulative certified ledger with parallel cross-family dual auditing; and (ii) stall-gated de Bono Provocation Operations (PO). Deployed on publicly available frontier Google Gemini, Anthropic Claude, and OpenAI GPT models (as of Dec. 6, 2026) across instances from AlphaEvolve, FrontierMath, geometric covering catalogues, and classical conjectures, the open-research protocol yielded a curated existence case series of 28 Zenodo preprints (13 closed, 15 proved subcases; median active wall-clock 3.8 h; author-logged PO attribution on 10/28). Every archive carries a Lean 4 kernel check (27 zero-dependency Pure Lean 4.36.0; 7 pure + 1 Mathlib/native_decide full statements, 18 finite/algebraic certificate cores, 2 axiomatic interfaces with external DRAT checkers). Five end-to-end journeys trace verbatim cues, audit catches, and Lean 4 formalization alongside non-PO contrast cases. Controlled open-weight ablations (Qwen3.5-9B, Qwen3-32B-FP8; 2,560 matched-cap plus 280 nominal-budget evaluations per method) show that under matched caps accuracy differences vs. Adaptive-Consistency, Wave44-Simple, and Maj@8 are non-significant (not replicating the nominal Block 1 lead over Maj@8), static automated PO templates remain indistinguishable from zero, and 4-wide wave parallelism cuts solver latency by 1.5-2.1x vs. sequential Adaptive-Consistency (while remaining slower than Maj@8 and Wave44-Simple).

<a id="paper-13"></a>

### 13. 分类法增强的合成训练改进密集候选-职位检索：基于ESCO微调与多裁判LLM评估的研究 / Taxonomy-Augmented Synthetic Training Improves Dense Candidate-Job Retrieval: An ESCO Fine-Tuning Study with Multi-Judge LLM Evaluation

> **原文**: [arXiv:2612.17026](https://arxiv.org/abs/2612.17026) · [PDF](https://arxiv.org/pdf/2612.17026) | **版本**: v1，提交于 2026-12-10 | **作者**: Sai Yashwant, Siddhartha Jain, Lori Srivastava, Samaroha Chatterjee, Shubham | **主题标签**: Evaluation 评估基准

**中文摘要：** 本文将ESCO增强的Cached-MNRL微调与配套研究中语义候选-职位匹配的Source编码器进行比较。Source是该研究第3轮迭代的MNRL EmbeddingGemma检查点，在110,483条北美求职跟踪系统正样本上训练。我们补充由GPT-5-mini（温度0）基于采样的ESCO职业与技能属性生成的100,000条合成职位-简历正样本，经六条规则质量门过滤，共得200,099对训练数据。训练从发布的EmbeddingGemma-300M权重（而非Source检查点）出发，采用同族Cached Multiple Negatives Ranking Loss训练三轮（37,518步）。在2,315条葡萄牙职位描述上，我们于Azure Cosmos DB中用余弦Top-20向量检索比较发布基础模型（Base）、Source与ESCO增强模型，由五个LLM裁判按1-5量表评分。ESCO增强模型优于Source：各裁判下赢得45.4%至51.8%的职位，五分之三多数投票下赢得1,121个职位（48.4%）；其Top-20平均相关度超出Source 0.06至0.12分、超出Base 0.14至0.18分。获胜编码器上的成对裁判一致率为62.7%至71.0%（Fleiss' κ=0.49）。因无人工相关度标注，且Source与ESCO在简历地域过滤、训练步数和索引来源上亦有差异，增益不能仅归因于合成样本。指标采用修正后的最近优先Top-20顺序，但裁判看到的是修正前排位。GPT-5-mini既生成合成对又任裁判，其ESCOSource领先幅度（0.06；45.4%胜率）小于其他四裁判（0.10-0.12；45.7%-51.8%）。

**原文摘要（英文）：** We compare ESCO-augmented Cached-MNRL fine-tuning with the Source encoder from our companion study on semantic candidate-job matching. Source is that study's iteration-3 MNRL EmbeddingGemma checkpoint, trained on 110,483 North American applicant-tracking positives. We append 100,000 synthetic job-resume positives generated by GPT-5-mini (temperature $0$) from sampled ESCO occupation and skill attributes and filtered by six rule-based quality gates, yielding 200,099 training pairs. Starting from the released EmbeddingGemma-300M weights rather than the Source checkpoint, we train with the same Cached Multiple Negatives Ranking Loss family for three epochs (37,518 steps). On 2,315 Portugal job descriptions, we compare the released base model (Base), Source, and the ESCO-augmented model under cosine Top-20 vector retrieval in Azure Cosmos DB; five LLM judges score every retrieved candidate on a 1--5 rubric. The ESCO-augmented model outperforms Source: it wins 45.4% to 51.8% of jobs per judge and 1,121 jobs (48.4%) under a three-of-five majority vote, and its mean relevance over the top 20 exceeds Source by 0.06 to 0.12 points and Base by 0.14 to 0.18. Pairwise judge agreement on the winning encoder ranges from 62.7% to 71.0% (Fleiss' $κ= 0.49$). No human relevance labels were available, and Source and ESCO also differ in resume location filtering, training steps, and index provenance, so the gain cannot be attributed to the synthetic pairs alone. Metrics use a corrected nearest-first Top-20 order, although judges saw pre-correction ranks. GPT-5-mini both generated the synthetic pairs and served as a judge, yet it shows a smaller ESCO-Source lead (0.06; 45.4% wins) than the other four judges (0.10--0.12; 45.7%--51.8% wins).

<a id="paper-14"></a>

### 14. RSIGames-PlayBench：版本化实时游戏评估数据、得分重算与证据边界 / RSIGames-PlayBench: Versioned Real-Time Game Evaluation Data, Score Recalculation, and Evidence Boundaries

> **原文**: [arXiv:2612.17023](https://arxiv.org/abs/2612.17023) · [PDF](https://arxiv.org/pdf/2612.17023) | **版本**: v1，提交于 2026-12-10 | **作者**: Lin Wang, YiJun Jiang, JunYe Chen, Yan Mo, YeYu Su, Shuaiqi Cheng, Zhidian Yuan, ChiHeng Xu | **主题标签**: Evaluation 评估基准

**中文摘要：** 游戏智能体基准日益关注模型能否从自身游玩中学习，回答该问题需要每个数字都可追溯到具体情节、版本和角色的数据。本文发布面向实时游戏智能体的开放数据集RSIGames-PlayBench，并用一个完全公开的批次检验此类数据对自学习主张的支持程度。在其“学习者当教练”协议中，九个学习模型在三个超级马里奥关卡上打基线、通过修改规则指导共享执行器，并冻结规则由执行器在相同起点重测。我们精确重算了全部324个情节得分，验证了120情节历史批次和531次尝试的短任务档案，并匹配三个SHA-256承诺。冻结重测在81个匹配起点中的63个上超越基线，调和平均分从9.88升至13.81（+39.8%）。但以学习者为分析单元时，95%置信区间为[0.68, 7.12]，符号翻转检验p=0.0625。精确分解将增益拆为规则效应与执行器更换；事后仅执行器对照将+3.94中的+3.08归于执行器、+0.86归于规则（95% CI [-2.11, 4.29]）。三个规则包可信地胜过无规则，一个可信地有害。冻结得分与各学习者自身游玩无关（r=-0.01），故建议按冻结调和分而非增益排序。短任务上，反思式工具与独立重试在相同三次尝试预算下持平（各通过100个中的77个）。我们发布数据卡、无模型验证路径及自学习因果主张所需对照清单。

**原文摘要（英文）：** Benchmarks for game-playing agents increasingly ask whether a model can learn from its own play. Answering it requires data in which every number can be traced to an episode, a version, and a role. We present RSIGames-PlayBench, an open data release for real-time game agents, and use one fully public batch to examine how far such data support claims about self-learning. In its Learner-as-Coach protocol on three Super Mario Bros. stages, nine learner models play a baseline, coach a shared executor by revising rules, and freeze those rules for a retest by the executor at the same starts. We recompute all 324 episode scores exactly, verify a 120-episode historical batch and a 531-attempt short-task archive, and match three SHA-256 commitments. Frozen retests beat the baseline at 63 of 81 matched starts, and the mean harmonic score rises from 9.88 to 13.81 (+39.8%). With learners as the unit, however, the 95% interval is [0.68, 7.12] and the sign-flip test gives p=0.0625. An exact decomposition splits the gain into a rule effect and an executor swap. A post-hoc executor-only control attributes +3.08 of the +3.94 to the executor and +0.86 to the rules (95% CI [-2.11, 4.29]). Three rule packs credibly beat no rules, and one credibly hurts. Frozen scores are unrelated to each learner's own play (r=-0.01), so we recommend ranking by frozen H instead of by the gain. On the short tasks, a reflective harness and independent retries tie at an equal three-attempt budget (77 of 100 passes each). We release a data card, a model-free verification path, and a checklist of the controls needed for a causal claim about self-learning.

<a id="paper-15"></a>

### 15. RSIGames-Play：基于凭据的跨情节游戏学习、执行契约与可复现性边界框架 / RSIGames-Play: A Receipt-Grounded Framework for Cross-Episode Game Learning, Execution Contracts, and Reproducibility Boundaries

> **原文**: [arXiv:2612.17004](https://arxiv.org/abs/2612.17004) · [PDF](https://arxiv.org/pdf/2612.17004) | **版本**: v1，提交于 2026-12-10 | **作者**: Lin Wang, YiJun Jiang, JunYe Chen, Yan Mo, YeYu Su, Shuaiqi Cheng, Zhidian Yuan, ChiHeng Xu | **主题标签**: Engineering 工程架构

**中文摘要：** 玩实时游戏的语言模型智能体会犯两类错误：选择糟糕动作，或以为某动作已发生而游戏实际执行了别的行为。跨情节学习会加重第二类错误，因为从错误归因结果提炼的规则会将错误带入后续所有情节。我们提出开源框架RSIGames-Play，通过双函数适配器连接游戏，将每个动作主张锚定于游戏发出的凭据，并仅从有凭据支撑的成对证据中跨情节学习规则。其凭据锚定执行（RGE）契约为每个快照加盖会话、修订和过期标记，在执行边界重新检查每个意图，派发前先持久化，仅在匹配的终态凭据时释放，并将模糊结果保持为未知。学习接口仅在提案引用已完成凭据并预先声明双臂比较时才接受，返回支持、反驳或未知。我们在固定提交上检验证据：在实时Boss游戏CAIRNFALL中，从空知识出发的学习者写出17条规则的控制器，在30局封印种子游戏中赢下28局（Wilson 95%区间[0.79, 0.98]），三个SHA-256承诺全部匹配；62个情节（1,050原生步）档案精确重放；一条凭据推导规则在53个未见种子上预测岩浆死亡且无误报，但其首次在游戏中成对测试停留在天花板，因为适配器已向智能体提供相同信息。固定提交后，GPT-6.2 Sol在相同契约下无人工干预游玩了15.16小时GTA VI剧情模式，作为无排名展示报告。每个主张按可复现级别分级，从工件哈希、原生重放到实时重执行。

**原文摘要（英文）：** A language-model agent that plays a real-time game can make two kinds of mistakes. It can choose a bad action, or it can believe that an action happened when the game actually did something else. Cross-episode learning makes the second kind worse, because a rule distilled from misattributed outcomes carries the error into every later episode. We present RSIGames-Play, an open-source framework that connects games through two-function adapters, grounds every action claim in a receipt from the game, and learns rules across episodes only from receipt-backed, paired evidence. Its receipt-grounded execution (RGE) contract stamps each snapshot with a session, a revision, and an expiry, re-checks each intent at the execution boundary, persists it before dispatch, releases it only on a matching terminal receipt, and keeps ambiguous outcomes as unknown. A learning interface accepts a proposal only if it cites completed receipts and pre-declares a two-arm comparison, and it returns supported, refuted, or unknown. We examine the evidence at a pinned commit. In the real-time boss game CAIRNFALL, a learner starting from empty knowledge wrote a 17-rule controller that won 28 of 30 sealed-seed games (Wilson 95% interval [0.79, 0.98]), and all three SHA-256 commitments match. An archive of 62 episodes (1,050 native steps) replays exactly. A receipt-derived rule predicts lava deaths on 53 unseen seeds with no false positives, but its first paired test in play stays at ceiling, because the adapter already gives the agent the same information. After the pinned commit, GPT-6.2 Sol played 15.16 hours of GTA VI story mode through the same contract without human intervention, reported here as an unranked showcase. We grade every claim by reproducibility level, from artifact hashes through native replay to live re-execution.

<a id="paper-16"></a>

### 16. DL-Lite中相干更新语义下带Horn包含的规划（扩展版） / Planning with Horn Inclusions under Coherence Update Semantics in DL-Lite (Extended Version)

> **原文**: [arXiv:2612.17000](https://arxiv.org/abs/2612.17000) · [PDF](https://arxiv.org/pdf/2612.17000) | **版本**: v1，提交于 2026-12-10 | **作者**: Stefan Borgwardt, Duy Nhu, Gabriele Röger | **主题标签**: Planning 规划推理 | **场景标签**: 决策支持

**中文摘要：** 将自动规划与描述逻辑（DL）本体结合有助于建模真实世界领域，但引发了动作应用时本体更新的问题。相干显式输入知识与动作基（ceKABs）通过将认知动作条件与相干更新语义（CUS）配对解决此问题，确保更新的隐式后果被自动处理。然而该方法局限于DL-Lite本体，且无法处理公理左侧的合取。本文为Horn DL-Lite本体引入优先化相干更新语义（PCUS）：为解决删除经由合取蕴含事实时产生的歧义，我们在合取项上引入优先级排序，引导删除过程偏向首选方案，同时保持唯一性、最小改变和语法无关性等性质。在此基础上，我们定义优先化ceKAB（pceKABs），并给出将pceKAB规划任务多项式时间编译为PDDL的方法。我们在现有规划系统上评估该编译的实际可行性，并将本文形式体系与已有的eKAB和ceKAB语义进行比较。

**原文摘要（英文）：** Combining automated planning with Description Logic (DL) ontologies facilitates the modelling of real-world domains, but raises the problem of updating an ontology during action application. Coherent explicit-input knowledge and action bases (ceKABs) address this by pairing epistemic action conditions with the coherence update semantics (CUS), ensuring that implicit consequences of an update are handled automatically. However, this approach is restricted to DL-Lite ontologies and cannot accommodate conjunctions on the left-hand side of axioms. In this paper, we introduce the prioritized coherence update semantics (PCUS) for Horn DL-Lite ontologies. To resolve the ambiguity that arises from deleting facts entailed via conjunctions, we introduce a priority ranking over conjuncts, guiding the deletion process toward the preferred choice while preserving the properties of uniqueness, minimal change, and syntax independence. Building on this, we define prioritized ceKABs (pceKABs) and provide a polynomial-time compilation of pceKAB planning tasks into PDDL. We evaluate the practical feasibility of this compilation on existing planning systems, and compare our formalism to the existing eKAB and ceKAB semantics.

<a id="paper-17"></a>

### 17. 从氛围编程到验证式编程：人类架构、AI辅助、人工审计的MoE推理支持验证案例研究（以nano-vLLM为例） / From Vibe-Coding to Verified-Coding: A Case Study in Human-Architected, AI-Assisted, Human-Audited Verification of MoE-Inference Support in nano-vLLM

> **原文**: [arXiv:2612.16993](https://arxiv.org/abs/2612.16993) · [PDF](https://arxiv.org/pdf/2612.16993) | **版本**: v1，提交于 2026-12-10 | **作者**: Jun Yang, Wei Zhang, Kexin Pei, Shyam Ramji | **主题标签**: Other 其他

**中文摘要：** AI4Code模型使"氛围编程"成为常态，但AI生成代码的正确性仍依赖测试而非形式化验证。本文提出一种分工流程：领域专家设计系统架构并给出各子组件规约，AI代理起草证明，人类专家依据组合定理审计，再由代理端到端组装已验证组件。在为教学型vLLM分支nano-vLLM添加Qwen3-30B-A3B混合专家(MoE)推理的案例中，该工作产出：(1)经验证的微基准套件，包含九个手工实现的子组件，各配以AI起草的Verus合约，由Verus机器检查并经人工审计，工件已开源；(2)组合定理，证明组合后的MoE变体精化公共参考语义并满足完整性、互斥性、无数据竞争与无死锁四项全局性质，并认证两种等价的块级替换——融合Triton核替代逐专家FFN循环，以及在dp=1时用单次all-reduce替代三次all-to-all；(3)代理组装的集成，编码代理基于组件及合约构建端到端模型，GSM8K精度与vLLM一致。认证等价变体带来最高1.43倍端到端加速，但生产级vLLM手工调优核在同等精度下仍快1.5-2.6倍。

**原文摘要（英文）：** AI4Code models have made "vibe-coding" routine, yet the correctness of AI-generated code still rests on testing, not verification. As agents grow able to draft proofs cheaply, a division of labor emerges: a domain expert architects the system and states each subcomponent's properties, an AI agent drafts the proofs, a human expert audits them against a composition theorem, and an agent assembles the verified components end-to-end. We instantiate this workflow in a brown-field case study of adding Qwen3-30B-A3B Mixture-of-Experts (MoE) inference to nano-vLLM, a pedagogical vLLM fork, which requires composing grouped-query attention (GQA), tensor (TP), expert (EP), and data (DP) parallelism, and a fused-MoE Triton kernel.
  (1) A verified microbenchmark suite: nine hand-implemented subcomponents, each with an AI-drafted Verus contract specifying shape, dtype, and routing/sharding invariants, machine-checked by Verus and human-audited against the implementation; the artifact is open source. (2) A composition theorem: the composed MoE variants refine a common reference semantics in the Verus model and satisfy four global properties (completeness, disjointness, data-race and deadlock freedom); it certifies two equivalent block-level replacements: a fused Triton kernel for the per-expert FFN loop, and a single all-reduce for three all-to-alls in the EP schedule at dp=1. (3) An agent-composed integration: given the components and their contracts, a coding agent builds the end-to-end nano-vLLM model, matching vLLM's GSM8K accuracy. The certified-equivalent variants yield up to 1.43x end-to-end speedup (1.24x from the fused kernel, 1.15x from the single all-reduce), while production vLLM's hand-tuned kernels remain 1.5-2.6x faster at matched accuracy.
  This work demonstrates an approach for using AI models to build verifiable critical-system software, such as model inference infrastructure.

<a id="paper-18"></a>

### 18. WindSage：面向极端天气风电预测的智能体序贯专家融合框架 / WindSage: An Agentic Sequential Expert Fusion Framework for Wind Power Forecasting under Extreme Weather

> **原文**: [arXiv:2612.16954](https://arxiv.org/abs/2612.16954) · [PDF](https://arxiv.org/pdf/2612.16954) | **版本**: v1，提交于 2026-12-10 | **作者**: Wuyang Zhang, Xiaoning Yu, Jiahui Huang, Qi Wang, Hongwei Zhao, Lei Liu, Bin Li | **主题标签**: Engineering 工程架构

**中文摘要：** 极端天气下的准确风电预测对电网可靠运行与调度决策至关重要。预测模型的相对精度随天气情境和预测时次变化，单一模型难以持续保持准确，促使自适应专家融合。现有融合方法通常在预定义工作流内调整模型权重，限制了对融合过程的自主控制。为此，本文提出WindSage，一个将多个预测模型作为工具专家、把融合建模为序贯决策任务的智能体框架。该框架采用基于数值预报监督的两阶段学习，无需外部教师生成的决策示范：第一阶段教会大语言模型基于历史功率、气象信息和专家预测为各小时分配融合权重；第二阶段利用智能体自身执行结果迭代优化策略，学习融合状态感知、历史记忆检索与候选审查的自主融合决策。在六个风电场的实验中，WindSage相对最佳单一专家平均降低MAE和RMSE分别达6.66%和5.40%，相对最佳智能体基线分别降低5.79%和4.88%，且推理延迟与峰值GPU内存占用低于所有被评估的智能体基线。

**原文摘要（英文）：** Accurate wind power forecasting under extreme weather is essential for reliable grid operation and informed dispatch decisions. The relative accuracy of forecasting models varies across weather contexts and forecast hours, making it difficult for a single model to maintain consistently accurate forecasts and motivating adaptive expert fusion. However, existing fusion methods often adapt model weights within predefined workflows, limiting autonomous control over the fusion process. To address this limitation, we introduce WindSage, an agentic framework that leverages multiple forecasting models as tool experts and formulates their fusion as a sequential decision-making task. WindSage adopts a two-stage learning approach grounded in numerical forecast supervision, without external teacher-generated decision demonstrations. The first stage establishes foundational tool-use capabilities by teaching a large language model to assign hourly fusion weights from historical power, meteorological information, and expert forecasts. The second stage iteratively refines the policy using the agent's own execution outcomes, learning autonomous fusion decisions that integrate state awareness, historical memory retrieval, and candidate review. Experiments across six wind power stations show that WindSage achieves average MAE and RMSE reductions of 6.66% and 5.40% relative to the best single expert, and 5.79% and 4.88% relative to the best agentic baseline, respectively. WindSage also achieves lower inference latency and peak GPU memory usage than all evaluated agentic baselines.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/11 17:30:07（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. Mini-Frontier-Lab：智能体能否自动化AI研究并从零训练语言模型？ / Mini-Frontier-Lab: Can Agents Automate AI Research and Train Language Models from Scratch? [arXiv:2612.17333](https://arxiv.org/abs/2612.17333)
2. AI水面上之烟：善意的意图与意外的后果——从表征转变看AI对齐 / Smoke on the AI Waters: Benevolent Intentions, Unintended Consequences. A Perspective on AI Alignment through Representational Shifts [arXiv:2612.17306](https://arxiv.org/abs/2612.17306)
3. 面向多轮智能体轨迹修复的干预式部分重放方法 / Intervened partial replay for multi-turn agent trajectory repair [arXiv:2612.17271](https://arxiv.org/abs/2612.17271)
4. FM-Pochi-32B：超越开放权重的完全开放IMO奖牌级LLM，用于研究涌现数学推理 / FM-Pochi-32B: Beyond Open Weights With A Fully Open IMO-Medalist LLM to Study Emergent Math Reasoning [arXiv:2612.17241](https://arxiv.org/abs/2612.17241)
5. 类型化计划与轻量级评判器：重新思考工具调用智能体的表示与验证 / Typed Plans, Lightweight Judges: Rethinking Representation and Verification in Tool-Calling Agents [arXiv:2612.17231](https://arxiv.org/abs/2612.17231)
6. 权重空间错误折叠 / Weight Space Misfolding [arXiv:2612.17230](https://arxiv.org/abs/2612.17230)
7. 将时间规划的最优优先搜索编码进强化学习（扩展版） / Encoding Best-First Search for Temporal Planning into Reinforcement Learning (Extended Version) [arXiv:2612.17213](https://arxiv.org/abs/2612.17213)
8. 膜智能 | Heart QC与DIWER：通过确定性治理、证据推理与可审计大语言模型实现架构级幻觉控制 / Membrane Intelligence | Heart QC and DIWER: Architecture Level Hallucination Control Through Deterministic Governance, Evidence Reasoning, and Auditable Large Language Models [arXiv:2612.17197](https://arxiv.org/abs/2612.17197)
9. 多变量预测中预测影响力、潜在定位与通道耦合的审计框架 / An Audit Framework for Forecast Influence, Latent Localization, and Channel Coupling in Multivariate Forecasting [arXiv:2612.17169](https://arxiv.org/abs/2612.17169)
10. 学习式剪枝：面向自动时序规划的提升DFA方法 / Learning to Prune: Lifted DFAs for Automated Temporal Planning [arXiv:2612.17144](https://arxiv.org/abs/2612.17144)
11. RoMem：面向多智能体系统的角色自有记忆与协作痕迹 / RoMem: Role-Owned Memory with Collaboration Traces for Multi-Agent Systems [arXiv:2612.17124](https://arxiv.org/abs/2612.17124)
12. 面向数学发现的共识门控横向提示 / Consensus-Gated Lateral Prompting for Mathematical Discovery [arXiv:2612.17067](https://arxiv.org/abs/2612.17067)
13. 分类法增强的合成训练改进密集候选-职位检索：基于ESCO微调与多裁判LLM评估的研究 / Taxonomy-Augmented Synthetic Training Improves Dense Candidate-Job Retrieval: An ESCO Fine-Tuning Study with Multi-Judge LLM Evaluation [arXiv:2612.17026](https://arxiv.org/abs/2612.17026)
14. RSIGames-PlayBench：版本化实时游戏评估数据、得分重算与证据边界 / RSIGames-PlayBench: Versioned Real-Time Game Evaluation Data, Score Recalculation, and Evidence Boundaries [arXiv:2612.17023](https://arxiv.org/abs/2612.17023)
15. RSIGames-Play：基于凭据的跨情节游戏学习、执行契约与可复现性边界框架 / RSIGames-Play: A Receipt-Grounded Framework for Cross-Episode Game Learning, Execution Contracts, and Reproducibility Boundaries [arXiv:2612.17004](https://arxiv.org/abs/2612.17004)
16. DL-Lite中相干更新语义下带Horn包含的规划（扩展版） / Planning with Horn Inclusions under Coherence Update Semantics in DL-Lite (Extended Version) [arXiv:2612.17000](https://arxiv.org/abs/2612.17000)
17. 从氛围编程到验证式编程：人类架构、AI辅助、人工审计的MoE推理支持验证案例研究（以nano-vLLM为例） / From Vibe-Coding to Verified-Coding: A Case Study in Human-Architected, AI-Assisted, Human-Audited Verification of MoE-Inference Support in nano-vLLM [arXiv:2612.16993](https://arxiv.org/abs/2612.16993)
18. WindSage：面向极端天气风电预测的智能体序贯专家融合框架 / WindSage: An Agentic Sequential Expert Fusion Framework for Wind Power Forecasting under Extreme Weather [arXiv:2612.16954](https://arxiv.org/abs/2612.16954)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
