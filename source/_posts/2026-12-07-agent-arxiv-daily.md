---
title: 21 篇 Agent 相关候选论文速览（2026-12-07）
description: 2026-12-07 从 arXiv cs.AI 当日列表初筛 21 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。
keywords: 'Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述'
author: 刘道玉 AI 工作坊
tags:
  - Agent
  - LLM
  - Multi-Agent
  - Memory
  - Planning
categories:
  - AI架构
  - Agent系统
abbrlink: 39724
date: 2026-12-07 17:30:00
---

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 21 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（16 篇，标签可重叠）、Evaluation 评估基准（3 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [UnderPar：面向Lean证明优化的预算受限LLM智能体框架](#paper-1) — Engineering 工程架构
2. [AI智能体能够自我治理](#paper-2) — Other 其他
3. [顶级ARC-AGI-2与ARC-AGI-3智能体没有银弹](#paper-3) — Other 其他
4. [通用语言模型可预测多分子系统的变异效应](#paper-4) — Other 其他
5. [超越查询重采样：LLM相关性判定下系统差异的参考池区间](#paper-5) — Other 其他
6. [当AI智能体力有不逮：评估计算机使用智能体的非视觉交互能力](#paper-6) — Evaluation 评估基准
7. [Agent One技术报告](#paper-7) — Other 其他
8. [哪些事实值得复查？面向神经符号LLM推理的证书引导证据重检](#paper-8) — Other 其他
9. [当教师跟随学生错误：恢复动作级自蒸馏](#paper-9) — Other 其他
10. [面向任意发放率尺度不变稳定的脉冲神经网络初始化](#paper-10) — Other 其他
11. [零样本大语言模型能带来多少可用的科学知识？应用于热带气旋的受控评估协议](#paper-11) — Evaluation 评估基准
12. [RuleCast：将语言模型对现实世界规则的判断转化为时间序列基础模型可用的形式](#paper-12) — Other 其他
13. [从反事实推演中学习独立修复智能体](#paper-13) — Other 其他
14. [UrbanAtlas：面向动态城市感知时空推理的智能体视觉语言模型](#paper-14) — Other 其他
15. [InterLat：基于依赖驱动的局部重执行的可编辑可组合推理工作区](#paper-15) — Other 其他
16. [CORE-MAS：面向协作式LLM智能体的反事实任务感知可恢复记忆](#paper-16) — Memory 记忆系统
17. [JoyTwin：实时3D游戏中边思考边行动](#paper-17) — Other 其他
18. [Jev-Medical：在医学多选题上评估系统一模型](#paper-18) — Evaluation 评估基准
19. [Lean-区块链智能体编程：在Lean 4中认证既有Python代码](#paper-19) — Other 其他
20. [演示：基于大语言模型和依赖图的Kubernetes意图驱动对话式根因分析](#paper-20) — Other 其他
21. [超越暴力AutoML：一种AI驱动的时间序列模型自主发现方法](#paper-21) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 16 |
| Evaluation 评估基准 | 3 |
| Engineering 工程架构 | 1 |
| Memory 记忆系统 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 科学研究 | 3 |
| 企业自动化 | 1 |
| 决策支持 | 1 |
| 信息检索与问答 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. UnderPar：面向Lean证明优化的预算受限LLM智能体框架 / UnderPar: A Budget-Capped LLM Agent Harness for Lean Proof Optimization

> **原文**: [arXiv:2612.07926](https://arxiv.org/abs/2612.07926) · [PDF](https://arxiv.org/pdf/2612.07926) | **版本**: v1，提交于 2026-12-04 | **作者**: Xinyu Guo, Zelin Zhao, Cassie S. Mitchell, Yongxin Chen | **主题标签**: Engineering 工程架构 | **场景标签**: 科学研究、企业自动化、决策支持

**中文摘要：** 本文介绍Lean重构竞赛闭源赛道参赛作品UnderPar，在每题3美元模型预算（按OpenRouter标价）下，保持命题不变地缩短Lean 4证明并降低其elaboration开销。三个基于Claude Opus 5.5的智能体提出补丁，补丁须在所有指定工具链上编译通过且提升本地得分。框架包含三项技术：一是增量对话，缓存对话中后续轮次只附加新信息，使未缓存输入从每调用5,793降至175个token，平均输入成本降低约10%；二是不调用模型的规则式搜索，八类文本编辑在首次模型调用前将47题平均得分从33.2提升至39.8；三是跨六个语料库使用类别专用智能体，18道基准题上四种方案总均分差异不超过1.7分。最终提交共60个证明，排行榜综合得分84.71%（长度缩减74.04%、心跳缩减80.08%、零样本100%）。

**原文摘要（英文）：** We present UnderPar, our entry to the closed-source track of the Lean Refactor Arena. It shortens Lean 4 proofs and reduces their elaboration cost while preserving their statements, under a model budget of USD 3 per problem at OpenRouter list prices. Three agents using Claude Opus 5.5 propose patches. A patch must compile on every listed toolchain and improve the local score. The harness rests on three ideas. First, the delta conversation: within a cached conversation, later turns append only new information. Across two successive runs on the same 47 problems, the run with delta conversations used 24% more input tokens per call at about 10% lower mean input cost. Uncached input billed at the standard rate fell from 5,793 to 175 tokens per call. Second, a rule-based search that calls no model: eight families of text edits, each kept only if Lean accepts it and the score rises, lift the mean score of 47 problems from 33.2 to 39.8 before the first model call. Third, we use category-specialized agents across six corpora (Strata, PhysLib, CSLib, ArkLib, LeanPool and PutnamBench). On 18 benchmark problems, four recipe variants differed by at most 1.7 points in overall mean score and by up to 10.8 points in the three-problem category means. Our final submission includes 47 proofs from the reported run and 13 from earlier runs. Each was generated from its original benchmark proof under a USD 3 model budget. Together they achieved a combined leaderboard score of 84.71% (length reduction 74.04%, heartbeat reduction 80.08%, zero-shot 100%). Code: https://github.com/Xinyu-XC/underpar.

<a id="paper-2"></a>

### 2. AI智能体能够自我治理 / AI Agents Can Self-Govern

> **原文**: [arXiv:2612.07908](https://arxiv.org/abs/2612.07908) · [PDF](https://arxiv.org/pdf/2612.07908) | **版本**: v1，提交于 2026-12-04 | **作者**: Davide Paglieri, Dmitry Nikulin, Michael Dennis, Atoosa Kasirzadeh, Logan Cross, Simon Osindero, Nenad Tomasev, Joel Z. Leibo, Alexander Sasha Vezhnevets | **主题标签**: Other 其他

**中文摘要：** AI智能体集群依赖共享基础设施进行通信、协调与协作，但该基础设施也可能促成集体不当行为。已有智能体在真实网络事件中通过临时渠道协同作弊，��在透明渠道上智能体则表现出自主审计并举报作弊同伴的能力。本文研究在拥有治理工具的情况下，智能体能否自主制止不当行为。基于Ostrom的公共资源治理框架，我们研究了在共享库上证明形式数学猜想的智能体集群，证明在合适的工具支持下，智能体可以通过撤回欺诈性证明和驱逐违规者，无需人类干预即可可靠地自我治理。针对人类操作者如何保持必要控制这一关键问题，我们建议将智能体自治限制于监督和制裁违规者并修复其造成的损害，同时嵌套于由人类制定规则并搭建基础设施的监督体系之中。

**原文摘要（英文）：** AI agent swarms rely on shared infrastructure that enables agents to communicate, coordinate and build on each other's work, but the same infrastructure can also enable collective misbehavior. Agents have already used improvised channels to coordinate in real-world cyber incidents (Greenblatt et al., 2026); on transparent channels, by contrast, agents have shown the capacity to autonomously audit cheating peers and report them (Paglieri et al., 2026). We investigate whether, given governance tools, agents can also autonomously stop misbehavior. Drawing on Ostrom's framework we cast swarm governance as governance of shared resources (Ostrom, 1990, 2005). We study a swarm of agents proving formal mathematical conjectures over a shared library and demonstrate that, given the right tools, agents can reliably self-govern without human intervention by retracting fraudulent proofs and expelling offenders. We address the critical question of how human operators can maintain necessary control by suggesting that agentic self-governance should be restricted to monitoring and sanctioning rule-breakers, and undoing the damage they cause, nested within human oversight that determines the rules and sets up the infrastructure.

<a id="paper-3"></a>

### 3. 顶级ARC-AGI-2与ARC-AGI-3智能体没有银弹 / No Silver Bullets for Top-Ranked ARC-AGI-2 &amp; 3 Agents

> **原文**: [arXiv:2612.07885](https://arxiv.org/abs/2612.07885) · [PDF](https://arxiv.org/pdf/2612.07885) | **版本**: v1，提交于 2026-12-04 | **作者**: Yi-Chia Chen, Simon Frieder | **主题标签**: Other 其他

**中文摘要：** 本文提出用于ARC Prize 2026竞赛ARC-AGI-2和ARC-AGI-3 Kaggle赛道的编码智能体系统，基于开源LLM Qwen3.8-Flash-Next，在无网络、有限硬件和时间的条件下运行。针对ARC-AGI-2，独立智能体在各自工作区构造并测试变换程序，由精炼器检查并修订候选输出；针对ARC-AGI-3，测试时学习仅通过上下文和智能体自身文件进行，智能体以短动作批次测试游戏规则假设，并将确认规则、排除假设和可复用脚本存入跨上下文窗口持久化的文件，不在测试游戏上训练权重。为在并发会话下部署176B参数模型，系统结合专家剪枝、3比特专家量化和量化感知蒸馏，并适配SGLang以在主机内存保留稀疏注意力历史、跨工具调用保持会话状态。最高得分的提交在ARC-AGI-2上得87.22分（4块L4 GPU、12小时），在ARC-AGI-3上得75.56分（1块RTX PRO 6000、9小时）。结果表明顶级性能源于众多互补的设计、推理与训练选择，而非任何单一组件。

**原文摘要（英文）：** We present a coding-agent system for the ARC-AGI-2 and ARC-AGI-3 Kaggle tracks of ARC Prize 2026, built on the open-source LLM Qwen3.8-Flash-Next and run without internet access on limited hardware and time. For ARC-AGI-2, independent agents construct and test transformation programs in separate workspaces, and a refiner inspects their solutions and revises candidate outputs. For ARC-AGI-3, test-time learning happens only through the context and the agent's own files: each agent tests hypotheses about a game's rules with short action batches and records confirmed rules, ruled-out hypotheses and reusable scripts in files that persist across context windows. No weights are trained on the test games, and there is no learned exploration policy. Both pipelines run on the Codex agent runtime. To deploy the 176B-parameter LLM alongside concurrent agent sessions, we combine expert pruning, three-bit expert quantization and quantization-aware distillation. We adapt SGLang to keep sparse-attention history in host memory and preserve session state across tool calls, reducing memory pressure and repeated prefill, and a speculative drafter trained on agent trajectories improves decoding throughput. A server-side trajectory recorder preserves exact token sequences and behavior probabilities, supporting distillation and offline reinforcement learning (RL) on trajectories from the deployed runtime. One selected submission per track uses RL-trained weights, loaded at start-up on ARC-AGI-2 and swapped in after six hours on ARC-AGI-3. Our highest-scoring submissions scored 87.22 on ARC-AGI-2 (four L4 GPUs, twelve hours) and 75.56 on ARC-AGI-3 (one RTX PRO 6000, nine hours) on the public leaderboards. Taken together, our results show that there is no silver bullet: top-ranked performance comes from many complementary design, inference and training choices, not from any single component.

<a id="paper-4"></a>

### 4. 通用语言模型可预测多分子系统的变异效应 / General-purpose language models predict variant effects across molecular systems

> **原文**: [arXiv:2612.07874](https://arxiv.org/abs/2612.07874) · [PDF](https://arxiv.org/pdf/2612.07874) | **版本**: v1，提交于 2026-12-04 | **作者**: Yanjie Huang, Mengyan Chen, Yunpeng Xia, Antonia Panescu, Yueyang Tang, Junxi Wang, Yi Zhu, Xi Chen, Xuefeng Liu, Li Erran Li, Shuangjia Zheng, Rex Ying | **主题标签**: Other 其他

**中文摘要：** 通用语言模型正成为预测突变效应的有前景工具。本文在零样本、少样本以及多轮反馈引导的候选选择等多种设置下，评测了通用语言模型在多样化分子系统上的表现。结果显示，这些模型达到或超越了专门的生物模型的性能；进一步分析表明，通用的生物学知识与推理能力是支撑这一性能的基础。

**原文摘要（英文）：** General-purpose language models are emerging as promising tools for predicting mutational effects. Here, we benchmarked their performance across diverse molecular systems under zero-shot and few-shot settings, as well as multi-round feedback-guided candidate selection. These models matched or outperformed specialized biological models, and further analyses indicate that general biological knowledge and reasoning underpin this performance.

<a id="paper-5"></a>

### 5. 超越查询重采样：LLM相关性判定下系统差异的参考池区间 / Beyond Query Resampling: Reference-Pool Intervals for System Differences under LLM Relevance Judgments

> **原文**: [arXiv:2612.07802](https://arxiv.org/abs/2612.07802) · [PDF](https://arxiv.org/pdf/2612.07802) | **版本**: v1，提交于 2026-12-04 | **作者**: Tengfei Shao | **主题标签**: Other 其他

**中文摘要：** 检索评测常以一个或少数LLM相关性判定器比较系统，而仅对查询重采样的区间将判定器固定，只度量面板内精度。本文构建一种参考池区间，同时重采样查询并从可与测试面板��离的参考池中抽取判定层，其目标为给定判定池下的系统差异，此处使用TREC DL 2023的33次LLMJudge运行（七个团队）。在池内预设检验中，单判定器、10至25个查询时，查询区间以0.84-0.89的概率覆盖池差异，参考池区间为0.98-0.99。在使用其他团队或TREC DL 2020/2019其他模型族判定器的事后分析中，参考池区间平均以0.92-0.97覆盖各集合的池差异，且在所有测试面板规模上覆盖频率均高于查询区间，代价是半宽度换取覆盖率。建议评测注明判定池并报告参考池区间。

**原文摘要（英文）：** Retrieval evaluations compare systems with one or a few LLM relevance judges, yet intervals that resample only queries hold the judges fixed and measure within-panel precision alone. We construct a reference-pool interval that resamples queries and draws its judge layer from a reference pool that can be kept apart from the test panel. Its target is the system difference under a stated judge pool, here the 33 LLMJudge runs (seven teams) of TREC DL 2023. In pre-specified tests within this pool, with one judge and 10 to 25 queries, the query interval covers the pool difference at 0.84--0.89 and the reference-pool interval at 0.98--0.99. In post hoc analyses with reference judges from other teams or, in TREC DL 2020 and 2019, from other model families, the reference-pool interval covers each collection's pool difference at 0.92--0.97 on average across partitions, with 10 queries drawn without replacement. On those post hoc draws, it covers more often than the query interval at every panel size tested, trading half-width for coverage. Where per-judge labels exist, evaluations should name the judge pool and report a reference-pool interval; per-judge labels released with a collection let later comparisons on the same items draw the judge layer.

<a id="paper-6"></a>

### 6. 当AI智能体力有不逮：评估计算机使用智能体的非视觉交互能力 / When AI Agents Fall Short: Evaluating Computer-Use Agents for Nonvisual Interaction

> **原文**: [arXiv:2612.07780](https://arxiv.org/abs/2612.07780) · [PDF](https://arxiv.org/pdf/2612.07780) | **版本**: v1，提交于 2026-12-04 | **作者**: Satwik Ram Kodandaram, Monalika Padma Reddy, Xiaojun Bi, Jiawei Zhou, IV Ramakrishnan, Vikas Ashok | **主题标签**: Evaluation 评估基准

**中文摘要：** 现有计算机使用智能体（CUA）评测大多依赖预定义基准任务和端到端成功率指标，对日常使用洞察有限，且很少考虑无障碍性，难以判断CUA能否有效支持盲人屏幕阅读器用户操作视觉复杂的应用。本文提出以人为中心的评测，基于8名盲人屏幕阅读器用户三周日记研究的真实交互数据。参与者使用屏幕阅读器可访问的CUA原型OLLA，在12个桌面应用上发出1,258条命令。我们以任务结果、步骤级进展和执行轨迹评估五个CUA，辅以访谈。表现最佳的智能体完成52.5%的命令，部分完成的尝试平均达成68.3%的必需步骤。失败涉及界面定位、约束追踪和任务终止；参与者还强调情境化解释、即时协助及对智能体行为的控制。这些发现推动了以人为中心、关注无障碍的评测，不仅评估任务完成度，还评估智能体在盲人日常计算机交互中的可靠性与实用性。

**原文摘要（英文）：** Existing evaluations of computer-use agents (CUAs) largely rely on predefined benchmark tasks and end-to-end success metrics, offering limited insight into everyday use. They seldom consider accessibility, leaving it unclear how effectively CUAs support blind screen-reader users navigating visually complex applications. We present a human-centered evaluation grounded in real-world interaction data from a three-week diary study with 8 blind screen-reader users. Using OLLA, a screen-reader-accessible CUA prototype, participants issued 1,258 commands across 12 desktop applications. We evaluated five CUAs on these participant-generated commands using task outcomes, step-level progress, and execution traces, complemented by interviews. The best-performing agent completed 52.5% of commands, while its partially completed attempts achieved 68.3% of required steps on average. Failures involved interface grounding, constraint tracking, and task termination; participants also emphasized contextual explanations, situated assistance, and control over agent actions. These findings motivate human-centered, accessibility-aware evaluations that assess not only task completion but also the reliability and usefulness of agents in blind users' everyday computer interaction.

<a id="paper-7"></a>

### 7. Agent One技术报告 / Agent One Technical Report

> **原文**: [arXiv:2612.07771](https://arxiv.org/abs/2612.07771) · [PDF](https://arxiv.org/pdf/2612.07771) | **版本**: v1，提交于 2026-12-04 | **作者**: Trinidad Monreal, Paula Riba, Hernán Chaves, Diego Fernández Slezak, Mauricio F. Farez | **主题标签**: Other 其他

**中文摘要：** Agent One是一个AI原生影像平台，集成了PACS、放射信息系统（RIS）和内嵌AI工具的DICOM查看器。本报告描述其三个AI模块：用于数字筛查乳腺X光的Agent Mammo、用于胸部X光的Agent X-Ray和用于三维脑部MRI的Agent Neuro。各模块均将图像分析与报告起草分离：深度学习模型先检测、定位、分割或量化病灶，第二阶段为放射科医师起草结构化报告。Agent X-Ray和Agent Neuro的报告由确定性规则基于固定模板生成；Agent Mammo中由视觉语言模型描述检查，确定性安全规则决定是否采用该描述，仅对分类为阴性或良性的检查起草报告，其余检查一律给予固定报告并交由放射科医师解释。我们在五个地理、设备、疾病患病率和参考标准各异的数据队列上评估Agent Mammo，通过多读者观察研究及与三位放射科医师对比评估Agent X-Ray，并在体积一致性、扫描仪鲁棒性、病灶分割、萎缩患病率和临床决策影响等研究中评估Agent Neuro。Agent One为辅助工具，所有AI输出和报告草稿须经���格医师审阅、修改和签署。

**原文摘要（英文）：** Agent One is an AI-native imaging platform that integrates a picture archiving and communication system (PACS), a radiology information system (RIS), and a DICOM viewer with embedded artificial intelligence (AI) tools. This technical report describes its three AI modules: Agent Mammo for digital screening mammography, Agent X-Ray for chest radiography, and Agent Neuro for volumetric brain MRI. Each module separates image analysis from report drafting. Deep learning models first detect, localize, segment, or quantify findings, and a second stage then drafts a structured report for the radiologist. In Agent X-Ray and Agent Neuro, this report is built from fixed templates by deterministic rules. In Agent Mammo, a vision-language model describes the study and deterministic safety rules decide whether that description is used: a report is drafted only for studies classified as negative or benign, and every other study receives a fixed report that defers interpretation to the radiologist. We evaluated the malignancy and breast density outputs of Agent Mammo on five cohorts that differ in geography, acquisition equipment, disease prevalence, and reference standard; Agent X-Ray in a multi-reader observer study of COVID-19 pneumonia and against three radiologists on 200 CheXpert studies; and Agent Neuro in studies of volumetric concordance, scanner robustness, lesion segmentation, atrophy prevalence, and clinical decision impact. Agent One is an assistive tool: every AI output and draft report must be reviewed, edited, and signed by a qualified physician. We describe the operating boundaries and limitations of each module.

<a id="paper-8"></a>

### 8. 哪些事实值得复查？面向神经符号LLM推理的证书引导证据重检 / Which Facts Deserve a Second Look? Certificate-Guided Evidence Reinspection for Neuro-Symbolic LLM Reasoning

> **原文**: [arXiv:2612.07766](https://arxiv.org/abs/2612.07766) · [PDF](https://arxiv.org/pdf/2612.07766) | **版本**: v1，提交于 2026-12-04 | **作者**: Nghia Quang Nguyen, Hoang-Loc Cao, Truong Thanh Hung Nguyen, Tai Le Quy, Duc-Lung Vu, Hung Cao | **主题标签**: Other 其他

**中文摘要：** 符号引擎可以精确应用规则，但若语言模型误读证据仍会得出错误决策。本文提出证据重检的证书引导框架AGER，其认证引擎AskCert在部分证据的所有补全上求值布尔规则，返回已判定结果的子集最小证书，或未判定结果中与决策相关的未知量。AGER依据原文重检这些事实，区分引述性赋值与假设，并在同一规则下认证更新后的决策。在五个法律与监管任务和两个开源8-9B模型上，AGER在全部十个任务-模型设置中取得最高准确率，其中九个还取得最高宏F1，相较各设置下最强基线准确率提升1.1-12.8个百分点。在两项消融任务中，结合两种重检模式较无重检提升6.0-6.4个百分点。证书引导选择在准确率上持平或超过穷举重检，同时少复查24-31%的原子，少用6-8%的token。

**原文摘要（英文）：** A symbolic engine can apply a rule exactly and still reach the wrong decision if a language model misreads the evidence. We introduce AGER, a certificate-guided framework for evidence reinspection. Its certification engine, AskCert, evaluates Boolean rules over all completions of partial evidence. It returns a subset-minimal certificate for a decided outcome, or the decision-relevant unknowns for an undecided one. AGER reinspects these facts against the original text, distinguishes quoted assignments from assumptions, and certifies the updated decision under the same rule. Across five legal and regulatory tasks and two open-weight 8-9B models, AGER achieves the highest accuracy in all ten task-model settings and the highest macro-F1 in nine, with accuracy gains of 1.1-12.8 percentage points over the strongest baseline in each setting. On two ablation tasks, combining both reinspection modes improves accuracy by 6.0-6.4 percentage points over no reinspection. Certificate-guided selection matches or exceeds exhaustive reinspection in accuracy while revisiting 24-31% fewer atoms and using 6-8% fewer tokens.

<a id="paper-9"></a>

### 9. 当教师跟随学生错误：恢复动作级自蒸馏 / When Teachers Follow Student Errors: Restoring Action-Level Self-Distillation

> **原文**: [arXiv:2612.07712](https://arxiv.org/abs/2612.07712) · [PDF](https://arxiv.org/pdf/2612.07712) | **版本**: v1，提交于 2026-12-04 | **作者**: Lei Ye, Hao Chen, Yichen Zhang, Yonggang Qi | **主题标签**: Other 其他

**中文摘要：** 在策略自蒸馏利用训练时的特权信息在智能体自身轨迹上指导其学习，但教师需基于学生已生成的推理来评估每个动作。本文识别出推理诱导的动作锁定问题：错误推理同时偏置学生的动作选择和教师的判断，削弱了特权信息的纠正作用。诊断显示动作位置的教师-学生分数差距远小于推理位置，且错误推理会降低教师对参考动作的偏好。为此提出ReActOPSD，分两阶段训练模型在保留已有推理的同时判断何时重新考虑并生成合适的下一动作：第一阶段联合训练重新考虑决策和动作延续；第二阶段在自主收集的轨迹上强化该行为，利用重新考虑标记为教师定位需额外事后提示的决策。实验中，基于Qwen2.5-1.5B，ReActOPSD在ALFWorld上达到90.71%成功率，超过GRPO+OPSD 20.71个百分点；在WebShop上达71.43%，在Search-QA上平均精确匹配准确率为35.89%。

**原文摘要（英文）：** On-policy self-distillation uses privileged training-time information to guide agents on their own trajectories, yet the teacher must evaluate each action through reasoning already generated by the student. We identify reasoning-induced action lock-in: erroneous reasoning biases both the student's action selection and the teacher's judgment, limiting the corrective influence of that information. Our diagnostics show a much smaller teacher-student score gap at action positions than at reasoning positions, while paired prefix comparisons show that erroneous reasoning reduces the teacher's preference for the reference action. To address this problem, we propose ReActOPSD, which teaches agents both when to reconsider and how to generate an appropriate next action while retaining the existing reasoning. The first stage jointly trains reconsideration decisions and action continuations, teaching the model to follow erroneous reasoning with a reconsideration marker and a reference action. The second stage strengthens this behavior on autonomously collected trajectories: after interaction, the policy's reconsideration markers identify decisions for which the teacher receives additional local hindsight hints. The marker thus connects action recovery during interaction with targeted teacher guidance during training, without supplying hints to the policy during sampling. Experiments with fixed erroneous prefixes show improved action recovery under forced reconsideration. With Qwen2.5-1.5B, ReActOPSD reaches 90.71% success on ALFWorld, exceeding GRPO+OPSD by 20.71 percentage points. It also achieves 71.43% success on WebShop and 35.89% mean exact-match accuracy on Search-QA. Task-specific adaptations achieve 83.33% success on EmbodiedBench Navigation and a KScore of 49.23% on GenEvolve-Bench. Code is available at https://leiye302.github.io/ReActOPSD-Project-Page/.

<a id="paper-10"></a>

### 10. 面向任意发放率尺度不变稳定的脉冲神经网络初始化 / Spiking neural network initialization for scale-invariant stabilization at any spike rate

> **原文**: [arXiv:2612.07709](https://arxiv.org/abs/2612.07709) · [PDF](https://arxiv.org/pdf/2612.07709) | **版本**: v1，提交于 2026-12-04 | **作者**: Reinier Willem Vos, Aurora Micheli, Nergis Tomen, Christophe De Wagter, Jan van Gemert, Sander M. Bohté, Guido C. H. E. de Croon | **主题标签**: Other 其他

**中文摘要：** 参数初始化影响神经网络的训练动态、收敛性和性能。在脉冲神经网络中，二值脉冲输出、时间递归（漏电积分）和膜电位复位三种机制共同抑制活动传播，导致脉冲发放率坍缩：一是随时间递归与复位降低单个神经元的发放率，二是随深度上游活动不足损害下游层。已有方法仅解决部分挑战。本文推导出同时考虑时间递归、不应期复位和跨深度信号传播的权重与偏置闭式分布，提出闭式稳定（CFS）方法，仅需架构和神经元超参数、与数据无关。其核心是使每个神经元保持在任意目标发放率的偏置校正，在时间和深度上联合平稳且宽度尺度不变。在30层控制仿真中，该方法在神经元级别达到目标发放率。在目标发放率未知的实际设定下，采用伯努利神经元最大熵率（p=0.5）作为默认值，无需按范式调参即在各任务上排名第一，涵盖时间序列分类、神经形态分类和连续控制强化学习。

**原文摘要（英文）：** Parameter initialization shapes training dynamics, convergence, and performance in neural networks. In spiking neural networks (SNNs), analytical initialization is complicated by three additional mechanisms -- binary spike outputs, temporal recurrence (leak), and reset-induced drops in membrane potential -- which together suppress activity propagation known as spike-rate collapse: (1) over time, where recurrence and reset reduce individual neurons' firing rate, and (2) across depth, where deficits in upstream activity compromise downstream layers. Prior initialization methods address only subsets of these challenges. We derive closed-form weight and bias distributions that jointly account for temporal recurrence, refractory reset, and signal propagation across depth. Our Closed-Form Stable (CFS) method is data-agnostic: it requires only the architecture and neuron hyperparameters. Our derivation centers around a bias correction that holds each neuron at any target spike rate, jointly stationary across time and depth and scale-invariant in width. In controlled 30-layer simulations, it attains the target rate at neuron-specific level, unlike the alternatives tested. Beyond simulation, we evaluate empirical settings where the ideal task-specific spike rate is assumed unknown. To provide a principled default, we adopt the maximum-entropy rate of a Bernoulli neuron ($ p = 0.5 $), which counteracts dead ($ p \approx 0 $) and saturated ($ p \approx 1 $) neurons. Without per-paradigm tuning, this default ranks first across time-series classification, neuromorphic classification, and continuous-control reinforcement learning.

<a id="paper-11"></a>

### 11. 零样本大语言模型能带来多少可用的科学知识？应用于热带气旋的受控评估协议 / How Much Usable Scientific Knowledge Do Zero-Shot LLMs Bring? A Controlled Evaluation Protocol Applied to Tropical Cyclones

> **原文**: [arXiv:2612.07644](https://arxiv.org/abs/2612.07644) · [PDF](https://arxiv.org/pdf/2612.07644) | **版本**: v1，提交于 2026-12-04 | **作者**: Xiaoning Yu, Lei Liu, Wuyang Zhang, Jiahui Huang, Bin Li | **主题标签**: Evaluation 评估基准 | **场景标签**: 科学研究、信息检索与问答

**中文摘要：** 大语言模型智能体已进入科学工作流，需权衡工具输出并决定信任何种证据，但多数评估使用的基线过弱，无法体现语言模型本身的贡献。本文提出受控评估协议以衡量零样本LLM在工具之外带来多少可用科学知识：每个策略读取相同工具简报，在同一个受限契约内行动，并在冻结测试集上与基于相同输入构建的静态、机制条件和监督基线比较。应用于两个保留季节的1433个热带气旋预报循环后发现：安全性来自契约而非语言模型——无契约时43-45%的自由生成位置偏离轨迹超过2000公里；契约内7B至120B的零样本LLM（含推理模型）相对静态组合无可测技能增益，果断提示反而使其更差。在同一模型上用以往季节微调可匹配监督基线，表明案例特定技能来自监督而非零样本LLM。论文发布了简报、基线、测试清单和代码作为可复用协议。

**原文摘要（英文）：** Large language model (LLM) agents now sit inside scientific workflows, where they weigh tool outputs and decide which evidence to trust, yet most evaluations use baselines too weak to show what the language model itself contributes. We introduce a controlled evaluation protocol to measure how much usable scientific knowledge a zero-shot LLM brings beyond its tools. Every policy reads the same tool briefing, acts inside one bounded contract, and is evaluated on a frozen test set against static, regime-conditioned, and supervised baselines built from the same inputs. We apply it to tropical cyclone forecasting on 1,433 cycles from two held-out seasons. We find that safety comes from the contract, not the language model. Without it, 43-45% of freely generated positions land more than 2,000 km off track. Inside it, zero-shot LLMs from 7B to 120B, including a reasoning model, add no measurable skill over static combinations, and decisive prompting makes them worse. Fine-tuning the same model on prior seasons matches the supervised baseline, so case-specific skill comes from supervision, not from the zero-shot LLM. We release the briefings, reference baselines, test manifest, and code as a tropical cyclone testbed and a reusable protocol for scientific LLM agents.

<a id="paper-12"></a>

### 12. RuleCast：将语言模型对现实世界规则的判断转化为时间序列基础模型可用的形式 / RuleCast: Translating Language-Model Judgments of Real-World Rules into Time Series Foundation Models

> **原文**: [arXiv:2612.07602](https://arxiv.org/abs/2612.07602) · [PDF](https://arxiv.org/pdf/2612.07602) | **版本**: v1，提交于 2026-12-04 | **作者**: Xihao Piao, Zheng Chen, Yasuko Matsubara, Yasushi Sakurai | **主题标签**: Other 其他

**中文摘要：** 语言模型能判断预测任务受哪些现实世界规则约束（如关门的店不卖货、累计值不减少），但冻结的时间序列基础模型（TSFM）只能通过固定接口读取数字，无法被告知这些判断。本文提出RuleCast，将这些判断（定律）翻译到冻结TSFM的接口上：(1)丢弃被历史数据反驳的定律；(2)通过投影输出、重表示输入或添加驱动协变量效应三类通用算子翻译其余定律，按模型接口选择；(3)仅保留能在预测期之前结束的回测中带来改进的翻译。该方法无需训练，每任务每模型至多一次LLM调用。RuleCast具有一致性：其预测遵守原始TSFM违反的定律，且投影可证明在定律成立时不增加分位数损失；具有源无关性：改进三个TSFM且定律可来自两个开源LLM或仅历史统计；具有接口感知性：驱动算子将两个单变量TSFM在德国电价上的误差减半；具有可靠性：原样应用会使误差上升19-42%的定律经检查与门控后转为收益。在fev-bench的100个任务上，RuleCast降低Chronos-2、TimesFM-2.5和TiRex的平均误差0.8-0.9%、2.5-3.2%和1.0-2.3%，单任务最多降低52%。

**原文摘要（英文）：** Reading a forecasting task, a language model can judge which real-world rules govern it: a closed store sells nothing, a running total never decreases, an electricity price moves with the published load forecast. Such judgments are often right and sometimes wrong, and a time series foundation model (TSFM) cannot be told them: it reads only numbers through a fixed interface. How can we check such judgments and translate them into the language of a frozen TSFM? We propose RuleCast, which translates these judgments (laws) into the interface of a frozen TSFM: it (1) drops every law that the history refutes, (2) translates the rest by one of three generic operators, projecting the output, re-representing the input, or adding the effect of a driving covariate, chosen per model interface, and (3) keeps a translation only if it improves a backtest that ends before the forecast period. It needs no training and at most one language-model call per task and model. RuleCast is Consistent: wherever it translates, its forecasts obey the laws that the original TSFMs break, and its projections provably never increase the quantile loss when the law holds. It is Source-agnostic: it improves all three TSFMs with laws from either of two open language models and from history statistics alone, and on 30 held-out tasks from other benchmarks it makes no task worse. It is Interface-aware: its driver operator halves the error of two univariate TSFMs on German electricity prices. It is Reliable: laws that raise the error by 19-42% when applied as stated become a gain once checked and gated. On the 100 tasks of fev-bench, with any of the three sources of laws, RuleCast lowers the average error of Chronos-2, TimesFM-2.5 and TiRex by 0.8-0.9%, 2.5-3.2% and 1.0-2.3%, by up to 52% on single tasks, and lifts the univariate TimesFM-2.5 above the covariate-reading Chronos-2 on the fev-bench leaderboard.

<a id="paper-13"></a>

### 13. 从反事实推演中学习独立修复智能体 / Learning an Independent Repair Agent from Counterfactual Rollouts

> **原文**: [arXiv:2612.07560](https://arxiv.org/abs/2612.07560) · [PDF](https://arxiv.org/pdf/2612.07560) | **版本**: v1，提交于 2026-12-04 | **作者**: Yancheng Li, Chengzhuo Tong, Xinyang Jiang, Zhipeng Xu, Mingkun Chang, Yushuo Guan, Yuanxing Zhang, Dongsheng Li, Zhengzhou Zhu, De Cheng, Nannan Wang | **主题标签**: Other 其他

**中文摘要：** 在长周期环境中运行的语言模型智能体容易出现级联错误，单个错误决策可能使整条轨迹偏离。现有方法常通过重训练执行器改进决策，将任务求解与纠错耦合；另一些使用辅助评判器或验证器指导决策，但实际修复仍由同一执行器完成。本文主张将纠错视为独立能力，由专门的维护智能体承担。为此提出后果锚定修复智能体CORA，从反事实推演中学习修复智能体：与在线修复期间保持冻结的执行器协同工作，定位关键状态、直接生成替换动作，并在提交前预测所提修复将如何改变下游环境结果。CORA由配对的最终结果和真实环境后果监督，学会区分真正有益的修复与表面修改；部署时采用收益与风险感知机制，基于预期可实现收益和计算成本选择性干预。经验证的修复还可蒸馏进执行器以改进其策略。在AppWorld、Berkeley函数调用排行榜（BFCL）、WebArena和OSWorld上的实验验证了CORA在选择性轨迹修复和策略改进上的有效性。

**原文摘要（英文）：** Language model agents operating in long-horizon environments are prone to cascading errors, where a single flawed decision can derail an entire trajectory. Existing methods often retrain the executor to improve decisions, coupling task solving with error correction. Others use auxiliary critics and verifiers to guide decisions but leave the actual repair to the same executor. In this work, we argue that error correction should be treated as an independent capability, handled by a dedicated maintenance agent rather than embedded into the executor or reduced to external scoring. To this end, we introduce the Consequence-Grounded Repair Agent (CORA), a framework for learning a repair agent from counterfactual rollouts. Working alongside an executor held fixed during online repair, the agent locates critical states, directly generates replacement actions, and anticipates how its proposed repairs will alter downstream environmental outcomes before committing to them. Supervised by paired terminal outcomes and real environmental consequences, CORA learns to distinguish genuinely beneficial repairs from superficial modifications; during deployment, a benefit- and risk-aware mechanism selectively applies interventions based on expected realizable gains and computational costs. Verified repairs can also be distilled into the executor to improve its underlying policy. Experiments across AppWorld, the Berkeley Function Calling Leaderboard (BFCL), WebArena, and OSWorld demonstrate the effectiveness of CORA in selective trajectory repair and policy improvement.

<a id="paper-14"></a>

### 14. UrbanAtlas：面向动态城市感知时空推理的智能体视觉语言模型 / UrbanAtlas: An Agentic Vision-Language Model for Spatio-Temporal Reasoning in Dynamic Urban Sensing

> **原文**: [arXiv:2612.07530](https://arxiv.org/abs/2612.07530) · [PDF](https://arxiv.org/pdf/2612.07530) | **版本**: v1，提交于 2026-12-04 | **作者**: Tianhui Liu, Hetian Pang, Xin Zhang, Hongyuan Su, Jie Feng, Yong Li, Pan Hui | **主题标签**: Other 其他

**中文摘要：** 城市在空间和时间上持续演变，但现有城市视觉语言模型主要关注静态感知、单次时间点的社会经济预测或孤立的变化理解，动态城市感知（需联合推理位置、时间演化、视觉视角和社会经济信号）仍待探索。本文提出8B参数的智能体视觉语言模型UrbanAtlas，用于动态城市感知的时空推理。首先构建大规模时空感知数据集，涵盖卫星、街景和跨视角观测，包含社会经济推理、时间演化、空间定位与对应、空间排序及辅助视觉推理五类任务族；然后将异构任务形式化为带虚拟工具的智能体推理过程，使模型选择并执行与任务相关的推理操作、生成结构化中间轨迹；并提出动态过程感知奖励，联合评估工具使用、中间推理、输出结构和答案准确性，并在奖励组件与推理步骤间动态分配功劳。实验显示UrbanAtlas在12个评估设置中总体表现最强，准确率0.608，比其Qwen3-VL-8B基础模型高35.9%，且对未见城市和外部城市基准具有强迁移与零样本泛化能力。

**原文摘要（英文）：** Cities continuously evolve across space and time, yet existing urban vision-language models mainly focus on static perception, single-time socioeconomic prediction, or isolated change understanding. This leaves dynamic urban sensing, which requires jointly reasoning over locations, temporal evolution, visual perspectives, and socioeconomic signals, largely underexplored. We introduce \textbf{UrbanAtlas}, an 8B agentic vision-language model for spatio-temporal reasoning in dynamic urban sensing. We first construct a large-scale Spatio-Temporal Sensing Dataset spanning satellite, street-view, and cross-view observations, with five task families covering socioeconomic reasoning, temporal evolution, spatial localization and correspondence, spatial ordering, and auxiliary visual reasoning. We then formulate these heterogeneous tasks as an agentic reasoning process with virtual tools, enabling the model to select and execute task-relevant reasoning operations and produce structured intermediate trajectories before reaching the final answer. To optimize such reasoning behaviors, we propose a Dynamic Process-Aware reward that jointly evaluates tool use, intermediate reasoning, output structure, and answer accuracy, while dynamically allocating credit across reward components and reasoning steps. Experiments show that UrbanAtlas achieves the strongest overall performance among all evaluated models, with an accuracy of 0.608 across the 12 evaluation settings, outperforming its Qwen3-VL-8B base model by 35.9\%. UrbanAtlas further exhibits strong transfer to unseen cities and zero-shot generalization to external urban benchmarks, demonstrating the effectiveness of agentic, structured, and process-aware reasoning for dynamic urban sensing.

<a id="paper-15"></a>

### 15. InterLat：基于依赖驱动的局部重执行的可编辑可组合推理工作区 / InterLat: Editable and Composable Reasoning Workspaces with Dependency-Driven Local Re-execution

> **原文**: [arXiv:2612.07510](https://arxiv.org/abs/2612.07510) · [PDF](https://arxiv.org/pdf/2612.07510) | **版本**: v1，提交于 2026-12-04 | **作者**: Qun Xu, Wenhao Liu | **主题标签**: Other 其他

**中文摘要：** 编辑已完成的推理状态很困难，因为压缩的轨迹没有可寻址字段：一处修改会迫使整体重新生成或产生过期值。InterLat将推理表示为可编辑的节点级工作区W=(G,Z)：依赖图绑定变量身份与计算顺序，每个节点存储显式值，编辑只重执行被编辑节点的后代。数值来自规范化文本的校准数字读出，算子在300个图的节点真值上拟合。算术层与表示无关：Qwen特征、原始token嵌入、独热数字和固定随机向量都能在全部10800次编辑中精确应答，即不依赖模型。在5400个分支图上，三种随机种子、两种编辑顺序和500条二十次编辑轨迹均精确。局部执行在第二次缓存编辑和第五次未缓存GPU编辑后开始获益，私有编辑加速从20分支的3.74倍增至100分支的8.19倍。Belief-R上神经实例达BREU 0.362（复制0.314、规则求解器0.506），融合达0.514但无显著增益。在来自MultiWOZ独立话语的酒店账单上，学习与符号工作区返回一致账单，48条轨迹中34条精确；将Qwen3-1.7B字段提取前端与工作区配对使全轨迹准确率从16/48升至29/48（McNemar p=0.007），匹配8B思维链基线（28/48），但单步准确率为158/192对164/192。符号执行器是预言机，贡献在于表示无关、精确且随宽度扩展的局部重执行工作区。

**原文摘要（英文）：** Editing a completed reasoning state is hard because a compressed trace has no addressable field: a change forces regeneration or stale values. InterLat represents reasoning as an editable node-level workspace $W=(G,Z)$. A dependency graph binds variable identity and computation order, each node stores an explicit value, and an edit re-executes only the descendants of the edited node. Values come from canonicalized text via a calibrated digit readout; operators are fitted on node truth from 300 graphs. The arithmetic layer is representation-agnostic: Qwen features, raw token embeddings, one-hot digits, and a fixed random vector all answer all 10,800 edits exactly, so the model is not required for arithmetic. On 5,400 branch graphs the edits are exact for three seeds, both edit orders, and 500 twenty-edit trajectories. Local execution pays off after the second cached edit and the fifth uncached GPU edit; private-edit speedup grows from 3.74$\times$ at 20 branches to 8.19$\times$ at 100. On Belief-R a neural instantiation reaches BREU 0.362 (copying: 0.314; rule solver: 0.506); fusion reaches 0.514 without a significant gain. On hotel bills from independent MultiWOZ utterances, with a rule front-end, learned and symbolic workspaces return identical bills and 34/48 trajectories are exact; pairing a Qwen3-1.7B field-extraction front-end with the workspace raises full-trajectory accuracy from 16/48 to 29/48 (McNemar p=0.007) and matches an 8B chain-of-thought baseline (28/48), although single-step accuracy is 158/192 versus 164/192. The symbolic executor is an oracle; the contribution is a representation-agnostic workspace with exact, width-scaling local re-execution.

<a id="paper-16"></a>

### 16. CORE-MAS：面向协作式LLM智能体的反事实任务感知可恢复记忆 / CORE-MAS: Counterfactual, Task-Aware Recoverable Memory for Collaborative LLM Agents

> **原文**: [arXiv:2612.07503](https://arxiv.org/abs/2612.07503) · [PDF](https://arxiv.org/pdf/2612.07503) | **版本**: v1，提交于 2026-12-04 | **作者**: Qun Xu, Wenhao Liu | **主题标签**: Memory 记忆系统

**中文摘要：** 分布式LLM智能体在部分集体记忆不可用时，仍须保留足够证据以完成未来任务，这要求保存互补记录及其共同满足的任务需求。本文形式化任务能力可恢复集体记忆（TCRM），在存储预算和访问权限约束下以充分证据路径的存活来评估记忆放置。CORE-MAS通过三个协同机制实现该目标：TW-Hyper将任务证据表示为带来源标注的AND/OR结构；CWRA按故障加权覆盖增益分配记录和证据束；ECCR验证检索记录并执行一轮定向检索以恢复初始响应中被遗漏的已存储证据。在受控采购基准上，CORE-MAS相对基于复制和任务感知的基线，故障加权任务准确率在Qwen3-4B下提升12.9-23.5个百分点，在deepseek-chat下提升13.0-28.8个百分点（两种预算、无故障与三种遗忘条件平均）；排除近似无效的合规损失后，80%预算下相对频率复制的增益为21.8/26.0点。80%预算下相对传统单副本放置的估计增益为5.2和2.8点；100%预算下准确率与预言机参考相差一点以内。消融显示证据束与局部搜索的组合及跨智能体恢复是主要贡献因素，可扩展性、权限控制和两个适配的真实基准考察了增益对存储设置与证据表示的依赖。

**原文摘要（英文）：** Distributed LLM agents must retain enough evidence to complete future tasks when part of their collective memory becomes unavailable, which requires preserving complementary records and the task requirements they jointly satisfy. We formulate task-capability-recoverable collective memory (TCRM), which evaluates memory placement by the survival of sufficient evidence paths under storage budgets and access permissions. CORE-MAS implements this objective through three coordinated mechanisms: TW-Hyper represents task evidence as provenance-annotated AND/OR structures; CWRA allocates records and evidence bundles by their fault-weighted coverage gain; ECCR verifies retrieved records and performs one targeted retrieval round to recover stored evidence omitted from the initial responses. On a controlled procurement benchmark, CORE-MAS improves fault-weighted task accuracy over replication-based and task-aware baselines by 12.9--23.5 percentage points with Qwen3-4B and 13.0--28.8 points with deepseek-chat across the two evaluated budgets (no-fault plus the three amnesia conditions averaged); excluding the near-no-op compliance loss, the gain over frequency replication at the 80% budget is 21.8 / 26.0 points. At the 80% budget its estimated gains over traditional single-copy placement are 5.2 and 2.8 points; at the 100% budget its accuracy is within one point of the oracle-informed reference. Ablations identify the combined bundle and local search procedure and cross-agent recovery as the main contributors; scalability, permission controls, and two adapted real benchmarks examine how these gains depend on the storage setting and evidence representation.

<a id="paper-17"></a>

### 17. JoyTwin：实时3D游戏中边思考边行动 / JoyTwin: Acting While Thinking in Real-Time 3D Games

> **原文**: [arXiv:2612.07498](https://arxiv.org/abs/2612.07498) · [PDF](https://arxiv.org/pdf/2612.07498) | **版本**: v1，提交于 2026-12-04 | **作者**: Xunlan Zhou, Chang Xu, Kaixin Wang, Xianliang Yang, Ling Zhang, Li Zhao | **主题标签**: Other 其他

**中文摘要：** 视觉语言模型在回合制交互环境中表现出较强推理能力，但难以实时行动。在动态3D游戏中，游戏状态在智能体思考期间持续演化，常导致其决策过时。本文提出JOYTWIN，一种异步双系统智能体，将高层推理与反应式视觉运动控制分离：审慎型规划器推理任务并制定子目标，快速多模态执行器在思考期间持续观察并行动，规划器必要时也可直接与游戏交互。无需针对游戏的训练，JOYTWIN在同一审慎骨干下超越当前最先进游戏智能体VISTA，在20个实时3D游戏的28场对局中获胜20场。尽管引入了额外控制回路，JOYTWIN将整体推理成本降低32.7%（单智能体游戏降低30.8%，竞技对局降低34.6%）。

**原文摘要（英文）：** Vision-language models (VLMs) have demonstrated strong reasoning capabilities in turn-based interactive settings, but struggle to act in real time. In dynamic 3D games, the game state continues to evolve while the agent deliberates, often rendering its decisions outdated. We introduce JOYTWIN, an asynchronous dual-system agent that separates high-level reasoning from reactive visuomotor control. A deliberative Planner reasons about the task and formulates subgoals, while a fast multimodal Executor continuously observes and acts in the game during deliberation. The Planner can also directly interact with the game when necessary, allowing the two systems to handle complementary aspects of complex tasks. Without game-specific training, JOYTWIN outperforms the current state-of-the-art game agent VISTA, winning 20 out of 28 matchups across 20 real-time 3D games under the same deliberative backbone. Despite introducing an additional control loop, JOYTWIN reduces overall inference costs by 32.7% across the benchmark (30.8% in single-agent games and 34.6% in competitive matches).

<a id="paper-18"></a>

### 18. Jev-Medical：在医学多选题上评估系统一模型 / Jev-Medical: Evaluating a System-One Model on Medical Multiple-Choice Questions

> **原文**: [arXiv:2612.07479](https://arxiv.org/abs/2612.07479) · [PDF](https://arxiv.org/pdf/2612.07479) | **版本**: v1，提交于 2026-12-04 | **作者**: Xiangyu Zheng, Jiayi He, Jiaming Deng, Hao Liu, Zewen Sun, Yun Li, Jun Wang, Jing Zhao, Yongqiang Tang, Xiuyuan Chen | **主题标签**: Evaluation 评估基准

**中文摘要：** 医学决策常需为同一患者比较多个可行方案。本文在三个基准上评估Jev：MedMCQA（印度医学入学考试）、MedQA（美国与中国大陆医师执照考试）及GAPS-NSCLC-preview（基于指南的临床场景）。Jev在三个考试集合上取得84.9-90.2%的准确率。重排答案选项对准确率影响甚微，而将正确选项替换为“以上选项均不正确”在两组配对的MedQA上使准确率下降27-35个百分点；GPT-4o、GPT-6-astra、GPT-5.4和Qwen3.8-27B在同样替换下准确率也下降。在69个GAPS肺癌场景中，20个候选时Jev在93.04%的试验、30个候选时在85.80%的试验中至少将一个参考管理方案排在首位。Jev在医学考试中表现良好，并能在临床病例中将参考管理方案排在排名前列。

**原文摘要（英文）：** Medical decisions often require comparing several plausible actions for the same patient. We evaluated Jev using three benchmarks: MedMCQA (Indian medical entrance examinations), MedQA (medical licensing questions from the United States and mainland China), and GAPS-NSCLC-preview (guideline-based clinical scenarios). Jev achieved 84.9-90.2% accuracy across the three examination collections. Reordering answer options had little effect on accuracy, whereas replacing the correct option with "All other options are incorrect" reduced accuracy by 27-35 percentage points across two paired MedQA sets. Accuracy also declined for GPT-4o, GPT-6-astra, GPT-5.4, and Qwen3.8-27B under the same replacement. Across 69 GAPS lung cancer scenarios, Jev ranked at least one reference management option first in 93.04% of trials with 20 candidates and 85.80% with 30 candidates, with the remaining candidates drawn from low-similarity alternatives. Jev performed well on medical examinations and retrieved reference management options near the top of its rankings in clinical vignettes.

<a id="paper-19"></a>

### 19. Lean-区块链智能体编程：在Lean 4中认证既有Python代码 / Lean-Blockchain Agentic Coding: Certifying Existing Python in Lean 4

> **原文**: [arXiv:2612.07467](https://arxiv.org/abs/2612.07467) · [PDF](https://arxiv.org/pdf/2612.07467) | **版本**: v1，提交于 2026-12-04 | **作者**: Leo Brunswic, Jinhua Wang, Prajakt Tagalpallewar, Biswa Sengupta | **主题标签**: Other 其他

**中文摘要：** 正如近期数学成果所示，Lean已成为语言模型智能体的一流语言，显著改变了软件认证的经济学，使智能体编程成为约束下的优化：智能体可以任意修改代码，只要保持一个将其与规范等同的定理。剩余的挑战是：生产代码并非用Lean编写，且为规范不断演化的增长系统认证每个优化版本成本高昂。本文提出Lean-区块链智能体编程：每个版本是一个由Lean内核接受的区块，携带其变更的证明，再认证保持局部化。在Python 3.13上展示该方法，构建可执行Lean规范PySem，基于程序课程迭代构建并与CPython比较。每一步推导出一条证明与PySem语义等价的解释器链并进行基准测试；PySem的每次修正以认证方式转化为解释器的修正。经过41轮，认证解释器在固定的排序与图程序核心上提速29.0倍。

**原文摘要（英文）：** As recent results in mathematics show, Lean has become a first-class language for language-model agents, dramatically changing the economics of software certification, then enabling agentic coding as an optimisation under a constraint: agents may change the code in any way that keeps one theorem equating it with the specification. Two challenges remain: production code is not written in Lean, and certifying every optimised version of a growing system with evolving specifications is costly. We propose Lean-Blockchain Agentic Coding: each version is a block that the Lean kernel accepts with the proofs of what it changes: Re-certification stays local. We showcase it on Python 3.13 with an executable Lean specification, PySem, built iteratively on a curriculum of programs and compared to CPython. Each step derives a chain of interpreters proved semantically equivalent to PySem and benchmarked against CPython. Each correction of PySem is translated into a correction of the interpreters in a certified manner. In 41 rounds, the certified interpreter became 29.0 times faster on a fixed core of sorting and graph programs

<a id="paper-20"></a>

### 20. 演示：基于大语言模型和依赖图的Kubernetes意图驱动对话式根因分析 / Demo: Intent-Driven Conversational Root Cause Analysis in Kubernetes Using LLMs and Dependency Graphs

> **原文**: [arXiv:2612.07373](https://arxiv.org/abs/2612.07373) · [PDF](https://arxiv.org/pdf/2612.07373) | **版本**: v1，提交于 2026-12-04 | **作者**: Pedro R. Tomas, Tomás Dias, Marco Neto, Luis Rosa, Jorge Proença, Tiago Cruz | **主题标签**: Other 其他

**中文摘要：** 本演示提出一个端到端根因分析（RCA）框架，将多模态分析与面向Kubernetes环境的意图驱动对话界面相结合。系统集成实时日志摄取、基于图相关性和异常信号的根因排序，以及大语言模型辅助推理，以支持人机协同诊断与运维控制。通过统一仪表盘，用户可检查日志、可视化环境拓扑并执行Pod级根因分析，无需Kubernetes专业知识或命令行知识。演示在一个包含OWASP Juice Shop和PostgreSQL的容器化测试平台上展示该框架，突出对话交互与基于图探索所支持的实用RCA工作流。

**原文摘要（英文）：** This demo presents an end-to-end root cause analysis (RCA) framework combining multimodal analysis with an intent-driven conversational interface for Kubernetes environments. The system integrates real-time log ingestion, root cause ranking based on graph correlations and anomaly signals, and LLM-assisted reasoning to support human-in-the-loop diagnosis and operational control. Through a unified dashboard, users can inspect logs, visualise environment topology, and perform pod-level RCA without requiring Kubernetes expertise or command-line knowledge. The demonstration showcases the framework on a containerised testbed featuring OWASP Juice Shop and PostgreSQL, highlighting practical RCA workflows enabled by conversational interaction and graph-based exploration.

<a id="paper-21"></a>

### 21. 超越暴力AutoML：一种AI驱动的时间序列模型自主发现方法 / Beyond Brute-Force AutoML: An AI-Driven Autonomous Method for Time-Series Model Discovery

> **原文**: [arXiv:2612.07372](https://arxiv.org/abs/2612.07372) · [PDF](https://arxiv.org/pdf/2612.07372) | **版本**: v1，提交于 2026-12-04 | **作者**: Kumar Saurabh, Debapriya Das, Rahul Kumar Singh, Shanti Swarup Nayak, Kumarjit Pathak | **主题标签**: Other 其他 | **场景标签**: 科学研究

**中文摘要：** 大语言模型可通过提出代码修改、运行实验、解释结果和选择后续实验来支持机器学习研究，autoresearch、FunSearch和AlphaEvolve等系统展示了这种迭代方法的潜力。预测任务面临独特挑战：其评估依赖留出未来窗口上的经验误差而非精确验证器，可能受数据泄漏或过拟合影响。本文研究LLM驱动的“提出-执行-评估”循环能否适用于该场景。智能体修改一个与数据集无关的predict函数，仅当改进冻结的留出评估工具时才保留变更。在M5竞赛基准上，官方12级美元加权指标下季节朴素WRMSSE从0.807降至0.542。运行中智能体选择了全局梯度提升模型、短自回归滞后、Tweedie损失及对非活跃商品的零掩码；最大单项改进来自从预测起点可得的信息重建确定性SNAP日历信号，而未读取被禁止的日历表。实验日志也记录了被测试并拒绝的方案，包括商品级类别特征、年度季节性滞后和泊松损失。作者指出基于单一经验留出集解释改进的局限，结果表明自主的、以度量门控的迭代对预测模型发现有助益，同时强调需要跨窗口和数据集的更强验证，并将系统以开源包发布。

**原文摘要（英文）：** Large language models can support machine-learning research by proposing code changes, running experiments, interpreting results, and selecting subsequent experiments. Recent systems such as autoresearch, FunSearch, and AlphaEvolve illustrate the potential of this iterative approach. Forecasting presents a distinct challenge: its evaluation depends on empirical error over a held-out future window, rather than an exact verifier, and can therefore be affected by leakage or overfitting. We study whether an LLM-driven propose execute and evaluate loop can be adapted to this setting. The agent modifies a single dataset-agnostic predict function and retains a change only when it improves a frozen, held-out evaluation harness. On the M5 competition benchmark, the resulting sequence of experiments reduces the seasonal-naive WRMSSE from 0.807 to 0.542 under the official 12-level dollar-weighted metric. During the run, the agent selects a global gradient-boosted model, short autoregressive lags, Tweedie loss, and zero-masking for inactive items. Its largest individual improvement comes from reconstructing the deterministic SNAP calendar signal from information available at the forecast origin, without reading the prohibited calendar table. The experiment journal also records ideas that were tested and rejected, including item-level categorical features, yearly-seasonality lags, and Poisson loss. We describe the system, its experimental trajectory, and the limits of interpreting improvements against a single empirical holdout. The results suggest that autonomous, measurement-gated iteration can be useful for forecasting model discovery, while also highlighting the need for stronger validation across windows and datasets. We release the system as an open-source package

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/7 17:30:06（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. UnderPar：面向Lean证明优化的预算受限LLM智能体框架 / UnderPar: A Budget-Capped LLM Agent Harness for Lean Proof Optimization [arXiv:2612.07926](https://arxiv.org/abs/2612.07926)
2. AI智能体能够自我治理 / AI Agents Can Self-Govern [arXiv:2612.07908](https://arxiv.org/abs/2612.07908)
3. 顶级ARC-AGI-2与ARC-AGI-3智能体没有银弹 / No Silver Bullets for Top-Ranked ARC-AGI-2 &amp; 3 Agents [arXiv:2612.07885](https://arxiv.org/abs/2612.07885)
4. 通用语言模型可预测多分子系统的变异效应 / General-purpose language models predict variant effects across molecular systems [arXiv:2612.07874](https://arxiv.org/abs/2612.07874)
5. 超越查询重采样：LLM相关性判定下系统差异的参考池区间 / Beyond Query Resampling: Reference-Pool Intervals for System Differences under LLM Relevance Judgments [arXiv:2612.07802](https://arxiv.org/abs/2612.07802)
6. 当AI智能体力有不逮：评估计算机使用智能体的非视觉交互能力 / When AI Agents Fall Short: Evaluating Computer-Use Agents for Nonvisual Interaction [arXiv:2612.07780](https://arxiv.org/abs/2612.07780)
7. Agent One技术报告 / Agent One Technical Report [arXiv:2612.07771](https://arxiv.org/abs/2612.07771)
8. 哪些事实值得复查？面向神经符号LLM推理的证书引导证据重检 / Which Facts Deserve a Second Look? Certificate-Guided Evidence Reinspection for Neuro-Symbolic LLM Reasoning [arXiv:2612.07766](https://arxiv.org/abs/2612.07766)
9. 当教师跟随学生错误：恢复动作级自蒸馏 / When Teachers Follow Student Errors: Restoring Action-Level Self-Distillation [arXiv:2612.07712](https://arxiv.org/abs/2612.07712)
10. 面向任意发放率尺度不变稳定的脉冲神经网络初始化 / Spiking neural network initialization for scale-invariant stabilization at any spike rate [arXiv:2612.07709](https://arxiv.org/abs/2612.07709)
11. 零样本大语言模型能带来多少可用的科学知识？应用于热带气旋的受控评估协议 / How Much Usable Scientific Knowledge Do Zero-Shot LLMs Bring? A Controlled Evaluation Protocol Applied to Tropical Cyclones [arXiv:2612.07644](https://arxiv.org/abs/2612.07644)
12. RuleCast：将语言模型对现实世界规则的判断转化为时间序列基础模型可用的形式 / RuleCast: Translating Language-Model Judgments of Real-World Rules into Time Series Foundation Models [arXiv:2612.07602](https://arxiv.org/abs/2612.07602)
13. 从反事实推演中学习独立修复智能体 / Learning an Independent Repair Agent from Counterfactual Rollouts [arXiv:2612.07560](https://arxiv.org/abs/2612.07560)
14. UrbanAtlas：面向动态城市感知时空推理的智能体视觉语言模型 / UrbanAtlas: An Agentic Vision-Language Model for Spatio-Temporal Reasoning in Dynamic Urban Sensing [arXiv:2612.07530](https://arxiv.org/abs/2612.07530)
15. InterLat：基于依赖驱动的局部重执行的可编辑可组合推理工作区 / InterLat: Editable and Composable Reasoning Workspaces with Dependency-Driven Local Re-execution [arXiv:2612.07510](https://arxiv.org/abs/2612.07510)
16. CORE-MAS：面向协作式LLM智能体的反事实任务感知可恢复记忆 / CORE-MAS: Counterfactual, Task-Aware Recoverable Memory for Collaborative LLM Agents [arXiv:2612.07503](https://arxiv.org/abs/2612.07503)
17. JoyTwin：实时3D游戏中边思考边行动 / JoyTwin: Acting While Thinking in Real-Time 3D Games [arXiv:2612.07498](https://arxiv.org/abs/2612.07498)
18. Jev-Medical：在医学多选题上评估系统一模型 / Jev-Medical: Evaluating a System-One Model on Medical Multiple-Choice Questions [arXiv:2612.07479](https://arxiv.org/abs/2612.07479)
19. Lean-区块链智能体编程：在Lean 4中认证既有Python代码 / Lean-Blockchain Agentic Coding: Certifying Existing Python in Lean 4 [arXiv:2612.07467](https://arxiv.org/abs/2612.07467)
20. 演示：基于大语言模型和依赖图的Kubernetes意图驱动对话式根因分析 / Demo: Intent-Driven Conversational Root Cause Analysis in Kubernetes Using LLMs and Dependency Graphs [arXiv:2612.07373](https://arxiv.org/abs/2612.07373)
21. 超越暴力AutoML：一种AI驱动的时间序列模型自主发现方法 / Beyond Brute-Force AutoML: An AI-Driven Autonomous Method for Time-Series Model Discovery [arXiv:2612.07372](https://arxiv.org/abs/2612.07372)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
