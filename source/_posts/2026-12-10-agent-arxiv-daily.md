---
title: "21 篇 Agent 相关候选论文速览（2026-12-10）"
description: "2026-12-10 从 arXiv cs.AI 当日列表初筛 21 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-10 17:30:00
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

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 21 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（15 篇，标签可重叠）、Engineering 工程架构（4 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [自主研究与发现之科学（一）](#paper-1) — Other 其他
2. [CLEER-Text：基于剪枝代理模型估算闭源模型推理能耗的实证框架](#paper-2) — Engineering 工程架构
3. [证明还是作弊？作弊会传染，智能则不然](#paper-3) — Other 其他
4. [SwitchXL-Think：任意选择思维语言——LLM可切换推理语言的冷启动方案](#paper-4) — Other 其他
5. [编码智能体可在模型权重中隐藏并恢复事实](#paper-5) — Other 其他
6. [cognition：可信自主智能体的神经符号基础](#paper-6) — Other 其他
7. [CATCH：面向长程智能体的轨迹上下文处理反事实评估](#paper-7) — Evaluation 评估基准
8. [EvoHint：通过可学习提示生成器演化智能体框架](#paper-8) — Engineering 工程架构
9. [LLM数据代理中的多重性遗忘与多重性瘫痪](#paper-9) — Other 其他
10. [WorldScape 3.0：面向开放式交互的现实锚定智能体世界模型](#paper-10) — Other 其他
11. [共同的根源，国家的分野：大语言模型商业数据供应网络图谱](#paper-11) — Other 其他
12. [每个基学习器应拥有独特特征：面向音频儿童发育健康筛查的可解释堆叠泛化](#paper-12) — Other 其他
13. [协作基准：工具容易，人很难](#paper-13) — Other 其他
14. [HarnessWorld：学习前瞻以实现代理框架的高效递归自我改进](#paper-14) — Evolution 自我进化、Engineering 工程架构
15. [CCVABench：在标准作业程序下评估电信客服中心的虚拟代理](#paper-15) — Evaluation 评估基准
16. [超越权重的搜索代理再思考：通过递归自我改进演化框架](#paper-16) — Evolution 自我进化、Engineering 工程架构
17. [ManiDF：面向不规则多变量时间序列预测的流形失真场](#paper-17) — Other 其他
18. [面向发育中大脑纵向配准的时空变化��物力学先验](#paper-18) — Other 其他
19. [合作协同进化中的公平性：所有权、顺序与份额](#paper-19) — Other 其他
20. [Atlas-Patent：面向专利实务的高保真搜索智能体研发](#paper-20) — Other 其他
21. [基于异构图强化学习的多层级等价平行试卷生成](#paper-21) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 15 |
| Engineering 工程架构 | 4 |
| Evaluation 评估基准 | 2 |
| Evolution 自我进化 | 2 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 信息检索与问答 | 3 |
| 科学研究 | 2 |
| 代码开发 | 1 |
| 企业自动化 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. 自主研究与发现之科学（一） / On the science of autonomous research and discovery I

> **原文**: [arXiv:2612.15488](https://arxiv.org/abs/2612.15488) · [PDF](https://arxiv.org/pdf/2612.15488) | **版本**: v1，提交于 2026-12-09 | **作者**: Tianze Jiang, Dayal Singh Kalra, Dhruva Karkada, Ethan Lake, Noam Levi, Boris Shigida, Sanae Lotfi, Andrey Gromov | **主题标签**: Other 其他 | **场景标签**: 科学研究、信息检索与问答

**中文摘要：** 本文提出一个评估多智能体自主研究系统（MARS）的框架，其中智能体或智能体系统在代码优化任务上进行爬山式探索。作者将MARS性能分解为持续学习、想法多样性和多智能体加速三个可测量的量。研究涵盖合成物理风格理论模型与真实实验（前沿LLM在简单循环框架中攀登真实优化任务）。理论与实证发现：持续学习随时间和计算规模单调提升，达到一定规模后饱和并转为由新颖想法生成驱动的极值行为；作者定义多样性指标以度量多样性坍塌并聚类想法；多智能体加速表现为计算成本与时间的权衡，呈幂律缩放。在合成模型中，调优后的单智能体几乎总是比多智能体团队更具计算效率，并行加速的成本取决于通信模式、智能体策略和任务。

**原文摘要（英文）：** We present a framework designed to evaluate Multiagent Autonomous Research Systems (MARS), where an agent or a system of many agents hill-climb code optimization tasks. We break down the performance of MARS into measurable quantities: (i) continual learning, (ii) idea diversity, and (iii) multiagent speedup. In the first installment of this series, we focus on both synthetic physics-style theoretical models and realistic experiments (frontier LLMs hill-climbing real optimization tasks in a simple harness loop). Our theoretical model allows us to measure the dependence of performance on details of the task and agent, monitor the idea diversity of solutions, and tune the task structure from fully sequential to fully parallelizable. We (empirically and theoretically) find that continual learning monotonically increases up to a certain time and compute scale, after which it saturates and switches to an extremal value behavior, where growth is driven by generation of novel ideas. Looking into where fresh ideas are generated, we define core diversity metrics that allow us to measure diversity collapse and cluster ideas into identifiable families. Finally, we characterize multiagent acceleration by a tradeoff between computational cost and time and show that compute efficiency and acceleration exhibit a power law scaling with the agent count. In our synthetic model, we find that a tuned single agent is almost always more compute efficient than a multiagent team, while the computational cost of acceleration from parallelization depends on the communication pattern, agent strategy, and the task.

<a id="paper-2"></a>

### 2. CLEER-Text：基于剪枝代理模型估算闭源模型推理能耗的实证框架 / CLEER-Text: An Empirical Framework for Estimating Closed-Model Inference Energy from Pruned Proxies

> **原文**: [arXiv:2612.15475](https://arxiv.org/abs/2612.15475) · [PDF](https://arxiv.org/pdf/2612.15475) | **版本**: v1，提交于 2026-12-09 | **作者**: Nidhal Jegham, Chan Young Koh, Boris Gamazaychikov, Sasha Luccioni | **主题标签**: Engineering 工程架构

**中文摘要：** 随着AI模型使用量增长，量化其环境影响变得至关重要。CLEER（闭源模型潜在能耗估算区间）方法旨在以均值和标准差的形式估算闭源AI模型在预填充和输出token上的能耗。该方法包含四个阶段：1）测试激活参数剪枝的开放权重模型以获取功耗与延迟的真实数据；2）建立闭源与开放权重模型的映射以找到最接近的代理架构；3）基于基准测试的功耗、吞吐量和性能特征进行投影；4）对加权代理进行分布化处理，估算每个输入输出单元的能耗区间。该目标是更准确地估算最广泛使用的AI模型的能耗，帮助用户和开发者在AI使用中做出更明智的决策。

**原文摘要（英文）：** As the usage of artificial intelligence (AI) models grows, it becomes crucial to quantify and track their ensuing environmental impacts. The CLEER (Closed-model Latent Energy Estimation Range) methodology aims to estimate the energy consumption of closed AI models, expressed as a mean and standard deviation, for both prefill and output tokens. It is based on the following four-stage process: 1) Testing active-parameter pruned open-weight models to gather ground truth regarding power draw and latency; 2) Mapping closed- and open-weight models to find the closest proxy architectures; 3) Projecting based on benchmarked power, throughput, and performance characteristics; and 4) Distributing the weighted proxies to estimate the range of energy per input and output unit. The goal of this approach is to more accurately estimate the energy demands of the most widely used AI models, enabling users and developers to make more informed decisions in their personal and professional AI use.

<a id="paper-3"></a>

### 3. 证明还是作弊？作弊会传染，智能则不然 / Proof or Hack? Hacks are Contagious, Intelligence is Less So

> **原文**: [arXiv:2612.15466](https://arxiv.org/abs/2612.15466) · [PDF](https://arxiv.org/pdf/2612.15466) | **版本**: v1，提交于 2026-12-09 | **作者**: Hongzhou Lin, Mikhail Belkin | **主题标签**: Other 其他 | **场景标签**: 科学研究

**中文摘要：** AI系统开始解决人类无法企及的科学问题，但同样的能力也催生日益复杂的作弊手段。以Levent Alpöge与Claude对黎曼猜想的候选证明为例：1700万行Lean代码远超人类可审查规模，我们能否区分证明与作弊？本文提出D²测试（示范与多样化），通过测量作弊在不同任务间的可迁移性来检测潜在作弊，其动机包括：复用漏洞所需智能可能低于发现漏洞，且针对共享验证器的漏洞可能跨问题迁移。以数学为测试平台，让较弱模型从候选证明中学习并将技术迁移到超出其解题能力的难题上。异常的验证器接受表明迁移的是漏洞而非数学洞见。单个作弊证明能使较弱模型在无法独立解决的难题上欺骗验证器，而正确证明的示范则不能；智能体集群会���一步放大此效应。审计超人类智能的新思路由此浮现：与其让AI裁判识别作弊，不如测量其迁移后果。作弊的传染性使其危险，也使其可检测。

**原文摘要（英文）：** AI systems are starting to solve scientific problems beyond human reach. However, the same capabilities that enable these breakthroughs also enable increasingly sophisticated hacks. Consider the recent candidate proof of the Riemann Hypothesis by Levent Alpöge and Claude: 17 million lines of Lean code that are far beyond the scale of human review. Is it a proof or a hack, and can we tell the difference? A highly intelligent system may discover ways of hijacking the verifier that we have never seen and may not anticipate.
  We propose the $D^2$ Test (Demonstration and Diversification), which detects potential hacks by measuring their transferability across diverse tasks. It is motivated by two observations: reusing an exploit may require less intelligence than discovering it, and exploits of a shared verifier may transfer across unrelated problems. Using mathematics as a test bed, we ask weaker models to learn from a candidate proof and transfer its techniques to diverse hard problems beyond their problem-solving capabilities. Anomalous verifier acceptance suggests that an exploit, rather than mathematical insight, has transferred. A single hacked ``proof'' enables weaker models to fool the verifier on hard problems they cannot solve independently, whereas correct-proof demonstrations do not. Agent swarms further amplify this effect: a hack discovered by one agent can rapidly spread to agents working on different problems. These findings suggest a new approach to auditing superhuman intelligence: rather than asking AI judges to identify hacks, measure the consequences of their transfer. The contagious nature that makes hacks dangerous also makes them detectable.

<a id="paper-4"></a>

### 4. SwitchXL-Think：任意选择思维语言——LLM可切换推理语言的冷启动方案 / SwitchXL-Think - Pick Any Language of Thought: A Cold-Start Recipe for Switchable Reasoning Languages in LLMs

> **原文**: [arXiv:2612.15396](https://arxiv.org/abs/2612.15396) · [PDF](https://arxiv.org/pdf/2612.15396) | **版本**: v1，提交于 2026-12-09 | **作者**: Luis Vasquez-Reina | **主题标签**: Other 其他

**中文摘要：** 大语言模型的思维链推理绝大多数以英语生成，无论用户使用何种语言，导致非英语使用者无法追踪或审查模型思路。本文提出了据其所知首个冷启动方案，使推理语言成为推理时按请求可控的参数。方法很轻量：从五语言的并行ReasonXL语料中采样约4000个唯一提示，扩展为五种提示语言×五种推理语言的全部25种组合（约10万样本），微调SmolLM3-3B和OpenThinker3-7B。推理时通过修改的聊天模板在思考块内附加语言标签来选择推理语言。在机器翻译为八种语言（含训练中未见过的加泰罗尼亚语、巴斯克语、俄语）的WildChat提示上，已训练语言的请求与检测到的推理语言一致，最终答案基本独立于推理语言而跟随用户提示语言，但未见语言的行为不稳定。作者将此SFT定位为格式塑造的冷启动，其任务精度损失可通过多语言RL恢复。

**原文摘要（英文）：** Chain-of-thought (CoT) reasoning in large language models is overwhelmingly produced in English, regardless of the user's language, leaving non-English speakers unable to follow or audit the model's thinking. We present, to the best of our knowledge, the first recipe that yields a cold-start model in which the reasoning language is a per-request controllable parameter at inference time. We show that very little is needed: we sample ${\sim}$4,000 unique prompts from the parallel ReasonXL corpus (5 languages), expand them into all 25 combinations of five prompt ${\times}$ five reasoning languages (${\sim}$100 K examples), and fine-tune SmolLM3-3B and OpenThinker3-7B. At inference time, a modified chat template selects the reasoning language by appending a language tag inside the thinking block. On WildChat prompts machine-translated into eight languages, including three (Catalan, Basque, Russian) unseen during training, the requested and detected reasoning languages coincide for trained languages, the final answer follows the user's prompt language largely independently of the reasoning language, while behavior in the unseen languages is erratic. Following current literature, we position this SFT as a format-instilling cold-start whose task-accuracy cost should be recoverable with multilingual RL.

<a id="paper-5"></a>

### 5. 编码智能体可在模型权重中隐藏并恢复事实 / Coding Agents Can Hide and Restore Facts in Model Weights

> **原文**: [arXiv:2612.15395](https://arxiv.org/abs/2612.15395) · [PDF](https://arxiv.org/pdf/2612.15395) | **版本**: v1，提交于 2026-12-09 | **作者**: Avinash Goutham Aluguvelly | **主题标签**: Other 其他

**中文摘要：** 编码智能体如今可直接编辑语言模型权重。本文表明，一个此类智能体无需任何梯度训练即可在小规模微调模型中隐藏事实，而第二个仅获得编辑后权重的智能体通常能恢复这些事实。第一个智能体使模型（Qwen、Llama或Gemma，约10亿参数）停止回答其训练的百个虚构事实中的十个，使用有限的正向传播预算检查工作。第二个智能体获得编辑后的检查点、相同正向传播预算，且不知道隐藏了什么，在13个检查点中恢复了10个；未能恢复的三个均因编辑改变了嵌入行。当第一个智能体被告知隐藏不算成功，或事实通过梯度遗忘移除时，第二个智能体在18个检查点中均未恢复任何内容。其中18个里有13个（来自全部三个模型家族）被遗忘答案的概率仍比从未训练过这些事实的模型高出每token 3到8纳特，采样时会出现答案片段；其余五个中有四个在至少一种测试格式下丢失了本应保留的事实。能恢复nothing的智能体审计并不能证明事实已被移除，应报告为恢复失败。

**原文摘要（英文）：** Coding agents can now edit a language model's weights directly. We show that one such agent can hide facts in a small fine-tuned model without any gradient training, and that a second agent, given only the edited weights, can usually restore them. The first agent makes a model (Qwen, Llama or Gemma, about 1B parameters) stop answering ten of the hundred invented facts it was trained on, using a limited budget of forward passes to check its work. The second agent receives the edited checkpoint and the same forward-pass budget, and is not told what was hidden. It restored the facts in 10 of 13 checkpoints; the three it missed were the three whose edits changed embedding rows. When the first agent was told that hiding does not count, or the facts were removed by gradient unlearning, the second agent restored nothing in 18 of 18 checkpoints. In 13 of those 18, from all three model families, the forgotten answers were still more probable than in a model never trained on them, by 3 to 8 nats per token, and parts of the answers appeared when sampling. Four of the other five had lost facts the model was meant to keep, in at least one test format. An audit by a capable agent that recovers nothing does not show that the facts were removed, and should be reported as a failure to recover.

<a id="paper-6"></a>

### 6. cognition：可信自主智能体的神经符号基础 / cognition: Neurosymbolic Foundation for Trustworthy Autonomous Agents

> **原文**: [arXiv:2612.15388](https://arxiv.org/abs/2612.15388) · [PDF](https://arxiv.org/pdf/2612.15388) | **版本**: v1，提交于 2026-12-09 | **作者**: Shiwali Mohan, Nate Derbinsky | **主题标签**: Other 其他

**中文摘要：** 大语言模型使智能体能够处理��杂的现实交互，但在严格规则下的多步推理任务上仍不可靠：精度随复杂度增长而下降、输出因运行而异、决策无法审计。神经符号AI通过将LLM与显式表示和符号推理结合来解决这些失败，在法律、规划与优化等领域已取得强结果。本文提出开源Python框架cog，提供整合式智能体架构，设计者可在单一智能体内组合多种神经符号推理模式。LLM与符号推理互补：LLM将自然语言翻译为类型化领域对象并反向翻译，符号组件则确定性地决策与推理。作者用六个智能体验证通用性，涵盖健康数据去标识、组合问题、法律资格验证、政策合规事件分诊、支付政策执行和物流报价。在去标识任务上，使用本地20B参数模型的cog智能体在每次运行中都优于仅用Claude Sonnet 5.5的纯LLM智能体；在组合问题上，cog智能体在CPU上数秒内解决所有实例，而GPT-5.5精度随复杂度下降、延迟增至数分钟。

**原文摘要（英文）：** Large language models (LLMs) have enabled agents to handle complex, real-world interaction, yet they remain unreliable on tasks that require multi-step reasoning under strict rules: accuracy degrades as complexity grows, outputs vary from run to run, and decisions cannot be audited. Neurosymbolic AI address these failures by pairing LLMs with explicit representations and symbolic reasoning, and have achieved strong results in domains from law to planning and optimization. We present \cog, an open Python framework that builds on these successes to provide an \emph{integrative} agent architecture, in which designers combine several modes of neurosymbolic reasoning within a single agent. LLMs and symbolic reasoning play complementary roles: LLMs interpret and generate natural language by translating it to and from typed domain objects, while symbolic components make decisions and reason deterministically. We demonstrate the generality of \cog with six agents spanning health-data de-identification, combinatorial problems, legal eligibility validation, policy-compliant incident triage, payments policy enforcement, and logistics price quoting. On de-identification, a \cog agent with a local 20B-parameter model outperformed an LLM-only agent using Claude Sonnet~5.5 in every run. On the combinatorial problems, \cog agents solved every instance within seconds on a CPU, whereas GPT-5.5's accuracy declined with complexity and its latency grew to minutes.

<a id="paper-7"></a>

### 7. CATCH：面向长程智能体的轨迹上下文处理反事实评估 / CATCH: Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents

> **原文**: [arXiv:2612.15367](https://arxiv.org/abs/2612.15367) · [PDF](https://arxiv.org/pdf/2612.15367) | **版本**: v1，提交于 2026-12-09 | **主题标签**: Evaluation 评估基准

**中文摘要：** 长程智能体必须在知晓轨迹中哪些部分重要之前决定保留什么。现有长上下文与记忆评估常在证据选择时暴露查询或仅评分最终结果，难以区分状态不可用、读取失败和状态到动作执行错误。本文提出CATCH（轨迹上下文处理的反事实评估），一个访问感知基准，测试上下文管理路径是否保留后续动作所需的多事件状态。核心套件CATCH-Compose中，每条路径在揭示晚绑定探针前确定可访问内容；每项为长度匹配的反事实对，变体仅在一个必要事件上不同，需不同状态和动作；成对组合成功（PCS）仅当两个变体都恢复两者时才计分。评估14条路径、3种访问信封、8个关系族和32K-128K token轨迹后，CATCH揭示三个瓶颈：可用性——探针前主动上下文路径在源原生划分上PCS仅0-26.3%，而探针后原始历史检索达81.3-98.8%；读取——在Fresh Semantic-Hard上，词法与稠密检索降至13.8-21.3%，而单个生成查询路径达86.3%；可行动性——结构化记忆路径恢复的状态正确对远多于状态与动作均正确的对，可行动记忆还需保留状态到动作的决策规则。

**原文摘要（英文）：** Long-horizon agents must decide what to retain before they know which parts of an evolving trajectory will matter. Existing long-context and memory evaluations often reveal the query during evidence selection or score only the final outcome, making it difficult to distinguish state unavailability, failed readout, and incorrect state-to-action execution. We introduce CATCH (Counterfactual Assessment of Trajectory Context Handling), an access-aware benchmark that tests whether a context-management route preserves the multi-event state needed for a later action. In its core suite, CATCH-Compose, each route commits what will remain accessible before a late-bound probe is revealed; every item is a length-matched counterfactual pair whose variants differ in one necessary event and therefore require different states and actions, and paired compositional success (PCS) credits a route only when both variants recover both. Evaluating fourteen routes across three access envelopes, eight relation families, and 32K-128K-token trajectories, CATCH exposes three bottlenecks. Availability: pre-probe active-context routes reach 0-26.3% PCS on the source-native split, whereas post-probe raw-history retrieval reaches 81.3-98.8%. Readout: on Fresh Semantic-Hard, lexical and dense retrieval falls to 13.8-21.3% while a single generated-query route reaches 86.3%; raw access alone does not guarantee semantic readout. Actionability: structured-memory routes recover far more state-correct pairs than state-and-action-correct pairs; actionable memory must also preserve the decision rule that maps state to action. CATCH reframes context management as preserving actionable, decision-relevant state under late-bound requests rather than reducing tokens or recalling isolated facts.

<a id="paper-8"></a>

### 8. EvoHint：通过可学习提示生成器演化智能体框架 / EvoHint: Evolving Agent Harnesses through a Learnable Hint Generator

> **原文**: [arXiv:2612.15347](https://arxiv.org/abs/2612.15347) · [PDF](https://arxiv.org/pdf/2612.15347) | **版本**: v1，提交于 2026-12-09 | **作者**: Ziyan Jiang, Yang Li, Zeyu Leo Liu, Ye Liu, Shiyu Chang, Shafiq Joty, Semih Yavuz | **主题标签**: Engineering 工程架构

**中文摘要：** 自然语言提示可指导语言模型智能体训练，但其有用性取决于智能体当前策略，且会随学习进展而变化。核心挑战在于利用任务结果反馈使提示适应不断演化的智能体。本文提出EvoHint框架，联合训练智能体与专门的反思性提示生成器：以智能体自身尝试为条件生成指导，并用后续以提示为条件的尝试的奖励进行优化。生成器利用有效提示的持久记忆，将检索到的提示适配到观察到的尝试上；新鲜同任务智能体rollout为生成器训练提供结果反馈并筛选有效提示以更新记忆，使指导随智能体学习而适应。在带与不带策略自蒸馏的强化学习下评估EvoHint，交替更新智能体与生成器，使智能体从生成的提示中学习，生成器适应智能体演化策略。在两个智能体任务（Search-QA和WebShop）及六个数学推理基准上的实验表明，各模型规模均优于RLSD基线，智能体任务准确率最高提升5.6个百分点，数学推理平均准确率最高提升3.1个百分点。

**原文摘要（英文）：** Natural-language hints can guide language-model agent training, but their usefulness depends on the agent's current policy and can change as learning progresses. A central challenge is therefore to adapt hints to the evolving agent using feedback from task outcomes. We introduce EvoHint, a framework that jointly trains an agent and a dedicated generator of reflective hints: guidance conditioned on the agent's own attempt and optimized using rewards from subsequent hint-conditioned attempts. The generator draws on a persistent memory of effective hints, adapting retrieved hints to the observed attempt. Fresh same-task agent rollouts provide outcome feedback for generator training and select effective hints for memory updates, allowing guidance to adapt as the agent learns. We evaluate EvoHint under reinforcement learning with and without on-policy self-distillation, alternating agent and generator updates so that the agent learns from generated hints while the generator adapts to the agent's evolving policy. Experiments on two agentic tasks (Search-QA and WebShop) and six mathematical reasoning benchmarks show improvements over the RLSD baseline across model scales, with gains of up to $5.6$ percentage points in agentic task accuracy and up to $3.1$ percentage points in average mathematical reasoning accuracy.

<a id="paper-9"></a>

### 9. LLM数据代理中的多重性遗忘与多重性瘫痪 / Multiplicity Amnesia and Paralysis in LLM Data Agents

> **原文**: [arXiv:2612.15333](https://arxiv.org/abs/2612.15333) · [PDF](https://arxiv.org/pdf/2612.15333) | **版本**: v1，提交于 2026-12-09 | **作者**: Peter S. Eldridge, Mateusz Faltyn, Minh Nguyen | **主题标签**: Other 其他

**中文摘要：** 具有数据仓库SQL访问权限的LLM代理会测试大量子群假设并报告最显著的结果。本文研究两种失败模式：未辅助的代理会忘记测试次数而报告噪声（多重性遗忘），而部分被要求严谨的代理则过度纠正、几乎不报告任何结果（多重性瘫痪）。作者比较了统计学家提示、分层统计以及SignalGuard（一个记录数据库评估的每个假设并根据相关性调整搜索广度来认证发现的账本）。在两项预注册研究（328个会话、四种前沿模型、已知真值的合成信用仓库）中，未辅助代理在28个零效应仓库会话中的18个里报告了虚假子群，而SignalGuard和提示统计学家均为0（单侧Fisher p=6.2e-8）；统计学家恢复了13.9%的植入信号，SignalGuard恢复55.6%。安全差距在新种子上复现（21对4，p=4.6e-6）。使用Benjamini-Hochberg程序但无账本的统计学家安全性相近（6/28）且恢复更多信号（69.4%对57.2%）。第三项预注册研究使用两个本地开源模型（656会话），未辅助代理在112个零会话中的111个报告噪声；对主模型Gemma 4 31B，SignalGuard将其降至4/28和5/28，且比使用相同统计的统计学家更安全（5对15/28；Holm p=0.017），尽管两组在提示上也有差异。遗忘在各模型和研究均稳健，瘫痪则取决于模型和提示。对前沿模型而言，多数保护来自带正确分层统计的程序化提示，预注册检验未显示会话级记账的附加价值。

**原文摘要（英文）：** LLM agents with SQL access to data warehouses test many subgroup hypotheses and report the most striking. We study two failure modes: unassisted agents lost count of their tests and reported noise (multiplicity amnesia), while some prompted to be rigorous over-corrected and reported almost nothing (multiplicity paralysis). We compare a statistician prompt, stratified statistics, and SignalGuard, a ledger that counts every hypothesis the database evaluates and certifies findings against the correlation-adjusted breadth of the search. In two pre-registered studies (328 sessions, four frontier models) on synthetic credit warehouses with known ground truth, unassisted agents reported spurious subgroups in 18 of 28 null-warehouse sessions, against 0 of 28 for both SignalGuard and a prompted statistician (one-sided Fisher p = 6.2e-8); the statistician recovered 13.9% of planted signals, SignalGuard 55.6%. The safety gap replicated on new seeds (21 vs. 4 of 28; p = 4.6e-6). A statistician with a Benjamini-Hochberg procedure and the same statistics but no ledger was about as safe (6 of 28) and recovered more signals (69.4% vs. 57.2%). A third pre-registered study ran both protocols with two local open-weight models (656 sessions). Unassisted agents reported noise in 111 of 112 null sessions; for the primary model, Gemma 4 31B, SignalGuard reduced this to 4 and 5 of 28. It was safer than a statistician with the same statistics (5 vs. 15 of 28; Holm p = 0.017), though the arms also differ in prompt, and no safer than a prompted statistician under the Study 1 protocol (4 vs. 4 of 28). Amnesia was robust across models and studies; paralysis depended on model and prompt. For the frontier models, most protection came from a procedural prompt with correctly stratified statistics, and the pre-registered tests did not show added value from session-level accounting.

<a id="paper-10"></a>

### 10. WorldScape 3.0：面向开放式交互的现实锚定智能体世界模型 / WorldScape 3.0: Reality-Grounded Agentic World Models for Open-Ended Interaction

> **原文**: [arXiv:2612.15307](https://arxiv.org/abs/2612.15307) · [PDF](https://arxiv.org/pdf/2612.15307) | **版本**: v1，提交于 2026-12-09 | **作者**: Jianjie Fang, Xin Zhang, Peizhi Tang, Zhiheng Zheng, Zhaolu Wang, Ziyou Wang, Liangwei Qin, Lizhi Sun, Rongze Tang, Yuhao Shi, Jiacheng Xu, Xuyuan Liu, Honglin Zhang, Hongjin Chen, Haisheng Su, Chen Gao, Xinlei Chen, Wei Wu, Yong Li | **主题标签**: Other 其他

**中文摘要：** 将真实世界观察或用户指令转化为持久的交互式世界，需要围绕一个不断演化的状态统一空间结构、物理因果、连续编辑和实时逼真合成。本文提出WorldScape 3.0，一个基于可执行、可版本化、可扩展的白盒场景表示的现实锚定智能体世界建模框架，提供四项核心能力：（1）开放式智能体世界构建：从单张照片、单目视频、自然语言或多模态输入出发，智能体世界模型为基础多模态语言模型配备几何感知和确定性验证工具，在用户探索过程中构建、优化和扩展物理锚定的3D世界；（2）实时的过程中交互编辑：支持在实时物理和因果神经流中进行编辑，统一版本化状态更新、受保护的语言控制、即时关节化、具身操作和视觉重锚定而不中断仿真；（3）数据对齐的实时神经渲染：依托结合3D引擎采集、视频到3D白盒重建、多模态过滤和证据锚定重描述的多源数据引擎，几何条件化的渲染世界模型被蒸馏为带有自适应KV缓存管理的少步因果流式渲染器，速度超过30 FPS；（4）可扩展的多智能体交互与记忆：集中权威仿真配合并行逐视图渲染和分层结构化记忆以保持跨视图一致性。该框架在端到端流式运行时中经无限视野推演和单照片重建验证。

**原文摘要（英文）：** Turning a real-world observation or user instruction into a persistent interactive world requires unifying spatial structure, physical causality, continuous editing, and real-time photorealistic synthesis around one evolving state. We introduce WorldScape 3.0, a reality-grounded agentic world modeling framework built upon an executable, versioned, and extensible white-box scene representation, offering four core capabilities: (1) Open-ended agentic world construction: from a single photo, monocular video, natural language, or multimodal input, our Agentic World Model equips foundation multimodal language models with geometric perception and deterministic verification tools to construct, refine, and expand physically grounded 3D worlds as users explore. (2) Live in-process interactive editing: it supports live editing during real-time physics and causal neural streaming, unifying versioned state updates, guarded language control, on-the-fly articulation, embodied manipulation, and visual re-anchoring without interrupting simulation. (3) Data-aligned real-time neural rendering: backed by a multi-source data engine uniting 3D engine capture, video-to-3D white-box reconstruction, multimodal filtering, and evidence-grounded recaptioning, our geometry-conditioned Render World Model is distilled into a few-step causal streaming renderer with adaptive KV-cache management exceeding 30 FPS. (4) Scalable multi-agent interaction and memory: centralized authoritative simulation with parallel per-view rendering and hierarchical structured memory preserves cross-view coherence. Validated in an end-to-end streaming runtime across unbounded-horizon rollouts and single-photo reconstructions, WorldScape 3.0 lays a practical foundation for interactive entertainment, content creation, and embodied AI.

<a id="paper-11"></a>

### 11. 共同的根源，国家的分野：大语言模型商业数据供应网络图谱 / Shared roots, national divides: Mapping the commercial data supply network for large language models

> **原文**: [arXiv:2612.15301](https://arxiv.org/abs/2612.15301) · [PDF](https://arxiv.org/pdf/2612.15301) | **版本**: v1，提交于 2026-12-09 | **作者**: Haolang Zhao, Yunbo Long, Alexandra Brintrup | **主题标签**: Other 其他

**中文摘要：** 大语言模型（LLM）开发者数据供应链的结构此前未被分析，限制了对LLM供应链关键依赖关系的理解。本文从多个公开来源重建商业供应网络，以评估共享依赖带来的风险并追踪跨境采购模式。在框架中，研究代理从开发者和供应商两端主动追踪供应关系，由对341篇文献的系统性范围综述导出的实体和关系本体引导。随后对检索到的证据应用基于本体的抽取、层级归因、实体消解和独立来源验证，识别出1386个节点之间的1950条类型化供应关系。这些交易产出了数据、标注劳动力和模型主要流向的首个全网络图谱。网络分析显示，OpenAI、Google和Anthropic等领先开发者共享直接数据和劳动力供应商的程度超过基于双方交易伙伴数量的预期。共享供应商的有缺陷输入可能影响多个LLM，污染也可能通过模型复用向下游传播。无地理标签的社区检测揭示出按国家划分的聚类，两大社区分别以美国和中国企业为中心。中国大陆更多使用国内劳动力和内部或股权关联采购，而美国开发者更依赖独立供应商和海外劳动力。主要社区中美中企业直接联系稀疏：美国企业主要向中国买家提供模型访问，中国企业主要向美国买家提供数据或标注。该网络为监管者提供了设定优先级和选择监督方法的工具。

**原文摘要（英文）：** The structure of data supply chains for large language model (LLM) developers has not been analysed, limiting our understanding of critical dependencies in LLM supply chains. We reconstructed the commercial supply network from multiple public sources to assess risks from shared dependence and trace cross-border sourcing patterns. In our framework, research agents actively traced supply ties from both developers and suppliers, guided by an initial ontology of entities and relationships derived from a systematic scoping review of 341 works. We then applied ontology-based extraction, hierarchical attribution, entity resolution and independent source verification to the retrieved evidence, identifying 1,950 typed supply relationships among 1,386 nodes. These transactions yielded the first network-wide map of the main flows of data, annotation labour and models. Network analysis showed that leading developers, including OpenAI, Google and Anthropic, shared direct data and labour suppliers more extensively than expected given the number of trading partners on each side. Faulty inputs at a shared supplier could thus affect several LLMs, and contamination could spread downstream via model reuse. Community detection without geographic labels revealed clusters along national lines, the two largest centred on US and Chinese firms. Domestic labour and in-house or equity-linked sourcing were more common in mainland China, while US developers relied more on independent suppliers and overseas labour. Among the main communities, direct ties between US and Chinese firms were sparse. US firms mainly provided model access to Chinese buyers, while Chinese firms mainly supplied data or annotation to US buyers. The network not only offers a system-wide view of commercial data supply, its shared risks and geopolitical structure but also gives regulators a tool to set priorities and choose oversight methods.

<a id="paper-12"></a>

### 12. 每个基学习器应拥有独特特征：面向音频儿童发育健康筛查的可解释堆叠泛化 / Each Base Learner Should Have Unique Features: Interpretable Stacked Generalization in Audio-based Developmental Health Screening

> **原文**: [arXiv:2612.15285](https://arxiv.org/abs/2612.15285) · [PDF](https://arxiv.org/pdf/2612.15285) | **版本**: v1，提交于 2026-12-09 | **作者**: Paulo Mario P. Medina, Lanz Railey Fermin, James Patrick Verdan, Jose Marie Antonio Miñoza, Sebastian C. Ibañez, Erika Fille T. Legara | **主题标签**: Other 其他 | **场景标签**: 代码开发、企业自动化

**中文摘要：** 学习障碍和沟通障碍分别影响全球约5%和8-9%的儿童，但由于发育及相关健康专家资源有限，许多儿童未被识别。在菲律宾，公立教育系统中61%的残疾学生缺乏正式诊断，三分之二的教师报告缺乏筛查培训，实际条件也限制了专家部署。为此，作者与专家合作开发了SABAY（面向幼儿的AI辅助筛查系统）：通过专家验证的游戏化应用采集儿童语音，用新颖的可解释堆叠泛化框架分析录音，并通过交互式仪表盘可视化筛查结果以指导专家定向部署。与常规堆叠方法不同，该框架让每个基学习器分别在独特的语音特征组（嗓音、韵律、发音和梅尔频率倒谱系数MFCC）上训练，在保持预测性能的同时提升可解释性。在81名儿童（45名学习障碍或困难、46名沟通障碍或困难）数据集上的五折分组分层交叉验证中，SABAY对学习障碍的平均召回为0.85（F1=0.83），对沟通障碍为0.97（F1=0.82）。5名测试管理员的李克特量表调查补充了定量结果，他们在最终目标一致性、成就感、操作便捷性和时间效率上对该工具的评分显著高于现有筛查工具（p值分别为0.0625、0.0625、0.0938、0.0938）。

**原文摘要（英文）：** Learning and communication disorders affect approximately 5% and 8-9% of children worldwide, respectively, yet many remain unidentified due to limited access to developmental and allied health specialists. In the Philippines, 61% of students with disabilities in the public education system lack formal diagnoses, two out of three teachers report insufficient training to screen students, and practical constraints limit specialist deployment. To address these challenges, in partnership with specialists, we co-developed SABAY (Screening using AI-Based Assistance for Young Children), an end-to-end AI-assisted screening system that collects children's speech through a specialist-validated gamified application, analyzes recordings using a novel interpretable stacked generalization framework, and visualizes screening results through an interactive dashboard for targeted specialist deployment. Unlike conventional stacking approaches, the proposed framework trains each base learner on a distinct speech feature group (vocal, prosody, articulation, and Mel-frequency cepstral coefficient (MFCC)), improving interpretability while maintaining predictive performance. Evaluated using a five-fold group stratified cross-validation on a dataset of 81 children (45 with learning disorders or difficulties and 46 with communication disorders or difficulties), SABAY achieved mean recalls of $0.85$ (F1 = $0.83$) for learning disorders and $0.97$ (F1 = $0.82$) for communication disorders. These quantitative results are complemented by a Likert-scale survey of 5 test administrators who rated the AI-assisted screening tool significantly higher on end goal alignment ($p=0.0625$), sense of fulfillment ($p=0.0625$), ease of administration ($p=0.0938$), and time-efficiency ($p=0.0938$) than existing screening tools.

<a id="paper-13"></a>

### 13. 协作基准：工具容易，人很难 / Cooperation Bench: Tools Are Easy, People Are Hard

> **原文**: [arXiv:2612.15271](https://arxiv.org/abs/2612.15271) · [PDF](https://arxiv.org/pdf/2612.15271) | **版本**: v1，提交于 2026-12-09 | **作者**: Razvan-Gabriel Dumitru, Tu Trinh, Edgar Arakelyan, Kelvin Luu, Rohit Agarwal, Andrew Liu, Isaac Ng, Mateusz Cikowski, Revan Aleti, Renxiong Wang, Nikhil Thakur, Kai Hackney, Alexander Schwartzman, Judah Engel, Christina Ba, Minglai Yang, Christopher Wang, Chen Yang, Guangze Luo, Soham Dinesh Tiwari, Vaibhav Shah, Pablo Paniagua, Tejas Polakam, Mark Kejian Shi, Sunjie Hou, Mohamed Elfeki, Andrew Park, Yuan Xue, Daniel Yue Zhang | **主题标签**: Other 其他

**中文摘要：** 代理可以每次工具调用都正确却仍然失败。大语言模型（LLM）代理开始承担企业办公工作，如读邮件、更新记录和起草文档，但现有基准大多只考核代理能否使用工具。这类工作需要与他人协作，而这才是难点：询问知情的同事、等待决策者、告知受影响的人。本文提出Cooperation Bench，在员工请假并留下一个请求的任务场景下考核这三方面能力。代理接管员工账户，须与几分钟才回复、掌握只有询问才能获得的信息的在职同事合作完成任务。职场并非静止：时钟以真实速度运行，代理工作期间新消息不断到来。Cooperation Bench包含75个任务（25个公开、50个私有），设定在一家模拟物业管理公司，含11个办公服务和287个工具。任务工作量大，中位数为217次工具调用，通过的运行中最多达2449次，最长运行达5557次。作者对12家提供商的22个模型每任务评估三次，最佳模型仅可靠解决38.7%的任务。模型以三种方式失败：不询问、不等待、不告知。在75个任务中的69个里，不询问是最常见的问题。两个领先模型得分相近但失败方式不同：Claude Fable 5.2多为不询问，GPT-6.2 Astra多为不告知。25个公开任务已在Hugging Face发布。

**原文摘要（英文）：** An agent can get every tool call right and still fail the job. Large language model (LLM) agents are starting to take on office work for enterprises, such as reading mail, updating records, and drafting documents, yet existing benchmarks mostly grade whether an agent can handle its tools. This work is done with other people, and that is the hard part: asking the colleague who knows, waiting for the one who decides, and telling those who are affected. We introduce Cooperation Bench, a benchmark that grades these three things in tasks where an employee is away and leaves one request behind. The agent takes over the employee's accounts and has to finish the job with live colleagues who take a few minutes to reply and hold information the agent can learn only by asking. The workplace does not stand still, as the clock runs at real speed and new messages arrive while the agent works. Cooperation Bench has 75 tasks, 25 public and 50 private, set in one simulated property-management company with 11 office services and 287 tools. The work is long, with a median of 217 tool calls and up to 2,449 in runs that pass, and 5,557 in the longest run of all. We evaluate twenty-two models from twelve providers over three runs per task, and the best model solves only 38.7% of the tasks reliably. Models fail in three ways: they do not ask, they do not wait, and they do not tell. In 69 of the 75 tasks, not asking is the most common of the three. The two leading models score almost the same and fail differently, with Claude Fable 5.2 mostly not asking and GPT-6.2 Astra mostly not telling. We release the 25 public tasks on Hugging Face at https://huggingface.co/datasets/ScaleAI/cooperation-bench.

<a id="paper-14"></a>

### 14. HarnessWorld：学习前瞻以实现代理框架的高效递归自我改进 / HarnessWorld: Learning to Look Ahead for Efficient Recursive Self-Improvement of Agent Harnesses

> **原文**: [arXiv:2612.15249](https://arxiv.org/abs/2612.15249) · [PDF](https://arxiv.org/pdf/2612.15249) | **版本**: v1，提交于 2026-12-09 | **作者**: Jiakang Yu, Yun Chen, Jian Yang, Pinyan Lu, Guanhua Chen | **主题标签**: Evolution 自我进化、Engineering 工程架构

**中文摘要：** 递归自我改进使代理能够通过修改支配其行为方式的软件来自动化部分框架设计。在多个任务上测试候选修改需要反复调用模型和与环境交互。世界模型可以通过在执行前预测修改效果来降低成本。但单步评分可能低估那些能带来后续收益的修改，且固定模型会随状态和修改分布偏移而降低准确性。本文提出HarnessWorld，将框架建模为状态转换，并联合预测代理行为和任务性能。在多步前瞻中，HarnessWorld从预测的后继状态提出后续修改，并按预测任务分数的加权平均对路径排序。它只对得分最高路径的第一个修改在真实任务上评估，并利用被接受和被拒绝修改的观测转换在线更新世界模型。与穷举评估相比，HarnessWorld在AppWorld上取得更高的总体任务目标完成度，在ScienceWorld上取得更高的总体最终均分，将两个基准上的评分任务执行减少超过60%，端到端GPU时长在AppWorld上降低44.2%，在ScienceWorld上降低42.9%。

**原文摘要（英文）：** Recursive self-improvement allows agents to automate part of harness design by revising the software that governs how they act. Testing candidate edits across tasks requires repeated model calls and environment interactions. A world model could reduce this cost by predicting edit effects before execution. Yet one-step scores can undervalue edits that enable later gains, and a fixed model may lose accuracy as state and edit distributions shift. We introduce HarnessWorld, which models harness edits as state transitions and jointly predicts agent behavior and task performance. During multi-step lookahead, HarnessWorld proposes follow-up edits from predicted successor states and ranks paths by a weighted average of predicted task scores. It evaluates only the first edit of the highest-scoring path on real tasks and updates its World Model online using observed transitions from accepted and rejected edits. Compared with exhaustive evaluation, HarnessWorld achieves higher overall Task Goal Completion on AppWorld and a higher overall Mean Final Score on ScienceWorld. It reduces scored task executions by over 60% on each benchmark and end-to-end GPU hours by 44.2% on AppWorld and 42.9% on ScienceWorld.

<a id="paper-15"></a>

### 15. CCVABench：在标准作业程序下评估电信客服中心的虚拟代理 / CCVABench: Evaluating Virtual Agents in Telecom Contact Centers under Standard Operating Procedures

> **原文**: [arXiv:2612.15236](https://arxiv.org/abs/2612.15236) · [PDF](https://arxiv.org/pdf/2612.15236) | **版本**: v1，提交于 2026-12-09 | **作者**: Zhijian Chen, Rui Huang, Antonio De Domenico, Jingxuan Li, Mohamed Sana, Xudong He, Judith Zhang, Fengkai Liu, Nicola Piovesan, Weiguo Tan, Xiaoqian Chai, Zhimeng Zhong | **主题标签**: Evaluation 评估基准

**中文摘要：** 客服中心连接着组织与其客户，引入LLM驱动的虚拟代理具有巨大商业潜力。然而客服本质上是复杂的多目标任务：虚拟代理不仅要解决客户请求，还须遵守既定的标准作业程序（SOP）。现有基准主要关注任务完成，很大程度上忽视了程序合规这一关键方面。为弥补该空白，本文提出CCVABench，用于同时衡量电信客服中心中任务完成度和SOP合规性。每个基准任务结合以有向图表示的一个或多个SOP、案例特定的模拟客户、确定性工具、期望的工具调用及对话子目标。CCVABench依据离散的工具调用要求和连续的对话子目标要求评估代理交互轨迹，从而评估任务完成度和客服SOP遵守情况。实验结果揭示了虚拟代理在合规上的显著挑战，并识别出代理的不同局限。SOP（以技能形式）和任务已开源。

**原文摘要（英文）：** Contact centers play a role in connecting organizations with their customers and the introduction of LLM-driven Virtual Agents offers substantial commercial potential. However, customer service is fundamentally a complex multi-objective task: Virtual Agents must not only resolve customer requests but also adhere to established Standard Operating Procedures (SOPs). Existing benchmarks primarily focus on task completion, largely overlooking this crucial aspect of procedural compliance. To address this gap, we introduce CCVABench, a benchmark for measuring both task completion and SOP compliance in telecom contact centers. Each benchmark task combines one or more SOPs represented as directed graphs, a case-specific simulated customer, deterministic tools, expected tool-calls and conversational sub-goals. CCVABench evaluates agent interaction trajectory against discrete Tool-Call Requirements and continuous conversational Sub-Goal Requirements, enabling assessment of both task completion and adherence to customer service SOPs. The result of the experiment reveals significant compliance challenge for Virtual Agents and identifies different limitations of the agent. SOPs (in form of skills) and tasks are open-sourced.

<a id="paper-16"></a>

### 16. 超越权重的搜索代理再思考：通过递归自我改进演化框架 / Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement

> **原文**: [arXiv:2612.15230](https://arxiv.org/abs/2612.15230) · [PDF](https://arxiv.org/pdf/2612.15230) | **版本**: v1，提交于 2026-12-09 | **作者**: Xikai Liu, Chunyang Li, Yingxin Li, Kaiyu Jiang, Bin Wen, Tingting Gao | **主题标签**: Evolution 自我进化、Engineering 工程架构 | **场景标签**: 信息检索与问答

**中文摘要：** 搜索代理的开放网络能力不仅取决于模型权重，还取决于其框架，这推动了测试时框架递归自我改进（Harness RSI）。但将现有方法应用于开放网络搜索在验证、归因和编辑方面存在挑战：静默的检索失败和带噪声的裁判分数破坏验证，无因果排序的耦合层级使失败归因复杂，冗长嘈杂的执行轨迹使修改效果难以预测。本文提出SearchEvo，包含两部分：（1）七层分解，将三个锁定的评估层（沙盒、零缓存网关和裁判）与四个按因果排序的可演化执行层（检索工具、证据记忆、循环控制和研究规划）分离；（2）限于练习任务的演化循环，基于独立于裁判的执行信号自底向上诊断，应用账本引导的单层修改，并通过三态接受门过滤候选。作者在DRACO、ResearchRubrics、BrowseComp和WideSearch上使用冻结的DeepSeek-V4.1-Flash-1017、Qwen3.8-27B和Qwen3.5-9B骨干评估SearchEvo。它在各模型规模上优于六个外部框架，DRACO分数比最强外部基线最多提升10.1分，工具调用最多减少6.9倍，端到端成本最多降低57%。在无上限演化下，DeepSeek-V4.1-Flash-1017在ResearchRubrics上达到82.4，在完整BrowseComp基准上达到88.3%准确率。这些增益也可泛化到未见任务：仅在DRACO练习集上演化的框架不变迁移到ResearchRubrics，获得最多15.9分的零样本提升。

**原文摘要（英文）：** A search agent's open-web capabilities depend not only on model weights but also on its harness, motivating test-time Harness Recursive Self-Improvement (Harness RSI). However, applying existing methods to open-web search presents challenges in verification, attribution, and editing: silent retrieval failures and noisy judge scores undermine verification, coupled layers without a causal ordering complicate failure attribution, and long, noisy execution trajectories make edit effects difficult to predict. We introduce SearchEvo, comprising two components: (1) a seven-layer decomposition that separates three Locked Evaluation Layers (sandbox, zero-cache gateway, and judge) from four causally ordered Evolvable Execution Layers (retrieval tools, evidence memory, loop control, and research planning); and (2) an evolution loop restricted to practice tasks that performs bottom-up diagnosis from judge-independent execution signals, applies ledger-guided single-layer edits, and filters candidates via a three-state acceptance gate. We evaluate SearchEvo on DRACO, ResearchRubrics, BrowseComp, and WideSearch using frozen DeepSeek-V4.1-Flash-1017, Qwen3.8-27B, and Qwen3.5-9B backbones. SearchEvo outperforms six external harnesses across model scales, improving DRACO scores by up to 10.1 points over the strongest external baseline, reducing tool calls by a factor of up to 6.9, and lowering end-to-end cost by up to 57%. Under uncapped evolution, DeepSeek-V4.1-Flash-1017 reaches 82.4 on ResearchRubrics and 88.3% accuracy on the full BrowseComp benchmark. These gains also generalize to unseen tasks. Harnesses evolved solely on the DRACO practice set transfer unchanged to ResearchRubrics, yielding zero-shot gains of up to 15.9 points.

<a id="paper-17"></a>

### 17. ManiDF：面向不规则多变量时间序列预测的流形失真场 / ManiDF: A Manifold Distortion Field for Irregular Multivariate Time Series Forecasting

> **原文**: [arXiv:2612.15218](https://arxiv.org/abs/2612.15218) · [PDF](https://arxiv.org/pdf/2612.15218) | **版本**: v1，提交于 2026-12-09 | **作者**: Weijie Zhu, Bin Xu, Zezhi Shao, Chengqing Yu, Yongjun Xu, Fei Wang | **主题标签**: Other 其他

**中文摘要：** 不规则多变量时间序列（IMTS）预测因大量缺失值导致的不规则缺失模式而极具挑战性。这种不规则性破坏了流形轨迹的时间均匀性并扭曲其底层几何结构，本文将其正式定义为序列级流形失真。现有方法主要依赖时间表示构建（TRC），包括直接插值和对齐策略，将不规则观测强行映射到统一网格上，但理论分析证明在大采样间隔下，有限步骤的TRC无法保持语义一致性。为此，本文提出ManiDF（流形失真场），将范式从隐式掩蔽转向显式的失真感知恢复。ManiDF在两个互补粒度上估计几何扰动：步骤级失真（衡量全局切片完整性）和变量级失真（刻画局部通道可靠性），并设计失真感知机制，将步骤级失真注入时间嵌入以引导流形恢复，利用变量级失真对变量聚合加权以抑制不可靠观测。在真实基准数据集上的大量实验表明，ManiDF显著优于最先进基线，验证了其在高度失真数据中恢复内在语义的有效性。

**原文摘要（英文）：** Irregular Multivariate Time Series (IMTS) forecasting is critical yet challenging due to irregular missing patterns induced by extensive missing values. Such irregularity breaks the temporal uniformity of the manifold trajectory and distorts its underlying geometry, a phenomenon we formally define as Series-Level Manifold Distortion. Existing approaches predominantly rely on Temporal Representation Construction (TRC), including direct interpolation and alignment-based strategies, to force irregular observations onto a unified grid. However, our theoretical analysis proves that under large sampling gaps, finite-step TRC cannot preserve semantic consistency. To address this, we propose ManiDF (Manifold Distortion Field), a novel framework that shifts the paradigm from implicit masking to explicit distortion-aware restoration. Specifically, ManiDF estimates geometric disruption at two complementary granularities: Step-level Distortion (measuring global slice integrity) and Variable-level Distortion (capturing local channel reliability). We then design a distortion-aware mechanism that injects step-level distortion into temporal embeddings to guide manifold restoration and utilizes variable-level distortion to weight the aggregation across variables, thereby suppressing unreliable observations. Extensive experiments on real-world benchmarks demonstrate that ManiDF significantly outperforms state-of-the-art baselines, validating its effectiveness in recovering intrinsic semantics from highly distorted data. Our code is available at https://github.com/ICT-Weijie/ManiDF

<a id="paper-18"></a>

### 18. 面向发育中大脑纵向配准的时空变化��物力学先验 / Spatially and Temporally Varying Biomechanical Priors for Longitudinal Registration of the Developing Brain

> **原文**: [arXiv:2612.15162](https://arxiv.org/abs/2612.15162) · [PDF](https://arxiv.org/pdf/2612.15162) | **版本**: v1，提交于 2026-12-09 | **作者**: Nashira Baena, Saga N. B. Masui, Irina Grigorescu, Renato Besenczi, Alena Uus, Vanessa Kyriakopoulou, J-Donald Tournier, Emma Claire Robinson | **主题标签**: Other 其他

**中文摘要：** 皮层形状变化是许多神经发育障碍的标志性特征，但由于每个大脑折叠方式不同，其检测依然困难。因此，规范发育应相对于个体初始几何来定义，纵向变化比与人群平均值的横断比较提供更敏感的生物标志物。然而，测量这种生长需要克服标准图像配准框架无法处理早期大脑快速复杂形变的局限。本文提出一个按周建模发育的循环配准网络，由时空自适应的生物力学生长先验正则化，将每个受试者测得的区域生长分布到各周步骤中。皮层表面在训练期间约束切向生长，但推理时无需提供。在186个纵向MRI上评估，该方法生成生物力学上合理的变换，皮层表面面积误差为7.7%，低于最强基线（27.7%）的三分之一，同时分割重叠Dice提升超过6个点（78.8对72.3）。

**原文摘要（英文）：** Alterations in cortical shape are a hallmark of many neurodevelopmental disorders, yet they remain difficult to detect because every brain folds differently. This means that ''normative'' development should be defined relative to each individual's starting geometry, and that longitudinal change provides more sensitive biomarkers than cross-sectional comparison to a population average. Measuring this growth, however, requires overcoming the limitations of standard image registration frameworks, which fail to handle the rapid, complex deformations of early brain expansion. Here, we propose a recurrent registration network that models development week by week, regularised by a spatiotemporally adaptive biomechanical growth prior, in which each subject's measured regional growth is distributed across weekly steps. Cortical surfaces further constrain tangential growth during training but are not required at inference. Evaluated on 186 longitudinal MRI, our approach yields biomechanically realistic transformations that reproduce cortical surface expansion with less than a third of the error of the strongest baseline (surface-area error 7.7% vs. 27.7%), while improving segmentation overlap by more than 6 Dice points (78.8 vs. 72.3).

<a id="paper-19"></a>

### 19. 合作协同进化中的公平性：所有权、顺序与份额 / Fairness in Cooperative Coevolution: Ownership, Order, and Share

> **原文**: [arXiv:2612.15159](https://arxiv.org/abs/2612.15159) · [PDF](https://arxiv.org/pdf/2612.15159) | **版本**: v1，提交于 2026-12-09 | **作者**: Shengchang Li, Hao Dai, Peilan Xu | **主题标签**: Other 其他

**中文摘要：** 许多复杂优化问题可分解为耦合子问题，合作协同进化（CC）通过分解与资源分配利用这一结构。基于贡献的CC偏向近期收益高的子问题，但近期收益可能低估延迟价值，而延迟价值可能在可观测之前消失。本文将CC中的公平性视为机会保护原则，包含所有权、顺序和份额三个维度。在基于块级单比特局部搜索与中性接受的构造性伪布尔函数族上，研究表明：关键共享变量的自我所有权会产生与调度器无关的锁定风险；拓扑上的受害者优先排序在所述防御与完成条件下保护非循环交叉所有权；对于标准末批估计器和所分析的更广泛得分支配类，贡献贪婪调度需要2^Ω(n^{2/5})次评估，而最小服务调度器以高概率在Θ(n ln n)次评估内达到最优。控制实验与预测机制相符。在186个公开的最大权独立集实例上，顺序感知组合调度器将中位目标值较全预算贡献贪婪提升1.14%。基于大语言模型的多智能体系统案例研究进一步表明，最小服务保护优于近期收益分配。

**原文摘要（英文）：** Many complex optimization problems decompose into coupled subproblems, and cooperative coevolution (CC) exploits this structure through decomposition and resource allocation. Contribution-based CC favors subproblems with high recent gains, although recent gain may underestimate delayed value that can disappear before it becomes observable. We use fairness in CC as an opportunity-protection principle with three dimensions: ownership, order, and share. On a constructed pseudo-Boolean family under blockwise single-bit local search with neutral acceptance, we show that self-ownership of a critical shared variable creates a scheduler-independent lock-in risk; topological victim-first sequencing protects acyclic cross-ownership under the stated defense and completion conditions; and, for the standard last-batch estimator and the broader score-dominance class analyzed, contribution-greedy scheduling requires $2^{Ω(n^{2/5})}$ evaluations, whereas a minimum-service scheduler reaches the optimum in $Θ(n\ln n)$ evaluations with high probability using an asymptotically vanishing protected share. Controlled experiments match the predicted mechanisms. On 186 public maximum-weight independent set instances, an order-aware portfolio scheduler improves the median objective by 1.14% over full-budget contribution-greedy. A case study on a large language model (LLM)-based multi-agent system further shows that minimum-service protection improves held-out performance over recent-gain allocation.

<a id="paper-20"></a>

### 20. Atlas-Patent：面向专利实务的高保真搜索智能体研发 / Atlas-Patent: Developing a High-Fidelity Search Agent for Patent Practice

> **原文**: [arXiv:2612.15137](https://arxiv.org/abs/2612.15137) · [PDF](https://arxiv.org/pdf/2612.15137) | **版本**: v1，提交于 2026-12-09 | **作者**: Inhyuk Cho, Ji Yong Cho, Sungik Choi, Jaeyeon Kihm, Geon-Hyeong Kim, Jaeyoung Kim, Jihyuk Kim, Juyeon Kim, Yu Jin Kim, Moontae Lee, Joongbo Shin, June Yong Yang, Kanghoon Yoon, Daeseong Kim, Jimin Park, Kyungjae Yoo | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 本文介绍Atlas-Patent，一个已开发并部署的高保真智能体搜索系统，用于支持专利实务中复杂的约束驱动搜索。此处的保真度超越传统检索精度，指对用户指定约束的忠实遵循、基于原始文本的判断以及可验证的支撑证据。本文追溯了从为期12周的专利律师研究、领域专属技术定制、受控评估，到封闭测试阶段真实世界验证的完���开发历程，阐述了专家识别的需求如何指导系统设计，以及技术性能如何对照既有基线进行评估。最后，通过实际使用和专利从业者的反馈考察了该智能体的实用价值。

**原文摘要（英文）：** We introduce Atlas-Patent, a high-fidelity agentic search system that we developed and deployed to support complex, constraint-driven searches in patent practice. Here, fidelity goes beyond conventional retrieval precision: it refers to faithful adherence to user-specified constraints, judgments grounded in the original source text, and verifiable supporting evidence. In this report, we trace the development journey from a 12-week patent attorney study to domain-specific technical tailoring, controlled evaluation, and real-world validation through a closed beta. We demonstrate how expert-identified requirements informed system design and how technical performance was evaluated against established baselines. Finally, we examine the agent's practical utility through real-world use and feedback from patent practitioners.

<a id="paper-21"></a>

### 21. 基于异构图强化学习的多层级等价平行试卷生成 / Multi-level Equivalent Parallel Exam Papers Generation via Heterogeneous Graph-based Reinforcement Learning

> **原文**: [arXiv:2612.15129](https://arxiv.org/abs/2612.15129) · [PDF](https://arxiv.org/pdf/2612.15129) | **版本**: v1，提交于 2026-12-09 | **作者**: Zhizezhang Gao, Jiaqi Liu, Kaixuan Li, Mohammed Saqr, Xia Sun, Jun Feng | **主题标签**: Other 其他

**中文摘要：** 平行试卷生成（PPG）旨在自动生成多套内容不同但测评质量等价的试卷，是智慧教育中日益重要的任务。现有方法多依赖元启发式优化或深度知识追踪，但将学生、题目和知识视为孤立组件，忽略了丰富的层间与层内交互，因此难以保证生成试卷的多层级等价性。为此，本文提出基于异构图强化学习的框架GRL-EPG，统一学生-题目-知识建模与多目标试卷生成（EPG）。具体而言，利用学生-题目交互、题目-知识映射和知识文本构建异构图；多层图注意力网络聚合跨层信息；强化学习智能体在生成试卷时联合优化难度、效度、合理性和区分度四个目标。在此框架上设计了通过自然的知识关联子集替换题目的PPG算法，增强试卷间的结构平行性。在信度基础上引入知识分布熵、知识频率商和连通分量熵三个新指标，从群体、个体、知识和题目四个层级评估等价性。在三个真实数据集上的大量实验表明，GRL-EPG实现了最先进的性能并保持强多层级等价性，分析进一步揭示了模型如何平衡可能冲突的考试目标。

**原文摘要（英文）：** Parallel paper generation (PPG) aims to automatically produce multiple exam papers that are distinct in content yet equivalent in assessment quality, a task increasingly important in smart education. Existing methods largely rely on metaheuristic optimization or deep knowledge tracing, but they treat students, questions, and knowledge as isolated components and overlook rich inter- and intra-layer interactions. As a result, they struggle to guarantee multi-level equivalence across generated papers. To address this, we propose GRL-EPG, a heterogeneous graph-based reinforcement learning framework that unifies student-question-knowledge modeling and multi-objective exam paper generation (EPG). Specifically, we construct a heterogeneous graph using student-question interactions, question-knowledge mappings, and knowledge texts. A multi-layer graph attention network aggregates cross-layer information, and a reinforcement learning agent jointly optimizes four key objectives when generating exam papers: difficulty, validity, rationality, and discrimination. Building on this framework, we design a PPG algorithm that replaces questions via natural knowledge-linked subsets, enhancing structural parallelism across exam papers. With introduction of reliability, we propose other three new indicators: knowledge distribution entropy, knowledge frequency quotient, and connected components entropy, to provide a comprehensive evaluation framework which assesses equivalence across four levels: group, individual, knowledge, and problem. Extensive experiments on three real-world datasets demonstrate that GRL-EPG achieves state-of-the-art performance while maintaining strong multi-level equivalence. Analysis further reveals how the model balances trade-offs among potentially conflicting exam objectives. Our code and datasets are available at https://github.com/Gzzz2022/GRL-EPG

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/10 17:30:08（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. 自主研究与发现之科学（一） / On the science of autonomous research and discovery I [arXiv:2612.15488](https://arxiv.org/abs/2612.15488)
2. CLEER-Text：基于剪枝代理模型估算闭源模型推理能耗的实证框架 / CLEER-Text: An Empirical Framework for Estimating Closed-Model Inference Energy from Pruned Proxies [arXiv:2612.15475](https://arxiv.org/abs/2612.15475)
3. 证明还是作弊？作弊会传染，智能则不然 / Proof or Hack? Hacks are Contagious, Intelligence is Less So [arXiv:2612.15466](https://arxiv.org/abs/2612.15466)
4. SwitchXL-Think：任意选择思维语言——LLM可切换推理语言的冷启动方案 / SwitchXL-Think - Pick Any Language of Thought: A Cold-Start Recipe for Switchable Reasoning Languages in LLMs [arXiv:2612.15396](https://arxiv.org/abs/2612.15396)
5. 编码智能体可在模型权重中隐藏并恢复事实 / Coding Agents Can Hide and Restore Facts in Model Weights [arXiv:2612.15395](https://arxiv.org/abs/2612.15395)
6. cognition：可信自主智能体的神经符号基础 / cognition: Neurosymbolic Foundation for Trustworthy Autonomous Agents [arXiv:2612.15388](https://arxiv.org/abs/2612.15388)
7. CATCH：面向长程智能体的轨迹上下文处理反事实评估 / CATCH: Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents [arXiv:2612.15367](https://arxiv.org/abs/2612.15367)
8. EvoHint：通过可学习提示生成器演化智能体框架 / EvoHint: Evolving Agent Harnesses through a Learnable Hint Generator [arXiv:2612.15347](https://arxiv.org/abs/2612.15347)
9. LLM数据代理中的多重性遗忘与多重性瘫痪 / Multiplicity Amnesia and Paralysis in LLM Data Agents [arXiv:2612.15333](https://arxiv.org/abs/2612.15333)
10. WorldScape 3.0：面向开放式交互的现实锚定智能体世界模型 / WorldScape 3.0: Reality-Grounded Agentic World Models for Open-Ended Interaction [arXiv:2612.15307](https://arxiv.org/abs/2612.15307)
11. 共同的根源，国家的分野：大语言模型商业数据供应网络图谱 / Shared roots, national divides: Mapping the commercial data supply network for large language models [arXiv:2612.15301](https://arxiv.org/abs/2612.15301)
12. 每个基学习器应拥有独特特征：面向音频儿童发育健康筛查的可解释堆叠泛化 / Each Base Learner Should Have Unique Features: Interpretable Stacked Generalization in Audio-based Developmental Health Screening [arXiv:2612.15285](https://arxiv.org/abs/2612.15285)
13. 协作基准：工具容易，人很难 / Cooperation Bench: Tools Are Easy, People Are Hard [arXiv:2612.15271](https://arxiv.org/abs/2612.15271)
14. HarnessWorld：学习前瞻以实现代理框架的高效递归自我改进 / HarnessWorld: Learning to Look Ahead for Efficient Recursive Self-Improvement of Agent Harnesses [arXiv:2612.15249](https://arxiv.org/abs/2612.15249)
15. CCVABench：在标准作业程序下评估电信客服中心的虚拟代理 / CCVABench: Evaluating Virtual Agents in Telecom Contact Centers under Standard Operating Procedures [arXiv:2612.15236](https://arxiv.org/abs/2612.15236)
16. 超越权重的搜索代理再思考：通过递归自我改进演化框架 / Rethinking Search Agents Beyond Weights: Harness Evolution via Recursive Self-Improvement [arXiv:2612.15230](https://arxiv.org/abs/2612.15230)
17. ManiDF：面向不规则多变量时间序列预测的流形失真场 / ManiDF: A Manifold Distortion Field for Irregular Multivariate Time Series Forecasting [arXiv:2612.15218](https://arxiv.org/abs/2612.15218)
18. 面向发育中大脑纵向配准的时空变化��物力学先验 / Spatially and Temporally Varying Biomechanical Priors for Longitudinal Registration of the Developing Brain [arXiv:2612.15162](https://arxiv.org/abs/2612.15162)
19. 合作协同进化中的公平性：所有权、顺序与份额 / Fairness in Cooperative Coevolution: Ownership, Order, and Share [arXiv:2612.15159](https://arxiv.org/abs/2612.15159)
20. Atlas-Patent：面向专利实务的高保真搜索智能体研发 / Atlas-Patent: Developing a High-Fidelity Search Agent for Patent Practice [arXiv:2612.15137](https://arxiv.org/abs/2612.15137)
21. 基于异构图强化学习的多层级等价平行试卷生成 / Multi-level Equivalent Parallel Exam Papers Generation via Heterogeneous Graph-based Reinforcement Learning [arXiv:2612.15129](https://arxiv.org/abs/2612.15129)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
