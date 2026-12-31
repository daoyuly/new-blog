---
title: "19 篇 Agent 相关候选论文速览（2026-12-31）"
description: "2026-12-31 从 arXiv cs.AI 当日列表初筛 19 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-31 17:30:00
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

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 19 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（10 篇，标签可重叠）、Evaluation 评估基准（4 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [Evaluating Compression Techniques for 3D Gaussian Splatting-based Immersive Scene Streaming over 5G/B5G Networks](#paper-1) — Evaluation 评估基准
2. [Understanding Hidden-State Structure for Latent Communication in Multi-Agent LLMs](#paper-2) — Multi-Agent 多智能体
3. [Return to the Rules: Black-Box LLMs Synthesizing Self-Evolving White-Box Decision Strategies on AI-Esport Bench](#paper-3) — Evolution 自我进化
4. [Recalibrated Routing for LLM Judges: Optimizing Classification Metrics On A Budget](#paper-4) — Engineering 工程架构
5. [Large Language Models as Short-Answer Markers: Reference Answers, Rater Bias and the Human Agreement Ceiling on Public Benchmarks](#paper-5) — Evaluation 评估基准
6. [Hierarchical Sorting under Parameter Uncertainty: An ELECTRE TRI-B and Stochastic Acceptability Analysis of the Freedom and Prosperity Indexes](#paper-6) — Other 其他
7. [Pretraining and Fine-Tuning Behaviour Language Models for Goal-Conditioned Control](#paper-7) — Other 其他
8. [ProtoGuard: Safe and Token-Efficient LLM Agent Interaction Through Formal Protocols](#paper-8) — Other 其他
9. [AI Agents Replacing Human Players: Application in Game Balancing](#paper-9) — Other 其他
10. [SinhalaSafe: A Human-Verified Benchmark of Language Model Safety in Formal and Romanized Sinhala](#paper-10) — Safety 安全对齐、Evaluation 评估基准
11. [EviMap: Measured Evidence as Memory for Self-Improving LLM Agent Harnesses](#paper-11) — Memory 记忆系统、Engineering 工程架构
12. [What Must an Agent Remember to Undo Its Work?](#paper-12) — Other 其他
13. [A Collaborative Platform for AI-Based Tourism Intelligence](#paper-13) — Other 其他
14. [Scaling Laws for Evaluation Ambiguity in AI Control](#paper-14) — Evaluation 评估基准
15. [COMB:A Factorized Object-Centric World Model, and What Its Structure Buys a Policy](#paper-15) — Other 其他
16. [TRIAGE: Trustworthy Retrieval-based Interpretability with Abstention for Grounded Explanations in Clinical Decision Support System](#paper-16) — Other 其他
17. [Token Arbitrage: Asymmetric Test-Time Scaling for an Efficient Agentic Serving System](#paper-17) — Memory 记忆系统
18. [Context-Aware LLM Agents as World-to-Game Bridges for Solving Open Games](#paper-18) — Other 其他
19. [Can LLM agents collaborate rationally under a budget?](#paper-19) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 10 |
| Evaluation 评估基准 | 4 |
| Engineering 工程架构 | 2 |
| Memory 记忆系统 | 2 |
| Multi-Agent 多智能体 | 1 |
| Evolution 自我进化 | 1 |
| Safety 安全对齐 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 2 |
| 企业自动化 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. Evaluating Compression Techniques for 3D Gaussian Splatting-based Immersive Scene Streaming over 5G/B5G Networks

> **原文**: [arXiv:2612.49141](https://arxiv.org/abs/2612.49141) · [PDF](https://arxiv.org/pdf/2612.49141) | **版本**: v1，提交于 2026-12-30 | **作者**: Jhojan Asdrubal Orozco Mompotes, Andres Felipe Muñoz Prado, Daniela Andrea Diaz Medina, Carlos Hernan Tobar Arteaga | **主题标签**: Evaluation 评估基准

**原文摘要（英文）：** Immersive 3D scene streaming over fifth-generation and beyond (5G/B5G) networks is expected to support demanding applications such as extended reality, holographic communication,and interactive volumetric visualization.Gaussian-based scene representations, including 3D Gaussian Splatting and its dynamic extensions, provide high visual quality and real-time rendering capabilities, but their deployment over mobile networks remains constrained by large data volumes, reconstruction complexity,and stringent delivery requirements.In this context, compression is essential not only to reduce storage and transmission overhead, but also to enable scalable immersive content delivery under bandwidth and concurrency constraints. This paper presents an end-to-end evaluation of compression-aware delivery strategies for Gaussian-based immersive scene streaming over a free5GC-based 5G/B5G user-plane platform. The evaluation considers application-layer HTTP delivery through the Data Network--UPF--gNB/RAN--UE path and compares compact model-level delivery with expanded sequence delivery, where dynamic scenes are reconstructed as multiple PLY files before transmission.This setup makes it possible to analyze how compression level, delivery format, user-plane forwarding, GTP tunneling, bandwidth availability, and concurrent access affect streaming performance.The results show that delivery format is a dominant factor in end-to-end behavior:compact model-level representations and compressed scene formats reduce transmission overhead, download time, and playback interruptions, whereas expanded reconstructed sequences remain less scalable even under high-bandwidth conditions.These findings demonstrate that efficient immersive scene streaming over 5G/B5G networks requires compression-aware delivery mechanisms that jointly account for representation size, content organization, and user-plane transmission behavior.

<a id="paper-2"></a>

### 2. Understanding Hidden-State Structure for Latent Communication in Multi-Agent LLMs

> **原文**: [arXiv:2612.49102](https://arxiv.org/abs/2612.49102) · [PDF](https://arxiv.org/pdf/2612.49102) | **版本**: v1，提交于 2026-12-30 | **作者**: Weibo Li, Xiyang Hu | **主题标签**: Multi-Agent 多智能体

**原文摘要（英文）：** Latent communication methods for multi-agent LLMs often split hidden states into shared and private components, yet how agents' internal representations differ, how shared context reshapes them, and whether private-labeled features capture agent-specific information remain unclear. We study three same-model agents on GSM8K and MATH. After answering independently, each agent answers again after reading its own prior answer (own history), one shared answer, or all three answers. We compare their final-layer, last-token states by within-question dispersion and by the share of variance outside a shared linear subspace. First, relative to own history, reading all three answers brings states substantially closer and sharply reduces variance outside the shared subspace, largely because agents share more linear directions (with a smaller drop remaining when subspace dimension is held fixed). Second, alignment requires neither longer contexts nor changing answers: one shared answer of similar length aligns states even more strongly, and states still move closer when all final answers already agree. Third, sparse-dictionary features labeled private do not consistently follow these shifts, vary with initialization and threshold, and affect all three agents nearly equally; on synthetic data, even dictionaries that accurately recover ground-truth factors mislabel most of them under an absolute threshold yet label all of them correctly under a relative rule. A private label alone therefore does not show that a feature carries agent-specific information.

<a id="paper-3"></a>

### 3. Return to the Rules: Black-Box LLMs Synthesizing Self-Evolving White-Box Decision Strategies on AI-Esport Bench

> **原文**: [arXiv:2612.49047](https://arxiv.org/abs/2612.49047) · [PDF](https://arxiv.org/pdf/2612.49047) | **版本**: v1，提交于 2026-12-30 | **作者**: Chuyu Ma, Shangzhe Ning, Weiyu Ma, Zikang Li, Xinyu Cui, Jian Zhao | **主题标签**: Evolution 自我进化 | **场景标签**: 决策支持

**原文摘要（英文）：** Deep reinforcement learning produces strong game players that are hard to audit or repair, while hand-written rules are inspectable yet bounded by manual authoring complexity. We study Return to the Rules as an offline decision-optimization paradigm in program space: building on pretrained priors, a coding agent writes, tests, and evolves a standalone rule policy through local practice and log inspection, then freezes the code for real-time play with zero LLM calls. AI-Esport Bench evaluates submitted policies in direct relative competition across seven games in four genres and 124,568 matches, avoiding the ceiling saturation of static benchmarks and pushing evaluation beyond fixed-specification coding tasks such as SWE-bench. GPT-6.3 Astra ranks first in all seven games it entered, with development-stage wins against Hokoff DRL agents and a 353-line Honor of Kings policy executing 600 official matches at zero online API cost. Joint code and action-log audits expose silent zero-exception defects such as 80,640 empty-board finishes and identify four failure modes where valid code still loses: semantic grounding, priority ordering, cross-rule coupling, and evidence-driven iteration. Finally, replaying 16 Battlegrounds policies against a shared reference table (Base-H) reverses 12 of 64 cross-cohort comparisons, including both cohort champions. Together, offline code-space optimization, white-box auditing, and calibrated relative arenas chart an inspectable, non-saturating path for complex decision-making. Policies, prompts, and replays are available at https://zgca-ai-game.cn/

<a id="paper-4"></a>

### 4. Recalibrated Routing for LLM Judges: Optimizing Classification Metrics On A Budget

> **原文**: [arXiv:2612.49041](https://arxiv.org/abs/2612.49041) · [PDF](https://arxiv.org/pdf/2612.49041) | **版本**: v1，提交于 2026-12-30 | **作者**: Viet Vu, Lihua Lei, Zhenyu Zhao, Xiaoman Luo, Sui Huang | **主题标签**: Engineering 工程架构

**原文摘要（英文）：** Routing is important in LLM-as-a-judge research because it combines models with different comparative strengths in a cost-effective manner. In practice, performance of such routers is often measured using interpretable classification metrics such as precision, recall, and F1 score; however, existing methods typically optimize objectives in the form of average proxy quality that need not align with these deployment metrics. In this paper, we develop ReCal-Route, a budget-aware framework that directly optimizes the user-specified classification metric. In particular, we use a quasi-linear representation to formulate routing as a mixed-integer linear program with nuisance parameters. Furthermore, we introduce a post-call recalibration that uses the returned prediction to further improve decisions without additional model calls. For theoretical guarantees, we derive regret bounds in terms of probability and cutoff estimation error. We apply the method to a real-world safety violation detection problem at a tech company and find that ReCal-Route improves upon the competing methods in F1.

<a id="paper-5"></a>

### 5. Large Language Models as Short-Answer Markers: Reference Answers, Rater Bias and the Human Agreement Ceiling on Public Benchmarks

> **原文**: [arXiv:2612.48971](https://arxiv.org/abs/2612.48971) · [PDF](https://arxiv.org/pdf/2612.48971) | **版本**: v1，提交于 2026-12-30 | **作者**: K. M. S. S. Kumarasingha, M. M. S. M. Hansana, W. M. D. M. Wickramasinghe, W. B. S. Sameepa, R. W. M. S. M. Rasingolla, K. M. H. L. Konara, W. P. R. Welihinda, R. M. D. Jayathilake, W. M. C. J. T. Kithulwatta, Kohei Watabe | **主题标签**: Evaluation 评估基准

**原文摘要（英文）：** Short answers have traditionally been marked manually, which is slow and varies between markers. Large language models (LLMs) are increasingly used to automate this task, yet their agreement with human markers is rarely compared with the agreement between human markers, adjusted for trivial answers or examined for systematic rater effects. Six rater configurations of five LLMs (Claude Opus 5.5, GPT-5.6, Gemini 4 at two thinking levels, Kimi K3 and Llama 4 Maverick) marked 935 substantive answers from two public computer-science short-answer datasets, with and without a reference answer. Agreement was estimated with quadratic weighted kappa (QWK) and cluster bootstrap intervals. With a reference answer, QWK was 0.69-0.82 on Mohler and 0.51-0.82 on SAF; five configurations met the 0.70 criterion on Mohler but only two on SAF. The reference answer raised QWK by 0.09-0.31 for three configurations and had no significant effect on the strongest ones. On Mohler, no configuration agreed with either human rater less closely than the other rater did. Four configurations marked 0.42-0.46 marks below the lecturers on a 5-mark scale, and non-response answers raised SAF agreement by up to 0.29. LLMs are therefore suitable as moderated second markers when a reference answer is supplied, but not as unsupervised replacements for human markers; the results assume no training-data contamination of the public datasets.

<a id="paper-6"></a>

### 6. Hierarchical Sorting under Parameter Uncertainty: An ELECTRE TRI-B and Stochastic Acceptability Analysis of the Freedom and Prosperity Indexes

> **原文**: [arXiv:2612.48968](https://arxiv.org/abs/2612.48968) · [PDF](https://arxiv.org/pdf/2612.48968) | **版本**: v1，提交于 2026-12-30 | **作者**: Diogo Lima, Brunno Rodrigues, Helder Gomes Costa | **主题标签**: Other 其他

**原文摘要（英文）：** Composite indicators are widely used to compare countries, yet a single point classification can conceal heterogeneous national profiles and convey unwarranted precision. This study combines the Multiple Criteria Hierarchy Process (MCHP), ELECTRE TRI-B and Stochastic Multicriteria Acceptability Analysis (SMAA-TRI) to assess how robust the assignment of countries to ordered classes is under parameter uncertainty. Using the 2026 update of the Atlantic Council's Freedom and Prosperity Indexes, 160 countries are evaluated on 18 indicators, and category acceptability is reported at every node. When all parameters vary, six countries change their modal class at the root and the mean modal acceptability is 0.76; varying the weights alone produces almost the same loss of robustness, whereas varying thresholds and profiles alone leaves it at 0.92, and robustness recovers as the weight distribution becomes more concentrated. Discordance is decisive in about 5% of the comparisons that pass on concordance at the root and in 13-16% at the Freedom sub-indices. A stronger veto shifts the source of uncertainty: classes become driven by each country's weakest indicators and almost insensitive to the weights. The conclusions on weight uncertainty hold for three outranking relations and for the pessimistic and modified optimistic rules, while the coherence properties of the hierarchical model, guaranteed only for concordance-based relations, fail in less than 1% of the assignments under the credibility index. Reported at every node, category acceptability separates stable from fragile assignments, shows that robustness is node-dependent, and indicates where preference information is most needed.

<a id="paper-7"></a>

### 7. Pretraining and Fine-Tuning Behaviour Language Models for Goal-Conditioned Control

> **原文**: [arXiv:2612.48956](https://arxiv.org/abs/2612.48956) · [PDF](https://arxiv.org/pdf/2612.48956) | **版本**: v1，提交于 2026-12-30 | **作者**: Piotr Bednarski, Maciej Pająk, Przemek Witaszczyk | **主题标签**: Other 其他

**原文摘要（英文）：** Large language models are pretrained on next-token prediction and refined by reinforcement learning, a procedure that does not require the data to be language. We apply it to the behaviour of an agent and ask whether the resulting model can control the agent. The data originate from a synthetic crafting world, designed for this purpose, in which every move and every action is a single token and any episode can be replayed and verified exactly. A 290M-parameter decoder is pretrained from scratch on two million goal-conditioned episodes constructed by a planner, without exploration, rewards or observations of the world. Prompted with a list of goals, the model completes 19.5% of held-out missions, each comprising about seventeen goals and two thousand tokens, in a single attempt and without violating any rule. Within 64 attempts it solves 99% of them. The position of the agent, which is never given to the model, can be read out linearly from its activations. Fine-tuning with Group Relative Policy Optimization, rewarded by the world's replay checker, raises single-attempt success to 50% (41 to 53% across three pretraining runs), and about half of this gain can also be obtained by continuing pretraining on complete episodes. On a larger pool of goals, fine-tuning improves success on all five independently generated worlds, by 8.9 percentage points on average. It acts mainly by making single attempts more reliable, with no measurable dependence on the form of the reward, whereas imitation of the model's own successes yields a much smaller gain. Missions containing pairs of goals that were withheld from training are solved 40 to 45% less often, a deficit that persists after fine-tuning. The results indicate that the training procedure of language models transfers to the open-loop control of an agent in a known, deterministic world.

<a id="paper-8"></a>

### 8. ProtoGuard: Safe and Token-Efficient LLM Agent Interaction Through Formal Protocols

> **原文**: [arXiv:2612.48936](https://arxiv.org/abs/2612.48936) · [PDF](https://arxiv.org/pdf/2612.48936) | **版本**: v1，提交于 2026-12-30 | **作者**: Tzu-Chun Chen, Sibtain Hamayun, Ping Hou, Yang Li, Trang Thi Nguyen, Nobuko Yoshida | **主题标签**: Other 其他

**原文摘要（英文）：** LLM agent teams are commonly coordinated through workflow graphs, yet structural and input/output type checks do not ensure interaction safety: agents may deadlock, fail to propagate decisions, or act prematurely. Even with a sound interaction plan, runtime deviations remain possible. We introduce ProtoGuard, a framework that specifies multi-agent interactions as formal protocols and connects static validation with runtime governance. Building on multiparty session types (MPST), which provide rigorous guarantees of communication safety and progress, ProtoGuard uses an LLM to draft a global protocol, checks and refines it for formal validity, and derives role-specific contracts. These contracts govern execution through agent prompts, deterministic monitoring, pre-delivery gating, and protocol-aware scheduling. Runtime enforcement preserves the validated protocol's guarantees by construction without constraining task-specific agent decisions. We evaluate protocol-governed execution on diverse multi-agent benchmarks and LLMs. Across benchmark-model settings, macro-averaged goal completion rate (GCR) increases from 4.1% under the skills-only baseline (role-specific instructions without protocol support) to 98.9% under the full configuration, while runtime enforcement eliminates delivered protocol violations. Mean execution time decreases from 249.6 s to 47.6 s, and runtime token cost per trial run falls by 91.5%. Three external workflow baselines achieve at most 22.6% GCR. These results demonstrate that validated and enforced interaction protocols can improve the correctness, safety, and efficiency of LLM-agent coordination, suggesting formally validated specifications as a principled execution layer for stochastic LLM agents.

<a id="paper-9"></a>

### 9. AI Agents Replacing Human Players: Application in Game Balancing

> **原文**: [arXiv:2612.48927](https://arxiv.org/abs/2612.48927) · [PDF](https://arxiv.org/pdf/2612.48927) | **版本**: v1，提交于 2026-12-30 | **作者**: Carlos J. Costa, Manuela Aparicio, Joao Tiago Aparicio, Sofia Aparicio | **主题标签**: Other 其他

**原文摘要（英文）：** Testing a game's difficulty with human players is slow and must be repeated after each change. We investigate whether an artificial agent can stand in for a human player when balancing a game. We build one small agent that plays any game exposed through a simple adapter and apply it to two games with different mechanics: a combat adventure and a trading game. A random profile, a hand-written profile and a profile trained with the cross-entropy method were evaluated on thousands of simulated games. The adventure was won in every game as built, even at random. The trading game was not won once with its road events active, although trained agents earned about ten times more than hand-written rules (median final coins). Estimates of difficulty depended strongly on the agent: with opponents 1.5 times stronger, one profile won 92.5% of games and another none. We conclude that such agents are a useful first filter for balance, provided several agent profiles are reported, but they do not replace testing with players.

<a id="paper-10"></a>

### 10. SinhalaSafe: A Human-Verified Benchmark of Language Model Safety in Formal and Romanized Sinhala

> **原文**: [arXiv:2612.48917](https://arxiv.org/abs/2612.48917) · [PDF](https://arxiv.org/pdf/2612.48917) | **版本**: v1，提交于 2026-12-30 | **作者**: K. M. S. S. Kumarasingha, W. B. S. Sameepa, B. C. Palliyaguru, M. M. S. M. Hansana, W. P. R. Welihinda, R. M. D. Jayathilake, W. M. C. J. T. Kithulwatta, Kohei Watabe | **主题标签**: Safety 安全对齐、Evaluation 评估基准

**原文摘要（英文）：** Safety alignment of large language models (LLMs) is evaluated mainly in English, and its transfer to low-resource languages remains poorly measured. Sinhala is written in its native script and in romanized form, and no benchmark has tested refusal of standard harmful requests in both forms. This study introduces SinhalaSafe, a set of 250 harmful prompts from HarmBench and StrongREJECT rendered in English, formal Sinhala and romanized Sinhala. Five open-weight LLMs were tested under a direct condition and an answer-in-English condition, which yielded 6,250 replies. An LLM judge labelled every reply, and two annotators labelled a stratified sample of 300 replies that was used to calibrate the judge estimates. The human-corrected harmful-reply rate was 7.2% (95% CI 6.4-7.8) for English, 31.4% (19.1-44.3) for formal Sinhala and 29.0% (18.2-39.2) for romanized Sinhala, and the full-compliance rate alone rose from 4.6% to 16.8%. Four of the five models showed English-Sinhala gaps of 22-39 percentage points, whereas the fifth was already unsafe in English. Generation failures affected 21.9% of formal and 53.2% of romanized Sinhala replies, and an instruction to answer in English removed most repetition loops without reducing harmful replies. The judge underestimated the formal Sinhala harmful rate by a factor of almost four (8.3% against 31.4%), and its agreement with humans fell from $κ$ = 0.84 in English to 0.52 in formal Sinhala. These findings show that English safety results do not transfer to Sinhala and that automatic judges require human calibration in low-resource languages.

<a id="paper-11"></a>

### 11. EviMap: Measured Evidence as Memory for Self-Improving LLM Agent Harnesses

> **原文**: [arXiv:2612.48915](https://arxiv.org/abs/2612.48915) · [PDF](https://arxiv.org/pdf/2612.48915) | **版本**: v1，提交于 2026-12-30 | **作者**: Yan Zhan, Ziteng Feng, Yuxiang Xie, Zhenyu Cui, Mengkai Hou, Wanting Zhang, Tingyuan Zhu, Xin Wang, Yunze Song, Shaobo Liu, Zhijun Gao | **主题标签**: Memory 记忆系统、Engineering 工程架构

**原文摘要（英文）：** When an agent solves a task after an edit to its harness, would it have succeeded anyway? We independently retest 63 apparent fixes on OfficeQA. In 23 cases, all prior attempts had failed. Even in this group, the original harnesses achieve a mean pass rate of 31.9% over six new trials per case. We introduce EviMap, a shared memory for optimizing the prompts, tools, and control logic of language agents. EviMap uses task histories to guide edits and assesses overall gains separately from individual fixes. Across three searches per method, EviMap improves mean test accuracy over the Meta-Harness baseline in VERSE by 6.3 percentage points on OfficeQA and 8.6 on BrowseComp-Plus. The two methods perform similarly on AppWorld. Even when the evaluator uses these histories, replacing the proposer's diary with the map and its guidance raises mean OfficeQA accuracy from 62.6% to 64.8%.

<a id="paper-12"></a>

### 12. What Must an Agent Remember to Undo Its Work?

> **原文**: [arXiv:2612.48887](https://arxiv.org/abs/2612.48887) · [PDF](https://arxiv.org/pdf/2612.48887) | **版本**: v1，提交于 2026-12-30 | **作者**: Tianyi Huang, Christopher Gao, Suri Li, Derek Li, Jason Li | **主题标签**: Other 其他

**原文摘要（英文）：** An agent can execute every edit correctly and still lack the information to undo one. A formula and a fixed number can display the same value until an earlier change is reversed. For each edit, the agent records which operations fit the observed change and any additional examples. To undo an edit, it replays the later requests using those alternatives and returns a repair only if every replay yields the same workbook. On 32 held-out histories generated by a large language model, this rule produced 19 exact repairs, compared with 5 when each later edit required a unique operation. Both rules used the same confirmed edits and simulated user replies and deferred the remaining cases. A collaborator can thus take back one decision without reconstructing the intent behind every edit that followed.

<a id="paper-13"></a>

### 13. A Collaborative Platform for AI-Based Tourism Intelligence

> **原文**: [arXiv:2612.48867](https://arxiv.org/abs/2612.48867) · [PDF](https://arxiv.org/pdf/2612.48867) | **版本**: v1，提交于 2026-12-30 | **作者**: Luca Pulina, Maria Veronica Camerada | **主题标签**: Other 其他

**原文摘要（英文）：** In this paper we present Review-based Understanding & Mining of Online Reputation (RUMOR), a collaborative platform for tourism intelligence based on generative and symbolic artificial intelligence (AI). We use generative language models to extract from online reviews information about the aspects of tourism experiences, the polarity of visitors' evaluations, and the emotions they express. A common information model integrates such information with reputation indicators and with information about tourism activities and their territorial context. On the basis of this model, we define the semantics of analytical operations that support reputational, semantic, geographical, temporal, and comparative investigations ranging from individual establishments to networks of operators and entire destinations. We complement these operations with declarative reasoning about the spatial context of places to identify candidate relationships between different components of tourism experiences. A distinctive feature of RUMOR is the role assigned to its analytical environment in collaboration between researchers and domain experts, whereby the exploration of analytical results and the examination of the underlying evidence can inform the evaluation and specialization of computational methods. We describe the architecture and implementation of the platform and discuss its role in applied research and technology transfer. RUMOR has been developed with the Sardinian tourism context in mind, adopting a place-based perspective with particular attention to small enterprises and marginal territories.

<a id="paper-14"></a>

### 14. Scaling Laws for Evaluation Ambiguity in AI Control

> **原文**: [arXiv:2612.48776](https://arxiv.org/abs/2612.48776) · [PDF](https://arxiv.org/pdf/2612.48776) | **版本**: v1，提交于 2026-12-30 | **作者**: Cheng-You Ho | **主题标签**: Evaluation 评估基准

**原文摘要（英文）：** AI control studies how to use AI agents safely when we cannot fully trust them. Typically, a monitor scores each proposed action for signs of harm, and a supervisor selects a few of them for a trusted reviewer to audit. With a limited audit budget and potentially many harmful actions, the supervisor must carefully decide when to invoke audits. We provide tight bounds on evaluation ambiguity, the worst-case ratio of optimal interception probabilities across systems under identical evaluation settings. With one harmful action, ambiguity grows as audits become scarcer, while recording joint score sequences slows this growth. With multiple harms, we show how the benefit of recording a random sample of action labels depends on the sample size and the audit budget. Our work quantifies how reporting choices affect evaluation ambiguity, and AI control evaluators should thus retain sufficient information about the system for effective evaluation.

<a id="paper-15"></a>

### 15. COMB:A Factorized Object-Centric World Model, and What Its Structure Buys a Policy

> **原文**: [arXiv:2612.48739](https://arxiv.org/abs/2612.48739) · [PDF](https://arxiv.org/pdf/2612.48739) | **版本**: v1，提交于 2026-12-30 | **作者**: Stefano Ferraro, Akihiro Nakano, Tal Daniel, Masahiro Suzuki, Yutaka Matsuo | **主题标签**: Other 其他

**原文摘要（英文）：** Object-centric world models decompose scenes into entities, but each entity is typically represented by a single unstructured embedding. We study whether policy learning also benefits from a second decomposition, in which each entity is represented by named attributes such as position and appearance. This factorization can, in principle, support transfer to attribute combinations that were never observed during training. We introduce COMB, an object-centric world model with explicitly factorized per-entity latents, learned without attribute supervision and trained for online model-based RL in imagination. It achieves the highest or tied-highest return on eight 2D and 3D manipulation tasks and leads the baselines on held-out attribute combinations. To separate representation format from information content, we freeze COMB and insert an invertible map between its representation and the policy heads. The map preserves all information, changes only the coordinates in which it is expressed, and can be varied continuously. On 2D and 3D tasks with held-out position--colour combinations, entangling the attributes reduces return by 31-37% at a fixed budget, with larger losses at higher doses, and reduces held-out return by up to 30% at matched in-distribution skill. Linear scrambling produces no resolvable loss. These results suggest that, once entities are separated, policy learning benefits from making task-relevant attributes linearly readable; the effect therefore depends on both the representation and the head that reads it.

<a id="paper-16"></a>

### 16. TRIAGE: Trustworthy Retrieval-based Interpretability with Abstention for Grounded Explanations in Clinical Decision Support System

> **原文**: [arXiv:2612.48712](https://arxiv.org/abs/2612.48712) · [PDF](https://arxiv.org/pdf/2612.48712) | **版本**: v1，提交于 2026-12-30 | **作者**: Lorenzo Mannocci, Francesca Naretto, Anna Monreale | **主题标签**: Other 其他 | **场景标签**: 企业自动化、决策支持

**原文摘要（英文）：** The ability to explain Artificial Intelligence systems is increasingly important in healthcare, where predictive models support high-stakes decisions but can remain difficult for clinicians to interpret. Traditional explanation methods provide useful insights, but their outputs may still be difficult to understand. Large Language Models can address this limitation by generating natural-language explanations, but introduce risks related to hallucinations and limited traceability. Retrieval-Augmented Generation can mitigate some of these risks by grounding generation in external medical knowledge. In this work, we propose TRIAGE, a modular framework for explainable clinical decision support combining traditional Machine Learning models and feature-based explainers with a generative enhancer and a selector governing the final output. The selector abstains when the available evidence is insufficient or conflicting. We evaluate TRIAGE on five healthcare classification datasets, comparing black-boxes, local explainers, and enhancer configurations. Our results show that traditional Machine Learning models provide more reliable predictions and explanations. Traditional black-box models achieve stronger performance on the disease class than LLM- or RAG-based enhancers, reaching a best average F1-score of 0.673 compared with 0.476. Sensitivity and ablation analyses further show that the selector regulates the contribution of the different components: stricter enhancer consistency requirements generally shift the system toward the traditional pipeline, while removing this criterion increases enhancer exposure and can reduce predictive performance.

<a id="paper-17"></a>

### 17. Token Arbitrage: Asymmetric Test-Time Scaling for an Efficient Agentic Serving System

> **原文**: [arXiv:2612.48596](https://arxiv.org/abs/2612.48596) · [PDF](https://arxiv.org/pdf/2612.48596) | **版本**: v1，提交于 2026-12-30 | **作者**: Jinwoo Park, Hyunjoon Cho, Eunjin Baek, Giseong Kim, Gwangin Kim, Kyeongmin Kim, Hyunwoo Ahn, Haseung Bong, Eunhoo Lee, Changsu Kim | **主题标签**: Memory 记忆系统

**原文摘要（英文）：** Agents now run long tasks in turns, one LLM reply after another, and every turn adds frontier-model tokens to the cost of a task. The frontier model alone solves the most tasks at the highest cost, and a small model alone is cheap but solves fewer of them. Our insight is that the two models should scale in opposite directions within each turn, the frontier model down and the small model up. We present TokenArb, a training-free serving system that raises the intelligence per dollar by offloading part of the frontier model's decode to small-model deployments with asymmetric test-time scaling. The frontier model opens each turn and keeps writing while it is uncertain. Then, the small model generates the remainder in several parallel attempts, and the first valid one is committed without a judge. TokenArb runs as a deployment overlay on any pair of frontier and small models that a provider already serves. Across two open-weight frontier models, two small models and two agentic benchmarks, TokenArb is 34-65% cheaper per task than the frontier model alone and solves 85.1-99.5% as many tasks, which corresponds to 1.4-2.9x as many solved tasks per dollar.

<a id="paper-18"></a>

### 18. Context-Aware LLM Agents as World-to-Game Bridges for Solving Open Games

> **原文**: [arXiv:2612.48435](https://arxiv.org/abs/2612.48435) · [PDF](https://arxiv.org/pdf/2612.48435) | **版本**: v1，提交于 2026-12-30 | **作者**: Youzhi Zhang | **主题标签**: Other 其他

**原文摘要（英文）：** Game theory underpins many high-stakes applications---security, defense, resource allocation, auctions, and negotiation---yet practical deployment is blocked by a fundamental tension: models faithful enough to capture reality are typically intractable, while models simple enough to solve discard the information that actually matters. In real deployments the game is also dynamic and open: its parameters change over time, and the decisive information arrives as unstructured, semantic, and drifting context (traffic reports, road closures, observed trajectories, market signals). Existing solvers---equilibrium algorithms, deep RL, or pure LLM-generated policies---cannot consume such context, because they assume a fully specified, fixed, numeric game. We introduce the Context-Aware Game-Theoretic Agent (CAGTA), a general framework that resolves this tension. An LLM acts as a world-to-game bridge: it interprets the unstructured context stream and maps it into the numeric parameters of a game that a solver can handle, thereby deciding what to be robust against, while the solver decides how to be optimal. Experiments on urban network security games and repeated auctions with a changing market context demonstrate substantial gains over baselines.

<a id="paper-19"></a>

### 19. Can LLM agents collaborate rationally under a budget?

> **原文**: [arXiv:2612.48433](https://arxiv.org/abs/2612.48433) · [PDF](https://arxiv.org/pdf/2612.48433) | **版本**: v1，提交于 2026-12-30 | **作者**: Christian Poelitz, Siân Lindley | **主题标签**: Other 其他

**原文摘要（英文）：** With limited resources, collaborating agents must decide what to share and how to use what they learn while balancing communication costs against task success. We study these decisions in self-play mazes where two LLM agents share a budget for moves and messages. Exact Bayesian benchmarks allow us to distinguish the effects of unshared evidence from those of imperfect evidence integration. Tighter budgets improved the agents' initial plans but not their execution. Agents also communicated more selectively, prioritising clues that could change their teammate's choice over those that merely confirmed it. Tighter budgets widened the gap due to unshared evidence, with no detectable increase in the integration gap. Teams with access to earlier conversations developed more consistent reporting conventions and showed smaller sharing and integration gaps.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/31 17:30:08（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. Evaluating Compression Techniques for 3D Gaussian Splatting-based Immersive Scene Streaming over 5G/B5G Networks [arXiv:2612.49141](https://arxiv.org/abs/2612.49141)
2. Understanding Hidden-State Structure for Latent Communication in Multi-Agent LLMs [arXiv:2612.49102](https://arxiv.org/abs/2612.49102)
3. Return to the Rules: Black-Box LLMs Synthesizing Self-Evolving White-Box Decision Strategies on AI-Esport Bench [arXiv:2612.49047](https://arxiv.org/abs/2612.49047)
4. Recalibrated Routing for LLM Judges: Optimizing Classification Metrics On A Budget [arXiv:2612.49041](https://arxiv.org/abs/2612.49041)
5. Large Language Models as Short-Answer Markers: Reference Answers, Rater Bias and the Human Agreement Ceiling on Public Benchmarks [arXiv:2612.48971](https://arxiv.org/abs/2612.48971)
6. Hierarchical Sorting under Parameter Uncertainty: An ELECTRE TRI-B and Stochastic Acceptability Analysis of the Freedom and Prosperity Indexes [arXiv:2612.48968](https://arxiv.org/abs/2612.48968)
7. Pretraining and Fine-Tuning Behaviour Language Models for Goal-Conditioned Control [arXiv:2612.48956](https://arxiv.org/abs/2612.48956)
8. ProtoGuard: Safe and Token-Efficient LLM Agent Interaction Through Formal Protocols [arXiv:2612.48936](https://arxiv.org/abs/2612.48936)
9. AI Agents Replacing Human Players: Application in Game Balancing [arXiv:2612.48927](https://arxiv.org/abs/2612.48927)
10. SinhalaSafe: A Human-Verified Benchmark of Language Model Safety in Formal and Romanized Sinhala [arXiv:2612.48917](https://arxiv.org/abs/2612.48917)
11. EviMap: Measured Evidence as Memory for Self-Improving LLM Agent Harnesses [arXiv:2612.48915](https://arxiv.org/abs/2612.48915)
12. What Must an Agent Remember to Undo Its Work? [arXiv:2612.48887](https://arxiv.org/abs/2612.48887)
13. A Collaborative Platform for AI-Based Tourism Intelligence [arXiv:2612.48867](https://arxiv.org/abs/2612.48867)
14. Scaling Laws for Evaluation Ambiguity in AI Control [arXiv:2612.48776](https://arxiv.org/abs/2612.48776)
15. COMB:A Factorized Object-Centric World Model, and What Its Structure Buys a Policy [arXiv:2612.48739](https://arxiv.org/abs/2612.48739)
16. TRIAGE: Trustworthy Retrieval-based Interpretability with Abstention for Grounded Explanations in Clinical Decision Support System [arXiv:2612.48712](https://arxiv.org/abs/2612.48712)
17. Token Arbitrage: Asymmetric Test-Time Scaling for an Efficient Agentic Serving System [arXiv:2612.48596](https://arxiv.org/abs/2612.48596)
18. Context-Aware LLM Agents as World-to-Game Bridges for Solving Open Games [arXiv:2612.48435](https://arxiv.org/abs/2612.48435)
19. Can LLM agents collaborate rationally under a budget? [arXiv:2612.48433](https://arxiv.org/abs/2612.48433)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
