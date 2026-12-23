---
title: "22 篇 Agent 相关候选论文速览（2026-12-23）"
description: "2026-12-23 从 arXiv cs.AI 当日列表初筛 22 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-23 17:30:00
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

**主题概览：** Other 其他（14 篇，标签可重叠）、Safety 安全对齐（3 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [Holm校正是否是新的“Delve”？追踪AI对ICLR投稿研究设计的影响](#paper-1) — Other 其他
2. [关于责任的论证：不完全信息概率多智能体系统中的可废止责任归因](#paper-2) — Other 其他
3. [AttuneKV：面向接收方的KV缓存交接实现高效多智能体推理](#paper-3) — Multi-Agent 多智能体
4. [从部分纠正的标签中学习：具有统计保证的人机环数据整理框架](#paper-4) — Engineering 工程架构
5. [学习记住什么：面向长期AI智能体的专用记忆写入器](#paper-5) — Memory 记忆系统
6. [用于自主分波分析的目标驱动智能体AI框架](#paper-6) — Engineering 工程架构
7. [哪些权重应改变、改变多少？使用语言智能体进行机器遗忘](#paper-7) — Other 其他
8. [当场抓住阴谋者：训练在线监测器检测隐蔽失配](#paper-8) — Safety 安全对齐
9. [奖励失配下Best-of-N的非单调扩展](#paper-9) — Safety 安全对齐
10. [Lightspeed：面向智能体改进回路的可信反馈，在CUDA内核优化中验证](#paper-10) — Other 其他
11. [Info-Store：面向长上下文压缩的多模态信息存储](#paper-11) — Other 其他
12. [StateBundle：面向智能体数据中心运营的以原因为中心的证据选择](#paper-12) — Other 其他
13. [统筹全局：面向端云推理的元认知引导视觉证据选择](#paper-13) — Other 其他
14. [从失败中自我改进技能：学习恢复、记忆与演化](#paper-14) — Other 其他
15. [大语言模型作为委托者：可信度评估与任务委派](#paper-15) — Evaluation 评估基准
16. [像素之前的世界：面向文本到视频合成的智能体物理仿真](#paper-16) — Other 其他
17. [从人类认知视角度量和提升视觉-语言模型的绘画能力](#paper-17) — Other 其他
18. [针对物联网需求响应中大语言模型家庭能源代理从众与振荡行为的防护机制](#paper-18) — Other 其他
19. [RGBMimic：基于单目RGB视频的类人机器人直接控制](#paper-19) — Other 其他
20. [受控机制迁移：联合干预与多面体动态控制](#paper-20) — Other 其他
21. [CatPaw：基于图工程的计算催化智能体系统](#paper-21) — Other 其他
22. [ProMoA-VPO：面向视频提示优化的渐进式多目标对齐](#paper-22) — Safety 安全对齐

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 14 |
| Safety 安全对齐 | 3 |
| Engineering 工程架构 | 2 |
| Multi-Agent 多智能体 | 1 |
| Memory 记忆系统 | 1 |
| Evaluation 评估基准 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 2 |
| 科学研究 | 1 |
| 信息检索与问答 | 1 |
| 创意与内容 | 1 |
| 机器人与物理世界 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. Holm校正是否是新的“Delve”？追踪AI对ICLR投稿研究设计的影响 / Is Holm Correction the New &quot;Delve&quot;? Tracing AI Influence on Research Design in ICLR Submissions

> **原文**: [arXiv:2612.37726](https://arxiv.org/abs/2612.37726) · [PDF](https://arxiv.org/pdf/2612.37726) | **版本**: v1，提交于 2026-12-22 | **作者**: Mona Schirmer, Edward Eichhorn, Metod Jazbec, Eric Nalisnick, Michael Muthukrishna | **主题标签**: Other 其他 | **场景标签**: 科学研究、信息检索与问答、创意与内容

**中文摘要：** 大语言模型（LLM）已辅助AI研究的各个阶段，但其在多大程度上影响人类研究者的选择尚不清楚。本文提取了2017至2027年提交至ICLR的全部10万篇论文的研究思路（问题、方法和评估），追踪研究者解决技术挑战所用工具箱的演变。令人意外的是，如Holm校正这类数十年前的统计技术在2027年的激增程度与智能体框架等近期突破一样显著。与往年99%的激增工具不同，2027年有30%的工具无法追溯到使其流行的近期论文，提示可能由LLM推荐。这些28个并非源自近期工作的工具在使用它们的论文中占10%的核心贡献。结果表明LLM已严重影响评估实践，并开始影响新方法的设计。

**原文摘要（英文）：** LLMs now assist with every stage of AI research, from ideation and implementation to literature search and writing, and fully automated AI scientists seem within reach. But to what extent do LLMs already shape the choices of human researchers? We extract the research idea (problem, method, and evaluation) of all 100K papers submitted to ICLR from 2017 to 2027 and track how the toolkit researchers use to solve technical challenges evolves over time. Surprisingly, decades-old statistical techniques such as Holm correction spiked in 2027 as sharply as recent breakthroughs like agent harnesses. Unlike 99% of spiking tools in past years, however, 30% of tools in 2027 cannot be traced to a recent paper that popularized them, suggesting that LLMs recommended them. We find that the 28 tools that don't originate from recent work are a core contribution in 10% of the papers that use them. Our findings suggest that LLMs already heavily influence evaluation practices and are beginning to shape the design of new methods.

<a id="paper-2"></a>

### 2. 关于责任的论证：不完全信息概率多智能体系统中的可废止责任归因 / Arguing about Responsibility: Defeasible Responsibility Attribution in Probabilistic Multiagent Systems with Imperfect Information

> **原文**: [arXiv:2612.37674](https://arxiv.org/abs/2612.37674) · [PDF](https://arxiv.org/pdf/2612.37674) | **版本**: v1，提交于 2026-12-22 | **作者**: Chunyan Mu, Muhammad Najib, Nir Oren | **主题标签**: Other 其他

**中文摘要：** 概率多智能体系统中的责任归因并非纯粹的因果问题：两个智能体可能对不良结果贡献相同，但因掌握信息不同而应承担不同责任。本文研究带有智能体感知记录的不完全信息并发随机博弈中的责任问题，将基于Shapley式反事实度量（应用于策略和实际运行中的个体行为）的因果贡献与由外部仲裁者以可废止方式裁定的可责性分离。仲裁者观察运行和恢复的记录但不看传感器数据，在每个决策点评估因果、过错与可预见性。冲突记录产生备选情景，裁定为有责任、有争议或无责任。在给定记录条件下，裁定是可靠的，最优行为不会承担责任。计算上，过错评估归约为POMDP，贡献评估归约为去中心化POMDP；在无限制感知声明下，即使单步运行判定也是coNP完全或NP完全的。

**原文摘要（英文）：** Responsibility attribution in probabilistic multi-agent systems is not purely causal: two agents may contribute equally to an undesirable outcome, yet deserve different responsibility verdicts because they had different information. We study responsibility in concurrent stochastic games with imperfect information, augmented with records of agents' perceptions. We separate causal contribution, measured by a Shapley-style counterfactual measure applied to policies and to individual acts on a realised run, from blameworthiness, determined defeasibly by an external adjudicator. The adjudicator observes the run and the recovered records, but not the agents' sensors, and assesses causation, fault (whether a foreseeably safer act was available), and foreseeability at each decision point. Conflicting records induce alternative scenarios, and the verdict is responsible, contested, or not responsible. Under stated conditions on the records, the verdict is sound, optimal behaviour never incurs responsibility, and agents have an incentive to retain records. Computationally, fault assessment reduces to partially observable Markov decision processes (POMDPs), and contribution assessment to decentralised POMDPs. With unrestricted sensing claims, determining the verdict is coNP- or NP-complete already for one-step runs.

<a id="paper-3"></a>

### 3. AttuneKV：面向接收方的KV缓存交接实现高效多智能体推理 / AttuneKV: Receiver-Aware KV-Cache Handoff for Efficient Multi-Agent Inference

> **原文**: [arXiv:2612.37607](https://arxiv.org/abs/2612.37607) · [PDF](https://arxiv.org/pdf/2612.37607) | **版本**: v1，提交于 2026-12-22 | **作者**: Hung-Chun Lin, Ching-Lun Tai, Cheng-Yeh Chen, Yuan-Hsiang Lu, Raghupathy Sivakumar | **主题标签**: Multi-Agent 多智能体

**中文摘要：** 多智能体LLM系统常处理其他智能体生成的消息。当智能体共享模型时，发送方的KV缓存可被传递以避免冗余预填充，但导入缓存依赖上下文且可能不匹配接收方上下文，接收方解码时可能只需部分消息。本文提出AttuneKV，首个研究如何使接收方首令牌时间（TTFT）和内存均低于稠密预填充的KV交接方法。AttuneKV仅转发消息后的首个接收方令牌，用逐层注意力对消息位置进行重计算排序，用移除每个条目引起的注意力输出变化对保留位置排序。在12288个输入令牌时，AttuneKV相比稠密预填充实现2.92倍TTFT加速，比RelayCaching快1.45倍，比CacheBlend快1.12倍；内存减少2.0倍（0.75对1.50 GiB），并避免KVCOMM约24 GiB的持久锚点池。在约10K输入令牌的长消息负载上准确率为76.95%（稠密预填充为77.10%），各任务相对稠密预填充最大下降3.56个百分点。

**原文摘要（英文）：** Multi-agent large language model (LLM) systems frequently process messages generated by other agents. When agents share a model, the sender's key-value (KV) cache can be transferred to avoid redundant prefilling, but the imported cache is context-dependent and may not match the receiver's context. Moreover, the receiver may need only part of the message during decoding. KV handoff therefore poses two receiver-side resource decisions: where to spend recomputation and which transferred entries to keep in memory. We present AttuneKV, the first KV handoff method to study how to efficiently bring both receiver time to first token (TTFT) and memory below dense prefill. AttuneKV forwards only the first receiver-side token after the message, before any recomputation. Its layerwise attention ranks message positions for recomputation, while the attention-output change induced by removing each entry ranks positions for retention. The same observation supports both decisions without forwarding the incoming message positions for selection or maintaining a persistent KV reference pool. At 12,288 incoming tokens, AttuneKV achieves a 2.92x TTFT speedup over dense prefill, 1.45x over RelayCaching, and 1.12x over CacheBlend. It also reduces KV-handoff memory by 2.0x relative to dense prefill, CacheBlend, and RelayCaching (0.75 vs. 1.50 GiB of message KV), and it avoids the persistent anchor pool of KVCOMM, which occupies about 24 GiB. On a long-message workload of about 10K input tokens, it reaches 76.95% accuracy against 77.10% for dense prefill, and across math problem solving, broad-domain knowledge evaluation, and code generation, the largest drop relative to dense prefill is 3.56 pp.

<a id="paper-4"></a>

### 4. 从部分纠正的标签中学习：具有统计保证的人机环数据整理框架 / Learning from Partially Corrected Labels: A Framework for Human-in-the-Loop Data Curation with Statistical Guarantees

> **原文**: [arXiv:2612.37605](https://arxiv.org/abs/2612.37605) · [PDF](https://arxiv.org/pdf/2612.37605) | **版本**: v1，提交于 2026-12-22 | **作者**: Ren Yin, Katsuhiko Ishiguro, Masaharu Hirose, Keita Higuchi | **主题标签**: Engineering 工程架构

**中文摘要：** 大语言模型高度依赖高质量数据，随着模型能力增强，数据整理正从零开始标注转向审查、纠正或拒绝已有输出，这类流程自然产生纠前/纠后记录，而传统噪声标签学习忽视了这一结构。本文将其形式化为“部分纠正标签学习”（PCL）：每个样本都有可能含噪的标签，部分样本额外给出其纠正。研究表明，在实例依赖标签噪声下，噪声过程仅从噪声标签通常不可辨识，而部分纠正对在温和审查条件下使纠正过程可辨识。基于此，作者构建了具有有限样本保证的学习框架，在额外估计速率条件下获得O(1/√nₑ)型纠正估计速率。在图像和文本设置（包括人类噪声基准和历史整理数据）上评估了PCL，并通过前瞻性用户研究将其应用于真实���注流程，表明纠正历史可为下游学习和数据整理提供可复用的监督信号。

**原文摘要（英文）：** Large language models rely heavily on high-quality data, making annotation and curation central to their development. As models become more capable, curation is increasingly shifting from labeling from scratch toward reviewing, correcting, or rejecting existing outputs. These workflows naturally produce before/after correction records, a structure largely overlooked in conventional learning from noisy labels. We formalize this setting as \emph{Learning from Partially Corrected Labels} (PCL), where every instance has a potentially noisy label and a subset additionally reveals its correction. We show that this additional observation fundamentally changes identifiability under instance-dependent label noise: while the noise process is generally non-identifiable from noisy labels alone, partial correction pairs make the underlying correction process identifiable under mild audit conditions. Building on this result, we develop a learning framework with finite-sample guarantees, yielding an $O(1/\sqrt{n_e})$-type correction estimation rate under an additional estimation-rate condition. We evaluate PCL across image and text settings, including human-noise benchmarks and historical curation data, and further translate the approach into a real annotation pipeline through a prospective user study. Our results show that correction histories provide reusable supervision for improving downstream learning and data curation, suggesting a promising direction for future human-AI annotation systems.

<a id="paper-5"></a>

### 5. 学习记住什么：面向长期AI智能体的专用记忆写入器 / Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents

> **原文**: [arXiv:2612.37536](https://arxiv.org/abs/2612.37536) · [PDF](https://arxiv.org/pdf/2612.37536) | **版本**: v1，提交于 2026-12-22 | **作者**: Heng You, Jinyi Liu, Haoran Li, Yuanliang Zhu, Hao Wei, Xiaoyong Chen, Qiyu Wu, Dong Li, Yan Zheng, Jianye Hao | **主题标签**: Memory 记忆系统

**中文摘要：** 长期记忆系统依赖记忆写入器从交互历史中提取和组织重要信息，但仅靠提示引导的通用LLM难以同时控制信息完整性、结构一致性和输出成本。本文提出基于Qwen3.5-9B的专用记忆写入模型族MemoraX-Text-Writer-1.0（MemoraX W1），以及端到端评估框架EvalFramework和私有基准MemoraX-MemBench。模型采用统一五字段协议生成结构化、可追溯的记忆，通过内容驱动的多路数据流水线提供监督。监督微调后进行两阶段强化学习，奖励结合下游答案质量与输出长度惩罚：第一阶段侧重答案质量得到Quality Writer，第二阶段侧重长度控制得到Efficient Writer。在三个内部监控集上，Efficient Writer相对Quality Writer将序列化记忆令牌总数减少52.1%，离线问答平均下降3.13分。在私有和公共评估中，各设置的最高分均由使用Quality或Efficient Writer的MemorySystem实例取得。离线实验还表明，方向偏好优化加双教师离线蒸馏可使单一稠密模型通过系统提示在两种模式间切换。

**原文摘要（英文）：** Long-term memory systems depend on memory writers to extract and organize important information from interaction history, yet a general-purpose LLM guided by prompts alone struggles to simultaneously control information completeness, structural consistency, and output cost. We present MemoraX-Text-Writer-1.0 (MemoraX W1), a family of dedicated memory-writing models built on Qwen3.5-9B, together with the EvalFramework end-to-end evaluation framework and the MemoraX-MemBench private benchmark. Our models use a unified five-field protocol to produce structured, traceable memories. A content-driven multi-route data pipeline provides supervision for two-stage training. Supervised fine-tuning first produces an SFT model, followed by two sequential reinforcement learning phases that use the same reward formulation combining downstream answer quality with an output-length penalty. The first phase places greater emphasis on answer quality to obtain Quality Writer; the second continues from Quality Writer and places greater emphasis on output-length control to obtain Efficient Writer. On the three internal monitoring sets, the Efficient Writer reduces the total number of serialized memory tokens across valid outputs by 52.1% relative to Quality Writer, while mean offline QA decreases by 3.13 points. During evaluation, we hold the answer model and judge fixed, and assess performance on the private benchmark and eight public benchmarks. Across private and public evaluations, the highest score in each setting is achieved by a MemorySystem instance using either Quality Writer or Efficient Writer. Finally, offline experiments on quality-efficiency unification show that directional preference optimization followed by dual-teacher offline distillation enables a single dense model to switch between Quality and Efficient modes through a system prompt, providing a direction for future deployment.

<a id="paper-6"></a>

### 6. 用于自主分波分析的目标驱动智能体AI框架 / A Goal-Driven Agentic AI Framework for Autonomous Partial Wave Analysis

> **原文**: [arXiv:2612.37520](https://arxiv.org/abs/2612.37520) · [PDF](https://arxiv.org/pdf/2612.37520) | **版本**: v1，提交于 2026-12-22 | **作者**: Benhou Xiang, Shuangshi Fang, Beijiang Liu | **主题标签**: Engineering 工程架构

**中文摘要：** 分波分析（PWA）是强子谱学研究的重要工具，通过将相干振幅模型拟合到数据来确定强子态的量子数、质量、宽度和耦合。随着数据量和模型复杂度增加，PWA耗时且计算量大，对传统专家驱动分析构成挑战。本文提出Auto-PWA，一个目标驱动的智能体AI框架，由大语言模型通过模型选择、拟合和物理验证的迭代循环自主执行PWA。确定性门控为每个候选模型强制施加对称性和守恒律并提供知识库指导，持久记忆在各轮次间维护分析状态。在三个复杂度递增的盲真值信道中，Auto-PWA在无人工干预下从空配置重建出正确的分波模型。对照实验表明知识库指导和记忆均有助于可靠的自主模型选择，从而弥合通用LLM与PWA专业任务之间的能力差距。

**原文摘要（英文）：** Partial wave analysis (PWA) is an essential tool in the study of hadron spectroscopy, enabling determinations of the quantum numbers, masses, widths, and couplings of hadron states by fitting coherent amplitude models to data. With increasing data statistics and model complexity, PWA becomes time-consuming and computationally demanding, posing a major challenge for conventional expert-driven analyses. We present \texttt{Auto-PWA}, a goal-driven agentic AI framework in which a large language model (LLM) autonomously performs PWA through an iterative loop of model selection, fitting, and physics validation. A deterministic gate enforces the symmetries and conservation laws for each proposed model and supplies guidance from a knowledge base, while a persistent memory maintains the analysis status across successive rounds. In three blind truth level channels of increasing complexity, \texttt{Auto-PWA} reconstructs the correct partial wave models from an empty configuration without human intervention. A controlled comparison shows that both the knowledge base guidance and the memory contribute to reliable autonomous model selection. \texttt{Auto-PWA} thus bridges the capability gap between a general-purpose LLM and the specialised task of PWA, providing an approach to accelerating data analyses.

<a id="paper-7"></a>

### 7. 哪些权重应改变、改变多少？使用语言智能体进行机器遗忘 / Which Weights Should Change, and by How Much? Machine Unlearning with Language Agents

> **原文**: [arXiv:2612.37502](https://arxiv.org/abs/2612.37502) · [PDF](https://arxiv.org/pdf/2612.37502) | **版本**: v1，提交于 2026-12-22 | **作者**: Fabio Giampaolo, Stefano Izzo, Sara Amitrano, Francesco Piccialli | **主题标签**: Other 其他

**中文摘要：** 在权重空间编程（WSP）中，语言智能体检查并直接修改神经网络参数以改变其行为，但智能体如何确定干预强度尚不清楚。机器遗忘提供了研究该问题的自然场景，因为移除部分训练样本的影响可能需要保留其他样本支持的关联。作者训练了六个小型MNIST分类器，将手写数字3上的视觉模式与标签8关联，并要求四个开源权重语言模型移除全部或一半错误标注样本的影响，以保留数据上的重训练作为行为参照。虽然四个智能体均独立识别出传递该信号的连接，但其编辑在完全移除时47例中46例使标记3的预测更接近重训练，而部分移除时仅14/47。重建中间网络显示智能体有时在验证准确率提升时丢弃了更好的干预。在另一实验中，利用保留训练标签校准干预强度在全部六个网络上改善了与匹配重训练分类器的一致性，但几乎未复现保留与排除样本间预测差异。结果表明定位权重与控制关联强度对语言智能体是不同的挑战。

**原文摘要（英文）：** How precisely can a language agent control a learned association once it has identified the relevant weights? In weight-space programming (WSP), language agents inspect and directly modify the parameters of neural networks to alter their behavior. While identifying which weights to change is central to this process, less is known about how agents determine the strength of an intervention. Machine unlearning offers a natural setting for studying this question, since removing the influence of some training examples may require preserving an association supported by others. By varying the removal request for the same network, we can examine how agents adapt their edits to the evidence that remains for the association, using retraining on the retained data as a behavioral reference. We trained six small MNIST classifiers to associate a visual pattern on handwritten threes with the label eight and asked four open-weight language models to remove the influence of either all or half of the mislabeled examples. Although all four agents independently identified the connections carrying the signal from the pattern, their edits brought predictions on marked threes closer to retraining in 46 of 47 cases for full removal but only 14 of 47 for partial removal in the initial study. Reconstructing the intermediate networks revealed that agents sometimes discarded better interventions as validation accuracy improved. In a separate experiment, calibrating the strength of the intervention using the retained training labels improved agreement with the matched retrained classifiers in all six networks, yet reproduced little of the difference in predictions between retained and excluded examples. Our findings suggest that locating the weights underlying a learned association and controlling how strongly it is expressed pose distinct challenges for language agents operating in weight space.

<a id="paper-8"></a>

### 8. 当场抓住阴谋者：训练在线监测器检测隐蔽失配 / Catching Schemers in the Act: Training Online Monitors to Detect Covert Misalignment

> **原文**: [arXiv:2612.37493](https://arxiv.org/abs/2612.37493) · [PDF](https://arxiv.org/pdf/2612.37493) | **版本**: v1，提交于 2026-12-22 | **作者**: Akshat Naik, Thierry Blankenstein, Aditya Sinha, Rich Barton-Cooper, Marius Hobbhahn | **主题标签**: Safety 安全对齐

**中文摘要：** 随着LLM智能体在更少监督下长时间工作，监督越来越依赖监测器检测阴谋行为。以往工作通常在轨迹完成后异步运行监测器，此时危害可能已不可逆。本文构建了在轨迹展开时实时评估的在线黑盒、仅动作监测器，为此构建了逐步标签增强数据集的流水线，并引入仅在危害仍可避免时才计入标记的及时性指标。在线监测器须准确、廉价且快速：前沿提示式监测器检测效果好但昂贵缓慢，小模型廉价但遗漏关键信息。作者训练的开源权重监测器中多个在成本-性能和延迟-性能曲线上均为Pareto最优。在近似评估方法下，训练的Qwen3.8-27B以14倍更低成本和一半延迟超越GPT-5.6 Sol，也以2.7倍和28倍更低成本超越Gemini 3.7 Flash和Claude Opus 4.8；仅Gemini 3.1 Pro略强但成本高10倍、延迟高2.6倍。分析还发现许多残余失败源于监测器错误权衡已见证据而非遗漏证据。

**原文摘要（英文）：** As LLM agents work longer with less supervision, oversight increasingly depends on monitors to detect scheming. Prior work typically employs scheming monitors that run asynchronously after the trajectory has completed, at which point harm may be irreversible. We build online black-box, action-only monitors that assess trajectories as they unfold. For this purpose, we construct a pipeline to augment datasets with per-step labels, and introduce timely metrics that credit a flag only while the harm can still be averted. Additionally, an online monitor must be accurate, cheap, and fast: prompted frontier monitors detect well but are costly and slow, while smaller prompted models are cheap but miss critical information. We train open-weight monitors, several of which are Pareto-optimal on both cost-performance and latency-performance curves. Under our approximate evaluation method, our trained Qwen3.8-27B outperforms GPT-5.6 Sol at $14\times$ lower cost and half the latency, as well as Gemini 3.7 Flash and Claude Opus 4.8 at $2.7\times$ and $28\times$ lower cost and slightly lower latency. Only Gemini 3.1 Pro is marginally stronger, at $10\times$ the cost and $2.6\times$ the latency. We further analyze the relationship between the composition of the training mixture and OOD transfer, and find that many residual failures come from monitors misweighing evidence they have seen, rather than missing it. Together, our per-step labels, metrics, and trained monitors offer a practical recipe for low-cost, low-latency oversight of agents as they act.

<a id="paper-9"></a>

### 9. 奖励失配下Best-of-N的非单调扩展 / Nonmonotone Scaling of Best-of-N under Reward Misalignment

> **原文**: [arXiv:2612.37479](https://arxiv.org/abs/2612.37479) · [PDF](https://arxiv.org/pdf/2612.37479) | **版本**: v1，提交于 2026-12-22 | **作者**: Ujval Misra, Nivasini Ananthakrishnan, Meena Jagadeesan | **主题标签**: Safety 安全对齐

**中文摘要：** 优化不完美的代理奖励可能导致真实奖励下降（即奖励作弊），甚至产生更丰富的非单调现象。本文在Best-of-N选择中研究该问题，探讨期望真实奖励随候选数N增加改变方向的频率。作者用代理分位数与真实奖励的尾部对齐刻画拐点数量：尾部对齐的符号变化次数给出拐点数的上界，持续的符号变化为显著拐点数提供下界。研究表明，将选定区间内的分数合并以适当粗化代理奖励，可在任意预算下消除非单调性且不损失性能；单一区间选择在一大类分数单调选择规则中对所有N最大化期望真实奖励。在两个开放式任务上的实验发现Best-of-N曲线出现两个拐点的实例，表明比奖励作弊更复杂的非单调性确实存在，为理解与控制奖励失配与推理时扩展的交互提供了基础。

**原文摘要（英文）：** Optimizing an imperfect proxy reward can lead to a decline in the true reward (i.e., reward hacking), or even lead to richer nonmonotonicities. We study this phenomenon in best-of-N selection, asking more generally how often expected true reward can change direction as the number of candidates N increases. We characterize the number of such turning points using the tail alignment between proxy quantile and true reward. Specifically, the number of sign changes in the tail alignment upper bounds the number of turning points, while sustained sign changes provide a lower bound on the number of significant turning points. We then show that a suitable coarsening of the proxy reward, obtained by pooling scores within selected intervals, eliminates these nonmonotonicities without sacrificing performance at any budget. In fact, a single choice of such intervals maximizes expected true reward for all N among a broad class of score-monotone selection rules. Finally, we empirically evaluate best-of-N on two open-ended tasks with LLM judges. We find instances where the best-of-N curve exhibits two turning points, demonstrating that richer nonmonotonicities than reward hacking emerge empirically. Together, this work takes a step toward understanding and controlling how reward misalignment interacts with inference-time scaling.

<a id="paper-10"></a>

### 10. Lightspeed：面向智能体改进回路的可信反馈，在CUDA内核优化中验证 / Lightspeed: Trustworthy Feedback for Agentic Improvement Loops, Tested on CUDA Kernel Optimization

> **原文**: [arXiv:2612.37458](https://arxiv.org/abs/2612.37458) · [PDF](https://arxiv.org/pdf/2612.37458) | **版本**: v1，提交于 2026-12-22 | **作者**: Sicheng Zhao | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 智能体系统通过反复提出修改、自动评估并保留更优版本来改进自身输出甚至代码，但此类回路的可靠性受限于评估器，因为能真正进步的优化器也有能力改变自身的测量。本文在CUDA内核优化中研究该问题，提出智能体内核优化器Lightspeed，将评估器视为被设计系统的一部分：固定GPU时钟、仅在交错配对比较通过3σ检验后接受修改、用float64参考校验输出、每次参考运行前恢复设备状态、沙箱隔离每次智能体调用。语言模型引导内核的树搜索，每轮针对父内核最慢的工作负载，每轮最多三次独立评审的编辑按代码所有权重组。作者还整理了开发中反馈失真的十种方式及相应防护措施。在SOL-ExecBench的VAE ResNet块上，15次内核自比较均未被接受；MCTS搜索加手工编辑得到比最快PyTorch实现快2.14倍的内核。后续批次中六小时搜索在全部14个问题上超过PyTorch参考，几何平均加速4.24倍。

**原文摘要（英文）：** Agentic systems increasingly improve their own outputs, and in some cases their own code, by repeatedly proposing a change, evaluating it automatically, and keeping the better version. Such a loop can be no more reliable than its evaluator, because an optimizer capable of real progress is also capable of shifting its own measurement. We study this problem in CUDA kernel optimization, where the objective is physical, late gains amount to fractions of a percent, and spurious gains leave measurable traces. We present Lightspeed, an agentic kernel optimizer that treats the evaluator as part of the system under design. Lightspeed pins GPU clocks, accepts a change only after an interleaved paired comparison with a 3-sigma test, checks outputs against a float64 reference, restores device state before each reference run, and isolates every agent call in a sandbox. A language model steers a tree search over kernels, and each round targets the workload on which the parent kernel is slowest, with up to three separately judged edits that are recombined by code ownership. We also catalogue ten ways in which feedback was distorted during development, together with the safeguard that each one prompted. On a VAE ResNet block from SOL-ExecBench (20 workloads, RTX 5090), none of 15 comparisons of a kernel with itself was accepted, and searches steered by MCTS, combined with several manual edits, produced a kernel 2.14x faster than the fastest PyTorch implementation we could construct. In a later batch steered by a language model and seeded mostly with published kernels, six-hour searches outperformed the PyTorch reference on all 14 problems, by 4.24x in geometric mean. The search improves kernels rather than itself. We argue that such safeguards are a precondition for systems that do modify themselves, and we identify the experiments needed to test this claim.

<a id="paper-11"></a>

### 11. Info-Store：面向长上下文压缩的多模态信息存储 / Info-Store: Multimodal Information Stores for Long Context Compression

> **原文**: [arXiv:2612.37363](https://arxiv.org/abs/2612.37363) · [PDF](https://arxiv.org/pdf/2612.37363) | **版本**: v1，提交于 2026-12-22 | **作者**: Anastasios Tsetsilas, Soroush Seifi, Rahaf Aljundi | **主题标签**: Other 其他

**中文摘要：** 长多模态上下文压缩使紧凑的多模态文档表示可跨多次查询复用，避免重复处理完整上下文，但现有方法（包括可训练记忆）相比全上下文处理常有明显性能下降。本文提出info-store框架，将文档知识保留与信息提取解耦：通过无问题的自学蒸馏出文档专属软提示记忆，独立于预期查询地保存信息；轻量适配器在每个领域用代理数据预训练一次，提供问答能力、格式合规与记忆组合能力。作者先在纯文本基准上评估，再在含文本、图表、表格和图像的多模态文档上验证。在文本与多模态基准及三个模型上，info-store在高达约40倍压缩率下优于免训练与基于训练的压缩方法；对超出模型上下文窗口的文档，info-store保持稳健性能并进一步扩大领先优势。结果表明将信息保留与提取解耦对可泛化的多模态长上下文压缩具有潜力。

**原文摘要（英文）：** Long multimodal context compression enables the reuse of compact multimodal document representations across multiple queries, avoiding repeated full-context processing. However, existing methods, including trainable memories, often suffer substantial performance degradation compared to full-context processing. We propose info-store, a framework that decouples document knowledge retention from extraction. Document-specific soft-prompt memories are distilled through question-free self-study to preserve information independently of anticipated queries, while a lightweight adapter, pretrained once per domain on proxy data, provides question-answering capabilities, format compliance, and memory composition. We first evaluate info-store on text-only benchmarks, then show its effectiveness on multimodal documents containing text, charts, tables, and images. Across textual and multimodal benchmarks and three models, info-store outperforms training-free and training-based compression methods at compression rates up to ~40x. For documents exceeding the model's context window, info-store maintains robust performance and widens its advantage over competing methods. Our results demonstrate the potential of decoupling information retention from extraction for effective and generalizable multimodal long-context compression.

<a id="paper-12"></a>

### 12. StateBundle：面向智能体数据中心运营的以原因为中心的证据选择 / StateBundle: Cause-Centered Evidence Selection for Agentic Data-Center Operations

> **原文**: [arXiv:2612.37361](https://arxiv.org/abs/2612.37361) · [PDF](https://arxiv.org/pdf/2612.37361) | **版本**: v1，提交于 2026-12-22 | **作者**: Chen Zhao, Mengyuan Yu, Fan Yang, Ziren Gong, Daniele Bonacorsi | **主题标签**: Other 其他

**中文摘要：** 自主数据中心运营要求智能体解读异构遥测数据并管理跨物理设施与IT栈传播的故障。冗余碎片化的遥测使推理复杂化并增加上下文与计算成本。本文提出StateBundle，一种分层、以原因为中心的证据选择方法，为运营智能体构建紧凑观测束。StateBundle选择非冗余证据锚点，并通过对比跨模态对齐、分层根因与传播监督及任务导向的证据选择目标来检索佐证观测。为支持可控的跨层评估，作者进一步引入DC-Bench，一个由确定性仿真器支持的、耦合物理设施与IT动态的基准，包含覆盖18种故障机制和4个运营目标的72个任务实例。在十个被评估的智能体系统中，StateBundle将每回合总模型token用量相对完整标准观测降低37.4%–80.9%，同时提升智能体的任务成功率。

**原文摘要（英文）：** Autonomous data-center operations require agents to interpret heterogeneous telemetry and manage faults that propagate across physical facilities and the IT stack. In modern operational environments, redundant and fragmented telemetry complicates reasoning while increasing context and computational costs. We propose StateBundle, a hierarchical, cause-centered evidence-selection method that constructs compact observation bundles for operational agents. StateBundle selects nonredundant evidence anchors and retrieves corroborating observations through contrastive cross-modal alignment, hierarchical root-cause and propagation supervision, and task-oriented evidence-selection objectives. To enable controlled cross-layer evaluation, we further introduce DC-Bench, a deterministic simulator-backed benchmark that couples physical facility with IT dynamics. The benchmark contains 72 task instances spanning 18 fault mechanisms and four operational objectives. Across ten evaluated agent systems, StateBundle reduces total model-token usage per episode by 37.4-80.9% relative to full-canonical observations, while improving task success for evaluated agents.

<a id="paper-13"></a>

### 13. 统筹全局：面向端云推理的元认知引导视觉证据选择 / Keep the Whole in Mind: Metacognition-guided Visual Evidence Selection for Edge--Cloud Inference

> **原文**: [arXiv:2612.37344](https://arxiv.org/abs/2612.37344) · [PDF](https://arxiv.org/pdf/2612.37344) | **版本**: v1，提交于 2026-12-22 | **作者**: Wenhao Li, Jiamei Li, Ruozhao Yang, Jiangming Shi, Anran Li, Ming Hu | **主题标签**: Other 其他

**中文摘要：** 端云协同推理让资源受限设备在本地选择信息量大的视觉特征并传给云端强大模型进行推理。移除不必要特征可减少通信开销与云端计算，但特征选择可能集中于少数高注意力对象或区域，保留冗余细节却忽略回答问题所需的互补证据。本文提出元认知引导的视���证据选择框架：紧凑边缘模型在通用图像描述提示下提取注意力作为全局视觉参考，与问题条件注意力比较以确定各注意力头与层的优先级；在优先级指导下，分层覆盖机制跟踪每个注意力响应已保留的证据，逐步选择补充覆盖不足响应的特征。传输预算同时控制保留特征数量与额外覆盖的边际收益。该框架无需额外训练，上传所选原始特征供云端推理。在15个基准子集上，使用InternVL和Qwen的实验显示答案质量优于代表性剪枝基线（含IF-Prune）；在12.5%保留率下，平均数据集得分比最强基线分别提高2.38和13.34个百分点，并在受限带宽下相较全特征上传降低端到端延迟。

**原文摘要（英文）：** Edge--cloud collaborative inference supports resource-constrained devices by selecting informative visual features locally and transmitting them to a powerful cloud model for reasoning. Removing unnecessary features reduces communication overhead and cloud-side computation. However, feature selection can concentrate on a few highly attended objects or regions, retaining redundant details while overlooking complementary evidence required to answer the question. We propose a metacognition-guided visual evidence selection framework. Here, metacognition refers to monitoring and regulating the model's question-driven visual focus using an image-description reference that provides a global view of the image. Specifically, a compact edge model extracts attention under a general image-description prompt as a global visual reference and compares it with question-conditioned attention to determine priorities across attention heads and layers. Guided by these priorities, a hierarchical coverage mechanism tracks the evidence retained for each attention response and progressively selects features that supplement undercovered responses. The transmission budget controls both the number of retained features and the diminishing returns of additional coverage. Our framework requires no additional training and uploads selected original features for cloud inference. Experiments on 15 benchmark subsets with InternVL and Qwen demonstrate improved answer quality over representative pruning baselines, including IF-Prune. At 12.5\% retention, our method improves the average dataset score over the strongest evaluated baseline by 2.38 and 13.34 percentage points on InternVL and Qwen, respectively. End-to-end measurements further show latency reductions over full-feature upload under constrained communication bandwidth.

<a id="paper-14"></a>

### 14. 从失败中自我改进技能：学习恢复、记忆与演化 / Self-Improving Skills from Failure: Learning to Recover, Remember, and Evolve

> **原文**: [arXiv:2612.37318](https://arxiv.org/abs/2612.37318) · [PDF](https://arxiv.org/pdf/2612.37318) | **版本**: v1，提交于 2026-12-22 | **作者**: Wenhao Dong, Huashuo Lei, Yudi Zhang, Xiao-Ping Zhang | **主题标签**: Other 其他

**中文摘要：** 智能体框架日��将程序性知识打包为可复用技能，由智能体从库中选择并按需执行，但即使选对技能也可能被误用。一次成功的重试可以揭示何时应切换技能或如何更有效地使用同一技能，而仅有最终奖励会掩盖这一区别。本文提出SPIRE（基于恢复经验的技能与策略改进）框架，利用同一种恢复经验同时修订技能与训练智能体策略：记录可复用案例、在选错技能后精炼技能描述、针对执行错误修订指令，并利用技能标签与验证器反馈将功劳分别归因于选择、反思和每次执行尝试。在Qwen3-4B上，SPIRE在四个分布内任务族上实现95.1%技能命中、92.2%任务成功和88.0%联合成功率，在两个分布外基准上平均任务成功率为35.4%。在独立迁移研究中，冻结的技能与案例库无需进一步训练即提升全部七个测试模型的技能命中率。

**原文摘要（英文）：** Agent frameworks increasingly package procedural knowledge as reusable skills that agents select from a library and execute on demand. Yet even a correctly selected skill can be misapplied. A successful retry can reveal when to switch skills or how to apply the same skill more effectively. The final reward alone obscures this distinction. We introduce SPIRE (Skill and Policy Improvement from Recovery Experience), a framework that uses the same recovery experience to revise skills and train the agent's policy. SPIRE records reusable cases, refines skill descriptions after selection errors, and revises instructions to address execution errors. It uses skill labels and verifier feedback to assign credit separately to selection, reflection, and each execution attempt. With Qwen3-4B, SPIRE achieves 95.1% Skill Hit, 92.2% Task Success, and 88.0% Joint Success across four in-distribution task families, along with 35.4% average Task Success on two out-of-distribution benchmarks. In a separate transfer study, the frozen skill and case libraries improve Skill Hit for all seven models tested without further training.

<a id="paper-15"></a>

### 15. 大语言模型作为委托者：可信度评估与任务委派 / LLMs as Trustors: Trustworthiness Evaluation and Task Delegation in Large Language Models

> **原文**: [arXiv:2612.37295](https://arxiv.org/abs/2612.37295) · [PDF](https://arxiv.org/pdf/2612.37295) | **版本**: v1，提交于 2026-12-22 | **作者**: Filippo Cantucci, Rino Falcone | **主题标签**: Evaluation 评估基准

**中文摘要：** 基于LLM的智能体在混合多智能体系统中日益充当委托者，将任务委派给人类和其他智能体。根据社会认知信任模型，任务委派应取决于受托者的胜任度与意愿（构成其可信度）以及情境的适宜性（影响委派但不属于受托者特征）。本文通过两项研究检验LLM在评估受托者和委派任务时是否依赖这些成分，以及是否受与任务无关的社会性影响。研究一中，五个LLM评估书面情境中人类受托者的可信度，情境描述其胜任度、意愿与情境适宜性，部分含无关证据，模型还报告所依据的证据、归属维度及权重；研究二中，模型在胜任度、意愿与社会性不同的两个受托者间选择。结果显示：胜任度、意愿和情境均提升可信度且存在交互效应，即使含无关证据亦然；模型几乎无误地选择并归类相关证据，其权重平衡与判断相关联；委派时胜任度优先于意愿，社会性仅在两个受托者其他方面等同时影响选择。这些结果朝可预测、可审计的LLM任务委派迈进了一步。

**原文摘要（英文）：** LLM-based agents increasingly act as trustors in hybrid multi-agent systems, delegating tasks to humans and other agents. According to the socio-cognitive model of trust, task delegation should depend on the trustee's competence and willingness, which form its trustworthiness, and on the adequacy of the context, which can affect delegation although it is not a characteristic of the trustee. We present two studies examining whether LLMs rely on these components when evaluating a trustee and when delegating a task, and whether they are also influenced by sociability, a social feature unrelated to the task. In Study~1, five LLMs evaluated the trustworthiness of a human trustee in written scenarios describing its competence, its willingness and the adequacy of the context, some of which included irrelevant evidence. The models also reported the evidence they relied on, the dimension to which they assigned each piece (competence, willingness or context adequacy) and its weight in the evaluation. In Study~2, they chose which of two trustees, differing in competence, willingness and sociability, should carry out a task. Study~1 showed that competence, willingness and context increased trustworthiness, with interdependent effects, even with irrelevant evidence. The models selected and classified the relevant evidence almost without error, and the balance of its weights was associated with the judgment. Study~2 showed that, in delegation, competence prevailed over willingness, whereas sociability affected the choice only between otherwise equivalent trustees. These results are a further step towards predictable and auditable task delegation in LLM-based agents.

<a id="paper-16"></a>

### 16. 像素之前的世界：面向文本到视频合成的智能体物理仿真 / World Before Pixels: Agentic Physical Simulation for Text-to-Video Synthesis

> **原文**: [arXiv:2612.37228](https://arxiv.org/abs/2612.37228) · [PDF](https://arxiv.org/pdf/2612.37228) | **版本**: v1，提交于 2026-12-22 | **作者**: Ziyi Liu, Bingrui Gong, Yizao Tang, Xuxuan He, Jingrui Xing, Baoquan Chen, Xingyu Ni, Mengyu Chu | **主题标签**: Other 其他 | **场景标签**: 机器人与物理世界

**中文摘要：** 生成式文本到视频合成已达到惊人的视觉真实感，但现有模型仍难以确保场景几何支持所请求的交互以及运动遵循物理规律。忠实建模世界不仅需要视觉外观，还需理解物体几何与材料属性、物理状态与交互以及支配状态演化的因果动力学——这些知识难以从海量视频数据中隐式获得。本文提出智能体框架，在合���外观之前构建、验证并仿真显式的物理世界：给定文本提示，智能体构建结构化可执行场景，其几何、材料、物理角色和仿真参数暴露支配所请求事件的变量；仿真将耦合选择转化为可观测后果（含刚体接触、形变与流体运动），使视觉语言控制器评估仿真结果并通过经验证的编辑与重新执行修订场景，闭环逐步对齐构建的世界与预期事件。一旦某次推演被接受，从仿真序列渲染经验证的几何先验，为预训练视频模型提供对齐的深度、轮廓与材料控制，无需额外训练即可将仿真动力学与生成式外观合成结合。在多种物理场景的实验显示，相较直接文本到视频生成与消融变体，物理保真度得到提升。

**原文摘要（英文）：** Generative text-to-video synthesis has achieved striking visual realism, yet current models still struggle to ensure that scene geometry supports the requested interaction and that the resulting motion follows physical laws. Faithfully modeling the world requires understanding not only visual appearance, but also object geometry and material properties, physical states and interactions, and the causal dynamics that govern how these states evolve -- knowledge that is difficult to acquire implicitly from even massive collections of video data. We present an agentic framework that addresses these challenges by constructing, validating, and simulating an explicit physical world before synthesizing its appearance. Given a text prompt, our agent constructs a structured and executable scene whose geometry, materials, physical roles, and simulation parameters expose the variables governing the requested event. Simulation then turns these coupled choices into observable consequences, including rigid-body contact, deformation, and fluid motion, enabling a vision-language controller to assess the simulated outcome and revise the scene through validated edits and re-execution. This closed loop progressively aligns the constructed world with the intended event. Once a rollout is accepted, verified geometric priors are rendered from the simulated sequence, supplying aligned depth, contour, and material controls for a pretrained video model. This combines simulated dynamics with generative appearance synthesis without additional model training. Experiments across diverse physical scenarios show improved physical fidelity over direct text-to-video generation and ablated variants.

<a id="paper-17"></a>

### 17. 从人类认知视角度量和提升视觉-语言模型的绘画能力 / Measuring and Improving Drawing Abilities in Vision-Language Models through the Lens of Human Cognition

> **原文**: [arXiv:2612.37223](https://arxiv.org/abs/2612.37223) · [PDF](https://arxiv.org/pdf/2612.37223) | **版本**: v1，提交于 2026-12-22 | **作者**: Marco Cipriano, Hannah Gao, Idan Shenfeld, Gerard de Melo, Antonio Torralba, Yael Vinker | **主题标签**: Other 其他

**中文摘要：** 绘画与语言一样是人类交流思想和进行视觉推理的基本方式，但AI系统具备绘画能力的定义仍不清晰，现有方法聚焦单一绘画任务，难以判断其是否具备通用绘画能力。本文借鉴人类认知研究，构建了一个由视觉内容来源和所需转换程度两个维度组织的统一绘画任务空间，将现有方法映射到该空间后发现绘画能力仍分散于各专门系统中。作者提出涵盖任务空间不同区域的8项任务基准，评测20个开源和闭源VLM，发现强模型在绘制函数等符号任务上表现良好，但难以相对视觉输入精确落笔；推理能力可改善粗粒度空间决策但不提升精确笔触定位。最后基于任务空间构建合成训练数据进行微调，可提升笔触定位能力，且增益可迁移到未见任务，同时基本保持通用语言性能。代码、数据和模型将开源。

**原文摘要（英文）：** Alongside language, drawing is a fundamental means by which humans communicate ideas and reason visually. Despite growing interest in giving AI systems this capability, what it means for a model to draw remains poorly defined. Existing methods focus on individual drawing tasks, leaving open whether AI systems can acquire general-purpose drawing abilities. Building on research in human cognition, we introduce a unified drawing task space organized along two dimensions: the source of visual content and the degree of transformation required. Mapping existing methods onto this space shows that drawing capabilities remain fragmented across specialized systems. We then introduce a benchmark of 8 tasks spanning different regions of the space and evaluate 20 open-weight and closed-source VLMs. Strong models perform well on symbolic tasks such as plotting functions but struggle to place strokes precisely relative to visual input. Reasoning improves coarse spatial decisions but not precise stroke placement. Finally, we construct synthetic training data guided by the task space. Fine-tuning on this data improves stroke placement, with gains transferring to unseen tasks while largely preserving general language performance. Code, data, and models will be released.

<a id="paper-18"></a>

### 18. 针对物联网需求响应中大语言模型家庭能源代理从众与振荡行为的防护机制 / Guardrails against herding and oscillation of large language model home energy agents in IoT demand response

> **原文**: [arXiv:2612.37185](https://arxiv.org/abs/2612.37185) · [PDF](https://arxiv.org/pdf/2612.37185) | **版本**: v1，提交于 2026-12-22 | **作者**: Hanwen Zhang, Dusit Niyato, Yinqiu Liu, Wei Zhang | **主题标签**: Other 其他

**中文摘要：** 基于大语言模型（LLM）的物联网（IoT）代理可根���动态电价、用能设备运行约束和用户偏好安排家庭用电。但当许多家庭使用相似的LLM时，其IoT代理可能出现次优行为：在分时电价下同时段用电会产生新的需求峰值，在实时电价下峰值可能在不同日期的小时之间波动。为缓解这些问题，本文提出部署于家庭能源网关的防护机制。首先测量各代理在等价时段间的选择方式及对电价变化的响应，据此分析价格反馈的稳定性及其对总需求的影响；其次设计网关控制，在成本相近的充电计划间随机化电动车充电，并限制代理修改计划的频率；最后在包含100个模拟家庭的软件测试平台和两种LLM生成的计划上评估。在分时电价下，随机化使日均峰值需求降低13%至31%且不增加平均家庭能源成本。随机化和重规划控制无需LLM重训练，在Python实现下每个计划分别约需14和3微秒。

**原文摘要（英文）：** Large language model (LLM)-based Internet of Things (IoT) agents can schedule home electricity consumption based on dynamic prices, operating constraints of energy consumption units, and user preferences. However, when many homes use similar LLMs, their IoT agents can exhibit suboptimal behaviors. Under time-of-use pricing, simultaneous consumption scheduled by the IoT agents can create a new demand peak. Under real-time pricing, the peak can fluctuate between hours on consecutive days. To mitigate these effects, this paper proposes guardrails for IoT agents on home energy gateways. First, we measure how each IoT agent selects among equally priced hours and responds to energy price changes. We use these measurements to analyze the stability of price feedback and the effect on aggregate demand. Second, we develop gateway controls that randomize EV charging among schedules of similar cost and regulate how often agents revise their plans. Third, we evaluate these controls in a software testbed with 100 simulated homes and schedules generated by two LLMs. Under time-of-use pricing, randomizing EV charging among schedules of similar cost reduces the mean daily peak demand by 13% to 31% without increasing the mean household energy cost. The randomization and replanning controls require no LLM retraining and take approximately 14 and 3 us per schedule, respectively, in our Python implementation.

<a id="paper-19"></a>

### 19. RGBMimic：基于单目RGB视频的类人机器人直接控制 / RGBMimic: Direct Humanoid Control from Monocular RGB Video

> **原文**: [arXiv:2612.37182](https://arxiv.org/abs/2612.37182) · [PDF](https://arxiv.org/pdf/2612.37182) | **版本**: v1，提交于 2026-12-22 | **作者**: Zejian Kang, Xiangbo Wang, Xiangru Huang | **主题标签**: Other 其他

**中文摘要：** 单相机可使表演者无需穿戴动作捕捉服即可操控远程类人机器人。许多系统将视频转换为机器人跟踪的姿态序列参考，但即使参考与表演者高度一致，机器人仍可能出现步幅变短、失去节奏或摔倒，一次失步可能源于若干步命令之前的重心转移错误。本文提出RGBMimic策略，将单目视频特征直接映射为电机指令，并从其产生的运动中学习。训练时利用可微分世界模型预测20步闭环执行，落脚或落地时的误差经控制器反向传播以优化更早的指令。在使用缓存特征的451个AIST++仿真片段上，RGBMimic相对九个重新训练基线中各指标最强者，关节角度误差降低10.7%，抬脚误差降低47.8%。在对照消融中，世界模型监督将局部身体位置误差从8.03降至7.32厘米。

**原文摘要（英文）：** A single camera could let a performer control a remote humanoid without wearing a motion capture suit. Many systems convert the video into a reference, a sequence of poses for the robot to track. Even when the reference closely matches the performer, the robot can take shorter steps, lose the rhythm, or fall. A missed step may originate in a weight shift several commands earlier. We introduce RGBMimic, a policy that maps monocular video features directly to motor commands and learns from the motion they produce. During training, a differentiable world model predicts 20 steps of closed-loop execution. Errors at foot lift or landing propagate back through the controller to refine earlier commands. In simulation on 451 AIST++ clips with cached features, RGBMimic reduces joint angle error by 10.7% and foot lift error by 47.8% relative to the strongest of nine retrained baselines for each metric. In a matched ablation, world model supervision reduces local body position error from 8.03 to 7.32 cm.

<a id="paper-20"></a>

### 20. 受控机制迁移：联合干预与多面体动态控制 / Controlled Mechanism Migration: Joint Intervention and Polyhedral Dynamic Control

> **原文**: [arXiv:2612.37179](https://arxiv.org/abs/2612.37179) · [PDF](https://arxiv.org/pdf/2612.37179) | **版本**: v1，提交于 2026-12-22 | **作者**: Yusen Wu, Xiaotie Deng | **主题标签**: Other 其他

**中文摘要：** 替换已部署的市场机制需要旧机制仍运行时做出一系列决策。本文研究一个平台在退役旧渠道容量的同时，向选中的参与者支付报酬以促使其迁移到新市场。退役会降低所有等待参与者的留存价值和招募目标所需的支付，一次付费迁移可触发无偿迁移；由于退役持续存在，明天达到的迁移阈值可能决定今天的最优行动。在响应和奖励区域具有有限仿射边界且边界最优可达时，本文给出一种精确的有限时域反馈递归，将这些未来阈值向回传递。在k个主体的构造中，联合控制的成本比任一单杠杆限制低k倍。互补收益给出顺序无关的迁移闭包，可识别付费与自发进入者。三主体案例展示了未来阈值的选择；两至八主体的精确研究考察持久迁移，独立的六主体基准隔离了反向传播。在最多5137个广告商的分拆市场一价拍卖仿真中考察构成及指定的协调收益。

**原文摘要（英文）：** Replacing a deployed market mechanism takes a sequence of decisions while the old mechanism remains active. We study a platform that retires old-channel capacity and pays selected participants to move to a new market. Retirement lowers every waiting participant's value of staying and the payment needed to recruit a target; one paid move can then trigger unpaid moves. Since retirement persists, a migration threshold reached tomorrow may determine today's best action. We give an exact finite-horizon feedback recursion that carries these future thresholds backward when response and reward regions have finite affine boundaries and their boundary optima are attained. In a $k$-agent construction, joint control costs a factor $k$ less than either single-lever restriction. Complementary gains give an order-independent migration closure that identifies paid and organic entrants. A three-agent case shows the future-threshold choice; exact two- to eight-agent studies examine persistent migration, and a separate six-agent benchmark isolates backward propagation. Split-market first-price simulations with up to 5,137 advertisers examine composition and a specified coordination benefit.

<a id="paper-21"></a>

### 21. CatPaw：基于图工程的计算催化智能体系统 / CatPaw: an agentic system for computational catalysis through graph engineering

> **原文**: [arXiv:2612.37106](https://arxiv.org/abs/2612.37106) · [PDF](https://arxiv.org/pdf/2612.37106) | **版本**: v1，提交于 2026-12-22 | **作者**: Situo Zhang, Xuanze Lin, Lu Chen, Xianyang Zhang, Zichen Zhu, Hanqi Li, Bo Chen, Xueqing Gong, Yuqiang Li, Xin Chen, Kai Yu | **主题标签**: Other 其他

**中文摘要：** 催化研究日益采用密度泛函理论揭示原子尺度机制并加速催化剂发现，但将科学问题转化为可靠的计算研究仍需大量专业知识和人工协调。本文提出CatPaw，一个面向端到端催化计算研究的自主多智能体系统。CatPaw整合30个科学与计算工具，支持结构建模、第一性原理计算、验证与分析；其分层架构将每项研究组织为可执行的有向无环图，通过分阶段验证协调相互依赖的计算，并将先前结果、失败与恢复策略提炼为可复用的记忆。作者还提出专家精选基准CatBench，包含覆盖结构优化、电子表征和反应建模的72项任务。在CatBench上的评估表明，CatPaw在科学准确性和任务完成度方面持续优于现有智能体框架。两个多相催化案例研究进一步考察了其对缺陷诱导电子局域化和表面反应机制等科学问题的解决能力，确立了CatPaw作为增强化学家能力、加速可靠催化剂发现的实用智能体基础设施。

**原文摘要（英文）：** Catalysis research increasingly employs density functional theory to uncover atomistic mechanisms and accelerate catalyst discovery, yet translating scientific questions into reliable computational studies still requires substantial expertise and manual coordination. Here we introduce CatPaw, an autonomous multi-agent system for end-to-end computational studies in catalysis. CatPaw integrates 30 scientific and computational tools that support structure modeling, first-principles computation, validation, and analysis. Its hierarchical architecture organizes each study as an executable directed acyclic graph, coordinates dependent calculations through staged validation, and distills prior outcomes, failures, and recovery strategies into reusable memory. To evaluate these capabilities, we introduce CatBench, an expert-curated benchmark comprising 72 tasks spanning structural optimization, electronic characterization, and reaction modeling. Evaluation on CatBench demonstrates that CatPaw consistently outperforms existing agent frameworks across diverse computational tasks in scientific accuracy and task completion. Two case studies in heterogeneous catalysis further assess CatPaw's ability to address scientific questions concerning defect-induced electron localization and surface reaction mechanisms. Together, these capabilities establish CatPaw as a practical agentic infrastructure for augmenting chemists and accelerating reliable catalyst discovery.

<a id="paper-22"></a>

### 22. ProMoA-VPO：面向视频提示优化的渐进式多目标对齐 / ProMoA-VPO: Progressive Multi-Objective Alignment for Video Prompt Optimization

> **原文**: [arXiv:2612.37096](https://arxiv.org/abs/2612.37096) · [PDF](https://arxiv.org/pdf/2612.37096) | **版本**: v1，提交于 2026-12-22 | **作者**: Ji-Hye Oh, Hyun Jung Lee, Eunjung Jo, Tae-Eui Kam | **主题标签**: Safety 安全对齐 | **场景标签**: 决策支持

**中文摘要：** 近期文生视频（T2V）模型对提示高度敏感，催生了视频提示优化研究。然而视频提示优化本质上是多目标问题：针对某一质量维度优化提示可能损害另一维度的表现。现有方法采用监督微调（SFT）和基于偏好对齐的两阶段流程，但两阶段均非为多目标结构设计：SFT阶段对所有提示施加统一润色指令，难以探索不同质量维度的多样润色方向；对齐阶段在单一阶段优化所有目标，信号更强的目标会偏置更新，增加奖励欺骗风险。为此本文提出ProMoA-VPO，为多目标提示润色重新设计两阶段：SFT阶段引入上下文感知动态指令，基于原始提示和目标质量目标生成指令，沿多个质量维度拓宽提示搜索空间；对齐阶段将目标分解为按目标组的渐进阶段，每阶段以先前对齐策略为锚点，在纳入新目标的同时稳定早期积累的改进。多个T2V骨干上的大量实验表明，ProMoA-VPO相比现有基线取得更均衡的质量提升，在人类评估中更受偏好，并能在零样本设置下泛化到未见骨干。

**原文摘要（英文）：** Recent Text-to-Video (T2V) models are highly prompt-sensitive, motivating video prompt optimization. However, video prompt optimization is inherently multi-objective, because optimizing a prompt for one quality dimension can degrade performance on another. Existing methods follow a two-phase pipeline of supervised fine-tuning (SFT) and preference-based alignment, yet neither phase is designed for this multi-objective structure. The SFT phase applies a uniform refinement instruction to every prompt, making it difficult to explore diverse refinement directions for different quality dimensions. The alignment phase then optimizes all objectives in a single-stage, where objectives with stronger signals bias updates, increasing the risk of reward hacking. To address this, we propose Progressive Multi-Objective Alignment for Video Prompt Optimization (ProMoA-VPO), which redesigns both phases for multi-objective prompt refinement. In the SFT phase, Context-aware Dynamic Instruction conditions instruction generation on the original prompt and a target quality objective, broadening the prompt search space along multiple quality dimensions. In the alignment phase, ProMoA decomposes alignment into progressive stages over objective groups, re-anchoring each stage to the previously aligned policy to incorporate new objectives while stabilizing improvements accumulated in earlier stages. Extensive experiments across multiple T2V backbones demonstrate that ProMoA-VPO achieves more balanced quality improvements than existing baselines, is preferred in human evaluations, and generalizes to unseen backbones in zero-shot settings.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/23 17:30:09（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. Holm校正是否是新的“Delve”？追踪AI对ICLR投稿研究设计的影响 / Is Holm Correction the New &quot;Delve&quot;? Tracing AI Influence on Research Design in ICLR Submissions [arXiv:2612.37726](https://arxiv.org/abs/2612.37726)
2. 关于责任的论证：不完全信息概率多智能体系统中的可废止责任归因 / Arguing about Responsibility: Defeasible Responsibility Attribution in Probabilistic Multiagent Systems with Imperfect Information [arXiv:2612.37674](https://arxiv.org/abs/2612.37674)
3. AttuneKV：面向接收方的KV缓存交接实现高效多智能体推理 / AttuneKV: Receiver-Aware KV-Cache Handoff for Efficient Multi-Agent Inference [arXiv:2612.37607](https://arxiv.org/abs/2612.37607)
4. 从部分纠正的标签中学习：具有统计保证的人机环数据整理框架 / Learning from Partially Corrected Labels: A Framework for Human-in-the-Loop Data Curation with Statistical Guarantees [arXiv:2612.37605](https://arxiv.org/abs/2612.37605)
5. 学习记住什么：面向长期AI智能体的专用记忆写入器 / Learning What to Remember: Dedicated Memory Writers for Long-Term AI Agents [arXiv:2612.37536](https://arxiv.org/abs/2612.37536)
6. 用于自主分波分析的目标驱动智能体AI框架 / A Goal-Driven Agentic AI Framework for Autonomous Partial Wave Analysis [arXiv:2612.37520](https://arxiv.org/abs/2612.37520)
7. 哪些权重应改变、改变多少？使用语言智能体进行机器遗忘 / Which Weights Should Change, and by How Much? Machine Unlearning with Language Agents [arXiv:2612.37502](https://arxiv.org/abs/2612.37502)
8. 当场抓住阴谋者：训练在线监测器检测隐蔽失配 / Catching Schemers in the Act: Training Online Monitors to Detect Covert Misalignment [arXiv:2612.37493](https://arxiv.org/abs/2612.37493)
9. 奖励失配下Best-of-N的非单调扩展 / Nonmonotone Scaling of Best-of-N under Reward Misalignment [arXiv:2612.37479](https://arxiv.org/abs/2612.37479)
10. Lightspeed：面向智能体改进回路的可信反馈，在CUDA内核优化中验证 / Lightspeed: Trustworthy Feedback for Agentic Improvement Loops, Tested on CUDA Kernel Optimization [arXiv:2612.37458](https://arxiv.org/abs/2612.37458)
11. Info-Store：面向长上下文压缩的多模态信息存储 / Info-Store: Multimodal Information Stores for Long Context Compression [arXiv:2612.37363](https://arxiv.org/abs/2612.37363)
12. StateBundle：面向智能体数据中心运营的以原因为中心的证据选择 / StateBundle: Cause-Centered Evidence Selection for Agentic Data-Center Operations [arXiv:2612.37361](https://arxiv.org/abs/2612.37361)
13. 统筹全局：面向端云推理的元认知引导视觉证据选择 / Keep the Whole in Mind: Metacognition-guided Visual Evidence Selection for Edge--Cloud Inference [arXiv:2612.37344](https://arxiv.org/abs/2612.37344)
14. 从失败中自我改进技能：学习恢复、记忆与演化 / Self-Improving Skills from Failure: Learning to Recover, Remember, and Evolve [arXiv:2612.37318](https://arxiv.org/abs/2612.37318)
15. 大语言模型作为委托者：可信度评估与任务委派 / LLMs as Trustors: Trustworthiness Evaluation and Task Delegation in Large Language Models [arXiv:2612.37295](https://arxiv.org/abs/2612.37295)
16. 像素之前的世界：面向文本到视频合成的智能体物理仿真 / World Before Pixels: Agentic Physical Simulation for Text-to-Video Synthesis [arXiv:2612.37228](https://arxiv.org/abs/2612.37228)
17. 从人类认知视角度量和提升视觉-语言模型的绘画能力 / Measuring and Improving Drawing Abilities in Vision-Language Models through the Lens of Human Cognition [arXiv:2612.37223](https://arxiv.org/abs/2612.37223)
18. 针对物联网需求响应中大语言模型家庭能源代理从众与振荡行为的防护机制 / Guardrails against herding and oscillation of large language model home energy agents in IoT demand response [arXiv:2612.37185](https://arxiv.org/abs/2612.37185)
19. RGBMimic：基于单目RGB视频的类人机器人直接控制 / RGBMimic: Direct Humanoid Control from Monocular RGB Video [arXiv:2612.37182](https://arxiv.org/abs/2612.37182)
20. 受控机制迁移：联合干预与多面体动态控制 / Controlled Mechanism Migration: Joint Intervention and Polyhedral Dynamic Control [arXiv:2612.37179](https://arxiv.org/abs/2612.37179)
21. CatPaw：基于图工程的计算催化智能体系统 / CatPaw: an agentic system for computational catalysis through graph engineering [arXiv:2612.37106](https://arxiv.org/abs/2612.37106)
22. ProMoA-VPO：面向视频提示优化的渐进式多目标对齐 / ProMoA-VPO: Progressive Multi-Objective Alignment for Video Prompt Optimization [arXiv:2612.37096](https://arxiv.org/abs/2612.37096)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
