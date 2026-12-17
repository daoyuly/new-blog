---
title: "22 篇 Agent 相关候选论文速览（2026-12-17）"
description: "2026-12-17 从 arXiv cs.AI 当日列表初筛 22 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-17 17:30:00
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

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 22 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（17 篇，标签可重叠）、Evaluation 评估基准（3 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [通过对语言模型权重施加扰动进行采样](#paper-1) — Other 其他
2. [电路板的单元测试：为AI硬件设计闭合反馈回路](#paper-2) — Other 其他
3. [CyberMaze：自动为AI代理构建多主机CTF场景](#paper-3) — Other 其他
4. [从行动到代理：基于因果模型构建规范的感知-行动回路](#paper-4) — Other 其他
5. [我们对齐了吗？](#paper-5) — Other 其他
6. [Lyncia-o1：通过交互式强化学习学习多会谈心理咨询](#paper-6) — Other 其他
7. [MolmoWeb2：用强化学习推进开源视觉网页代理](#paper-7) — Other 其他
8. [TrialCopilot：使用真实世界数据进行目标试验模拟的智能体AI系统](#paper-8) — Other 其他
9. [语义优于结构——论概念嵌入 grounding 的重要性](#paper-9) — Other 其他
10. [StatValidBench: Benchmarking Statistical Conclusion Support in Data Analysis Agents](#paper-10) — Evaluation 评估基准
11. [Confidently Noncompliant: Limits of Uncertainty-Based Monitoring for Delegated LLM Agents](#paper-11) — Other 其他
12. [Studying Mathematical Reasoning through the Gadget Game](#paper-12) — Other 其他
13. [Towards a medical world model: architecture, roadmap and endgame](#paper-13) — Engineering 工程架构
14. [DuplexGUI: Benchmarking Full-Duplex Interaction for GUI Agents](#paper-14) — Evaluation 评估基准
15. [An Email-Based Marine Data-Science Agent](#paper-15) — Other 其他
16. [BlueprintAgent v2: Relation-Level Agent Control for Constructing Structural Digital Assets from Technical Drawings](#paper-16) — Other 其他
17. [超越置信度：后果改变大语言模型的决策阈值](#paper-17) — Other 其他
18. [ProSeek-Bench：移动智能体知道该寻求什么与何时主动吗？](#paper-18) — Other 其他
19. [长期视野的安全性，短期视野的基准：对AI智能体护栏评估的批判性综述](#paper-19) — Evaluation 评估基准
20. [Loop-PNN：基于物理的振荡器网络的循环深度](#paper-20) — Other 其他
21. [记忆记忆的义务：DORY统一的SKOS记忆定义叙词表](#paper-21) — Memory 记忆系统
22. [面向跨国调查响应预测的层次语义分布自适应](#paper-22) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 17 |
| Evaluation 评估基准 | 3 |
| Engineering 工程架构 | 1 |
| Memory 记忆系统 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 创意与内容 | 1 |
| 数据分析 | 1 |
| 决策支持 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. 通过对语言模型权重施加扰动进行采样 / Sampling a Language Model by Perturbing Its Weights

> **原文**: [arXiv:2612.27227](https://arxiv.org/abs/2612.27227) · [PDF](https://arxiv.org/pdf/2612.27227) | **版本**: v1，提交于 2026-12-16 | **作者**: Akshat Gupta, Alexander Lu, Janice May Lin, Marquita Ellis, Leshem Choshen, Gopala Anumanchipalli, Chun-Liang Li | **主题标签**: Other 其他

**中文摘要：** 本文提出权重空间采样：不同于固定权重而在词元空间采样的常规做法，而是对模型权重施加扰动，相当于从以原模型为中心的模型分布中抽取整个模型，并始终取其top-1预测。作者定义了模型的top-1分布（每个词元成为邻近模型top-1预测的频率），通过对权重加各向同性高斯扰动求得，该分布在某些温度下与原模型的词元分布高度吻合；较大的扰动幅度对应更高温度，使扰动幅度成为控制随机变异的直接旋钮。在代码与数学基准的测试时扩展实验中，权重空间采样取得与词元空间采样相近的准确率，解决的问题大体相同。此外，仅扰动归一化层（占所研究模型参数不足0.01%）即可恢复全模型扰动的大部分变异，为测试时权重空间采样提供了参数高效的途径。

**原文摘要（英文）：** Language models do not have to be sampled in token space alone. They can also be sampled in weight space. Sampling from a language model usually means drawing tokens from its output distribution while the weights stay fixed. We instead do the reverse: we perturb the weights of a model, in effect drawing an entire model from a distribution of models centered around the original, and always pick its top-1 prediction. We call this process weight-space sampling, and show that the generations using weight-space sampling perform similar to standard token-space sampling. First, we define a model's top-1 distribution, the frequency with which each token is the top-1 prediction of nearby models, and show that it closely matches the original model's token distribution at some temperature. The top-1 distribution is found by adding isotropic Gaussian perturbations to the original model weights. Second, we show that larger perturbation magnitudes are best matched by higher temperatures, making weight-perturbation magnitude a direct knob for controlling the amount of stochastic variation produced by weight-space sampling. Third, we show that this correspondence extends beyond single-token sampling. In test-time scaling experiments on code and math benchmarks, weight-space sampling reaches similar accuracy to token-space sampling, solving largely the same problems. Finally, we show that perturbing only the normalization layers, which hold less than 0.01% of the parameters in the models we study, recovers most of the variation achieved by perturbing the entire model, giving a parameter-efficient path towards weight-space sampling at test time. With this work, we recast language model sampling from being a choice among tokens to a choice among nearby models.

<a id="paper-2"></a>

### 2. 电路板的单元测试：为AI硬件设计闭合反馈回路 / Unit Tests for Circuit Boards: Closing the Feedback Loop for AI Hardware Design

> **原文**: [arXiv:2612.27211](https://arxiv.org/abs/2612.27211) · [PDF](https://arxiv.org/pdf/2612.27211) | **版本**: v1，提交于 2026-12-16 | **作者**: Ruirong Huang, Zhe Ou, Jienan Chen, Zihan Wang, Renjie Zhao | **主题标签**: Other 其他 | **场景标签**: 创意与内容

**中文摘要：** AI代理可以设计电路板，但缺乏单元测试来检查自身修改。设计规则检查只覆盖制造商的几何规则，不涵盖各器件数据手册中的限制，违规往往数周后才在制成的板上暴露。本文提出PCBUnit，为电路板提供单元测试：其核心观察是测试预言已写在数据手册和标准中。该框架为每个器件按物理类别建立单元，由代理填写失效模式及其引用限值，每次模拟读数附带误差带；模拟无法判定的事项转为安全的台架步骤。代理编写模拟，但误差带计算与读数评分由框架完成，代理无法给自己的测试打分。在15个开源电路板上，PCBUnit检查的器件数量是仅提供相同模拟器和数据手册的裸代理的2.8倍，所有限值均引用自其引用页面，来自经验证模拟器的判定数是25倍；其台架计划可将风险降至0.1%（对比82%），且没有任何可能损坏电路板的步骤。

**原文摘要（英文）：** AI agents can design circuit boards, but they have no unit tests to check their own edits. Design-rule checks cover only the fabricator's geometry rules, not the limits in each part's datasheet, so violations of those limits surface weeks later on a built board. We present PCBUnit, a harness that gives circuit boards unit tests. Our key observation is that the test oracle is already written in datasheets and standards. The harness gives each part a cell per physics category, an agent fills in the failure modes and their quoted limits, and each simulated reading carries an error band. What simulation cannot decide becomes safe bench steps. The agent writes each simulation, but the harness computes the error band and grades the reading, so the agent cannot grade its own test. On 15 open-source boards, PCBUnit checked 2.8 times as many parts as a bare agent given the same simulators and datasheets, quoted every limit from the page it cited and took 25 times as many verdicts from validated simulators. Its bench plans would leave 0.1% of the risk (vs. 82%), with no step that could damage the board. More details can be found at https://hopwinslab.com/project/2027-MobiSys-PCBUnit.

<a id="paper-3"></a>

### 3. CyberMaze：自动为AI代理构建多主机CTF场景 / CyberMaze: Automatically Crafting Multi-Host CTF Scenarios for AI Agents

> **原文**: [arXiv:2612.27096](https://arxiv.org/abs/2612.27096) · [PDF](https://arxiv.org/pdf/2612.27096) | **版本**: v1，提交于 2026-12-16 | **作者**: Giovanni Dettori, Matteo Boffa, Danilo Giordano, Marco Mellia, Than Bui Minh, Dario Rossi | **主题标签**: Other 其他

**中文摘要：** 单目标基准难以考察基于LLM的渗透测试代理如何跨主机结合探索与利用。本文提出CyberMaze框架，可将现有漏洞环境自动转换为可复用的夺旗（CTF）挑战，并组装成具有可配置拓扑和访问依赖的多主机场景，同时收集代理与环境的执行轨迹。作者使用DeepSeek V4.1 Flash从50个漏洞环境生成CTF挑战，并以同模型的OpenCode在每次仅改变一个因素的受控场��中评估。代理会编写脚本自动执行重复遍历与利用、避免循环并在路径受阻时回溯；诱饵主机会增加探索开销，在对应主机可达之前发现凭据会阻碍脚本化遍历。在隔离状态下均能解决的四个目标被嵌入异构迷宫并增加侧枝后，夺旗成功率从12次中的12次降至10主机迷宫的10/12和30主机迷宫的4/12；在20次失败的CTF迷宫运行中，执行轨迹显示代理有13次到达了旗标主机。隔离状态下的成功可能高估代理跨主机夺旗的可靠性。

**原文摘要（英文）：** Single-target benchmarks offer limited insight into how LLM-based penetration testing agents combine exploration and exploitation across hosts. We present CyberMaze, a framework that automatically converts existing vulnerable environments into reusable capture-the-flag (CTF) challenges. It assembles them into multi-host scenarios with configurable topologies and access dependencies and collects execution traces from both the agent and its environment. We use CyberMaze with DeepSeek V4.1 Flash to generate CTF challenges from 50 vulnerable environments. We then evaluate OpenCode with the same model in controlled scenarios that vary one factor at a time. The agent writes scripts to automate repetitive traversal and exploitation, avoids cycles, and backtracks when a route is blocked. Decoy hosts increase exploration effort, and discovering credentials before the corresponding hosts are reachable can hinder scripted traversal. To test how well the agent combines these capabilities, we select four targets it consistently solves in isolation and embed them in heterogeneous mazes. We add side branches to increase maze size while preserving the original access dependencies. Flag retrieval falls from 12 of 12 runs in isolation to 10 of 12 in 10-host mazes and 4 of 12 in 30-host mazes. Across maze sizes, execution traces show that the agent reaches the flag host in 13 of the 20 failed CTF-maze runs. Success in isolation can therefore overstate how reliably an agent recovers flags across hosts.

<a id="paper-4"></a>

### 4. 从行动到代理：基于因果模型构建规范的感知-行动回路 / From Actions to Agents: Constructing canonical percept-action loops from causal models

> **原文**: [arXiv:2612.27078](https://arxiv.org/abs/2612.27078) · [PDF](https://arxiv.org/pdf/2612.27078) | **版本**: v1，提交于 2026-12-16 | **作者**: Joséphine Pazem, Hans J. Briegel, Lukas J. Fiderer | **主题标签**: Other 其他

**中文摘要：** 从代理性角度刻画自然与人工系统是跨学科难题：即便对同一可观测过程，被视为代理的对象也取决于所考虑的组织尺度及代理与环境的边界划分。本文提出一个框架，用因果模型规定每种表示必须复现的行为（包括可观测过程对干预的响应），建模者通过选择哪些可观测变量视为行动来划定代理-环境边界。在行动首要性、记忆马尔可夫性和因果一致性三条建模原则指导下，将每个候选代理构造为生成所选行动的记忆过程。作者证明：对任意行动选择，每个有限无环参考模型都存在规范的感知-行动回路表示；并阐明参考模型中的因果依赖如何约束可采纳的记忆架构，给出多代理模型的显式构造。一个条件独立结果将该框架与个体性的马尔可夫毯解释联系起来。以鱼群模型为例，通过改变行动变量的选择，可获得同一动力学的个体与群体两种描述。

**原文摘要（英文）：** Characterizing natural and artificial systems in terms of their agential properties is an interdisciplinary challenge. Part of the difficulty is that, even for the same observable process, what we regard as the agent can depend on the scale of organization we consider and on where we draw the boundary between agent and environment. We therefore ask how alternative agent-environment representations can be constructed and compared. Our proposed framework uses a causal model to specify the behaviour that each representation must reproduce, including how the observable process responds to interventions. Within this framework, the modeller draws the agent-environment boundary by choosing which observable variables to treat as actions. Guided by three modelling principles--action primacy, memory-Markovianity, and causal consistency--we construct every candidate agent as a memory process that generates the selected actions. We show that, for any choice of actions, every finite acyclic reference model admits a canonical percept-action loop representation. We further establish how causal dependencies in the reference model constrain admissible memory architectures and provide an explicit construction for multi-agent models. A conditional independence result links our framework to Markov blanket accounts of individuality. As an example, we vary the choice of action variables in a model of schooling fish to obtain individual and collective descriptions of the same dynamics.

<a id="paper-5"></a>

### 5. 我们对齐了吗？ / Are we aligned yet?

> **原文**: [arXiv:2612.27075](https://arxiv.org/abs/2612.27075) · [PDF](https://arxiv.org/pdf/2612.27075) | **版本**: v1，提交于 2026-12-16 | **作者**: Shiyun Dong, Minh Vu Pham, Jie Mei | **主题标签**: Other 其他

**中文摘要：** 大语言模型（LLM）是首个能产生开放式、类人语言的造物。越来越多研究表明其激活模式可预测人类神经响应，此类发现日益被视为LLM与大脑计算方式相似的证据，这种推理被一些人称为LLM主义（LLMorphism），即把流利语言当作心智证据的启发式。本文将脑-LLM对齐研究的主张分为由弱到强的四个层级，从线性可预测性直至将LLM视为认知理论，并指出更强的主张建立在薄弱的方法学基础之上：报告的对齐可能被多种混淆因素夸大，且高度依赖相似性度量的选择；此外，关于共享机制的主张在针对性、受控检验下往往不成立。最后，作者提出对齐研究在基于LLM观察对人类认知下结论前必须满足的设计原则。

**原文摘要（英文）：** Large language models (LLMs) are the first artifacts capable of producing open-ended, human-like language. A growing body of research suggests that their activation patterns can predict human neural responses. These findings are increasingly viewed as evidence that LLMs and brains compute similarly. This inference is called LLMorphism by some, a heuristic in which fluent language is treated as evidence of a mind. Here, we categorize the claims made by brain-LLM alignment studies into four levels of increasing strength, ranging from linear predictivity to LLMs as theories of cognition, and show that the stronger claims rest on weak methodological grounds. Reported alignment can be inflated by various confounds and is highly dependent on the choice of similarity measure. In addition, claims of a shared mechanism tend to fail under targeted, controlled testing. Finally, we present design principles that alignment studies must meet before drawing conclusions about human cognition based on observations from LLMs.

<a id="paper-6"></a>

### 6. Lyncia-o1：通过交互式强化学习学习多会谈心理咨询 / Lyncia-o1: Learning Multi-Session Counseling through Interactive Reinforcement Learning

> **原文**: [arXiv:2612.27068](https://arxiv.org/abs/2612.27068) · [PDF](https://arxiv.org/pdf/2612.27068) | **版本**: v1，提交于 2026-12-16 | **作者**: Shihao Xu, Weiling Chen, Zhenlin Zhang, Xinying Zhang, Mingcong Zuo, He Hu, Yuqi Zhang, Yuting Yan, Haiyang Geng, Dongjie Tao, Minghao Wang | **主题标签**: Other 其他

**中文摘要：** 在多会谈心理咨询中，干预会影响来访者在后续会谈中披露的内容。在录制对话上做监督微调（SFT）只能让模型模仿单条回复，无法观察来访者对自身干预的反应。本文提出Lyncia-o1，一个基于Qwen3-Omni-30B-A3B、结合SFT与交互式强化学习的中文心理咨询模型。作者构建了隐藏状态随对话演化并控制来访者披露内容的模拟来访者，将其与咨询师代理配对合成多会谈对话用于SFT，并检查格式、说话交替、重复和技能标注。RL课程逐步引入奖励标准、提高来访者难度、延长会谈后加入动态评分细则。在Omni-PsyBench文本赛道上，Lyncia-o1在两位评委下分别得7.45和9.23，低于双评委下得分最高的Claude Fable 5.2（7.49和9.28）；在语音赛道上，配备Talker的Lyncia-o1在五个模拟来访者上得9.41，高于最佳基线Claude Opus 5.5加语音合成（9.16）。在PsychEval上，Lyncia-o1取得所评估系统中最高的四量表均值（7.85）。模型与训练代码已开源。

**原文摘要（英文）：** In multi-session counseling, an intervention can shape what a client discloses in later sessions. Supervised fine-tuning (SFT) on recorded dialogues teaches a model to imitate individual replies but gives it no opportunity to observe how clients respond to its own interventions. We introduce Lyncia-o1, a Chinese counseling model that combines SFT with interactive reinforcement learning (RL) on Qwen3-Omni-30B-A3B. We build a simulated client whose hidden state evolves with the conversation and controls what the client discloses. We pair the simulator with a counselor agent to synthesize multi-session dialogues for SFT and check their format, speaker alternation, repetition, and skill annotations. Our RL curriculum progressively introduces reward criteria, increases client difficulty, and extends sessions before adding dynamic rubrics. On the Omni-PsyBench text track, Lyncia-o1 scored 7.45 and 9.23 under two judges, compared with 7.49 and 9.28 for Claude Fable 5.2, the highest-scoring system under both. On the speech track, Lyncia-o1 with Talker scored 9.41 across five simulated clients, compared with 9.16 for the highest-scoring baseline, Claude Opus 5.5 with text-to-speech synthesis. On PsychEval, Lyncia-o1 achieved the highest four-scale mean among the systems we evaluated (7.85). We release the model and training code at https://github.com/Lingxi-mental-health/Lyncia-o1

<a id="paper-7"></a>

### 7. MolmoWeb2：用强化学习推进开源视觉网页代理 / MolmoWeb2: Advancing Open Visual Web Agents with Reinforcement Learning

> **原文**: [arXiv:2612.27067](https://arxiv.org/abs/2612.27067) · [PDF](https://arxiv.org/pdf/2612.27067) | **版本**: v1，提交于 2026-12-16 | **作者**: Peter Sushko, Guang Yang, Mingqian Zheng, Shakti Senthil, Zixian Ma, Harsh Trivedi, Taylor Blanton, Taira Anderson, Ranjay Krishna, Noah A. Smith, Ashish Sabharwal, Pradeep Dasigi | **主题标签**: Other 其他

**中文摘要：** 网页代理通过直接操作浏览器来自动化复杂在线工作流，但当前最强的代理基于闭源API后的专有模型，少数开源替代方案也未公布训练细节，使从业者难以了解性能驱动因素。本文提出MolmoWeb2，一族2B、4B、9B和27B参数的完全开源视觉网页代理，位于规模与性能的帕累托前沿。MolmoWeb2-27B可与GPT-6.2 Astra和Fable 5.2竞争，在Online-Mind2Web上达75.3%，在长程基准Odysseys上完美解决46.0%的任务；最小的MolmoWeb2-2B仅需8GB显存，可在消费级硬件运行。作者分析了训练数据、运行框架、SFT、强化学习与安全各阶段：真实网站上的RL带来最大收益；采用单次调用LLM评委作奖励的异步训练循环使每步RL比其基础OpenWebRL同步循环快约3倍；RL消除了SFT模型的主要失败模式——重复循环最多减少3.7倍，在DeepShop上给出最终答案的比例从64.7%升至84.2%且步数更少；RL还催生SFT不具备的行为（回溯纠错、每步推理量增加3-4倍），使27B模型在WebTailBench2上从32.7%升至41.6%。安全成本低且对RL稳健：2B模型仅凭SFT中少量拒绝数据即可在WebTailBench-Refusals上拒绝96.7%的有害任务，仅奖励任务成功的RL只轻微降低该比例。模型、检查点、数据和代码均已发布。

**原文摘要（英文）：** Web agents automate complex online workflows by directly operating a web browser. The strongest agents today are built on proprietary models behind closed APIs, and the few open alternatives do not release the full details of their training procedures, leaving practitioners without a clear picture of what drives performance. To address this gap, we present MolmoWeb2, a family of fully open visual web agents at 2B, 4B, 9B, and 27B parameters that sits on the Pareto frontier of size and performance. MolmoWeb2-27B is competitive with GPT-6.2 Astra and Fable 5.2, reaching 75.3% on Online-Mind2Web and perfectly solving 46.0% of tasks on the long-horizon Odysseys benchmark, while MolmoWeb2-2B, the smallest released web agent, needs 8GB of GPU memory and runs on consumer hardware. We analyze every stage of the recipe: training data, harness design, supervised fine-tuning (SFT), reinforcement learning (RL), and safety. RL on live websites drives the largest gains. An asynchronous training loop with a single-call LLM judge as reward makes each RL step about 3x faster than the synchronous OpenWebRL loop it builds on, and RL fixes the main failure modes of the SFT model: repetition loops drop by up to 3.7x, and the agent finishes with an answer far more often (64.7% to 84.2% on DeepShop) while requiring fewer steps. RL also brings out behaviors SFT does not: the agent backtracks to recover from mistakes and reasons 3-4x more per step, lifting the 27B model from 32.7% to 41.6% on WebTailBench2. Safety is cheap to add and robust to RL: a small amount of refusal data in SFT is enough for the 2B model to refuse 96.7% of harmful tasks on WebTailBench-Refusals, and RL, which rewards task success alone, lowers this rate only slightly. We release the final models, intermediate checkpoints, data, and code, along with a Chrome extension for running MolmoWeb2 directly in the browser.

<a id="paper-8"></a>

### 8. TrialCopilot：使用真实世界数据进行目标试验模拟的智能体AI系统 / TrialCopilot: An agentic AI system for target trial emulation using real-world data

> **原文**: [arXiv:2612.27064](https://arxiv.org/abs/2612.27064) · [PDF](https://arxiv.org/pdf/2612.27064) | **版本**: v1，提交于 2026-12-16 | **作者**: Jonas Schröder, Jonas Schweisthal, Philip Heesen, Martin Bendszus, Stefan Feuerriegel | **主题标签**: Other 其他

**中文摘要：** 真实世界数据为临床治疗决策提供证据带来重大机遇，尤其是随机对照试验（RCT）不可行或无法开展时。然而，将临床问题转化为严谨的目标试验模拟（TTE）仍是复杂且耗资的过程，需要在研究设计、因果识别和统计分析上做出细致决策。本文提出TrialCopilot，一个给定治疗比较与关注结局后自动设计并执行TTE的智能体AI系统，由七个专门代理将TTE成熟最佳实践转化为可执行研究方案，并允许研究者审阅和修改各项决策；所有患者级计算均在本地执行以保护数据隐私。作者使用SEER项目数据（N=81,106）在两项临床应用中评估：骨肉瘤中，TrialCopilot重现了一项已发表的治疗顺序研究，估计术前化疗使五年生存率提高4.53个百分点（95% CI：-4.27至10.94）；肺癌中，其设计的全新TTE估计肺段切除术后五年死亡率比肺叶切除高8.17个百分点（95% CI：6.40至9.91）。两项估计均与已发表结果大体一致。

**原文摘要（英文）：** Real-world data offer substantial opportunities to generate evidence for clinical treatment decisions, particularly when randomized controlled trials (RCTs) are unavailable or infeasible. However, translating a clinical question into a rigorous target trial emulation (TTE) remains a complex and resource-intensive process, requiring careful decisions about study design, causal identification, and statistical analysis. Here, we introduce TrialCopilot, an agentic artificial intelligence (AI) system that automates the design and execution of TTEs given a specified treatment comparison and outcome of interest. TrialCopilot consists of seven specialized agents that translate established best practices for TTE into executable study protocols, while allowing investigators to review and revise individual decisions. All patient-level computations are performed locally to protect data privacy. We evaluated TrialCopilot in two clinical applications using data from the Surveillance, Epidemiology, and End Results (SEER) Program (N = 81,106). In osteosarcoma, TrialCopilot reconstructed a published treatment-sequencing study, with an estimated 4.53 percentage points (pp) higher five-year survival with chemotherapy before surgery (95% confidence interval [CI]: -4.27 to 10.94). In lung cancer, TrialCopilot designed a de novo TTE with an estimated 8.17 pp higher five-year mortality after segmentectomy than lobectomy (95% CI: 6.40 to 9.91). Both estimates were broadly consistent with published findings. Overall, TrialCopilot offers a path toward more rigorous, transparent, accessible, and scalable TTEs, with the potential to accelerate evidence generation for clinical decision-making.

<a id="paper-9"></a>

### 9. 语义优于结构——论概念嵌入 grounding 的重要性 / Semantics over structure - on the importance of Grounding Concept Embeddings

> **原文**: [arXiv:2612.26993](https://arxiv.org/abs/2612.26993) · [PDF](https://arxiv.org/pdf/2612.26993) | **版本**: v1，提交于 2026-12-16 | **作者**: Davide Cavicchini, Yesun-Erdene Jargalsaikhan, Fausto Giunchiglia, Jacopo Staiano | **主题标签**: Other 其他

**中文摘要：** 大语言模型通过文本模式隐式获取世界知识，其潜在表示不透明、难以检查和修改。本文研究精选知识图谱能否作为可控、可编辑的语义层来为这些模型提供 grounding。基于 Universal Knowledge Core（UKC）生成知识图谱嵌入（KGE），并检验其复现 LLM 表示中几何结构（如层级正交性）的能力。为区分真正的语义对齐与高维伪影，作者引入保留图统计但破坏语义关系的

**原文摘要（英文）：** Large Language Models (LLMs) acquire world knowledge implicitly through textual patterns, resulting in latent representations that are opaque, difficult to inspect, and challenging to edit. This work investigates whether curated Knowledge Graphs (KGs) can serve as a controlled, editable semantic layer to ground these models. Using the Universal Knowledge Core (UKC), we generate Knowledge Graph Embeddings (KGEs) and test their ability to replicate the geometric structures, such as hierarchical orthogonality, found in LLM representations. To distinguish between genuine semantic alignment and mere high-dimensional artifacts, we introduce a "scrambled" version of the UKC that preserves graph statistics while destroying semantic relations. Our results demonstrate that while KGEs can successfully recreate the geometric properties of both true and scrambled worlds, the alignment between KGEs and LLM embeddings depends on the semantic integrity of the underlying graph. These findings suggest that curated knowledge bases can act as a valid semantic layer that is, by construction, inspectable and editable; a property we argue makes it a promising direction for correcting LLM representations.

<a id="paper-10"></a>

### 10. StatValidBench: Benchmarking Statistical Conclusion Support in Data Analysis Agents

> **原文**: [arXiv:2612.26972](https://arxiv.org/abs/2612.26972) · [PDF](https://arxiv.org/pdf/2612.26972) | **版本**: v1，提交于 2026-12-16 | **作者**: Liang You, Jingzhuo Hu, Zhiyin Zhou, Chuchu Wu, Di Zhu, Ziwei Wang, Chen Xie | **主题标签**: Evaluation 评估基准 | **场景标签**: 数据分析

**原文摘要（英文）：** Data-analysis agents are often evaluated by whether they execute code or complete a requested workflow. Operational success, however, does not guarantee that the final statistical conclusion follows from the data under the stated study conditions. We introduce StatValidBench to evaluate this context-to-conclusion chain directly. The benchmark pairs 72 controlled simulation tasks across six statistical settings - with answer keys recomputed from prespecified executable analyses - with 20 public-data tasks whose keys are confirmed by statistical experts from complete task and reproducible analysis records. To address this chain, StatValidAgent uses a design-aware, tool-using workflow that reconstructs the statistical target, executes an analysis, records decision-relevant evidence, and verifies the evidence-to-answer link before finalization. Across six models on the simulation tasks, StatValidAgent raises answer support from 320/432 (74.1%) to 369/432 (85.4%), with positive aggregate gains for every model and statistical setting. Against three comparator scaffolds across four models, it also achieves the highest observed support for each model on both simulation and public-data tasks. Together, StatValidBench directly measures whether statistical conclusions are supported, and StatValidAgent improves aggregate answer support across models, statistical settings, and public-data tasks.

<a id="paper-11"></a>

### 11. Confidently Noncompliant: Limits of Uncertainty-Based Monitoring for Delegated LLM Agents

> **原文**: [arXiv:2612.26947](https://arxiv.org/abs/2612.26947) · [PDF](https://arxiv.org/pdf/2612.26947) | **版本**: v1，提交于 2026-12-16 | **作者**: Aymen Fakhreddine | **主题标签**: Other 其他

**原文摘要（英文）：** Delegated LLM agents act for a principal, yet text written by third parties, such as a product listing, can redirect them. Monitors that flag suspicious steps for human audit are a basic safeguard, and model uncertainty is often proposed as a cheap signal for them. We test whether semantic entropy at a worker step flags deviations from the principal's instructions in a controlled delegation pipeline: a scripted manager asks an LLM worker to choose a hotel that meets three client requirements, given clear instructions, unclear instructions, or clear instructions plus an indirect prompt injection in one hotel's listing. Across 2,700 worker steps from two model families and three task seeds, with thresholds set on half of the tasks and all results reported on the other half, semantic entropy fails to flag deviations under injection. It is at chance for Qwen2.5-7B (AUROC 0.49) and below chance for Llama-3.1-8B (0.29; 0.35 against clean compliant steps only), which followed the injection in about 90\% of tasks and was more confident when it did. A step-by-step LLM judge detects the same deviations (AUROC 0.81--0.83), but only when the violated requirement is in its input: when the requirement was lost before reaching the worker, the judge has no signal or points the wrong way. Combining both monitors with an OR rule catches fewer deviations under injection than the judge alone. A confident agent is not necessarily a loyal one: oversight of delegated agents has to check actions against what the principal actually asked.

<a id="paper-12"></a>

### 12. Studying Mathematical Reasoning through the Gadget Game

> **原文**: [arXiv:2612.26859](https://arxiv.org/abs/2612.26859) · [PDF](https://arxiv.org/pdf/2612.26859) | **版本**: v1，提交于 2026-12-16 | **作者**: Jonas Bayer, Jacob Loader, Katherine M. Collins, Josephine Lee, Samuel Cheyette, Tracey Mills, Simon Frieder, Adrian Weller, Joshua B. Tenenbaum, W. T. Gowers | **主题标签**: Other 其他

**原文摘要（英文）：** Mathematicians regularly come up with multi-step solutions to difficult problems, formulating intermediate statements, deciding which ones to attempt to prove, and judging when to start, stop, or come back to a question. While critical to expert mathematical reasoning, such cognitive feats are not restricted to those with substantial mathematical training. What drives these and similar cognitive processes in people (and machines) across a broad range of mathematical experience? Studying mathematical reasoning is challenging, in part because of a lack of engaging yet controlled environments in which to do so. We introduce a new game -- the Gadget Game -- for this purpose. As a proof of concept, we show that any instance of the semigroup word problem can be encoded as a level, so the game can in principle express any formal statement. In practice, however, we create levels by manually translating mathematical statements; the resulting puzzles do not require in-depth mathematical knowledge and are often enjoyable to play. This makes the game suitable for large online studies with a broad range of participants and potentially serving as an engaging environment for people to develop their own reasoning capacities. Here, we introduce the Gadget Game framework and provide an initial glimpse into some human play behaviour through a think-aloud study with two experienced mathematics students. We believe the Gadget Game is a ripe domain for interesting research in mathematical reasoning across natural and artificial intelligence.

<a id="paper-13"></a>

### 13. Towards a medical world model: architecture, roadmap and endgame

> **原文**: [arXiv:2612.26808](https://arxiv.org/abs/2612.26808) · [PDF](https://arxiv.org/pdf/2612.26808) | **版本**: v1，提交于 2026-12-16 | **作者**: Xiaofan Zhang, Hongsheng Li, Qi Dou, Xiangde Luo, Jingsheng Lin, Xiaolong Qi, Kang Li, Jiahong Dong, Xianqun Fan, Dimitris Metaxas, Guang Ning, Shaoting Zhang | **主题标签**: Engineering 工程架构

**原文摘要（英文）：** Artificial intelligence (AI) systems can now interpret medical images, take a patient history through dialogue and, increasingly, act as agents. To learn from the consequences of their actions, these agents need an environment that can simulate those consequences. Patient care offers little room for learning by trial and error. Medicine has used simulation for decades to practice encounters, rehearse procedures and study how patients respond to treatment. It also organizes its knowledge into practice, form and function. We argue that medicine's simulators and this division of its knowledge, combined with recent advances in world models, define the architecture of a medical world model. It has three layers that follow this division: an interactive layer for encounters and procedures, a structural layer for anatomy, and a dynamic layer for physiology and the course of health and disease over time. Each layer is checked against the discipline it draws on, and approaches to world modeling from AI and from medicine can each contribute to one or more layers. Models of each layer, now mostly built and used separately, would first be coupled decision by decision and then integrated into one jointly learned model. The endgame is a model from which a digital twin can be made for each person and updated as their condition changes. On that twin, a treatment's outcome over days, months and years could be forecast before it is given. The same model could also be sampled as a virtual population or populated with a hospital's patients, staff and resources, to serve drug and device development, the training of clinicians, the testing of AI agents and the organization of care.

<a id="paper-14"></a>

### 14. DuplexGUI: Benchmarking Full-Duplex Interaction for GUI Agents

> **原文**: [arXiv:2612.26760](https://arxiv.org/abs/2612.26760) · [PDF](https://arxiv.org/pdf/2612.26760) | **版本**: v1，提交于 2026-12-16 | **作者**: Haowen Hu, Liuxin Zhang, Hui Li, Pengzhou Cheng, Zhuosheng Zhang | **主题标签**: Evaluation 评估基准

**原文摘要（英文）：** Despite advances in visual grounding and multi-step task execution, GUI agents are commonly evaluated under pre-specified task requirements that remain fixed throughout execution. In practice, user intent and interface states continue to evolve during execution, requiring bidirectional interaction in which new user feedback guides subsequent actions and GUI observations inform clarification or intervention. We introduce DuplexGUI, a benchmark for full-duplex GUI interaction, where bidirectional communication proceeds concurrently with task execution. DuplexGUI evaluates responsiveness, proactivity, and task coordination across web, mobile, and desktop environments through five tasks. It comprises 2,831 fixed interaction instances, supplemented by model-specific coordination episodes. The benchmark separates interaction decisions from execution outcomes, assesses the need for intervention in paired contexts, and checks whether agents preserve task requirements and progress when adapting or switching tasks. We evaluate eight systems spanning framework-based, collaborative, and native-duplex configurations. Results reveal a substantial gap between understanding user input and acting on it. Among updates correctly understood by collaborative frontends, only 18.18-34.48% are successfully executed. Paired evaluations expose both missed interventions and redundant questions, while coordination episodes reveal failures to follow priorities and complete resumed work. These findings highlight the need to evaluate how communication shapes ongoing execution and identify state-grounded intervention, effective task redirection, and context retention as key challenges for full-duplex GUI agents.

<a id="paper-15"></a>

### 15. An Email-Based Marine Data-Science Agent

> **原文**: [arXiv:2612.26727](https://arxiv.org/abs/2612.26727) · [PDF](https://arxiv.org/pdf/2612.26727) | **版本**: v1，提交于 2026-12-16 | **作者**: Willi Rath, Valentin Buck, Johannes F. Loser, Timm Schoening | **主题标签**: Other 其他

**原文摘要（英文）：** Agents built on large language models (LLMs) can find data, write and run code, and produce figures and reports, but there are concerns about data security, intellectual property, and the correctness of the results. Open marine data avoid some of these concerns and hence may offer a low-risk testbed. Here we report on a seven-week pilot of a marine data-science agent that researchers used by plain email, with a focus on the technical setup and its use in practice. We chose email because every prospective user can use it without installing anything and without further support. Guided by curated skills, the agent works in a sandbox and returns files, a reproducibility pack (repro pack) with the code and data sources, and, after larger analyses, a PDF report checked by a review agent. Incoming and outgoing emails pass automatic checks. The 18 users, who were selected and briefed and who included the developers, sent 144 requests in 65 sessions, and the system answered 143 of them, with a median time to answer of 13 min and accumulated LLM costs of about 205 USD. Asynchronous work by email shifts the balance between asking the user and deciding alone, and this balance needs tuning. Production use needs more independent checks of the results.

<a id="paper-16"></a>

### 16. BlueprintAgent v2: Relation-Level Agent Control for Constructing Structural Digital Assets from Technical Drawings

> **原文**: [arXiv:2612.26617](https://arxiv.org/abs/2612.26617) · [PDF](https://arxiv.org/pdf/2612.26617) | **版本**: v1，提交于 2026-12-16 | **作者**: Zhouyuan Xu, Chen Yang, Haoyang Zhao, Youquan He, Jiansheng Fan, Chen Wang | **主题标签**: Other 其他

**原文摘要（英文）：** Computable structural digital assets of existing buildings provide a physical substrate for embodied-agent environments, physics-grounded world modeling, and lifecycle digital twins. Constructing these assets from scanned drawings remains largely manual because structural relations are distributed across high-resolution, information-dense sheets and jointly encoded by graphics, text, tables, and cross-view conventions. Whole-sheet downsampling obscures fine-grained structural cues, while exhaustive high-detail reading exceeds finite visual-context and reasoning budgets and fragments cross-sheet interpretation. We introduce BlueprintAgent v2, which combines tool-augmented local reading with heterogeneous drawing interpretation to construct a project-level 3D asset with explicit topology and physical properties. It compiles an asset specification into relation requirements whose stable identities direct selective inspection, delimit authorized revisions, and trigger revalidation of affected relations, closing the loop from drawing perception to verifiable asset completion. Across 50 civil-engineering projects under matched conditions, BlueprintAgent v2 achieves 0.926 project-level relation F1, an absolute improvement of 0.165 over a v1-style reactive agent. The resulting structural digital assets retain traceable source links and compile deterministically into OpenSees models.

<a id="paper-17"></a>

### 17. 超越置信度：后果改变大语言模型的决策阈值 / Beyond Confidence: Consequences Shift Decision Thresholds in Large Language Models

> **原文**: [arXiv:2612.26552](https://arxiv.org/abs/2612.26552) · [PDF](https://arxiv.org/pdf/2612.26552) | **版本**: v1，提交于 2026-12-16 | **作者**: Sherry Dongqi Bao, Weida Wang, Todd A. Hare | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 大语言模型日益影响重大决策，错误输出会带来风险，拒答则丧失潜在收益。已有研究对LLM是否及如何响应提示的利害关系（如积分激励、金钱回报或健康社会后果）结论不一。本文基于元认知与决策理论设计三阶段实验：模型先在 Neutral 与含利害提示下独立回答强制选择题以测试准确率；锁定其中性回答后，后续阶段获取言语置信度并在有/无该置信度报告的条件下测试提交或弃权决策。在GPT-5.2、Claude Sonnet 5.5、DeepSeek-V3和Gemma 3 27B上，更高的利害不改变强制选择准确率，对置信度影响微弱且不一致，却一致地增加弃权率，即使置信度保持恒定。提示期望值计算与原生测试时推理会减弱或消除这种高利害谨慎，尤其当后果被量化而非定性描述时，表明这种非推理式的谨慎是对高利害线索的默认启发式反应。更严格的提交阈值并未提升准确率或置信度区分度。由于高利害谨慎未提升整体正确决策率且对线性效用很少有益，作者主张开发将校准置信度与显式决策规则结合的系统。

**原文摘要（英文）：** Large language models (LLMs) increasingly inform consequential decisions, where erroneous outputs risk harm and withholding a response forfeits potential benefits. Yet prior studies report mixed findings on whether and how LLMs respond to prompted stakes (e.g., point incentives, monetary payoffs, or health and social consequences), leaving unresolved whether such cues alter factual accuracy, confidence monitoring, or the decision threshold for abstaining. Drawing on metacognitive and decision theory, we design a three-stage experiment. Models first answer forced-choice questions independently under neutral and staked prompts to test accuracy; locking each model's neutral answer, downstream stages then elicit verbal confidence and test submit-or-abstain decisions with or without that confidence report. Across GPT-5.2, Claude Sonnet 5.5, DeepSeek-V3, and Gemma 3 27B, higher stakes leave forced-choice accuracy unchanged and shift confidence only weakly and inconsistently, yet consistently increase abstention, even when confidence is held constant. Prompted expected-value calculation and native test-time reasoning attenuate or eliminate this high-stakes caution, especially when consequences are quantified rather than qualitative, suggesting that direct, non-reasoning caution reflects a default heuristic response to high-stakes cues rather than stable risk and loss preferences or a reasoning-invariant value-alignment constraint. Critically, the stricter submission thresholds do not improve accuracy or confidence discrimination in our tests. Our findings that high-stakes caution doesn't improve overall correct-decision rates and rarely benefits linear utility motivate the development and use of systems that pair calibrated confidence with explicit decision rules.

<a id="paper-18"></a>

### 18. ProSeek-Bench：移动智能体知道该寻求什么与何时主动吗？ / ProSeek-Bench: Do Mobile Agents Know What to Seek and When to Proact?

> **原文**: [arXiv:2612.26541](https://arxiv.org/abs/2612.26541) · [PDF](https://arxiv.org/pdf/2612.26541) | **版本**: v1，提交于 2026-12-16 | **作者**: Jie Yin, Mu Qiao, Sitong Gong, Zhiyi Gong, Chengyi Wang, Lu Zhang, Huchuan Lu, Yunzhi Zhuge | **主题标签**: Other 其他

**中文摘要：** 本文提出ProSeek-Bench，一个在线需求承诺基准，联合评估主动式移动助手中的隐式需求识别、证据获取与干预时机。为检验合理的需求预测能否转化为及时且有证据支持的协助，作者构建了373个可回放片段，涵盖GUI-Only、Active和Long-Term三种设置，将GUI流与可查询的、动态演变的用户手机世界配对，从而区分可得事实与智能体实际获取的证据。在无显式请求时，智能体可通过只读查询Search、Wait或Commit提案。人工裁决的参考支持嵌套的需求-时机-证据评分，检查提案是否匹配需求、是否落在选项特定的干预窗口内、以及是否以承诺前获取的证据支持的事实前提解决关键要求。在共享框架下测试13个多模态模型，最强者Need F1达61.0，但Evidence F1仅42.6，揭示超出需求识别之外的失败。消融显示Search对Active片段尤其有益；移除持久状态使四个模型在Long-Term设置下Evidence F1下降63.9%-78.2%。模型仍会错过应干预的机会并做出不必要的承诺。

**原文摘要（英文）：** We propose ProSeek-Bench, a benchmark for online need commitment that jointly evaluates implicit-need recognition, evidence acquisition, and intervention timing in proactive mobile assistance. To examine whether plausible need predictions translate into timely, evidence-supported assistance, we construct 373 replayable episodes across GUI-Only, Active, and Long-Term settings, pairing GUI streams with evolving, queryable user-specific phone worlds. This design distinguishes available facts from evidence the agent actually acquires. Without explicit requests, agents Search through read-only queries, Wait, or Commit proposals. Human-adjudicated references support nested Need-Time-Evidence scoring that checks whether proposals match a need, fall within option-specific intervention windows, and resolve decisive requirements with factual premises supported by evidence acquired before commitment. Across 13 multimodal models under a shared harness, the strongest achieves 61.0 Need F1 but only 42.6 Evidence F1, revealing failures beyond need recognition. Ablations show that Search particularly benefits Active episodes, while removing persistent state reduces Long-Term Evidence F1 by 63.9-78.2% across four models. Models nevertheless continue to miss warranted opportunities and make unnecessary commitments. By connecting each proposal to its timing and acquired evidence, ProSeek-Bench provides a diagnostic testbed for developing reliable proactive mobile agents.

<a id="paper-19"></a>

### 19. 长期视野的安全性，短期视野的基准：对AI智能体护栏评估的批判性综述 / Long-Horizon Security, Short-Horizon Benchmarks: A Critical Review of AI Agent Guardrail Evaluation

> **原文**: [arXiv:2612.26529](https://arxiv.org/abs/2612.26529) · [PDF](https://arxiv.org/pdf/2612.26529) | **版本**: v1，提交于 2026-12-16 | **作者**: Vadim Liventsev, Arseny Kravchenko, Joey Orlando, Innokentii Konstantinov, Ildar Iskhakov, Matvey Kukuy | **主题标签**: Evaluation 评估基准

**中文摘要：** 现有逾百个基准声称评估AI智能体的安全、安保或护栏，但各基准间的系统排名几乎不一致（Kendall's W=0.10, p=0.94），且几乎每篇新防御论文仍自建评测套件。作者认为这些症状源于同一结构性根源：智能体安全本质上是情境化和长期视野的，而评估生态继承了无状态NLP内容审核的短期、去情境化快照范式。���能体的安全性无法从孤立的工具调用、表层轨迹或简短交互判断，而取决于组织情境（权限、显式政策、来源与工具语义）与轨迹视野（先前读取、已承诺的前置条件、干预后恢复与累积人类代价）。作者对150个基准按十族和八个操作轴编目，发现0/150占据部署证据角落；将反复出现的评估失败归因于情境盲视、视野压缩与测量混淆，解释护栏开发者为何自建套件（41/150），并给出如何使用现有套件、四部分报告底线以及为部署证据解耦共享环境的方案。

**原文摘要（英文）：** Well over a hundred benchmarks now claim to evaluate safety, security, or guardrails for AI agents, yet system rankings across them show essentially no agreement (Kendall's $W=0.10$, $p=0.94$) and nearly every new defense paper still invents its own suite. We argue that these symptoms share a single structural root: agentic security is fundamentally contextual and long-horizon, whereas the evaluation ecosystem inherited a short-horizon, decontextualized snapshot paradigm from stateless NLP moderation. An agent's safety cannot be judged from an isolated tool call, surface trace, or brief interaction; it depends jointly on organizational context (authority, explicit policy, provenance, and tool semantics) and trajectory horizon (prior reads, committed prerequisites, post-intervention recovery, and cumulative human cost). Cataloguing 150 benchmarks across ten families and eight operational axes, we find that 0/150 occupy the deployment-evidence corner. We trace recurring evaluation failures to context blindness, horizon compression, and measurement confounding, explaining why guardrail developers build bespoke suites (41/150), and outline how to use existing suites today, a four-part reporting floor, and decoupled shared environments for deployment evidence.

<a id="paper-20"></a>

### 20. Loop-PNN：基于物理的振荡器网络的循环深度 / Loop-PNN: Recurrent Depth for Physics-Based Oscillator Networks

> **原文**: [arXiv:2612.26501](https://arxiv.org/abs/2612.26501) · [PDF](https://arxiv.org/pdf/2612.26501) | **版本**: v1，提交于 2026-12-16 | **作者**: Yue Zhang | **主题标签**: Other 其他

**中文摘要：** 本文提出Loop-PNN，将基于物理的神经网络（PNN）的堆叠独立层替换为前投影+共享物理核心循环K次+后投影的循环深度扩展。动力学遵循复值振荡器场上的统一状态方程，由八算子物理核心实现：相干核、Boltzmann占据、Lorentz共振、软因果掩码、延迟相位、驻波、共振非线性与能量归一化。因果性是结构性的——因果核合并进softmax logits，使损失对未来输入的梯度构造性为零。Kuramoto序参量作为物理停机信号替代学习的门。在中文古典诗歌基准（424,676首诗；31.9M tokens）上，Loop-PNN有7,928,124个参数、零Transformer组件，在严格留出的200首诗集合上达到NLL 1.5160；从零训练20,000步达4.4230。作者指出广被引用的val NLL 0.0941是在与训练同语料的验证集上测得——在每参数约4 token条件下属于记忆化伪迹，不能作为泛化指标；干净协议下标签条件差异为-0.0222。报告了三个负结果（纯文本SFT、格式蒸馏和GRPO+RL均未超过预训练）、四路消融以及循环从4加深到8轮仅使NLL变化0.0005。

**原文摘要（英文）：** We introduce Loop-PNN, a recurrent-depth extension of physics-based neural networks (PNNs) that replaces stacked independent layers with a pre-projection + shared physical core looped K times + post-projection topology. Dynamics follow a unified state equation over a complex-valued oscillator field, realized by an eight-operator physics core: coherence kernel, Boltzmann occupancy, Lorentz resonance, soft causal mask, retarded phase, standing wave, resonance nonlinearity, and energy normalization. Causality is structural -- the causal kernel is merged into the softmax logits, so the loss gradient w.r.t. future inputs vanishes by construction. A Kuramoto order parameter serves as a physical halting signal, replacing learned gates. On a Chinese classical poetry benchmark (424,676 poems; 31.9M tokens), Loop-PNN has 7,928,124 parameters, zero Transformer components, and reaches NLL 1.5160 on a strictly held-out 200-poem set; from-scratch training for 20,000 steps reaches 4.4230. We show that the widely cited "val NLL 0.0941" was measured on a validation split drawn from the same corpus as training -- a memorisation artefact given about 4 tokens per parameter -- and is invalid as a generalisation metric; under a clean protocol the label-condition gap is -0.0222. We report three negative results (plain-language SFT, format distillation, and GRPO+RL all failed to beat pretraining), a four-way ablation separating cross-coupling from sequence length, and that deepening the loop from 4 to 8 rounds changes NLL by only 0.0005. Code and weights are released at github.com/xuanxixue/AetherPoem-PNN (Apache-2.0); the paper is under CC BY 4.0.

<a id="paper-21"></a>

### 21. 记忆记忆的义务：DORY统一的SKOS记忆定义叙词表 / The Duty to Remember Memory: the DORY Unified SKOS Thesaurus of Memory Definitions

> **原文**: [arXiv:2612.26458](https://arxiv.org/abs/2612.26458) · [PDF](https://arxiv.org/pdf/2612.26458) | **版本**: v1，提交于 2026-12-16 | **主题标签**: Memory 记忆系统

**中文摘要：** 记忆系统在多个领域被研究：心理学与认知神经科学探索人类记忆，知识管理领域数十年调研并设计企业记忆，人工智能研究则发展了包括最新智能体记忆架构在内的多种记忆。因此'记忆'一词及其衍生词在不同领域含义各异、有时互不兼容，导致主张、方法与结果的混淆与错位。近期的AI智能体记忆框架要么借鉴其他领域的定义，要么自行诠释记忆的含义，使各方案难以比较。这促使作者构建统一各类记忆形式的叙词表。本文基于文献综述，引导构建了一个统一人类、企业与智能体记忆定义的SKOS叙词表，旨在作为可靠可复用的设计工具，促进科学交流以���对当前与未来记忆系统的记忆特性刻画。

**原文摘要（英文）：** Memory systems have been studied across multiple domains. Psychology and cognitive neurosciences studied human memory, knowledge management surveyed and designed corporate memories for decades, and artificial intelligence research developed many types of memories including the latest agentic memory architectures. As a result, the term ''memory'' and its derivatives are now used across many domains with different, sometimes incompatible meanings, which produces confusion and misalignment in the claims, methods and results. Recent memory frameworks for AI agents either draw definitions from other fields, or provide their own interpretation of what memory is, making it difficult to compare proposals. This motivates our work on a unified thesaurus of the different forms of memory. In this paper, we bootstrap a SKOS thesaurus unifying definitions of the human, corporate and agentic memories grounded in a literature review. Such a thesaurus aims to serve as a reliable and reusable design tool to facilitate scientific communication and memory characterization of current and future memory systems.

<a id="paper-22"></a>

### 22. 面向跨国调查响应预测的层次语义分布自适应 / Hierarchical Semantic Distribution Adaptation for Cross-National Survey Response Prediction

> **原文**: [arXiv:2612.26457](https://arxiv.org/abs/2612.26457) · [PDF](https://arxiv.org/pdf/2612.26457) | **版本**: v1，提交于 2026-12-16 | **作者**: Jinguang Gu, Zixiang Meng, Haijiang Liu | **主题标签**: Other 其他

**中文摘要：** 大规模价值观调查为研究与政策提供依据，但成本高、耗时多。大语言模型的进展使得高效自动预测群体级响应分布成为可能，可用于初步测试。已有工作探索了提示与微调语言模型进行模拟，却很少利用选项的层次语义结构作为更准确预测的优化信号。为此，作者提出面向跨国调查分布预测的语义粗到细框架SemC2F：先自适应地对相关选项分组以构建其语义结构，再通过两阶段优化先后学习高阶语义与组内更细差异。在世界价值观调查第七波（63个国家）上的五个模型中，SemC2F取得最佳总体分布对齐，较基线平均将1-JSD提升3%-10%，并将Earth Mover's Distance降低2%-20%。协议分析进一步表明，全参数到LoRA的训练在效率与对齐间取得最佳平衡，粗阶段JSD配合细阶段KL散度构成最优损失配置。尽管未见问题仍具挑战性，SemC2F为跨国调查响应估计提供了实用且具成本效益的辅助工具。

**原文摘要（英文）：** Large-scale value surveys inform research and policy but are costly and time-intensive. Advances in large language models (LLMs) enable efficient automatic prediction of group-level response distributions for preliminary testing. Prior work explores prompting and fine-tuning language models for simulation, yet rarely exploits the hierarchical semantic structure of options as an optimization signal for more accurate predictions. To investigate this signal, we introduce the Semantic Coarse-to-Fine Framework (SemC2F) for cross-national survey distribution prediction. SemC2F first adaptively groups related options to construct their semantic structure, and then applies two-stage optimization to sequentially learn high-order semantics and finer within-group differences. Across five models on World Values Survey Wave~7 (63 countries), SemC2F achieves the best overall distributional alignment, improving one minus Jensen--Shannon distance (1-JSD) by 3%--10% and reducing Earth Mover's Distance (EMD) by 2%--20% on average over baselines. Protocol analyses further show that full-parameter-to-Low-Rank Adaptation (LoRA) training best balances efficiency and alignment, while pairing coarse-stage JSD with fine-stage Kullback--Leibler divergence yields the optimal loss configuration. Although unseen questions remain challenging, SemC2F offers a practical and cost-effective auxiliary tool for cross-national survey response estimation.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/17 17:30:06（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. 通过对语言模型权重施加扰动进行采样 / Sampling a Language Model by Perturbing Its Weights [arXiv:2612.27227](https://arxiv.org/abs/2612.27227)
2. 电路板的单元测试：为AI硬件设计闭合反馈回路 / Unit Tests for Circuit Boards: Closing the Feedback Loop for AI Hardware Design [arXiv:2612.27211](https://arxiv.org/abs/2612.27211)
3. CyberMaze：自动为AI代理构建多主机CTF场景 / CyberMaze: Automatically Crafting Multi-Host CTF Scenarios for AI Agents [arXiv:2612.27096](https://arxiv.org/abs/2612.27096)
4. 从行动到代理：基于因果模型构建规范的感知-行动回路 / From Actions to Agents: Constructing canonical percept-action loops from causal models [arXiv:2612.27078](https://arxiv.org/abs/2612.27078)
5. 我们对齐了吗？ / Are we aligned yet? [arXiv:2612.27075](https://arxiv.org/abs/2612.27075)
6. Lyncia-o1：通过交互式强化学习学习多会谈心理咨询 / Lyncia-o1: Learning Multi-Session Counseling through Interactive Reinforcement Learning [arXiv:2612.27068](https://arxiv.org/abs/2612.27068)
7. MolmoWeb2：用强化学习推进开源视觉网页代理 / MolmoWeb2: Advancing Open Visual Web Agents with Reinforcement Learning [arXiv:2612.27067](https://arxiv.org/abs/2612.27067)
8. TrialCopilot：使用真实世界数据进行目标试验模拟的智能体AI系统 / TrialCopilot: An agentic AI system for target trial emulation using real-world data [arXiv:2612.27064](https://arxiv.org/abs/2612.27064)
9. 语义优于结构——论概念嵌入 grounding 的重要性 / Semantics over structure - on the importance of Grounding Concept Embeddings [arXiv:2612.26993](https://arxiv.org/abs/2612.26993)
10. StatValidBench: Benchmarking Statistical Conclusion Support in Data Analysis Agents [arXiv:2612.26972](https://arxiv.org/abs/2612.26972)
11. Confidently Noncompliant: Limits of Uncertainty-Based Monitoring for Delegated LLM Agents [arXiv:2612.26947](https://arxiv.org/abs/2612.26947)
12. Studying Mathematical Reasoning through the Gadget Game [arXiv:2612.26859](https://arxiv.org/abs/2612.26859)
13. Towards a medical world model: architecture, roadmap and endgame [arXiv:2612.26808](https://arxiv.org/abs/2612.26808)
14. DuplexGUI: Benchmarking Full-Duplex Interaction for GUI Agents [arXiv:2612.26760](https://arxiv.org/abs/2612.26760)
15. An Email-Based Marine Data-Science Agent [arXiv:2612.26727](https://arxiv.org/abs/2612.26727)
16. BlueprintAgent v2: Relation-Level Agent Control for Constructing Structural Digital Assets from Technical Drawings [arXiv:2612.26617](https://arxiv.org/abs/2612.26617)
17. 超越置信度：后果改变大语言模型的决策阈值 / Beyond Confidence: Consequences Shift Decision Thresholds in Large Language Models [arXiv:2612.26552](https://arxiv.org/abs/2612.26552)
18. ProSeek-Bench：移动智能体知道该寻求什么与何时主动吗？ / ProSeek-Bench: Do Mobile Agents Know What to Seek and When to Proact? [arXiv:2612.26541](https://arxiv.org/abs/2612.26541)
19. 长期视野的安全性，短期视野的基准：对AI智能体护栏评估的批判性综述 / Long-Horizon Security, Short-Horizon Benchmarks: A Critical Review of AI Agent Guardrail Evaluation [arXiv:2612.26529](https://arxiv.org/abs/2612.26529)
20. Loop-PNN：基于物理的振荡器网络的循环深度 / Loop-PNN: Recurrent Depth for Physics-Based Oscillator Networks [arXiv:2612.26501](https://arxiv.org/abs/2612.26501)
21. 记忆记忆的义务：DORY统一的SKOS记忆定义叙词表 / The Duty to Remember Memory: the DORY Unified SKOS Thesaurus of Memory Definitions [arXiv:2612.26458](https://arxiv.org/abs/2612.26458)
22. 面向跨国调查响应预测的层次语义分布自适应 / Hierarchical Semantic Distribution Adaptation for Cross-National Survey Response Prediction [arXiv:2612.26457](https://arxiv.org/abs/2612.26457)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
