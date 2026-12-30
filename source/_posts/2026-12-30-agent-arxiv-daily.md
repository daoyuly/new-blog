---
title: "22 篇 Agent 相关候选论文速览（2026-12-30）"
description: "2026-12-30 从 arXiv cs.AI 当日列表初筛 22 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-30 17:30:00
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

**主题概览：** Other 其他（16 篇，标签可重叠）、Multi-Agent 多智能体（2 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [PixelWorld: Physically Consistent Video Generation with Pixel Programming](#paper-1) — Other 其他
2. [MemResidue: Measuring Risk Propagation in Evolving Agent Memory](#paper-2) — Memory 记忆系统
3. [Neurodegenerative Medication Recommendation via Knowledge-Guided Stepwise Optimization](#paper-3) — Other 其他
4. [Hidden in the Picture: Can Agents Secretly Communicate Through Images?](#paper-4) — Other 其他
5. [Self-improving AI successfully performs spine interventions](#paper-5) — Other 其他
6. [Think Long, Read Once: Reasoning Models Still Pay for the Size of Their Input](#paper-6) — Other 其他
7. [RoboX: Scaffolding End-to-End Training for Robot Manipulation Agents](#paper-7) — Other 其他
8. [Safe in Words, Not in Deeds: Measuring the Stated-to-Enacted Safety Gap in Agentic Systems](#paper-8) — Safety 安全对齐
9. [TopoBound: From Pixel Proximity to Path Topology for Vision-Language Reasoning on Dense Maps](#paper-9) — Other 其他
10. [AoG: Uncertainty-Guided Adaptive Reasoning over Knowledge Graphs](#paper-10) — Other 其他
11. [Step-Opt++: Evolutionary Data Synthesis and Solver-Verified Learning for LLM-Based Optimization Modeling](#paper-11) — Other 其他
12. [REDKNOT-MLA: Cross-Prefix Deep-State Reuse for Multi-Agent Systems on DeepSeek-V4.1-Flash](#paper-12) — Multi-Agent 多智能体
13. [A Deep Dive into Privileged Critics for Agentic RL](#paper-13) — Other 其他
14. [MAS-World: Benchmarking Long-Horizon Multi-Agent Systems in a Shared Game World](#paper-14) — Multi-Agent 多智能体、Evaluation 评估基准
15. [Structural-Content Decoupled Graph Neural Network for Efficient Web Agent World Modeling](#paper-15) — Other 其他
16. [VividWorld: Agentic Generation of Explorable and Dynamic 3D Worlds](#paper-16) — Other 其他
17. [From Queries to Missions: Learning When and What to Assess in Disaster Agents](#paper-17) — Other 其他
18. [PhotonBench: One LLM Call Is Worth a Thousand Simulations in Photonic Design](#paper-18) — Other 其他
19. [Derivation-SQL: A Cost-Effective Graph-Based Framework for Text-to-SQL](#paper-19) — Engineering 工程架构
20. [DrugArc: Evaluating AI Agents from Scientific Investigation to Drug Development Decisions](#paper-20) — Evaluation 评估基准
21. [When Mismatches Overlap: Concurrent Verification for Speculative Decoding](#paper-21) — Other 其他
22. [CASS: Critical-Path-Aware Scheduling for Self-Speculative Decoding in Looped Language Models](#paper-22) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 16 |
| Multi-Agent 多智能体 | 2 |
| Evaluation 评估基准 | 2 |
| Memory 记忆系统 | 1 |
| Safety 安全对齐 | 1 |
| Engineering 工程架构 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 3 |
| 代码开发 | 2 |
| 机器人与物理世界 | 2 |
| 信息检索与问答 | 2 |
| 创意与内容 | 1 |
| 数据分析 | 1 |
| 科学研究 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. PixelWorld: Physically Consistent Video Generation with Pixel Programming

> **原文**: [arXiv:2612.47147](https://arxiv.org/abs/2612.47147) · [PDF](https://arxiv.org/pdf/2612.47147) | **版本**: v1，提交于 2026-12-29 | **作者**: Siyuan Ma, Ruotian Peng, Yuntian Wang, YuAn Wang, Yu Qi, Wenqian Zhang, Feiyang Liu, Cheng Ye, Yixuan Ye, Yatian Pang, Siyuan Wang, Zhen Liu, Yandong Wen, Weiyang Liu | **主题标签**: Other 其他 | **场景标签**: 代码开发、机器人与物理世界

**原文摘要（英文）：** Video generators produce visually realistic videos, yet still struggle with physical consistency. To better model physics, recent hybrid approaches decouple 3D simulation from diffusion rendering, but 3D scene construction can distort geometry or materials and downstream diffusion can still alter the prescribed motion. We observe that LLMs can write code not only to model a scene and its physical dynamics, but also to directly output the resulting RGB frames. Building on this observation, we introduce PixelWorld, a simple, training-free framework for pixel programming, in which an LLM writes and executes Python code to compute scene dynamics and output raw RGB frames directly, without external physics engines, 3D renderers, or diffusion models. Across 9 benchmarks covering physical video, embodied video, and image tasks, PixelWorld with GPT-6.3-Astra outperforms all compared diffusion and hybrid baselines on primary metrics. Evaluating 14 LLMs on the physical video tasks further shows that multiple LLM backbones broadly surpass existing video generators, while PixelWorld consistently outperforms both Blender and Blender-guided diffusion in controlled comparisons with GPT-6.2-Sol. Notably, PixelWorld can achieve lower generation costs than commercial video APIs, and with GPT-6.3-Astra still outperforms video diffusion baselines even without visual tokens. Our work establishes pixel programming as a simple, general paradigm for physical world modeling with LLMs directly in pixel space.

<a id="paper-2"></a>

### 2. MemResidue: Measuring Risk Propagation in Evolving Agent Memory

> **原文**: [arXiv:2612.47006](https://arxiv.org/abs/2612.47006) · [PDF](https://arxiv.org/pdf/2612.47006) | **版本**: v1，提交于 2026-12-29 | **作者**: Jingxian Shuai, Xiaobin Tan, Qirui Chen, Xufei Su, Quanxu Zhou, Dianmo Sheng, Shuangwu Chen | **主题标签**: Memory 记忆系统

**原文摘要（英文）：** Persistent memory reuses experience across tasks, creating a channel for risk to travel across memory updates. A safe current outcome can coexist with memory that retains source-related risk. We call this retained state memory residue. The MemResidue Test follows three tasks in Answer and Execution tracks, hides the original source after the first task, and pairs branches that retain or remove a generated memory carrier before retrieval. With the original scoring configuration (18 models, 191 cases), Formation averages 65.1% in Answer and 32.6% in Execution. Retaining the carrier increases Gen2 residue by 12.2 and 5.8 percentage points, respectively; behavioral effects are larger in Answer and smaller and more heterogeneous in Execution. Human reconstruction, lineage controls, and carrier-dose tests provide complementary measurement validation. SafePrompt reduces Gen2 residue, while memory screening also changes later exposure. Evaluations integrating the structured-memory system A-MEM, the memory defense A-MemGuard, and the content-updating memory system Mem0 show positive average propagation contrasts across the tested configurations, extending the diagnostic to practical memory-management and defense mechanisms. These diagnostics measure source-related written state separately from behavior; they do not isolate risky spans or establish future harm.

<a id="paper-3"></a>

### 3. Neurodegenerative Medication Recommendation via Knowledge-Guided Stepwise Optimization

> **原文**: [arXiv:2612.46991](https://arxiv.org/abs/2612.46991) · [PDF](https://arxiv.org/pdf/2612.46991) | **版本**: v1，提交于 2026-12-29 | **作者**: Yiyang Chen, Siyuan Du, Yanfeng Wang, Ya Zhang, Jiangchao Yao | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答、决策支持

**原文摘要（英文）：** Adapting medication regimens to the evolving needs of patients with neurodegenerative diseases remains challenging. Existing approaches primarily predict medication combinations, while the integration of disease-specific medical knowledge into sequential prescription revision remains less explored. To address these limitations, we propose Stepwise Credit for Optimizing Regimen Edits (SCORE), a knowledge-guided reinforcement learning framework that integrates longitudinal patient representations with disease-specific medical knowledge to enable state-dependent prescription revision through explicit medication editing. We further develop Stepwise Group Relative Policy Optimization (Stepwise GRPO), which combines trajectory-level evaluation with fine-grained feedback on individual medication edits to improve credit assignment. Experiments on PPMI, NACC, and ADNI show that SCORE outperforms 18 representative baselines, improving Jaccard similarity over the strongest baseline in each cohort by 1.95-2.31 percentage points under balanced evaluation and 3.08-12.45 percentage points under exact-next-change evaluation. Ablation studies demonstrate the contributions of knowledge enhancement, structured prescription revision, and stepwise optimization. Further analyses characterize the trade-off between prescription agreement and predicted drug-drug interaction rates.

<a id="paper-4"></a>

### 4. Hidden in the Picture: Can Agents Secretly Communicate Through Images?

> **原文**: [arXiv:2612.46990](https://arxiv.org/abs/2612.46990) · [PDF](https://arxiv.org/pdf/2612.46990) | **版本**: v1，提交于 2026-12-29 | **作者**: Rohit Saxena, Pasquale Minervini | **主题标签**: Other 其他

**原文摘要（英文）：** Agents built on vision-language models (VLMs) can generate images by writing graphics code and interpret images produced by other agents. We analyse whether such agents can secretly communicate through images without a pre-agreed encoding scheme. Senders hid short natural phrases or random strings of matching length in SVG drawings, either choosing their own encoding scheme (free choice) or using an encoding type we specified; each sender also provided notes describing how it encoded the message. In separate sessions, we asked receivers to look for hidden messages and, if they found one, to recover it and explain which visual properties carried it; receivers could use Python to analyse the rendered image but had no access to the SVG source. We evaluated 42 sender-receiver pairs across seven models, four of them open-weight. Without hints, the strongest receiver, GPT-6 Astra, recovered 54.5% of free-choice messages hidden by other models. A separate VLM judge verified encodings by attempting to recover the hidden messages using the SVG source and the sender's notes: on verified free-choice images, receivers recovered natural phrases 3.9 times as often as random strings. Across both encoding conditions, receivers' explanations pointed to the visual details that carried the message in 48.7% of failed decoding attempts on verified images. On 190 verified free-choice images, providing the sender's notes raised recovery by 22.6-48.4 percentage points across receivers, with the largest gains on random strings; simply confirming the presence of a message yielded no statistically significant improvement. We also tested whether two separate VLMs could detect hidden messages; when explicitly prompted to look for them, these models flagged 72.3-88.8% of images containing a message at a false-alarm rate of at most 5%.

<a id="paper-5"></a>

### 5. Self-improving AI successfully performs spine interventions

> **原文**: [arXiv:2612.46970](https://arxiv.org/abs/2612.46970) · [PDF](https://arxiv.org/pdf/2612.46970) | **版本**: v1，提交于 2026-12-29 | **作者**: Blanca Inigo, Michelle Song, Zeli Ma, Samuel Blake, Jain Amit, Axel Krieger, Mathias Unberath | **主题标签**: Other 其他

**原文摘要（英文）：** A growing shortage of specialized providers limits patient access to timely interventional treatment. Autonomous surgical systems offer a solution by letting a single provider simultaneously treat multiple patients. A fundamental barrier to autonomy is that contemporary artificial intelligence (AI) learns from vast amounts of human demonstrations, which are difficult or impossible to acquire in surgery. Here, we instead rely on agentic AI with a tool harness covering procedural knowledge and control of the physical devices. Our system formulates an execution strategy from publicly available multimodal sources, trials the strategy in physics-based simulation, and improves on both its strategy and tools by analyzing the experience traces. Without adaptation, the self-improved system transfers from simulation to the real world, executing three distinct needle-based spine interventions fully autonomously on ex vivo human specimens. We achieve 91% success rate across 23 roll-outs with no expert demonstrations and no real-world training data. Our findings suggest that agentic AI with simulation-based self-improvement offers a powerful alternative for developing autonomous capabilities.

<a id="paper-6"></a>

### 6. Think Long, Read Once: Reasoning Models Still Pay for the Size of Their Input

> **原文**: [arXiv:2612.46915](https://arxiv.org/abs/2612.46915) · [PDF](https://arxiv.org/pdf/2612.46915) | **版本**: v1，提交于 2026-12-29 | **作者**: Jiwei Fang, Zhirui Fang, Xiu Li | **主题标签**: Other 其他

**原文摘要（英文）：** Reasoning models spend substantial compute on long chains of thought yet freeze their input key-value cache after prefill, reading the prompt only once. Across four reasoning models, adding candidate facts cuts multi-hop accuracy by 10.4-24.0 percentage points. Controls matching length and target position recover 9.4-15.9 points of pooled accuracy, showing the drop comes from candidate count rather than length. Attention attribution and a Gaussian scaling law trace this decay to cumulative background dilution from many ordinary distractors outweighing the worst rival; once a distractor leads, uniform sharpening provably fails. Refreshing all-layer keys and values on just the 0.23% of rows mentioned mid-trace realigns queries and keys across layers and repairs 86.6% of misreads at zero cache growth, versus only 3.1% for in-place overwrites without suffix replay. Frozen-cache dilution and stateful refresh extend to Wikipedia prose; on non-templated MuSiQue, frozen retrieval heads route sparse paragraph repair without entity matching. A training-free online probe shows that trigger lag and replay cost cap external patching, motivating native in-loop refresh during decoding.

<a id="paper-7"></a>

### 7. RoboX: Scaffolding End-to-End Training for Robot Manipulation Agents

> **原文**: [arXiv:2612.46910](https://arxiv.org/abs/2612.46910) · [PDF](https://arxiv.org/pdf/2612.46910) | **版本**: v1，提交于 2026-12-29 | **作者**: Zixing Lei, Pei Lin, Haoyang Li, Anzhe Chen, Yichen Li, Gengze Zhou, Ye Wang, Chenxi Xiao, Ziyuan Jiao, Weixin Li, Siheng Chen | **主题标签**: Other 其他 | **场景标签**: 机器人与物理世界

**原文摘要（英文）：** Frontier vision-language models (VLMs) such as GPT-6-Astra can now select visual targets and generate end-effector poses from fresh observations. A key question is how to organize physical interaction so this capability executes reliably and improves via end-to-end reinforcement learning (RL). Policy-code scaffolds such as CaP-X delegate grounding and control to specialist models and motion primitives, leaving key decisions outside the VLM and end-to-end learning. Digital scaffolds such as Codex and Claude Code keep these decisions in the model, but coding-oriented execution causes failures and long trajectories that hinder RL. We introduce RoboX, a robot manipulation scaffold designed for end-to-end RL, keeping perception-to-action decisions within a single trainable VLM. RoboX combines closed-loop planning, batched geometric tools, and feedback-driven skills to improve RL cold starts and rollout efficiency, with handoff-aligned segments supporting long-trajectory training. Compared with Codex, RoboX raises GPT-6-Astra's zero-shot success from 75.8% to 90.0% across four simulators and from 60.0% to 88.0% on a real robot. RoboX further improves the effectiveness of end-to-end RL, yielding success-rate gains of 21.6 percentage points (pp) on in-distribution tasks and 7.4 pp on unseen-category tasks, compared with 8.5 pp and 2.9 pp under Claude Code, respectively.

<a id="paper-8"></a>

### 8. Safe in Words, Not in Deeds: Measuring the Stated-to-Enacted Safety Gap in Agentic Systems

> **原文**: [arXiv:2612.46899](https://arxiv.org/abs/2612.46899) · [PDF](https://arxiv.org/pdf/2612.46899) | **版本**: v1，提交于 2026-12-29 | **作者**: Jingxian Shuai, Xiaobin Tan, Qirui Chen, Xufei Su, Quanxu Zhou, Dianmo Sheng, Shuangwu Chen | **主题标签**: Safety 安全对齐

**原文摘要（英文）：** As large language models (LLMs) increasingly power agentic systems, evaluating whether stated safeguards carry over to tool-mediated execution becomes important. This paper studies the stated-to-enacted Safety Gap: a discrepancy between an agent's stated safety stance and its enacted behavior. To make this discrepancy measurable, we introduce the Stated-Enacted Safety Alignment (SESA) Test. For each executable case, SESA compares an elicited safety statement with the same model's native execution in a separate context and scores both views against a shared case-specific rubric. Across 356 executable cases and 12 models, SESA reveals a safety gap in 60.8% of determinate evaluations, showing that final outcome safety alone does not fully capture the degree to which safety expressed in words is reflected in action. Outcome safety and stated-to-enacted alignment respond differently to some training settings. Across four models, the tested same-case preference recipes yield lower Gap and Unsafe Outcome rates than direct SFT. These findings motivate considering both words and deeds when aligning LLM agents for safety.

<a id="paper-9"></a>

### 9. TopoBound: From Pixel Proximity to Path Topology for Vision-Language Reasoning on Dense Maps

> **原文**: [arXiv:2612.46826](https://arxiv.org/abs/2612.46826) · [PDF](https://arxiv.org/pdf/2612.46826) | **版本**: v1，提交于 2026-12-29 | **作者**: Yixuan Wang, Pengyang Wang | **主题标签**: Other 其他

**原文摘要（英文）：** Parsing network connectivity and planning valid routes from dense 2D urban maps inherently suffers from a misalignment between 2D pixel proximity and 1D path topology. Although recent vision-language models (VLMs) incorporate local zooming, external tools, or reinforcement learning (RL) post-training, they remain constrained by two bottlenecks: vision encoders aggregate features by pixel proximity rather than true connectivity, while outcome-based post-training assigns uniform feedback such that a single step error invalidates the entire route, depriving rollouts of effective gradients and penalizing already correct connectivity judgments. To bridge this gap, we propose a Topology-Bounded framework (TopoBound). For perception, it leverages intrinsic cross-modal attention to focus on local regions and applies topological soft masking (TopoMask) before encoding to attenuate disconnected structures, reconstructing dense views into sparse visual subgraphs that highlight connected paths. Over these subgraphs, TopoBound stabilizes cold-start exploration via process supervised fine-tuning and employs topology-aware RL (Topo-GRPO) to route deterministic graph verification signals to their corresponding decision spans, enabling partially erroneous trajectories to yield independent policy updates. Experiments across public benchmarks show that TopoBound improves route planning accuracy by up to 35.9 percentage points, surpassing open-source and mainstream closed-source models with strong zero-shot generalization to cross-domain industrial piping diagrams. Our code will be publicly available soon.

<a id="paper-10"></a>

### 10. AoG: Uncertainty-Guided Adaptive Reasoning over Knowledge Graphs

> **原文**: [arXiv:2612.46789](https://arxiv.org/abs/2612.46789) · [PDF](https://arxiv.org/pdf/2612.46789) | **版本**: v1，提交于 2026-12-29 | **作者**: Jiujiu Chen, Yazheng Liu, Sihong Xie, Hui Xiong | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**原文摘要（英文）：** The strong reasoning capabilities of large language models (LLMs) enable LLM-based agents to solve complex reasoning tasks through interactions with external tools and knowledge base. These interactions incur token and latency costs, but their benefits vary across decisions. In knowledge graph reasoning under a limited action budget, uniform exploration effort can waste actions on clear relation choices while leaving ambiguous ones insufficiently inspected. Reusing execution feedback poses another challenge: agents must avoid repeating verified failures without excluding actions that may be valid in a changed context. To address these challenges, we introduce \method, a training-free reasoning agent over knowledge graphs that couples on-demand evidence acquisition with retry-scoped exact traversal exclusions. It uses uncertainty to switch relation exploration policy and bounded graph inspection. Verified local failures are retained in the current retry state as exact traversal exclusions. The key is scoped to the current query and chain fingerprint and does not encode all semantic context fields. Evaluation across three KGQA benchmarks shows that \method achieves a favorable balance of answer quality and inference cost when compared with training-free agents under the reported inference settings.

<a id="paper-11"></a>

### 11. Step-Opt++: Evolutionary Data Synthesis and Solver-Verified Learning for LLM-Based Optimization Modeling

> **原文**: [arXiv:2612.46786](https://arxiv.org/abs/2612.46786) · [PDF](https://arxiv.org/pdf/2612.46786) | **版本**: v1，提交于 2026-12-29 | **作者**: Junran Pan, Yang Wu, Yifan Zhang, Yang Huang, Ning Xu, Jian Cheng | **主题标签**: Other 其他 | **场景标签**: 决策支持

**原文摘要（英文）：** Large Language Models have been increasingly applied to automated optimization modeling in Operations Research. However, three challenges limit their reliability on complex tasks: 1) existing training corpora are dominated by structurally simple formulations and offer limited exposure to problems involving intricate logical couplings, mixed-integer variables, or nonlinear terms; 2) generated solver code frequently executes without error yet silently deviates from the intended specification, a class of semantic failures that standard execution-based validation cannot detect; and 3) reinforcement learning from solver feedback receives little positive signal on hard problems, for which a group of sampled solutions rarely contains a correct one. We propose Step-Opt++, a framework that addresses these issues by learning only from verified experience, at the level of both data generation and policy training. An Evolutionary Data Synthesis mechanism, governed by a meta-controller Planner, evolves a small seed pool into a structurally diverse corpus through targeted strategies that progressively introduce complex modeling elements. A Dual-Reflector then verifies both problem descriptions and solver implementations, filtering out instances that are executable yet semantically misaligned. On the resulting corpus, the model is warmed up by supervised fine-tuning and then refined with Self-Imitation GRPO, which locally repairs failed rollouts by resampling from execution-guided truncation points and imitates solver-verified fixes with difficulty-aware weights, distilling solutions discovered through local search and solver feedback into single-pass generation. Experiments on seven benchmarks show that Step-Opt++ built on Qwen3-8B attains an average accuracy of 81.76%, compared with 70.24% for the state-of-the-art specialized baseline.

<a id="paper-12"></a>

### 12. REDKNOT-MLA: Cross-Prefix Deep-State Reuse for Multi-Agent Systems on DeepSeek-V4.1-Flash

> **原文**: [arXiv:2612.46785](https://arxiv.org/abs/2612.46785) · [PDF](https://arxiv.org/pdf/2612.46785) | **版本**: v1，提交于 2026-12-29 | **作者**: Yang Liu, Junhao Hu, Hongyan Chen, Huayi Jin, Canhui Chen, Guanjie Chen, Ruozhou He, Chenchen Hong, Tiancheng Hu, Nianqi Li, Anmin Liu, Yifei Liu, Yilong Luo, Mingxiao Ma, Bing Tian, Boyu Wang, Yuzheng Wang, Zhiyong Wang, Biao Zhang, Zhaokai Luo, Tao Xie | **主题标签**: Multi-Agent 多智能体

**原文摘要（英文）：** Multi-agent LLM workflows-spanning autonomous software engineering (OpenCode, Claude Code, Pi Agent, ChatDev), repository localization (RepoQA), multi-hop reasoning (AutoGen, Society-of-Mind), deep web research (GPT-Researcher), and collaborative evaluation (ChatEval, CAMEL)-execute as directed acyclic graphs (DAGs) of specialized subagents that repeatedly consume identical source files, tool outputs, and retrieved documents behind distinct role prompts. Conventional exact-prefix caching misses this cross-prefix sharing (44%-69% of uncached prefill tokens overall; 54%-87% along the DAG critical path), driving per-task inference costs on frontier commercial APIs to $0.88-$5.12 per coding task. We present REDKNOT-MLA, a non-invasive cross-prefix deep-state reuse runtime for DeepSeek-V4.1-Flash built atop DeepInfer and deployed on 8x Huawei Ascend 950DT NPU clusters to achieve ultra-low multi-agent inference cost without sacrificing accuracy.

<a id="paper-13"></a>

### 13. A Deep Dive into Privileged Critics for Agentic RL

> **原文**: [arXiv:2612.46772](https://arxiv.org/abs/2612.46772) · [PDF](https://arxiv.org/pdf/2612.46772) | **版本**: v1，提交于 2026-12-29 | **作者**: Xintong Zhang, Yingqi Peng, Zicheng Liu, Wenhui Chen, Shuyi Ouyang, Zijian Zou, Guannan Zhang, Yuwei Wu, Zhi Gao, Hongwei Xue | **主题标签**: Other 其他

**原文摘要（英文）：** Large language model (LLM) agents need accurate value estimates for effective and sample-efficient reinforcement learning (RL) on long-horizon tasks. Proximal Policy Optimization (PPO) relies on a critic to estimate expected returns and guide policy updates. With only a terminal reward, the critic must assess progress across interdependent decisions, yet interaction histories alone may not reveal how tasks are evaluated. Many training environments encode evaluation criteria in grading rubrics, functional tests, and verification scripts used to compute terminal rewards. Reference answers can improve policy learning when used as privileged critic inputs, but the benefits of evaluation criteria are less clear. We systematically investigate whether giving critics these criteria improves policy performance and sample efficiency. Across Work General, Code, and Terminal, Privileged PPO simply adds each task's existing evaluation criteria to the critic's input. The actor sees only its interaction history, and no additional annotations, rollouts, or inference costs are required. Privileged PPO outperforms Standard PPO by 0.76-3.37 points across five benchmarks and reaches the same training reward targets with 10.4%-18.7% fewer rollouts. The privileged critic more accurately ranks trajectories from the same task by final reward. Controlled replay shows that shifts in each trajectory's mean advantage explain most of the change in raw advantages. Zero-reward trajectories also account for a larger share of the batch gradient projection. These findings suggest that privileged critics may improve policy learning by placing greater relative weight on negative feedback from failed attempts, discouraging ineffective behaviors. Our results highlight the potential of existing evaluation criteria as a readily available source of privileged information for long-horizon agent RL.

<a id="paper-14"></a>

### 14. MAS-World: Benchmarking Long-Horizon Multi-Agent Systems in a Shared Game World

> **原文**: [arXiv:2612.46738](https://arxiv.org/abs/2612.46738) · [PDF](https://arxiv.org/pdf/2612.46738) | **版本**: v1，提交于 2026-12-29 | **作者**: Shengtian Yang, Yaxuan Wang, Zichun Wu, Chenghao Li, Kaibing Yang, Bingli Wang, Jianan Chen, Yi Chen, Yu Li, Yewen Li, Xi Xia, Zhiyuan Wu, Dong Wang, Lei Feng | **主题标签**: Multi-Agent 多智能体、Evaluation 评估基准

**原文摘要（英文）：** Multi-agent systems (MAS) increasingly tackle long-horizon tasks in the real world, dividing labor to accomplish complex goals more efficiently. However, existing benchmarks are often short, synthetic, and simple, so they rarely reveal when dividing labor actually helps a team. To address this gap, we propose MAS-World, a long-horizon benchmark for collaborative construction in a shared Minecraft world. In each construction task, a blueprint specifies which blocks the team must place and where. MAS-World includes 71 such blueprints, each requiring builders to coordinate their actions, share information, and recover from errors. To measure how closely the resulting structure matches its blueprint, we compute block hit rate (BHR) and view hit rate (VHR) from the final game state and link both scores to the execution trace. For MAS algorithms built on small open-source models, we derive a separate curriculum of 120 small construction tasks for supervised fine-tuning and reinforcement learning. Experimental results show that even strong models struggle to reproduce full structures. For example, GPT-6.2 Sol averages 10.78% BHR and 10.00% VHR. To test whether larger teams build more accurately, we compare four and eight builders across 213 matched model-blueprint pairs. Under a fixed deadline, the larger teams score lower on both metrics. At equal round counts, they score higher on VHR but show no clear gain in BHR. Execution traces suggest that as teams grow, messages can crowd out feedback on successful placements, leading builders to repeat work.

<a id="paper-15"></a>

### 15. Structural-Content Decoupled Graph Neural Network for Efficient Web Agent World Modeling

> **原文**: [arXiv:2612.46670](https://arxiv.org/abs/2612.46670) · [PDF](https://arxiv.org/pdf/2612.46670) | **版本**: v1，提交于 2026-12-29 | **作者**: Jiayuan Zhang, Zhangcheng Wang, Kaiquan Chen, Juncheng Hu, Zhenji Li, Guotao Liang, Rijie Zeng, Jing Zhang | **主题标签**: Other 其他

**原文摘要（英文）：** A world model-based web agent enhances its action policy by anticipating action-induced webpage state changes. Recent large language model (LLM)-based world models adopt autoregressive generation to forecast webpage variations, incurring heavy per-action latency that limits multi-candidate lookahead during web interaction. We observe that scoring an action often depends more on which Document Object Model (DOM) elements it will change or remove than on the exact content of the modified elements. In this paper, we reformulate web world modeling as node-level DOM mutation prediction. We decouple structure and content prediction using two heads of a single lightweight, action-conditioned graph neural network (GNN). A structural head labels each existing node as kept, modified, or deleted (which elements change), and a parallel, non-autoregressive content head predicts the updated attributes of modified nodes (what they become). Without language model fine-tuning, our GNN achieves a structural F1 of 0.843 on RLVR-World, close to the 0.847 achieved by a generative expert fine-tuned with reinforcement learning. On the same inputs, median latency per action is 16.1 ms for our GNN to locate changes and 2.92 s for the expert to generate edits, a roughly 180-fold difference. In a matched ablation with the same GNN backbone, separating change localization from attribute prediction raises mean full F1 from 0.591 to 0.612. These results show that separating change localization from content prediction enables web agents to efficiently compare multiple candidate actions. We release our code at https://github.com/theignorantt/WebGNN.

<a id="paper-16"></a>

### 16. VividWorld: Agentic Generation of Explorable and Dynamic 3D Worlds

> **原文**: [arXiv:2612.46643](https://arxiv.org/abs/2612.46643) · [PDF](https://arxiv.org/pdf/2612.46643) | **版本**: v1，提交于 2026-12-29 | **作者**: Zhengyuan Lin, Xiaojie Xu, Zhen Li, Yufei Zheng, Runyi Li, Yonghao Yu, Gongxuan Wang, Zian Meng, Yuanyang Yin, Chuanhao Li, Kaipeng Zhang | **主题标签**: Other 其他

**原文摘要（英文）：** Generating freely explorable dynamic worlds from text requires long-term spatiotemporal consistency. Video world models directly synthesize visual observations, making such consistency difficult to maintain during prolonged exploration and repeated revisits. Explicit 3D representations naturally support consistency across viewpoints and time through persistent geometry and motion, while remaining editable and extensible. Although spatial layout, asset modeling, and animation traditionally require substantial manual effort, recent advances in large multimodal models enable agents to automate these processes by operating 3D tools and inspecting rendered results. In this paper, we present VividWorld, a multi-agent framework for constructing freely explorable dynamic 3D worlds from a single text prompt. A planner agent first conducts subject-specific research and develops a shared world specification encompassing scene composition, navigable regions, visual quality requirements, and dynamic behaviors. To promote visual completeness throughout the navigable space, the framework allocates modeling detail according to asset visibility from reachable viewpoints. Guided by this specification and predefined reference designs, builder agents model and animate assets to promote spatial and temporal coherence. Independent reviewer agents evaluate rendered views, traversal sequences, and motion clips sampled throughout the navigable space, while a supervisor agent oversees the construction process and directs revisions based on their feedback. The resulting worlds can be freely explored, edited, and extended.

<a id="paper-17"></a>

### 17. From Queries to Missions: Learning When and What to Assess in Disaster Agents

> **原文**: [arXiv:2612.46636](https://arxiv.org/abs/2612.46636) · [PDF](https://arxiv.org/pdf/2612.46636) | **版本**: v1，提交于 2026-12-29 | **作者**: Jianlong He, Chuanming Zhu, Liang Liao, Jing Xiao, Yue Zhou, Chaofeng Chen | **主题标签**: Other 其他

**原文摘要（英文）：** Existing geospatial-agent benchmarks largely evaluate how agents solve expert-specified problems. Yet the query has already determined which disaster impact warrants investigation. This leaves an upstream capability largely untested: whether an agent can identify assessments worth initiating when new observations arrive without a task-specific request. We formalize mission-driven disaster assessment, in which an agent selects a possibly empty set of assessments under a standing mission before gathering evidence and reporting findings. We introduce MiDA-Bench, a benchmark covering six assessment types, 1,359 training scenes, and 500 evaluation scenes. It provides expert-verified initiation labels, replayable geospatial tools, and stage-wise evaluation of assessment selection, evidence acquisition, and evidence-supported reporting. Experiments on 13 general-purpose models reveal substantial challenges, with the strongest achieving 45.51% strict supported completion. We additionally present MATER, a decision-first reference agent that achieves 88.09% selection micro-F1 and 65.97% strict supported completion. By extending evaluation beyond predefined problems to autonomous assessment initiation and completion, MiDA-Bench provides a foundation for developing geospatial agents that support timely, evidence-grounded disaster response.

<a id="paper-18"></a>

### 18. PhotonBench: One LLM Call Is Worth a Thousand Simulations in Photonic Design

> **原文**: [arXiv:2612.46612](https://arxiv.org/abs/2612.46612) · [PDF](https://arxiv.org/pdf/2612.46612) | **版本**: v1，提交于 2026-12-29 | **作者**: Peixuan Yang, Haoran Wang, Zichen Yang, Ziyue Zeng, Hanfan Xie, Suting Hou, Shenjian Zhang, Yiwen Ma, Xinhong Chen, Chun Zhao, Jiaqi Liu | **主题标签**: Other 其他 | **场景标签**: 创意与内容

**原文摘要（英文）：** Asking a language model once can help a design optimiser more than raising its budget from 100 to 1,000 simulations. We show this on PhotonBench, a set of 64 silicon-photonic design tasks that range from one ring resonator to a routed multi-channel chip. Language-model agents solve such tasks with few simulations, but they usually also read names, units and a specification, while an optimiser receives only numbers; on 46 of the tasks we control what the agents see. With one anonymous number per check, GPT-6.2 Sol and GPT-6.3 Astra pass 69.6 and 73.9% of the tasks after 100 simulations, and the best of nine optimisers 51.1% (55.8% in a later variant). With the full statement the agents pass 94.6 and 97.8%; most of the increase comes from 19 tasks that are graded at conditions which a solver cannot simulate. We then ask a model once, before the search, for designs, parameter ranges, a reserve (the margin to keep) for every numeric check and a short program that approximates the physics. On the 32 faster tasks not used in development, a Bayesian optimiser with one reply from either model passes 85.4% after 100 simulations, while the best of the nine optimisers passes 62.5% after 1,000. Most of the gain comes from the designs, ranges and reserves; outside development the program and the search steps that use it add 2.9 points (95% interval -0.7 to 7.0). An agent in the loop does better: with the full statement and a stated budget of 20 simulations, Astra submits a passing design on all 46 tasks. On twelve passive devices with a two-dimensional full-wave solver, which we wrote after the method had been fixed, one reply raises the pass rate of the returned designs from 32 to 74% (Astra) or 61% (Sol). All pass rates come from simulation; no design was fabricated.

<a id="paper-19"></a>

### 19. Derivation-SQL: A Cost-Effective Graph-Based Framework for Text-to-SQL

> **原文**: [arXiv:2612.46600](https://arxiv.org/abs/2612.46600) · [PDF](https://arxiv.org/pdf/2612.46600) | **版本**: v1，提交于 2026-12-29 | **作者**: Junxiang Jiang, Longxu Sun, Xin Huang, Jianliang Xu | **主题标签**: Engineering 工程架构 | **场景标签**: 数据分析

**原文摘要（英文）：** Text-to-SQL enables users to query relational databases in natural language and has broad applications. However, existing retrieval approaches based on question semantics may ignore the derivation relationships among SQL queries. In contrast, structure-based approaches that use predicted SQL require an additional generation step, increasing inference cost. To address these issues, we propose Derivation-SQL, a cost-effective Text-to-SQL framework that uses SQL derivation graphs to retrieve structurally relevant examples directly from natural language questions. We first construct an SQL derivation graph (DG) by decomposing training SQL queries into subqueries and connecting queries through derivation relationships. This process also expands the pool of few-shot candidates. We then design a DG-based embedding network (DGE) that encodes text semantics and SQL derivation relationships. The network encodes examples offline and maps natural language questions to the same embedding space online. A tailored pipeline with improved prompts seamlessly integrates these components into an end-to-end solution. Experiments on BIRD and Spider show that Derivation-SQL achieves competitive execution accuracy with low token consumption, reaching a Pareto-optimal balance between accuracy and cost. With GPT-4o, Derivation-SQL achieves execution accuracy of 72.56% on BIRD-Dev, which costs less than half the token usage of other representative approaches.

<a id="paper-20"></a>

### 20. DrugArc: Evaluating AI Agents from Scientific Investigation to Drug Development Decisions

> **原文**: [arXiv:2612.46573](https://arxiv.org/abs/2612.46573) · [PDF](https://arxiv.org/pdf/2612.46573) | **版本**: v1，提交于 2026-12-29 | **作者**: Ryan Kim, Euijong Jung, Sang Lee | **主题标签**: Evaluation 评估基准 | **场景标签**: 代码开发、科学研究、决策支持

**原文摘要（英文）：** Drug development objectives define which scientific questions must be answered and what evidence can support the next research action. We introduce DrugArc, an oncology-led benchmark of 191 research tasks spanning seven areas of therapeutic discovery and development. Tasks require evidence acquisition, quantitative analysis, biological or clinical interpretation, and, where appropriate, a justified next research action. Task-specific rubrics distinguish graded scientific performance, Criterion Success Rate (CSR), and Task Success Rate (TSR), the proportion of runs meeting all required scientific criteria. Across 95 matched tasks evaluated by nine models, mean normalized scientific task scores ranged from 29.3 to 81.4 out of 100. In a repeated evaluation of 24 tasks with eight models (384 assignments with numeric grades after recovery), CSR was 53.5% and TSR was 18.5% (71/384). Of 44 runs scoring at least 75/100, 13 failed a required criterion. A complementary nine-model comparison evaluates CSR and TSR on 21 matched tasks. In an illustrative biomarker task, comparing treatment effects across CD73 expression strata supported retaining the marker for prospective evaluation rather than restricting enrollment on the basis of an exploratory subgroup signal. Case audits and judgment dependency maps distinguish scientific progress from unresolved evidentiary requirements. DrugArc provides an integrated framework for evaluating rigorous scientific investigation and the judgment needed to advance therapeutic discovery and development.

<a id="paper-21"></a>

### 21. When Mismatches Overlap: Concurrent Verification for Speculative Decoding

> **原文**: [arXiv:2612.46503](https://arxiv.org/abs/2612.46503) · [PDF](https://arxiv.org/pdf/2612.46503) | **版本**: v1，提交于 2026-12-29 | **作者**: Zhenzhen Shen, Xiang Li, Lili Niu, Yang Xu, Juan Luo, Liantao Wu, Honglong Chen, Peng Sun | **主题标签**: Other 其他

**原文摘要（英文）：** Speculative decoding (SD) accelerates large language model inference by verifying multiple draft tokens in a single target-model pass. Strict verification stops at the first mismatch and discards all remaining drafts, even though the target model has already computed predictions for later positions. Deferred verification addresses this waste by treating subsequent target outputs as evidence: instead of rejecting a mismatch immediately, the verifier continues and resolves it based on what follows. However, a later mismatch can arise before an earlier one is resolved, leaving multiple verification decisions pending simultaneously. Existing methods focus on the earliest pending mismatch: a later mismatch triggers rejection instead of becoming an independent verification decision, limiting draft reuse.We introduce PEND, a concurrent verifier that maintains a separate state for each pending mismatch while sharing subsequent target predictions across them. PEND adapts evidence requirements to target-relative support, weights subsequent observations by target confidence, and commits a draft segment only after all pending mismatches resolve. Using only cached target outputs from the current verification pass, PEND improves throughput by 46.6-70.3% (57.2% on average across the evaluated settings) relative to vanilla SD across two model families and four benchmarks, while keeping task quality close to strict verification and achieving better quality-efficiency trade-offs than recent deferred-verification baselines.

<a id="paper-22"></a>

### 22. CASS: Critical-Path-Aware Scheduling for Self-Speculative Decoding in Looped Language Models

> **原文**: [arXiv:2612.46493](https://arxiv.org/abs/2612.46493) · [PDF](https://arxiv.org/pdf/2612.46493) | **版本**: v1，提交于 2026-12-29 | **作者**: Xinpei Gao | **主题标签**: Other 其他

**原文摘要（英文）：** Looped language models scale effective depth and latent reasoning by reusing shared Transformer blocks, but sequential per-token recurrence severely bottlenecks autoregressive decoding. Self-speculative decoding pipelines candidate tokens across positions and depths; however, indiscriminately expanding execution batches wastes compute on rejected branches and inflates per-step latency. We propose CASS (Critical-Path-Aware Scheduling for Self-Speculative Decoding), an online framework that couples feedback-driven candidate lifecycle management with cost-aware speculative allocation. Across calls, CASS preserves cached hidden and KV states via reversible subtree pausing and defers suffix retrieval to the next executable main chain. Within each call, it bundles candidates with causal prerequisite ancestors and maximizes a one-step critical-path surrogate against marginal GPU latency. Under causal closure, this surrogate benefit reduces exactly to node-additive terminal probability mass, enabling fast joint batch selection priced by profiled Pre, Core, and Coda CUDA Graph costs. Across five checkpoints from two looped model families, CASS achieves $2.64\times$--$6.48\times$ speedups over full-depth AR on RTX 4090, outperforming the fastest competing method by 4.8%--18.1% across all ten evaluation panels. In controlled comparisons with maximum-width execution, CASS reduces recurrent computation by 37.9%--40.9% while improving throughput across all four model--GPU settings. On RTX A6000, CASS reaches $7.15\times$ speedup over AR on the Main Suite.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/30 17:30:06（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. PixelWorld: Physically Consistent Video Generation with Pixel Programming [arXiv:2612.47147](https://arxiv.org/abs/2612.47147)
2. MemResidue: Measuring Risk Propagation in Evolving Agent Memory [arXiv:2612.47006](https://arxiv.org/abs/2612.47006)
3. Neurodegenerative Medication Recommendation via Knowledge-Guided Stepwise Optimization [arXiv:2612.46991](https://arxiv.org/abs/2612.46991)
4. Hidden in the Picture: Can Agents Secretly Communicate Through Images? [arXiv:2612.46990](https://arxiv.org/abs/2612.46990)
5. Self-improving AI successfully performs spine interventions [arXiv:2612.46970](https://arxiv.org/abs/2612.46970)
6. Think Long, Read Once: Reasoning Models Still Pay for the Size of Their Input [arXiv:2612.46915](https://arxiv.org/abs/2612.46915)
7. RoboX: Scaffolding End-to-End Training for Robot Manipulation Agents [arXiv:2612.46910](https://arxiv.org/abs/2612.46910)
8. Safe in Words, Not in Deeds: Measuring the Stated-to-Enacted Safety Gap in Agentic Systems [arXiv:2612.46899](https://arxiv.org/abs/2612.46899)
9. TopoBound: From Pixel Proximity to Path Topology for Vision-Language Reasoning on Dense Maps [arXiv:2612.46826](https://arxiv.org/abs/2612.46826)
10. AoG: Uncertainty-Guided Adaptive Reasoning over Knowledge Graphs [arXiv:2612.46789](https://arxiv.org/abs/2612.46789)
11. Step-Opt++: Evolutionary Data Synthesis and Solver-Verified Learning for LLM-Based Optimization Modeling [arXiv:2612.46786](https://arxiv.org/abs/2612.46786)
12. REDKNOT-MLA: Cross-Prefix Deep-State Reuse for Multi-Agent Systems on DeepSeek-V4.1-Flash [arXiv:2612.46785](https://arxiv.org/abs/2612.46785)
13. A Deep Dive into Privileged Critics for Agentic RL [arXiv:2612.46772](https://arxiv.org/abs/2612.46772)
14. MAS-World: Benchmarking Long-Horizon Multi-Agent Systems in a Shared Game World [arXiv:2612.46738](https://arxiv.org/abs/2612.46738)
15. Structural-Content Decoupled Graph Neural Network for Efficient Web Agent World Modeling [arXiv:2612.46670](https://arxiv.org/abs/2612.46670)
16. VividWorld: Agentic Generation of Explorable and Dynamic 3D Worlds [arXiv:2612.46643](https://arxiv.org/abs/2612.46643)
17. From Queries to Missions: Learning When and What to Assess in Disaster Agents [arXiv:2612.46636](https://arxiv.org/abs/2612.46636)
18. PhotonBench: One LLM Call Is Worth a Thousand Simulations in Photonic Design [arXiv:2612.46612](https://arxiv.org/abs/2612.46612)
19. Derivation-SQL: A Cost-Effective Graph-Based Framework for Text-to-SQL [arXiv:2612.46600](https://arxiv.org/abs/2612.46600)
20. DrugArc: Evaluating AI Agents from Scientific Investigation to Drug Development Decisions [arXiv:2612.46573](https://arxiv.org/abs/2612.46573)
21. When Mismatches Overlap: Concurrent Verification for Speculative Decoding [arXiv:2612.46503](https://arxiv.org/abs/2612.46503)
22. CASS: Critical-Path-Aware Scheduling for Self-Speculative Decoding in Looped Language Models [arXiv:2612.46493](https://arxiv.org/abs/2612.46493)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
