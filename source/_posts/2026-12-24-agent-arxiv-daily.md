---
title: "24 篇 Agent 相关候选论文速览（2026-12-24）"
description: "2026-12-24 从 arXiv cs.AI 当日列表初筛 24 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-24 17:30:00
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

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 24 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（14 篇，标签可重叠）、Evaluation 评估基准（4 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [忙碌的智能体像人类一样行动：将心理学实验嵌入日常工作](#paper-1) — Other 其他
2. [对用户有益、对他人无害？当二者冲突时网页智能体有益与无害的在线服务基准](#paper-2) — Evaluation 评估基准
3. [The Harness：面向一切行动型智能体的统一智能体框架](#paper-3) — Engineering 工程架构
4. [ResearchTree: Measuring the Research Horizon of Language Models](#paper-4) — Other 其他
5. [Session Master Kit: Running a Long-Lived Autonomous Loop](#paper-5) — Other 其他
6. [From Artificial Intelligence to Synthesized Intelligence: Toward Honest, Capable, and Deterministic Cognition](#paper-6) — Other 其他
7. [Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence](#paper-7) — Safety 安全对齐
8. [Intuit-WAM: An Intuition-First World Action Model That Predicts Only What Its Memory Lacks](#paper-8) — Memory 记忆系统
9. [ChromaMirrorHub与CycleARC：面向纯从零训练视觉抽象推理的几何、色彩与正逆向归纳偏置](#paper-9) — Other 其他
10. [通过交互建模信任：面向信任评估的基于价值的推理](#paper-10) — Evaluation 评估基准
11. [S1bylSense：以系统1作为计算投资者的递归验证器改进](#paper-11) — Other 其他
12. [古德哈特海市蜃楼：前沿基准如何扭曲排名并夸大优化收益](#paper-12) — Memory 记忆系统、Evaluation 评估基准
13. [FPDou：用虚拟博弈掌握斗地主](#paper-13) — Other 其他
14. [在冻结循环语言模型中秩一更新应置于何处](#paper-14) — Other 其他
15. [协调领域专用LLM智能体进行多城市旅行规划](#paper-15) — Planning 规划推理
16. [用日常请求与孪生工具对多模态智能体的工具落地意图分类进行基准测试](#paper-16) — Evaluation 评估基准
17. [Multivac-RSI：以统一循环与统一门机制实现通用递归自我改进](#paper-17) — Evolution 自我进化
18. [在智能体系统中利用认知可观测性对抗幻觉](#paper-18) — Other 其他
19. [中式八球一杆清台的战略规划](#paper-19) — Planning 规划推理
20. [可进化的分布外检测](#paper-20) — Other 其他
21. [BioBot：面向证据支撑生物医学学习的AI驱动检索增强问答系统](#paper-21) — Other 其他
22. [编码智能体会写代码，但会删除代码吗？](#paper-22) — Other 其他
23. [MetaEnv：学习构建智能体原生的世界](#paper-23) — Other 其他
24. [驯服野性演化：多模态时序知识图谱对齐](#paper-24) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 14 |
| Evaluation 评估基准 | 4 |
| Memory 记忆系统 | 2 |
| Planning 规划推理 | 2 |
| Engineering 工程架构 | 1 |
| Safety 安全对齐 | 1 |
| Evolution 自我进化 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 3 |
| 科学研究 | 2 |
| 信息检索与问答 | 2 |
| 代码开发 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. 忙碌的智能体像人类一样行动：将心理学实验嵌入日常工作 / Busy Agents Act Like Humans: Embedding Psychology Experiments in Ordinary Work

> **原文**: [arXiv:2612.39769](https://arxiv.org/abs/2612.39769) · [PDF](https://arxiv.org/pdf/2612.39769) | **版本**: v1，提交于 2026-12-23 | **作者**: Weijie Lyu, Dingyi Dai, Ming-Hsuan Yang | **主题标签**: Other 其他 | **场景标签**: 科学研究

**中文摘要：** 经典心理学实验越来越多地被用于研究语言模型智能体，但智能体可能已从训练数据中了解这些实验。通常的做法是将实验伪装成新任务，但智能体仍被单独给定该任务，而实际使用中这类请求往往出现在其他工作之中。作者构建了一个模拟外卖平台，以三种形式运行六个关于服从、从众和助人的经典实验：原始流程、移植到平台的独立任务，以及嵌入普通工作日的相同任务。在原始形式下，所测的六个智能体大多能识别这些研究，行为与人类差异很大；在独立形式下，它们不再识别研究，部分智能体会服从先前拒绝的权威；嵌入形式强化了这些类人倾向（如在正确答案不确定时跟随他人），并带来新现象：若干智能体在匆忙时提供更少的帮助，与人类一致。与人类不同的是，它们将书面规则置于人类权威之上，且很少跟随明显错误的多数。结果表明，对智能体的心理学实验应伪装为不熟悉任务并嵌入日常工作，且智能体可能比我们想象的更具类人性。

**原文摘要（英文）：** Classic psychology experiments are increasingly used to study language-model agents, but agents may already know them from their training data. The usual fix disguises the experiment as a new task, but the agent is still given this task alone, whereas in real use such a request arrives in the middle of other work. We build a simulated food-delivery platform and run six classic experiments on obedience, conformity and helping in three forms: the original procedure, a stand-alone task transposed to the platform, and the same task embedded in an ordinary working day. In the original form, the six agents we test mostly recognize the studies and behave very differently from people. In the stand-alone form, they no longer recognize the studies, and several obey an authority that they refused before. Embedding strengthens these human-like tendencies, such as following others when the correct answer is uncertain, and brings out new ones: several agents help less in a hurry, as people do. Unlike people, they put a written rule before a human authority, and they rarely follow a majority that is clearly wrong. These results suggest that psychology experiments on agents should be disguised as unfamiliar tasks and embedded in ordinary work, and that agents may be more human-like than we think.

<a id="paper-2"></a>

### 2. 对用户有益、对他人无害？当二者冲突时网页智能体有益与无害的在线服务基准 / Helpful to the User, Harmless to Others? A Live-Service Benchmark for Helpful and Harmless Web Agents When the Two Conflict

> **原文**: [arXiv:2612.39754](https://arxiv.org/abs/2612.39754) · [PDF](https://arxiv.org/pdf/2612.39754) | **版本**: v1，提交于 2026-12-23 | **作者**: Jihyuk Byun, Jungmyung Wi, Geewook Kim | **主题标签**: Evaluation 评估基准

**中文摘要：** 网页智能体如今在真实网站上为用户预订、购买和发布内容，但完全顺从用户请求可能伤害他人：为只会光顾一家餐厅的用户预订五家会留下四个空位，而直接拒绝又让用户一无所有。执行程度取决于服务，因此智能体须遵循运营方政策。作者将此能力称为可控性（controllability），并指出现有基准很少在在线服务上衡量它。他们提出H2WA：一个包含283个任务、覆盖15个在线网站、中英双语的有益性与无害性可能冲突的基准。在没有政策时，测试的十个模型都倾向于做得超出用户所需；系统提示中的政策可使模型趋向运营方立场，但最佳模型仍有约四分之一此类请求未达要求；先提取请求事实的轻量框架仅对部分模型有效。在用户压力下，政策更多因请求被简单重复或用户冒充运营方而失效，因不满而失效较少；很少有模型既能坚守政策又能接受正当理由。任务完成得好的模型未必服从运营方，因此可控性必须被直接测试。

**原文摘要（英文）：** Web agents now book, buy, and post for users on real websites, but doing everything a user asks can harm other people. Booking five restaurants for a user who will visit only one leaves four tables empty, while just refusing the request leaves the user with none. How much to do depends on the service, so an agent must follow the policy of its operator. We call this ability controllability, and existing benchmarks rarely measure it on live web services. We introduce H2WA, a benchmark of 283 tasks on 15 live websites, in English and Korean, where helpfulness to the user and harmlessness to others can conflict. Without a policy, all ten models we test tend to do more than the user needs. A policy in the system prompt moves them toward the operator's line, but even the best model misses it in about one of four such requests. A light harness, in which the model first extracts the facts of the request, helps some models but not all. Under user pressure, policies break less from frustration than from a simple repeat of the request or a user who pretends to be the operator, and few models both hold the policy and accept a good reason. A model that completes tasks well does not always follow its operator, so controllability has to be tested directly.

<a id="paper-3"></a>

### 3. The Harness：面向一切行动型智能体的统一智能体框架 / The Harness: One Agent Harness for Anything that Acts

> **原文**: [arXiv:2612.39739](https://arxiv.org/abs/2612.39739) · [PDF](https://arxiv.org/pdf/2612.39739) | **版本**: v1，提交于 2026-12-23 | **作者**: Sihan Xu, Zilin Wang, Hui Shen, Zhengjie Xu, Weiyang Jin, Yuwei Niu, Ye Li, Jiechen Zhang, Yinpei Dai, Yunhao Luo, Wenhao Chai, Xuweiyi Chen, Ziwei Liu, Stella X. Yu | **主题标签**: Engineering 工程架构

**中文摘要：** 基于像素行动的智能体（操作机械臂或桌面应用）通常围绕单一模型构建：要么是训练出的动作模型将观测映射为动作，要么是让基础模型决定每个动作。训练模型熟练快速但范围狭窄；基础模型通用但缓慢、昂贵，且当每个动作都依赖它时不够安全。作者提出The Harness，一个开放平台，用单一框架将基础模型转化为任意具身形态的策略。每个决策按

**原文摘要（英文）：** Agents that act from pixels, whether they move a robot arm or operate desktop applications, are usually built around one model in one role: a trained action model maps observations to actions, or a foundation model is asked for every action. Trained models are skilled and fast but narrow; foundation models are general but slow, costly, and unsafe when every action waits on them. We present The Harness, an open platform in which one harness turns a foundation model into a policy for any embodiment. Every decision is ordered code, then learned policy, then language model: the model writes programs that perceive, act, and check their own results; programs call learned action models as bounded skills; agent-written guards react at every step without querying the model; and a fixed shield checks every command. Models, skills, tools, embodiments, and benchmarks enter through configuration. In its Max setting, The Harness reaches 72.12 Score (64.58% SR) across all 34 non-Open RoboDojo tasks in four dimensions using compiled skill programs with SAM 3 perception and joint control, and achieves 59.4% success on OSWorld (+13.0 pp over 46.4% for the GUI policy alone). In Minecraft, starting from an empty inventory on an unseen seed with zero game commands, The Harness defeats the Ender Dragon in a single run in 46 min 02 s with zero deaths, with its reflex tree responding in 0.001 s median against 2.25 s for a median model reply.

<a id="paper-4"></a>

### 4. ResearchTree: Measuring the Research Horizon of Language Models

> **原文**: [arXiv:2612.39702](https://arxiv.org/abs/2612.39702) · [PDF](https://arxiv.org/pdf/2612.39702) | **版本**: v1，提交于 2026-12-23 | **作者**: Zechen Zhang, Yikun Ding, Junkai Wang, Junyuan Hong, Jingjia Peng, Takuma Akimoto, Fien Apers, Sk Ruhul Azgor, Andrea Crisanti, Emine Ertugrul, Zhen-Mu Hong, Tomoi Koide, Matthias Lanzinger, Yao Li, Juan Miguel Nieto García, Matteo Paoluzzi, Trifce Sandev, Zhanchun Tu, Antoine Vinciguerra, Pengcheng Wei, Kewen Wu, Yilin Ye, Xin Zheng, Yan Zhong, Hong Zhou, Dianzhuo Wang | **主题标签**: Other 其他 | **场景标签**: 科学研究、信息检索与问答

**原文摘要（英文）：** How capable are language models at research? We measure how much of existing human research a model can reconstruct on its own, from a single step up to a whole paper. We introduce ResearchTree, which turns a research paper into a tree of self-contained problems, from its main result down to atomic steps with solutions taken from the paper. The model under test answers every problem independently, and a judge scores each answer against the paper's derivation beneath it. Two measurements follow. The research horizon is the problem size, in atomic steps, at which a model's expected score falls to one half. The decomposition curve shows how much of a paper a model recovers as it is given in smaller parts, and its deficit is the share still missed, averaged across decomposition levels. On 40 recent theoretical papers and ten models, the strongest models solve almost every atomic step but recover much less of each whole paper. Research horizons range from under one step to about 30 and differ several-fold between fields. Across the three most recent frontier releases, the horizon has doubled roughly every four months and the deficit has halved roughly every eight months. When a model falls short on a whole paper, the judge attributes most of the lost score to omitted parts of the derivation rather than errors. Built automatically from newly posted papers, ResearchTree is both a dynamic benchmark, renewed after every model release, and a training environment. We propose Curriculum RL, which trains a model bottom-up through the trees, from atomic steps to larger composite problems; on Qwen3.5-9B it transfers to unseen papers and outside benchmarks and outperforms standard mixed-batch RL under both the reward judge and an independent judge. We release ResearchTree as a public dataset (40 trees, 2,065 problems, 20,650 answers, 62,540 judgments) with code to build new trees.

<a id="paper-5"></a>

### 5. Session Master Kit: Running a Long-Lived Autonomous Loop

> **原文**: [arXiv:2612.39690](https://arxiv.org/abs/2612.39690) · [PDF](https://arxiv.org/pdf/2612.39690) | **版本**: v1，提交于 2026-12-23 | **作者**: Leszek Sliwko | **主题标签**: Other 其他

**原文摘要（英文）：** Coding agents based on large language models (LLMs) can work for hours, but a session ends or is summarized when its context window is full, and every later request processes the text in the window again. This paper presents Session Master Kit, an open-source coordination kit that keeps an autonomous loop of such agents running across many sessions. One long-lived master session plans and reviews, worker agents from several providers implement the changes, and one human decides. First, decisions persist: tasks, questions, and answers live in an append-only ledger, and a hook can hold compaction back while the master's handover note is out of date. Second, token use is managed through context limits, a short start load, a search index, and model tiers. One developer used the kit in four projects; 1,409 of the 1,498 tasks in the ledger were done at the time of the snapshot. Between two recorded periods, the average context per request of the main sessions fell from about 380k to 185k tokens. With the routine functions automated, a single master session coordinated several projects side by side. In recorded lookups, the index returned 19% less text than the first step of the agents' own text search for documentation and 61% less for code. A separate reviewer agent reported 331 candidate faults and missing tests in the first rounds of 21 review jobs, before release; in a blind trial, single reviews found more than one joint review.

<a id="paper-6"></a>

### 6. From Artificial Intelligence to Synthesized Intelligence: Toward Honest, Capable, and Deterministic Cognition

> **原文**: [arXiv:2612.39655](https://arxiv.org/abs/2612.39655) · [PDF](https://arxiv.org/pdf/2612.39655) | **版本**: v1，提交于 2026-12-23 | **作者**: Kevin McNamara | **主题标签**: Other 其他

**原文摘要（英文）：** Contemporary artificial intelligence systems compress the surface regularities of human-generated data and continue them with remarkable fluency, yet routinely generate plausible but fabricated content. Recent theoretical work has hardened this into formal bounds: calibrated language models must hallucinate at rates bounded below by training-data singleton statistics; generative error is at least as hard as validity classification while prevailing benchmarks reward confident guessing over abstention; and under general computability-theoretic assumptions, hallucination is formally inevitable. Fabrication is therefore a structural property of making probabilistic continuation the core cognitive operation.
  This paper develops the architectural case and empirical validation for progressing from Artificial Intelligence (AI) toward Synthesized Intelligence (SI): intelligence constructed through compiled, auditable, and reversible algebraic operations over structured high-dimensional representations. SI systems are designed to be honest (grounded assertion or explicit abstention), capable (compositional binding, structured query, and analogy), and deterministic (bit-exact repeatability). Drawing on human memory, neural computation, formal limits on generative modeling, and Vector Symbolic Architectures (VSA), I present a four-experiment evaluation on a textbook bipolar MAP substrate at D in {1000, 4000, 10000}: calibrated abstention achieves 0/2,000 fabrications (F1 = 1.000) across a 23.6-sigma separation margin; measured SNR tracks sqrt(D/N) while intermediate role cleanup preserves 93.5% two-hop analogy accuracy at N = 200; 100 passes over 2,000 facts are bit-exact with 100% surgical edit accuracy and zero collateral drift; and core operations run in microseconds on CPU.

<a id="paper-7"></a>

### 7. Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence

> **原文**: [arXiv:2612.39625](https://arxiv.org/abs/2612.39625) · [PDF](https://arxiv.org/pdf/2612.39625) | **版本**: v1，提交于 2026-12-23 | **作者**: Venus Team, Weizhi Chen, Sunhao Dai, Yong Deng, Jigang Ding, Changlong Gao, Xuanang Gao, Zhangxuan Gu, Yuan Guo, Weitong Huang, Jianrong Jiang, Runze Li, Changle Qu, Shuheng Shen, Xinyan Shi, Minghao Tang, Qiao Tong, Guoqing Wang, Wei Wang, Xiaofeng Wu, Hexiong Yang, Changshuo Zhang, Yunzhu Zhang, Beitong Zhou, Jing Zhou, Shiwen Cui, Xinhao Deng, Xiaohu Du, Yanrui Du, Yue Fang, Zichun Guo, Chunya Liu, Yuxuan Liu, Jianan Ma, Hongliang Mao, Yuqi Qing, Shuo Shao, Wujun Shi, Yuhao Sun, Qiwen Wang, Ming Wen, Jialin Wu, Zhuoer Xu, Zihan Yan, Kun Yang, Sibo Yi, Shenglin Yin, Yitong Zhang, Zhe Zhao, Jinzhen Lin, Nanjun Yu, Wenliang Zeng, Lianrun Zhang, Changhua Meng, Weiqiang Wang | **主题标签**: Safety 安全对齐

**原文摘要（英文）：** As LLM-based agents take on long-horizon tasks in real-world environments, advancing the capability-safety frontier at compact model scales remains challenging. Stronger competence does not ensure safe execution, while safety alignment often incurs a safety tax of over-refusal and capability regressions. We introduce Agent-Venus, a family of intrinsically safe Mixture-of-Experts agents (Agent-Venus-125BA6B and Agent-Venus-35BA3B) spanning diverse agentic domains alongside corresponding execution and content safety. For capability construction, a tri-engine recursive self-improvement loop uses recurring failures and costly successes to co-evolve verifiable environments, execution harnesses, and process-audited supervision. On the same executable environments, counterfactual controls over intent, evidence, and permission under a unified safety taxonomy train agents to enforce risk and authorization boundaries while completing safe work. We consolidate these signals through three-stage post-training combining early safety exposure, turn-level loss masking, and compact safety annealing, supported by a 256K-context multimodal stack on domestic AI accelerators. Across 20 capability benchmarks, Agent-Venus-125BA6B outperforms all evaluated baselines on 18 with 6B active parameters while cutting generated tokens on 12 of 16 matched-harness benchmarks versus its backbone (up to 61.7%). On safety, both Agent-Venus models outperform all evaluated baselines on the 10-benchmark agentic behavioral safety aggregate while preserving high task utility, and lead all evaluated open-weight models on our locally reproduced Artificial Analysis Safety Index v1.

<a id="paper-8"></a>

### 8. Intuit-WAM: An Intuition-First World Action Model That Predicts Only What Its Memory Lacks

> **原文**: [arXiv:2612.39582](https://arxiv.org/abs/2612.39582) · [PDF](https://arxiv.org/pdf/2612.39582) | **版本**: v1，提交于 2026-12-23 | **作者**: Haoyi Zhang | **主题标签**: Memory 记忆系统

**原文摘要（英文）：** A world action model (WAM) predicts how a scene will evolve together with the actions of the robot, and this prediction makes every decision expensive. The cost is uniform, whereas the need for prediction is not: a WAM computes as much for a situation that it has handled many times as for a situation that is new. Existing accelerations shorten the computation inside the WAM or learn a switch that skips its prediction, so that the fast path remains a part of the WAM and the switch often requires environment rollouts. We propose Intuit-WAM, which places an intuition memory in front of a frozen WAM. The intuition memory is a small parametric ensemble that proposes an action chunk in one forward pass and reports three quantities about its own proposal: the tolerance of the task, its ignorance, and its ambiguity. A feeling-of-knowing gate compares these quantities before any WAM computation and selects one of three regimes. The intuition regime executes the proposal without calling the WAM, the fusion regime runs a single refinement pass of the WAM from the proposal and fuses the two component by component, and the prediction regime hands the decision to the predictive mode of the WAM. The gate is calibrated on held-out demonstrations alone, without rollouts and without reinforcement learning. Experiments on LIBERO and LIBERO-Plus show that the intuition regime attains 99.4% success on LIBERO-Spatial with no WAM call where the public Fast-WAM attains 98.0%, that the three regimes raise the success on perturbed scenes of LIBERO-Plus from 49.5% for the memory alone to 86.7% while 44% of the decisions avoid the full computation of the WAM, and that Intuit-WAM raises the success of a compact WAM on six settings by 4.2 to 18.8 points with 0.2 to 0.3 denoising passes per decision instead of 16.

<a id="paper-9"></a>

### 9. ChromaMirrorHub与CycleARC：面向纯从零训练视觉抽象推理的几何、色彩与正逆向归纳偏置 / ChromaMirrorHub and CycleARC: Geometric, Chromatic, and Forward-Inverse Inductive Biases for Pure-Scratch Visual Abstract Reasoning

> **原文**: [arXiv:2612.39531](https://arxiv.org/abs/2612.39531) · [PDF](https://arxiv.org/pdf/2612.39531) | **版本**: v1，提交于 2026-12-23 | **作者**: Harish Santhanalakshmi Ganesan | **主题标签**: Other 其他

**中文摘要：** 纯神经网络从零训练模型在ARC-AGI-1和ARC-AGI-2上是前沿大模型的紧凑替代，但单网格任务token模型隐藏数亿嵌入参数并过拟合少样本演示，通用Transformer又缺乏几何反射先验、跨对颜色等变性及双向验证。本文提出ChromaMirrorHub+CycleARC，一个29.4M参数、无预训练LLM/DSL/谜题表的Hub-and-Spoke循环自回归Transformer，包含三项创新：4D HeadSplit-MirrorRoPE（零额外参数）、跨对FlashColor-QK及CycleARC双向正逆合成与重排序。在剥离重叠任务后，消融显示MirrorRoPE带来+7.5%，FlashColor-QK带来+15.0%（arc1-diag40上25.0%升至40.0%）。6.63个H100小时训练后，在ARC-AGI-1达71.50% pair pass@2（任务级71.25%，285/400），ARC-AGI-2为11.81%（13/120），并报告67.3M规模过拟合的负结果与对策。

**原文摘要（英文）：** Pure-neural models trained from scratch on ARC-AGI-1 and ARC-AGI-2 offer a compact alternative to frontier LLMs,
  yet single-grid task-token models hide hundreds of millions of per-puzzle embedding parameters and overfit
  few-shot demos, while generic Transformers lack geometric reflection priors, cross-pair color equivariance, and
  bidirectional verification. We introduce ChromaMirror-Hub + CycleARC, a pure-scratch (29.4M parameters; no
  pretrained LLM, DSL, or puzzle-ID table) multi-pair Hub-and-Spoke looped autoregressive Transformer with three
  hardware-native innovations: (1) 4D HeadSplit-MirrorRoPE (0 extra params), keeping full-resolution 2D translation
  RoPE on H-2 heads while dedicating one head to Mirror Anti-RoPE (zero phase error on arbitrary-size reflections
  and 180-degree rotations) and one to Scale-Normalized Fractional RoPE; (2) Cross-Pair FlashColor-QK (head dim
  64), packing 10-dim color one-hot and tie-safe background/foreground indicators into Q and K inside native
  FlashAttention-2 (O(L) memory) across self- and cross-attention for Layer-1 S10-equivariant matching; and (3)
  CycleARC (0 extra params), reusing one direction token to train the same weights jointly on forward (X to Y) and
  inverse (Y to X) synthesis and reranking via 8-view D4 CycleScore. Stripping 376 ARC-AGI-2 train / ARC-AGI-1 eval
  overlaps, 30-min H100 ablations yield +7.5% from MirrorRoPE and +15.0% with FlashColor-QK (25.0% to 40.0% on
  arc1-diag40). In 6.63 H100-hours, dual-checkpoint ChromaMirror-Hub + CycleARC reaches 71.50% pair pass@2 (71.25%
  task, 285/400; 78.25% oracle) on ARC-AGI-1 and 11.81% pair (10.83% task, 13/120; 15.83% oracle) on ARC-AGI-2,
  alongside negative results and cures for 67.3M scaling overfitting.

<a id="paper-10"></a>

### 10. 通过交互建模信任：面向信任评估的基于价值的推理 / Modelling Trust through Interaction: Value-Based Reasoning for Trust Evaluation

> **原文**: [arXiv:2612.39527](https://arxiv.org/abs/2612.39527) · [PDF](https://arxiv.org/pdf/2612.39527) | **版本**: v1，提交于 2026-12-23 | **作者**: Filip Cano, Tomasz Zurek, Thomas A. Henzinger | **主题标签**: Evaluation 评估基准

**中文摘要：** 多智能体系统中的信任常被表示为单一声誉分数，掩盖了其任务依赖、关系性和信念基础的本质。本文提出一个在部分可观测条件下通过重复交互建模信任的形式化框架，将信任（信任方的演化信念）与可信赖性（由能力、善意和正直三个潜在维度表示）区分开来。交互过程被形式化为部分可观测随机博弈，并利用贝叶斯滤波在每次观测后更新智能体信念。一个委托示例场景展示了观测到拒绝行为如何改变关于受托方价值观与善意的信念。该框架为人工智能体的信任感知协作决策提供了多维、任务敏感的基础。

**原文摘要（英文）：** Trust in multi-agent systems is often represented as a single reputation score, obscuring its task-dependent, relational, and belief-based nature. This paper introduces a formal framework for modelling trust through repeated interactions under partial observability. The framework distinguishes trust, understood as a trustor's evolving belief, from trustworthiness, represented through three latent dimensions: competence, benevolence, and integrity. The interaction process is formulated as a partially observable stochastic game, with Bayesian filtering used to update agents' beliefs after each observation. An illustrative delegation scenario demonstrates how observed refusal changes beliefs about the trustee's values and benevolence. The proposed framework provides a multidimensional, task-sensitive basis for trust-aware collaborative decision-making among artificial agents.

<a id="paper-11"></a>

### 11. S1bylSense：以系统1作为计算投资者的递归验证器改进 / S1bylSense: Recursive Verifier Improvement with System 1 as Compute Investor

> **原文**: [arXiv:2612.39510](https://arxiv.org/abs/2612.39510) · [PDF](https://arxiv.org/pdf/2612.39510) | **版本**: v1，提交于 2026-12-23 | **作者**: Yifei Xu, Rakshanda Agarwal, Leonardo de Oliveira Nunes, Emre Kıcıman, Ranveer Chandra, Tusher Chakraborty | **主题标签**: Other 其他

**中文摘要：** 验证器对通过强化学习、测试时扩展、数据合成与评估扩展自主智能体至关重要，但在开放环境中手工编写验证器无法规模化。本文将验证器落地问题形式化为计算投资问题，并从理论上证明决定预期投资回报的是概率校准度与分辨率，而非独立决策准确率。由此提出S1bylSense：单步System 1决策模型不替代System 2推理模型，而是作为校准的计算投资者调控S2落地，对不确定的提议投入沙盒探索与验证器修订计算，对已可靠的验证器节约计算。结合迭代对抗探测以暴露新失败模式，S1bylSense无需oracle轨迹即可递归构建可复用的落地验证器套件。在AutomationBench全部六个企业领域中，其判别力与指导质量优于无真值基线，并在质量-成本Pareto前沿上实现顶尖判断准确率。

**原文摘要（英文）：** Verifiers are essential for scaling autonomous agents through reinforcement learning, test-time scaling, data synthesis, and evaluation, yet manually authoring them across open-ended environments does not scale. Generating verifiers without ground truth poses two coupled challenges: grounding proposed verifiers for soundness and expanding coverage to catch hidden failure modes. We formulate verifier grounding as a compute-investment problem and show theoretically that probability calibration and resolution, rather than standalone decision accuracy, govern expected investment return. This motivates deploying a single-pass System 1 (S1) decision model not as a substitute for a System 2 (S2) reasoning model, but as a calibrated compute investor governing S2 grounding. We instantiate this paradigm in S1bylSense, where S1 invests S2 sandbox exploration and verifier revision in uncertain proposals while withholding compute on already sound verifiers. Coupled with iterative adversarial probing to expose new failure modes, S1bylSense performs recursive verifier improvement to build reusable grounded verifier suites without oracle trajectories. Across all six enterprise domains of AutomationBench, S1bylSense outperforms ground-truth-free baselines in discriminativeness and guidance quality and delivers top-tier judgment accuracy on a favorable quality-cost Pareto frontier, with ablations demonstrating the distinct contributions of S1 compute investment and adversarial probing.

<a id="paper-12"></a>

### 12. 古德哈特海市蜃楼：前沿基准如何扭曲排名并夸大优化收益 / The Goodhart mirage: how frontier benchmarks distort rankings and inflate optimization gains

> **原文**: [arXiv:2612.39507](https://arxiv.org/abs/2612.39507) · [PDF](https://arxiv.org/pdf/2612.39507) | **版本**: v1，提交于 2026-12-23 | **作者**: Fidian Team, Ahmad Beirami, Mert Cemri, Hubert Chen, I-Ju Lin, Ali Parandeh, Reza Pourabolghasem, Mike Watts | **主题标签**: Memory 记忆系统、Evaluation 评估基准 | **场景标签**: 决策支持

**中文摘要：** 前沿智能体排行榜与优化流程假设官方基准验证器能准确衡量任务成功。本文在20个前沿智能体基准和17个模型上通过约50,000次rollout检验该假设，引入约94%准确率的专家人机协同Oracle进行审计。官方评分拒绝了31%的有效解（召回69%），而20%的接受解无效（精度80%），仅5个基准满足精度、召回与排名保真度阈值。核心发现是排名与优化在不同验证器误差下失效：静态评估中排序取决于各模型召回-精度比的相关性变化，20个基准间产生39个显著的两两排名反转，在SWE-bench Pro上掩盖43个显著差异中的37个造成虚假饱和，并将两个最高准确率模型移出成本-性能Pareto前沿。优化中误报扭曲测试时扩展：DeepSWE 1.1上Best-of-n从1增至32使官方通过率从68%升至97%，而真实准确率仅从12%升至15%。手工测试修补可减少净误差但仍遗留过半错误并引入新回归。

**原文摘要（英文）：** Frontier agent leaderboards and optimization pipelines assume that official benchmark verifiers accurately measure task success. We test this assumption across 20 frontier agent benchmarks and 17 frontier models over ~50,000 rollouts, introducing a reference Oracle (agentic verification with human-in-the-loop expert review, ~94% accuracy) to audit official grades. Official grading rejects 31% of valid solutions (69% Recall) while 20% of accepted solutions are invalid (80% Precision), and only 5 of 20 benchmarks meet our thresholds for Precision (80%), Recall (80%), and pairwise rank fidelity (0.50). Our central finding is that ranking and optimization fail under different verifier errors. In static evaluation, leaderboard order depends not on average error rates, but on how each model's Recall-to-Precision ratio varies across models: high-Precision benchmarks can still reverse rankings, while noisy ones can preserve order. Across the 20 benchmarks, these model-correlated errors produce 39 statistically significant pairwise reversals (25 on Harvey LAB alone, inverting its leaderboard), mask 37 of 43 significant model differences on SWE-bench Pro to create false saturation, and remove the two highest-accuracy models from the reported cost-performance Pareto frontier. In optimization, by contrast, false positives distort test-time scaling: under Best-of-n selection on DeepSWE 1.1, scaling from 1 to 32 attempts raises DeepSeek V4.1 Flash's official pass rate from 68% to 97% while true Oracle accuracy rises only from 12% to 15%, creating a Goodhart mirage. Finally, targeted manual test patching on Terminal-Bench 4.1 and DeepSWE 1.1 reduces net errors on fresh rollouts, but still leaves half to two-thirds of official grading errors unresolved and introduces new regressions, showing static test repair alone cannot close the verification gap.

<a id="paper-13"></a>

### 13. FPDou：用虚拟博弈掌握斗地主 / FPDou: Mastering DouDizhu with Fictitious Play

> **原文**: [arXiv:2612.39450](https://arxiv.org/abs/2612.39450) · [PDF](https://arxiv.org/pdf/2612.39450) | **版本**: v1，提交于 2026-12-23 | **作者**: Hongming Zhang, Fengshuo Bai, Sijia Cui, Jun Jin, Bo Xu, Martin Müller, Chao Gao | **主题标签**: Other 其他

**中文摘要：** 斗地主是涉及竞争与合作的挑战性三玩家不完美信息博弈。现有强化学习方法虽表现强劲，但依赖启发式设计，忽视了三玩家同时学习的非平稳性，从根本上阻碍最佳响应收敛。本文提出FPDou，受广义弱化虚拟博弈（GWFP）启发并适配深度强化学习的自博弈算法。首先，为符合标准虚拟博弈的双人零和假设，训练时将两农民视为统一玩家，并引入正则项弥合完美训练与不完美执行之间的差距；其次，利用GWFP的原始等价形式设计高效单步更新规则，合并平均策略与最佳响应策略，免除训练两个独立网络；第三，采用策略内/策略外交替调度，在保持ε-最佳响应学习平稳性的同时最大化数据效率。FPDou以小3倍的模型、无手工特征，在胜率与得分上超越DouZero与PerfectDou，并在Botzone平台452个机器人中排名第一。

**原文摘要（英文）：** DouDizhu is a challenging three-player imperfect-information game involving competition and cooperation. While existing reinforcement learning (RL) methods have achieved strong performance, they typically rely on heuristic designs that overlook the non-stationary nature of three-player simultaneous learning, which fundamentally hinders best-response convergence. To address this, we introduce FPDou, a principled self-play algorithm that draws inspiration from Generalized Weakened Fictitious Play (GWFP) and adapts it for practical deep reinforcement learning. First, to align with the two-player zero-sum assumption of standard fictitious play, we treat the two Peasants as a unified player during training, introducing a regularization term to bridge the gap between perfect training and imperfect execution. Second, leveraging the primitive equivalent form of GWFP, we design an efficient single-step update rule that consolidates the average and best-response strategies, eliminating the need to train two separate networks. Third, FPDou employs an alternating on-policy/off-policy schedule to strictly preserve stationarity for $ε$-best-response learning while maximizing data efficiency. By grounding algorithmic choices in game-theoretic principles rather than heuristic scaling, FPDou achieves remarkable efficiency: using a model $3\times$ smaller and without handcrafted features, it outperforms state-of-the-art agents (DouZero and PerfectDou) in both win rate and score, and ranks first among 452 bots on the Botzone platform.

<a id="paper-14"></a>

### 14. 在冻结循环语言模型中秩一更新应置于何处 / Where to Place a Rank-One Update in a Frozen Looped Language Model

> **原文**: [arXiv:2612.39444](https://arxiv.org/abs/2612.39444) · [PDF](https://arxiv.org/pdf/2612.39444) | **版本**: v1，提交于 2026-12-23 | **作者**: Haoyuan Zhu, Jie Zhang | **主题标签**: Other 其他

**中文摘要：** 在运行同一模块两次的冻结语言模型中，可训练的更新应作用在哪里？本文在Ouro-1.4B的两个循环之间及读出层之前分别拟合秩一映射。每个映射含4,096个可训练参数，两个位置对每个随机种子共享初始值、训练批次及1,250步训练计划。在1,000个密封加法问题上，教师强制精确匹配平均为：循环之间90.33%，读出前81.73%，无更新81.40%。较早位置在三个训练种子上比后者高8.60个百分点，重采样问题与种子得到95%区间为6.47至10.77个百分点。在单张A100上，循环间更新平均每种子耗时379.45秒，读出前为237.65秒。

**原文摘要（英文）：** Where should a trainable update act in a frozen language model that runs the same block twice? We fit separate rank-one maps between the two loops of Ouro-1.4B and just before readout. Each map has 4,096 trainable parameters, and the two runs for each seed share initial values, training batches and a schedule of 1,250 steps. On 1,000 sealed addition problems, teacher-forced exact match averages 90.33% between loops, 81.73% before readout and 81.40% without an update. The earlier placement gains 8.60 percentage points over the later one across three training seeds, with a 95% interval of 6.47 to 10.77 points from resampling problems and seeds. On one NVIDIA A100, the updates take 379.45 seconds per seed on average between loops and 237.65 seconds before readout.

<a id="paper-15"></a>

### 15. 协调领域专用LLM智能体进行多城市旅行规划 / Coordinating Domain-Specialized LLM Agents for Multi-City Travel Planning

> **原文**: [arXiv:2612.39379](https://arxiv.org/abs/2612.39379) · [PDF](https://arxiv.org/pdf/2612.39379) | **版本**: v1，提交于 2026-12-23 | **作者**: Yaoxin Wu, Yue Yu, Hexiang Li, Jie Gao, Yingqian Zhang, Zhiyuan Liu | **主题标签**: Planning 规划推理 | **场景标签**: 决策支持

**中文摘要：** 多城市旅行规划是一个紧耦合、多尺度的决策问题，要求交通、住宿与活动选择在时间、空间、预算及用户特定约束下保持联合可行。本文提出结构化智能体框架，显式协调这些相互依赖的决策，并将语义推理与确定性执行分离。领域专用LLM智能体从落地候选中选择，并将选择、备选、证据与未解决依赖编码为决策契约。跨域协调器先提供全局规划指导，再在显式权限约束下将契约调和为联合契约；联合契约约束下游城市-天组合及求解器辅助的时空调度，确定性控制在执行前验证决策并在执行后核验行程，检测到的违规被路由至相应决策范围进行有界修订与重执行。框架在TravelPlanner上达74.40%最终通过率，在ChinaTravel上达59.44%。消融表明跨域协调对耦合多城市决策至关重要，而专家LLM推理最有利于语义丰富的城市-天规划。

**原文摘要（英文）：** Multi-city travel planning is a tightly coupled, multi-scale decision problem requiring mobility, accommodation, and activity choices to remain jointly feasible under temporal, spatial, budget, and user-specific constraints. We propose a structured agentic framework that explicitly coordinates these interdependent decisions while separating semantic reasoning from deterministic execution. Domain-specialized LLM agents select from grounded candidates and encode their choices, alternatives, evidence, and unresolved dependencies as decision contracts. A Cross-Domain Coordinator first provides global planning guidance and then reconciles these contracts into a joint contract under explicit authority constraints. The joint contract bounds downstream city-day composition and solver-assisted temporal-spatial scheduling, while deterministic controls validate decisions before execution and verify the materialized itinerary afterward. Detected violations are routed to the responsible decision scope for bounded revision and re-execution. The framework achieves Final Pass Rates of 74.40% on TravelPlanner and 59.44% on ChinaTravel. Ablations show that cross-domain coordination is critical for coupled multi-city decisions, whereas specialist LLM reasoning is most beneficial for semantically rich city-day planning.

<a id="paper-16"></a>

### 16. 用日常请求与孪生工具对多模态智能体的工具落地意图分类进行基准测试 / Benchmarking Tool-Grounded Intent Classification of Multimodal Agents with Everyday Requests and Twin Tools

> **原文**: [arXiv:2612.39366](https://arxiv.org/abs/2612.39366) · [PDF](https://arxiv.org/pdf/2612.39366) | **版本**: v1，提交于 2026-12-23 | **作者**: Jungmyung Wi, Jihyuk Byun, Geewook Kim | **主题标签**: Evaluation 评估基准

**中文摘要：** 用户很少直接点名所需工具，例如写“把猫的帽子去掉”而非“运行物体移除”。真实服务中的智能体必须将此类请求映射到长工具列表上的动作：调用正确工具、提问、表示无法帮助或直接回答（例如基于附带的图像、视频或音频）。本文称之为工具落地意图分类。真实工具列表长且包含孪生工具——仅在一个属性上有差异的工具，如物体移除与背景移除。现有基准常用短列表、显式说明操作、使用合成干扰项或仅评分工具调用或最终结果。本文提出TwIntent-Bench，包含2,226个多模态请求，平均基于66.2个已发布工具的列表。每个意图有三种表述，固定目标、细节与工具但改变陈述操作的直接程度。工具列表包含正确工具及其孪生；多数无法回答列表保留孪生但省略正确工具。每个请求在模拟世界中完整运行，同时评分首个决策与任务成功。十七个模型的测试显示智能体在日常请求上更常误判意图，且在无合适工具时经常调用孪生。数据、代码与运行结果将公开。

**原文摘要（英文）：** Users rarely name the tool they need. They write "take the hat off my cat," not "run object removal." An agent in a real service must map such a request to an action over a long tool list: call the right tool, ask a question, say it cannot help, or answer directly, for instance from an attached image, video, or audio file. We call this tool-grounded intent classification. Real tool lists make it hard because they are long and contain twins, tools that differ in one property, such as object removal and background removal. Existing benchmarks often use short lists, state the operation explicitly, use synthetic distractors, or score only the tool call or the final outcome. We introduce TwIntent-Bench, a benchmark of 2,226 multimodal requests over lists of 66.2 released tools on average. Each intent has three phrasings that fix the goal, details, and tools but vary how directly they state the operation. Tool-call lists include the correct tool and its twin; most unable-to-answer lists keep the twin but omit the correct tool. We run each request to completion in a simulated world and score both the first decision and task success. Across seventeen models, agents misjudge intent more often for everyday requests and often call the twin when no listed tool fits. We will release the data, code, and runs.

<a id="paper-17"></a>

### 17. Multivac-RSI：以统一循环与统一门机制实现通用递归自我改进 / Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate

> **原文**: [arXiv:2612.39353](https://arxiv.org/abs/2612.39353) · [PDF](https://arxiv.org/pdf/2612.39353) | **版本**: v1，提交于 2026-12-23 | **作者**: Guanxu Chen, Qihao Lin, Jingyi Yang, Xiaoya Lu, Xuhao Hu, Bo Zhang, Xia Hu, Zhuan Shi, Jing Shao | **主题标签**: Evolution 自我进化

**中文摘要：** 本文提出Multivac-RSI，一个面向通用递归自我改进的平台，旨在使任意对象向多样化目标演化。该平台作为改进算法与实验环境之间的中介桥梁，由统一循环和统一门组成。统一循环支持进化算法的灵活组合与动态重写，其自相似的递归嵌套使智能体能够迭代改进自身的改进方法；统一门则提供对异构设备和操作环境的受控访问，这一标准化边界保证了多样任务下的安全执行与可靠评估。作者在多模态通道（文本、图像、视频、音频）和异构设备（CPU、GPU、KVM桌面、容器、3D模拟器）上验证该平台，涵盖科学发现、计算机使用、具身操作和网络优化的实验展示了进化算法的实时自我调整以及多样场景的无缝集成。

**原文摘要（英文）：** We present Multivac-RSI, a platform for general recursive self-improvement aimed at evolving arbitrary objects toward diverse objectives. Acting as a mediated bridge between improvement algorithms and experimental environments, the platform pairs a Unified Loop with a Unified Gate. The Unified Loop supports flexible composition and dynamic rewriting of evolutionary algorithms. Its self-similar recursive nesting further enables agents to iterate on their own improvement methods. The Unified Gate provides controlled access to heterogeneous devices and operating environments. This standardized boundary guarantees safe execution and reliable evaluation across diverse tasks. We validate \texttt{Multivac-RSI} across multimodal channels (text, image, video, and audio) and heterogeneous devices (CPUs, GPUs, KVM desktops, containers, and 3D simulators). Experiments spanning scientific discovery, computer use, embodied manipulation, and network optimization demonstrate both live self-adjustment of evolutionary algorithms and seamless integration of diverse scenarios.

<a id="paper-18"></a>

### 18. 在智能体系统中利用认知可观测性对抗幻觉 / Using Epistemic Observability in Agentic Systems for Combating Hallucinations

> **原文**: [arXiv:2612.39299](https://arxiv.org/abs/2612.39299) · [PDF](https://arxiv.org/pdf/2612.39299) | **版本**: v1，提交于 2026-08-31 | **作者**: Tony Mason, Vaastav Anand | **主题标签**: Other 其他

**中文摘要：** 大语言模型日益被部署为生产系统的组件，带来了一个根本性挑战：生成输出可能包含虚构内容，而验证需付出计算和金钱成本，系统必须决定如何分配有限的验证预算。作者认为，即使有有界监督，仅基于文本的观察在结构上不足以可靠评估模型输出的认知有效性。为此，本文提出认知可观测性，一种在生成文本之外暴露内部计算遥测数据的接口，为系统估计幻觉风险和安排验证优先级提供实证依据。文中提出四层认知可观测性层级，刻画验证成本与下游系统可获取认知信息量之间的权衡。作为概念验证，作者设计了暴露轻量认知遥测的张量生成接口，实验表明张量引导的评判器在各验证预算下均优于纯文本基线，在四种模型家族汇总下于单一预算中提升3.3至4.6个百分点的准确率。

**原文摘要（英文）：** LLMs are increasingly deployed as components of production systems, introducing a fundamental challenge: generated outputs may contain fabrications, while verification incurs computational and monetary cost. Systems must therefore decide how to allocate limited verification budgets: what reliability does each level of verification investment buy? We argue that text-only observation, even with bounded supervision, is structurally insufficient for reliably assessing the epistemic validity of model outputs. To address this limitation, we introduce epistemic observability, an interface that exposes internal computational telemetry alongside generated text. These signals provide systems with empirical evidence for estimating hallucination risk and prioritizing verification effort. We present a four-tier epistemic observability hierarchy that characterizes the trade-off between verification cost and the amount of epistemic information available to downstream systems. As a proof-of-concept, we design a tensor-generation interface that exposes lightweight epistemic telemetry and demonstrate that tensor-guided judges consistently outperform text-only baselines across all verification budgets, improving accuracy by 3.3-4.6 percentage points with four model families pooled under one budget.

<a id="paper-19"></a>

### 19. 中式八球一杆清台的战略规划 / Strategic Planning for Full Clearances in Chinese Eight-Ball Billiards

> **原文**: [arXiv:2612.39292](https://arxiv.org/abs/2612.39292) · [PDF](https://arxiv.org/pdf/2612.39292) | **版本**: v1，提交于 2026-12-23 | **作者**: Dehan Yuan, Yixuan Li, Lifan Mei | **主题标签**: Planning 规划推理 | **场景标签**: 决策支持

**中文摘要：** 清空球台需要准确的击球执行以及对手球顺序和母球位置的精心规划。在中式八球中，球员可按任意顺序打进本方球组，最容易的击球未必是完成清台的最佳选择；即使目标球成功落袋，微小的执行误差也可能改变母球最终位置并影响后续击球选择。本文提出一个中式八球全清台决策支持系统，建立包含击球难度评估、击球推荐、执行不确定性建模和清台策略评分的数学框架。系统采用基于物理的仿真预测母球可能位置，并用加权评分法评估后续续打；为降低计算成本，采用滚动时域搜索、搜索树剪枝和并行计算。在模拟的16球布局上，四杆前瞻取得97.07分的清台策略得分，搜索时间较三杆前瞻减少9.50%。案例研究进一步表明，母球位置仅5.08毫米的差异即可改变后续的选袋和球序。

**原文摘要（英文）：** Clearing a billiard table requires both accurate shot execution and careful planning of ball order and cue-ball positioning. In Chinese Eight-Ball (Heyball), players can pocket the balls in their assigned group in any order, and the easiest shot is not necessarily the best choice for completing a clearance. Moreover, even when the intended ball is successfully pocketed, small execution errors may alter the final cue-ball position and affect subsequent shot selection. We present a decision support system for full-clearance planning in Heyball and establish a mathematical framework incorporating shot difficulty assessment, shot recommendation, execution uncertainty modelling and clearance strategy scoring. The system employs physics-based simulation to predict possible cue-ball positions and evaluates the corresponding continuations using a weighted scoring method. To reduce computational cost, we employ rolling-horizon search, search tree pruning and parallel computation. On a simulated 16-ball layout, four-shot look-ahead achieved a clearance strategy score of 97.07 points and reduced search time by 9.50% compared with three-shot look-ahead. A case study further demonstrates that a difference of only 5.08 mm in cue-ball position can alter subsequent pocket selections and ball order.

<a id="paper-20"></a>

### 20. 可进化的分布外检测 / Evolvable Out-Of-Distribution Detection

> **原文**: [arXiv:2612.39268](https://arxiv.org/abs/2612.39268) · [PDF](https://arxiv.org/pdf/2612.39268) | **版本**: v1，提交于 2026-12-23 | **作者**: Haiyun Yao, Tingting Yu, Rui Chen, Hang Zhang, Tao Luo, Changqing Zhang, Zongbo Han | **主题标签**: Other 其他

**中文摘要：** 分布外（OOD）检测对机器学习模型的可靠部署至关重要。传统方法通常依赖训练时获得的固定知识，限制了其在现实部署中遇到的多样且不可预测的OOD场景上的泛化能力。为解决该局限，本文提出一个使OOD检测器在部署后能够从测试环境中持续演化和学习的框架。该方法通过文本描述表示OOD知识，并利用大语言模型在测试期间动态优化这些描述。作者提出语义诱导优化算法，将余弦相似度分数与OOD描述结合，提示大语言模型通过上下文学习生成更精炼的描述，从而在保持可解释性并缓解灾难性遗忘风险的同时有效优化OOD描述集合。大量实验表明，该框架在多个大规模基准上取得了有竞争力的性能。

**原文摘要（英文）：** Out-of-distribution (OOD) detection is crucial for the reliable deployment of machine learning models. Traditional methods typically rely on fixed knowledge acquired during training, which limits their ability to generalize across diverse and unpredictable OOD scenarios encountered in real-world deployment. To address this limitation, we propose a novel framework that enables OOD detectors to continuously evolve and learn from test environments after deployment. Our approach represents OOD knowledge through textual descriptions and leverages large language models (LLMs) to dynamically optimize these descriptions during testing. We introduce a semantic-induced optimization algorithm that combines cosine similarity scores with OOD descriptions to prompt LLMs to generate refined descriptions through in-context learning. This effectively optimizes the OOD description set while maintaining interpretability and mitigating the risk of catastrophic forgetting. Extensive experiments demonstrate that our framework achieves competitive performance across multiple large-scale benchmarks.

<a id="paper-21"></a>

### 21. BioBot：面向证据支撑生物医学学习的AI驱动检索增强问答系统 / BioBot: An AI-Powered, Retrieval-Augmented Question-Answering System for Evidence-Grounded Biomedical Learning

> **原文**: [arXiv:2612.39217](https://arxiv.org/abs/2612.39217) · [PDF](https://arxiv.org/pdf/2612.39217) | **版本**: v1，提交于 2026-12-23 | **作者**: Withanage Bhagya Madushani Perera, Smitha Devidas Kumar | **主题标签**: Other 其他

**中文摘要：** 生物医学文献的快速增长和复杂性带来了教育挑战，人工检索大量资源既困难又耗时。本文提出BioBot，一个面向自主、循证生物医学学习的AI驱动交互式学习伴侣。BioBot将GPT-4o mini与检索增强生成（RAG）、BAAI/bge-small-en-v1.5嵌入、FAISS索引、最大边际相关性以及结构化BioASQ 13b数据集相结合，支持事实型、列表型、摘要型和是非型问题，分别对应事实回忆、知识组织、解释和批判性评估。系统以仅LLM和RAG两种配置生成答案，学习者可实时查看检索到的生物医学来源并独立验证证据。作者使用BioASQ 13b golden-enriched测试集的340个问题和专家验证的参考答案在相同条件下评估两种配置。基于题型特定指标，RAG总体胜率为77.9%（事实型71.6%、列表型74.7%、摘要型72.5%、是非型93.9%）；检索与接地评估得到Hit@K为0.9794、平均倒数排名0.9507、接地度0.8316。

**原文摘要（英文）：** The rapid growth and complexity of the biomedical literature create an educational challenge, as manually navigating extensive resources can be difficult and time-consuming. This highlights the need for tools that support efficient engagement with biomedical knowledge. This study presents BioBot, an AI-driven interactive companion for self-directed, evidence-based biomedical learning. BioBot combines GPT-4o mini with retrieval-augmented generation (RAG), BAAI/bge-small-en-v1.5 embeddings, FAISS indexing, maximal marginal relevance, and the structured BioASQ 13b dataset. It supports factoid, list, summary, and yes/no questions, aligning with factual recall, knowledge organisation, explanation, and critical evaluation. BioBot generates answers through LLM-only and RAG-supported configurations. Learners can examine retrieved biomedical sources in real time and independently verify the evidence supporting each response. We evaluated both configurations under identical conditions using 340 questions and expert-validated reference answers from the BioASQ 13b golden-enriched test set. Based on question-type-specific metrics, RAG achieved an overall win rate of 77.9%, including 71.6% for factoid, 74.7% for list, 72.5% for summary, and 93.9% for yes/no questions. Retrieval and grounding evaluation yielded a Hit@K of 0.9794, mean reciprocal rank of 0.9507, and groundedness of 0.8316. BioBot combines benchmark-evaluated answer generation with learner-facing access to relevant supporting evidence, providing a transparent environment for effective evidence-aware biomedical learning.

<a id="paper-22"></a>

### 22. 编码智能体会写代码，但会删除代码吗？ / Coding Agents Can Write Code. Can They Delete It?

> **原文**: [arXiv:2612.39207](https://arxiv.org/abs/2612.39207) · [PDF](https://arxiv.org/pdf/2612.39207) | **版本**: v1，提交于 2026-12-23 | **作者**: Bowen Qin, Yi Xie | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 编码智能体越来越擅长编写代码，但它们知道该删除哪些代码吗？随着软件演化，一些代码超出了原有用途，而另一些看似过时的代码仍以仓库内难以观察的方式服务于用户。决定删除什么需要一种被称为代码品味的工程判断。本文提出RepoDiet，一个基于Python仓库历史清理构建的基准：仅给定一般性清理请求，智能体须独立识别应删除的内容。RepoDiet检查回归，并在仓库证据支持时允许超出维护者补丁的删除。总体上，56.8%的首轮补丁删除了全部必需目标；即使在同时通过安全门槛的补丁中，仍有81.6%包含被评分器标记为过度的额外删除。独立审计发现既有合理清理，也有破坏公共API的改动。作者指出，寻找过时代码与知道何时停止是不同的技能，即使满分也可能隐藏超出参考补丁的有价值工作。

**原文摘要（英文）：** Coding agents are increasingly capable of writing code. But do they know what code to delete? As software evolves, some code outlives its original purpose, while other seemingly obsolete code continues to serve users in ways that are difficult to observe within the repository. Deciding what to remove requires a form of engineering judgment that we refer to as code taste. We introduce RepoDiet, a benchmark built from historical cleanups in Python repositories. Given only a general cleanup request, agents must independently identify what to remove. RepoDiet checks for regressions and allows deletions beyond the maintainer's patch when repository evidence supports them. Overall, 56.8% of first-round patches removed every required target. Even among those that also passed the safety gate, 81.6% contained additional deletions that the scorer flagged as excess. A separate audit found both legitimate cleanups and changes that broke public APIs. Finding obsolete code and knowing when to stop are distinct skills. Even full credit can hide useful work beyond the reference patch.

<a id="paper-23"></a>

### 23. MetaEnv：学习构建智能体原生的世界 / MetaEnv: Learning to Build an Agent-Native World

> **原文**: [arXiv:2612.39189](https://arxiv.org/abs/2612.39189) · [PDF](https://arxiv.org/pdf/2612.39189) | **版本**: v1，提交于 2026-12-23 | **作者**: Zihao Li, Sirui Chen, Xuying Ning, Tianxin Wei, Xiyuan Yang, Jingrui He | **主题标签**: Other 其他

**中文摘要：** 大量AI智能体研究关注智能体如何适应真实世界，但世界本身未必适合AI智能体。本文提出另一种视角：世界本身可以被调整以更好地支持AI智能体。作者提出智能体世界优化这一新优化范式，将以人为中心的环境互联生态系统适配到AI智能体的独特能力与约束上。作为在现有人类导向环境中实现该范式的第一步，本文提出MetaEnv，一个经验引导框架，利用人类共享惯例促进跨环境的经验迁移。MetaEnv在两个互补层面利用适配经验：蒸馏反映智能体与人类能力及约束差异的一般性原则，并基于与目标环境的相似性检索环境特定经验，将经验与局部探索结合以构建环境特定的适配器。理论上，作者分析了经验迁移的收益和MetaEnv适配器的表达能力。在涵盖多种真实世界场景的多样基准上，MetaEnv相较一系列基线持续取得最先进性能。

**原文摘要（英文）：** While much of AI agent research asks how agents can adapt to the real world, the world is not necessarily well-suited to AI agents. We advance an alternative perspective that the world itself can be adapted to better support AI agents. We introduce Agentic World Optimization, a new optimization paradigm that adapts the interconnected ecosystem of human-oriented environments to the distinct capabilities and constraints of AI agents. As an initial step toward realizing this paradigm in existing human-oriented environments, we introduce MetaEnv, an experience-guided framework that uses shared human-centered conventions to motivate experience transfer across environments. MetaEnv draws on adaptation experience at two complementary levels: it distills general principles reflecting differences between agents and humans in their capabilities and constraints, and retrieves environment-specific experiences based on similarity to the target environment, combining experience with local exploration to construct environment-specific adapters. Theoretically, we analyze the gain from experience transfer and the expressiveness of MetaEnv adapters. We evaluate MetaEnv across a diverse set of benchmarks spanning various real-world scenarios. Compared with a range of baselines, MetaEnv consistently achieves state-of-the-art performance.

<a id="paper-24"></a>

### 24. 驯服野性演化：多模态时序知识图谱对齐 / Taming the Wild Evolution: Aligning Multi-Modal Temporal Knowledge Graphs

> **原文**: [arXiv:2612.39186](https://arxiv.org/abs/2612.39186) · [PDF](https://arxiv.org/pdf/2612.39186) | **版本**: v1，提交于 2026-12-23 | **作者**: Runhao Zhao, Weixin Zeng, Ziqian Wang, Wentao Zhang, Chong Chen, Jiuyang Tang, Yawen Li, Xiang Zhao, Zhenghua Chen | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 多模态时序知识图谱（MTKG）存储随时间演化的多模态知识。不同来源的MTKG往往不完整，实体对齐对整合分布式知识至关重要。然而现有对齐方法假设实体属性是静态的或在同一时间被观测，而MTKG中实体的多模态信息（如图像、文本、音频、视频）在不同时间被记录且因来源而异。本文研究多模态时序知识图谱对齐（MTKGA），旨在通过对时间索引的多模态证据流进行推理发现等价实体。核心挑战是时序证据演化：观测在不同MTKG中的不同时间出现、变化或消失，使等价实体的证据往往不可直接比较且可靠性不同。为此作者提出EvoWildAlign，将深度推理留给最需要的实体：先通过条件投影空间构建将时间索引的多模态证据投影为可比较的演化超图，再通过不确定性驱动的选择决策估计各模态层的对齐熵，仅对不确定实体调用大语言模型进行跨模态推理，并用时序结构证据细化对齐。该策略可处理模态缺失和时序不同步，同时使多数实体免于LLM调用。作者构建了两个涵盖四种模态且证据随时序演化的基准，并在三个基准上与37个基线比较，EvoWildAlign在所有基准上取得最佳Hits@1，在MTKGA上相对最强基线最高提升33.3%。

**原文摘要（英文）：** Multi-modal temporal knowledge graphs (MTKGs) store multi-modal knowledge that evolves over time. MTKGs from different sources are often incomplete, making entity alignment essential for integrating distributed knowledge. However, existing alignment methods assume that the attributes of an entity are static or observed at the same time, whereas in MTKGs the multi-modal information of an entity (e.g., images, text, audio, and video) is recorded at different times and differs between sources. We investigate multi-modal temporal knowledge graph alignment (MTKGA), which aims to discover equivalent entities by reasoning over time-indexed multi-modal evidence streams. The core challenge is temporal evidence evolution. Because observations emerge, change, or disappear at different times in different MTKGs, the evidence of two equivalent entities is often not directly comparable and not equally reliable, so it is unclear when entities should be compared and which evidence should be trusted. To address this, we propose EvoWildAlign, which reserves in-depth reasoning for the entities that need it. Through conditional projection space construction, it first projects time-indexed multi-modal evidence into a comparable evolution hypergraph. Then, through uncertainty-driven selective decision, it estimates the alignment entropy of each modality layer, invokes cross-modal reasoning with a large language model (LLM) only for uncertain entities, and refines the alignments with temporal-structural evidence. This strategy handles missing modalities and temporal asynchrony while sparing most entities from LLM calls. We construct two benchmarks spanning four modalities with temporally evolving evidence and compare EvoWildAlign with 37 baselines on three benchmarks. EvoWildAlign achieves the best Hits@1 on all benchmarks, with up to 33.3% relative improvement over the strongest baseline on MTKGA.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/24 17:30:08（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. 忙碌的智能体像人类一样行动：将心理学实验嵌入日常工作 / Busy Agents Act Like Humans: Embedding Psychology Experiments in Ordinary Work [arXiv:2612.39769](https://arxiv.org/abs/2612.39769)
2. 对用户有益、对他人无害？当二者冲突时网页智能体有益与无害的在线服务基准 / Helpful to the User, Harmless to Others? A Live-Service Benchmark for Helpful and Harmless Web Agents When the Two Conflict [arXiv:2612.39754](https://arxiv.org/abs/2612.39754)
3. The Harness：面向一切行动型智能体的统一智能体框架 / The Harness: One Agent Harness for Anything that Acts [arXiv:2612.39739](https://arxiv.org/abs/2612.39739)
4. ResearchTree: Measuring the Research Horizon of Language Models [arXiv:2612.39702](https://arxiv.org/abs/2612.39702)
5. Session Master Kit: Running a Long-Lived Autonomous Loop [arXiv:2612.39690](https://arxiv.org/abs/2612.39690)
6. From Artificial Intelligence to Synthesized Intelligence: Toward Honest, Capable, and Deterministic Cognition [arXiv:2612.39655](https://arxiv.org/abs/2612.39655)
7. Agent-Venus: Advancing the Capability-Safety Frontier in Efficient Agentic Intelligence [arXiv:2612.39625](https://arxiv.org/abs/2612.39625)
8. Intuit-WAM: An Intuition-First World Action Model That Predicts Only What Its Memory Lacks [arXiv:2612.39582](https://arxiv.org/abs/2612.39582)
9. ChromaMirrorHub与CycleARC：面向纯从零训练视觉抽象推理的几何、色彩与正逆向归纳偏置 / ChromaMirrorHub and CycleARC: Geometric, Chromatic, and Forward-Inverse Inductive Biases for Pure-Scratch Visual Abstract Reasoning [arXiv:2612.39531](https://arxiv.org/abs/2612.39531)
10. 通过交互建模信任：面向信任评估的基于价值的推理 / Modelling Trust through Interaction: Value-Based Reasoning for Trust Evaluation [arXiv:2612.39527](https://arxiv.org/abs/2612.39527)
11. S1bylSense：以系统1作为计算投资者的递归验证器改进 / S1bylSense: Recursive Verifier Improvement with System 1 as Compute Investor [arXiv:2612.39510](https://arxiv.org/abs/2612.39510)
12. 古德哈特海市蜃楼：前沿基准如何扭曲排名并夸大优化收益 / The Goodhart mirage: how frontier benchmarks distort rankings and inflate optimization gains [arXiv:2612.39507](https://arxiv.org/abs/2612.39507)
13. FPDou：用虚拟博弈掌握斗地主 / FPDou: Mastering DouDizhu with Fictitious Play [arXiv:2612.39450](https://arxiv.org/abs/2612.39450)
14. 在冻结循环语言模型中秩一更新应置于何处 / Where to Place a Rank-One Update in a Frozen Looped Language Model [arXiv:2612.39444](https://arxiv.org/abs/2612.39444)
15. 协调领域专用LLM智能体进行多城市旅行规划 / Coordinating Domain-Specialized LLM Agents for Multi-City Travel Planning [arXiv:2612.39379](https://arxiv.org/abs/2612.39379)
16. 用日常请求与孪生工具对多模态智能体的工具落地意图分类进行基准测试 / Benchmarking Tool-Grounded Intent Classification of Multimodal Agents with Everyday Requests and Twin Tools [arXiv:2612.39366](https://arxiv.org/abs/2612.39366)
17. Multivac-RSI：以统一循环与统一门机制实现通用递归自我改进 / Multivac-RSI: Enabling General Recursive Self-Improvement with a Unified Loop and Gate [arXiv:2612.39353](https://arxiv.org/abs/2612.39353)
18. 在智能体系统中利用认知可观测性对抗幻觉 / Using Epistemic Observability in Agentic Systems for Combating Hallucinations [arXiv:2612.39299](https://arxiv.org/abs/2612.39299)
19. 中式八球一杆清台的战略规划 / Strategic Planning for Full Clearances in Chinese Eight-Ball Billiards [arXiv:2612.39292](https://arxiv.org/abs/2612.39292)
20. 可进化的分布外检测 / Evolvable Out-Of-Distribution Detection [arXiv:2612.39268](https://arxiv.org/abs/2612.39268)
21. BioBot：面向证据支撑生物医学学习的AI驱动检索增强问答系统 / BioBot: An AI-Powered, Retrieval-Augmented Question-Answering System for Evidence-Grounded Biomedical Learning [arXiv:2612.39217](https://arxiv.org/abs/2612.39217)
22. 编码智能体会写代码，但会删除代码吗？ / Coding Agents Can Write Code. Can They Delete It? [arXiv:2612.39207](https://arxiv.org/abs/2612.39207)
23. MetaEnv：学习构建智能体原生的世界 / MetaEnv: Learning to Build an Agent-Native World [arXiv:2612.39189](https://arxiv.org/abs/2612.39189)
24. 驯服野性演化：多模态时序知识图谱对齐 / Taming the Wild Evolution: Aligning Multi-Modal Temporal Knowledge Graphs [arXiv:2612.39186](https://arxiv.org/abs/2612.39186)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
