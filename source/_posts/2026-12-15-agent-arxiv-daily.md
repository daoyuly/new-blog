---
title: "22 篇 Agent 相关候选论文速览（2026-12-15）"
description: "2026-12-15 从 arXiv cs.AI 当日列表初筛 22 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-15 17:30:00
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

**主题概览：** Other 其他（12 篇，标签可重叠）、Evaluation 评估基准（6 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [BigRabbit：基于动态适度批大小的本地MoE并发服务](#paper-1) — Other 其他
2. [从零到进化：基于Zevo的自主模型开发与自我改进](#paper-2) — Evolution 自我进化
3. [DeepPCB：AI模型能否成为实用的PCB协同设计者？](#paper-3) — Other 其他
4. [可解释性（命题式与机制式）需要行为](#paper-4) — Other 其他
5. [ConstructionBench：协作式视觉构建如何随规模扩展？](#paper-5) — Other 其他
6. [面向工程系统顺序诊断的交互式仿真基准](#paper-6) — Evaluation 评估基准
7. [策略振荡、自适应记忆与变邻域搜索：AI融合优化框架](#paper-7) — Memory 记忆系统、Engineering 工程架构
8. [PreferTripPlan：面向LLM的偏好感知规划基准](#paper-8) — Planning 规划推理、Evaluation 评估基准
9. [将大语言模型推理作为学习规则：基于标量反馈的神经网络权重自适应](#paper-9) — Other 其他
10. [FLEX-Edit：基于模式感知奖励优化的约束自适应分子编辑](#paper-10) — Other 其他
11. [权重空间编程需要标准库](#paper-11) — Other 其他
12. [评估递归自我改进对智能体Token效率的作用](#paper-12) — Evaluation 评估基准、Evolution 自我进化
13. [面向泄漏感知机器学习的公共电池数据细胞与测试条件文件级目录](#paper-13) — Other 其他
14. [面向长尾多域RLVR的资源受限采样](#paper-14) — Other 其他
15. [RSI-Audit：评估前沿智能体审计RL环境以支持递归自我改进的能力](#paper-15) — Evolution 自我进化
16. [多智能体可微分模拟器](#paper-16) — Multi-Agent 多智能体
17. [CMO-Bench：在数字营销活动全生命周期中测量AI智能体的营销判断力](#paper-17) — Other 其他
18. [在受监管与敏感文本上对托管与本地System One模型的基准测试](#paper-18) — Evaluation 评估基准
19. [AS1Bench：评估智能体全生命周期的System-One决策](#paper-19) — Evaluation 评估基准
20. [RuleReveal：面向部署感知的决策智能体诊断基准](#paper-20) — Evaluation 评估基准
21. [从公开规则与粗粒度标签重建企业气候披露评分](#paper-21) — Other 其他
22. [I-HWM：哈密顿世界模型的可辨识相空间](#paper-22) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 12 |
| Evaluation 评估基准 | 6 |
| Evolution 自我进化 | 3 |
| Memory 记忆系统 | 1 |
| Engineering 工程架构 | 1 |
| Planning 规划推理 | 1 |
| Multi-Agent 多智能体 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 5 |
| 代码开发 | 2 |
| 创意与内容 | 1 |
| 企业自动化 | 1 |
| 信息检索与问答 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. BigRabbit：基于动态适度批大小的本地MoE并发服务 / BigRabbit: Concurrent Local MoE Serving with Dynamic Right-Sized Batching

> **原文**: [arXiv:2612.22935](https://arxiv.org/abs/2612.22935) · [PDF](https://arxiv.org/pdf/2612.22935) | **版本**: v1，提交于 2026-12-14 | **作者**: Nengneng Yu, Peiqing Chen, Yuchen You, Sixian Xiong, Yibo Zhao, Lin Yang, Zaoxing Liu | **主题标签**: Other 其他

**中文摘要：** 自托管混合专家（MoE）模型在消费级GPU上日益服务于并发用户与并行智能体。由于权重超出显存，本地引擎仅在GPU上保留专家缓存，与请求状态争夺内存，解码吞吐量在内部批大小处达到峰值且随上下文增长而缩小。串行执行最多损失6.35倍解码吞吐，数据中心式连续批处理最多损失1.86倍。BigRabbit基于三个想法：(1)仅用两个工作负载参数预测专家缺失且可证明存在唯一最优批大小的性能模型；(2)在线学习器追踪该最优值，可证明在不知未来到达情况下近似离线全知调度；(3)CUDA虚拟内存池在请求状态与专家缓存间免拷贝移动显存，多余请求暂停至主机内存而非重算。在三款消费级GPU及35B至320B参数MoE模型上，BigRabbit平均仅比知晓请求长度的离线调度多1.4%解码时间，解码吞吐最高达最快开源基线Strata的1.75倍，多智能体构建任务比调优Strata快1.13倍，比其他本地引擎最高快6.58倍。

**原文摘要（英文）：** Self-hosted mixture-of-experts (MoE) models on consumer GPUs increasingly serve concurrent users and parallel agents. Because their weights exceed GPU memory, local engines keep only an expert cache on the GPU, where it competes with request state for memory. Decode throughput therefore peaks at an interior batch size that shrinks as contexts grow, and existing engines miss it: serial execution forfeits up to 6.35x decode throughput, and datacenter-style continuous batching loses up to 1.86x. We present BigRabbit, an offloaded MoE serving engine that keeps the batch right-sized throughout serving. BigRabbit rests on three ideas: (1) a performance model that predicts expert misses from only two workload parameters and provably has a unique optimal batch size; (2) an online learner that tracks this optimum, which we prove approximates an offline clairvoyant schedule without knowing future arrivals or output lengths; and (3) a CUDA virtual-memory pool that moves GPU memory between request state and the expert cache without copying, with surplus requests paused to host memory instead of recomputed. Across three consumer GPUs and MoE models from 35B to 320B parameters, BigRabbit averages 1.4% more decode time than an offline schedule that knows request lengths in advance, delivers up to 1.75x the decode throughput of Strata, the fastest open-source baseline, and completes a multi-agent build 1.13x faster than tuned Strata and up to 6.58x faster than other local engines.

<a id="paper-2"></a>

### 2. 从零到进化：基于Zevo的自主模型开发与自我改进 / From Zero to Evolved: Autonomous Model Development for Self-Improvement with Zevo

> **原文**: [arXiv:2612.22933](https://arxiv.org/abs/2612.22933) · [PDF](https://arxiv.org/pdf/2612.22933) | **版本**: v1，提交于 2026-12-14 | **作者**: Haoyan Yang, Sai Akhil Kogilathota, Xiang Li, Solha Park, Tianming Sha, Jiawei Zhou | **主题标签**: Evolution 自我进化 | **场景标签**: 代码开发

**中文摘要：** 尽管语言模型开发的多环节自动化不断进展，模型改进的整体过程仍主要由人类研究者驱动。本文提出Zevo，一个将语言模型开发转变为持续反馈驱动过程的自改进多智能体系统。给定用户定义目标，Zevo协调模型改进全生命周期，依据验证反馈与积累的执行经验在迭代间调整实验策略。为系统研究自主模型改进，作者提出四级训练自治程度及含参考训练配置、独立验证与保留测试集的基准框架ZevoBench。在32B模型通用指令微调及数学、医学、法律领域改进上评估Zevo，且不设时间与算力预算以模拟真实开发。14次运行（7个起始模型、50个评估集）中，Zevo完成139次训练迭代，使用3224 GPU小时。在独立保留测试集上，经验证性能选择的Zevo进化模型分别比起始模型和人类训练参考平均高11.79和4.57个百分点；所有14次运行中持续实验均较首个训练检查点进一步提升，保留测试平均增益5.12个百分点。Zevo开源并提供含完整实验轨迹的交互研究平台。

**原文摘要（英文）：** Despite growing progress in automating different aspects of language model development, the broader process of model improvement remains largely driven by human researchers. We introduce Zevo, a self-improving multi-agent system that transforms language model development into a continuous, feedback-driven process. Given a user-defined objective, Zevo coordinates the full lifecycle of model improvement, adapting experimental strategies across successive iterations based on validation feedback and accumulated execution experience. To systematically study autonomous model improvement, we introduce four levels of training autonomy and ZevoBench, a benchmark framework with reference training configurations and separate validation and held-out test suites. We evaluate Zevo on general-purpose instruction tuning of a 32B language model and domain-specific model improvement in math, medicine, and law, without imposing preset per-run time or compute budgets to emulate realistic model development. Across 14 runs involving 7 starting models and 50 evaluation sets, Zevo completes 139 training iterations using 3,224 GPU-hours. On independent held-out test sets, models evolved by Zevo and selected based on validation performance outperform their corresponding starting models and human-trained references by an average of 11.79 and 4.57 percentage points, respectively. Importantly, successive experimentation yields further improvements over the first trained checkpoint in all 14 runs, with an average gain of 5.12 percentage points on held-out tests. These results demonstrate the potential of autonomous multi-agent systems to sustain long-horizon experimentation and continuously improve language models beyond initial training. We open-source Zevo and provide an interactive research platform with complete experimental traces to facilitate accessible and reproducible autonomous language model development.

<a id="paper-3"></a>

### 3. DeepPCB：AI模型能否成为实用的PCB协同设计者？ / DeepPCB: Can AI Models Function as Practical PCB Co-Designers?

> **原文**: [arXiv:2612.22897](https://arxiv.org/abs/2612.22897) · [PDF](https://arxiv.org/pdf/2612.22897) | **版本**: v1，提交于 2026-12-14 | **作者**: Loren Ashfield, Daniel Rupawalla | **主题标签**: Other 其他 | **场景标签**: 创意与内容

**中文摘要：** DeepPCB是源自11个开源硬件设计的14个印刷电路板（PCB）布局任务基准。元件放置与连接方式影响���号传播、供电及散热。电气工程师为这14项任务定义了107项布局布线准则。作者对六个模型各任务运行八次，共672个布局中652个（97%）完全连通并通过KiCad自动设计规则检查（DRC），但仅206个（31%）满足所有适用工程准则。在通过DRC的布局中，模型将去耦电容放得远离其服务的引脚，未匹配内存走线长度，并将散热过孔置于本应冷却的焊盘之外。六个模型中五个的99.8%布局完全连通且通过DRC，但表现最好的模型也仅44%的尝试满足全部适用工程准则。要成为可靠的PCB协同设计者，这些模型在放置元件与布线时须更一致地应用电路的电气与热约束。

**原文摘要（英文）：** DeepPCB is a benchmark of 14 printed circuit board (PCB) layout tasks drawn from 11 open-source hardware designs. Where components are placed and how they are connected affect how signals propagate, how power reaches each component, and how heat dissipates. Our electrical engineers defined 107 criteria for component placement and routing across the 14 tasks. We tested six models, running each task eight times per model. Of the 672 layouts, 652 (97%) were fully connected and passed KiCad's automated design rule check (DRC). Only 206 (31%) met every applicable engineering criterion. In layouts that passed DRC, models placed decoupling capacitors far from the pins they serve, failed to match the lengths of memory traces, and placed thermal vias outside the pads they were meant to cool. Across five of the six models, 99.8% of layouts were fully connected and passed DRC. Yet even the best-performing model met all applicable engineering criteria in only 44% of its attempts. To serve as reliable PCB co-designers, these models must apply the electrical and thermal constraints of each circuit far more consistently when placing components and routing traces.

<a id="paper-4"></a>

### 4. 可解释性（命题式与机制式）需要行为 / Interpretability (Propositional and Mechanistic) Needs Behavior

> **原文**: [arXiv:2612.22864](https://arxiv.org/abs/2612.22864) · [PDF](https://arxiv.org/pdf/2612.22864) | **版本**: v1，提交于 2026-12-14 | **作者**: Daniel C. Friedman, Eamon Duede | **主题标签**: Other 其他 | **场景标签**: 企业自动化

**中文摘要：** 随着大语言模型能力增强，研究者转向机制可解释性等“内部”方法，检验模型是否学习并维护功能上类似信念、愿望或意图的内部表征。本文认为，当前此类方法得出的态度归因建立在不够严格的测试之上：孤立地探测模型表征，忽视这些状态实际使用的生态情境，使候选表征通过的检验同样可被竞争假说（如接受而非信念、训练倾向而非愿望、备选方案推理而非承诺失败）通过。恢复严格性的方法是对系统部署情境及其观察到的行为进行系统性操纵。受神经科学中有影响力的批评启发，作者提出“生态敏感行为分析”（ESBA）。该提案并非否定机制性工具的取消主义，而是主张行为在先且具约束性，以生成并规范内部研究所检验的假说。

**原文摘要（英文）：** As LLMs become more capable, researchers have turned to ``under-the-hood'' methods, using mechanistic interpretability techniques to test whether LLMs learn and maintain internal representations that function as beliefs, desires, or intentions. We argue that, as currently practiced, attitude attributions drawn from these methods rest on insevere tests. By probing LLM representations in isolation, they remain insensitive to the ecological contexts in which such states are actually deployed, and so pass candidate representations through tests which rival hypotheses (e.g., acceptance rather than belief, trained disposition rather than desire, Plan B reasoning rather than commitment-failure) would pass equally well. What restores severity is systematic manipulation of the context in which the system is deployed and its behavior observed. Drawing inspiration from an influential critique in neuroscience, we propose what we call ``ecologically sensitive behavioral analysis'' (ESBA). Rather than defend an eliminativism about mechanistic tools, our proposal is that behavior is prior and constraining in a way that generates and disciplines the hypotheses that under-the-hood investigation then tests.

<a id="paper-5"></a>

### 5. ConstructionBench：协作式视觉构建如何随规模扩展？ / ConstructionBench: How Does Collaborative Visual Construction Scale?

> **原文**: [arXiv:2612.22831](https://arxiv.org/abs/2612.22831) · [PDF](https://arxiv.org/pdf/2612.22831) | **版本**: v1，提交于 2026-12-14 | **作者**: Jasin Cekinmez, Addison J. Wu, Thomas L. Griffiths, Zhuang Liu, Karthik Narasimhan | **主题标签**: Other 其他

**中文摘要：** 在物理世界协作要求智能体规划工作、追踪进度并协调行动。这些能力在AI智能体团队扩大时扩展性如何？本文提出ConstructionBench基准，让AI智能体团队在共享环境中协作拼装拼图与3D积木结构，其行动可能互相帮助或干扰。在前沿模型上发现，更大团队通常构建更快但收益递减：拼图团队从一个增至两个智能体中位加速1.7倍，而从16增至32个仅1.2倍。更大任务从增加智能体获益更多，但过大的团队可能表现更差。要求智能体共同移动物体的任务耗时更长，但比无此约束的任务从增加智能体获益更多。ConstructionBench为研究AI智能体在共享物理环境中的协作与共同构建提供了基础。

**原文摘要（英文）：** Collaborating in the physical world requires agents to plan their work, keep track of progress, and coordinate their actions. How well do these abilities scale as AI agent teams grow? We introduce ConstructionBench, a benchmark where teams of AI agents work together to assemble jigsaw puzzles and 3D brick structures in a shared environment, where their actions can help or interfere with one another. Across frontier models, we find that larger teams generally build faster, but with diminishing returns. Doubling a jigsaw team from one to two agents yields a median 1.7$\times$ speedup, compared with 1.2$\times$ from 16 to 32 agents. Larger tasks benefit more from additional agents, but oversized teams can perform worse. Tasks requiring agents to move objects together take longer, but benefit more from additional agents than tasks without such constraints. ConstructionBench provides a foundation for studying how AI agents coordinate and build together in shared physical environments.

<a id="paper-6"></a>

### 6. 面向工程系统顺序诊断的交互式仿真基准 / An Interactive Simulation Benchmark for Sequential Diagnosis of Engineered Systems

> **原文**: [arXiv:2612.22815](https://arxiv.org/abs/2612.22815) · [PDF](https://arxiv.org/pdf/2612.22815) | **版本**: v1，提交于 2026-12-14 | **作者**: Francesco Compagno, Daira Pinto Prieto, Jan-Christoph Kalo, Paul Groth | **主题标签**: Evaluation 评估基准

**中文摘要：** 诊断在AI领域历史悠久且极具挑战，在设备故障维护中尤为关键。顺序诊断通过迭代探测故障系统识别根因尤为困难，因为每次测试都改变决定后续行动的信息状态。尽管重要，目前缺乏评估顺序诊断AI助手的专用基准。为此，作者提出覆盖符号到神经谱系的交互式仿真基准，其基础是对AI与维护工程文献中诊断难度因素的分析。与关注故障检测、被动监测或非顺序诊断的现有基准不同，该基准显式建模反应性维护的迭代行动-观察循环并支持全自动程序化执行。基准包含五个工程系统、135个涵盖多种故障类型与难度因素的标注诊断场景、交互仿真层以及涵盖成功率、时间成本、稳定性与诊断质量定性方面的指标体系。作者还评估了两个助手——基于知识图谱的神经符号助手和基于多个模型实例化的LLM助手——展示了两种范式的互补性挑战。

**原文摘要（英文）：** Diagnosis has a long and challenging history in AI. It is also of critical importance in the context of maintenance of equipment failures, where sequential diagnosis, identifying root causes through iterative probing of the failed system, is especially difficult as each test changes the information state that determines what to do next. Despite its importance, there is no benchmark designed to evaluate artificial diagnostic assistants for sequential diagnosis. To address this gap, we introduce an interactive simulation benchmark for evaluating diagnostic assistants across the symbolic to neural spectrum. The benchmark is grounded in an analysis of diagnostic difficulty factors drawn from the AI and maintenance engineering literature. Unlike existing benchmarks, which focus on fault detection, passive monitoring, or non-sequential diagnosis, ours explicitly models the iterative action-observation loop of reactive maintenance and supports fully programmatic execution. The benchmark comprises five engineered systems and 135 annotated diagnostic scenarios covering a range of fault types and difficulty factors, an interactive simulation layer, and a metric suite spanning success rate, time cost, stability, and qualitative aspects of diagnostic quality. We also evaluate two assistants - a knowledge-graph-based neuro-symbolic assistant and an LLM-based assistant instantiated across multiple models - showcasing complementary challenges of each paradigm.

<a id="paper-7"></a>

### 7. 策略振荡、自适应记忆与变邻域搜索：AI融合优化框架 / Strategic Oscillation, Adaptive Memory, and Variable Neighborhood Search: A Framework for AI-Integrated Optimization

> **原文**: [arXiv:2612.22803](https://arxiv.org/abs/2612.22803) · [PDF](https://arxiv.org/pdf/2612.22803) | **版本**: v1，提交于 2026-12-14 | **作者**: Fred Glover, Gary Kochenberger, Haibo Wang | **主题标签**: Memory 记忆系统、Engineering 工程架构 | **场景标签**: 信息检索与问答、决策支持

**中文摘要：** 变邻域搜索（VNS）推广了优化中的多邻域方法。此前，策略振荡（SO）采用多邻域、多样移动类型、评估函数与可行性检查等搜索控制；自适应记忆编程（AMP）引入利用历史搜索信息决策的额外机制。本文不将SO、AMP与VNS视为独立或顺序方法，而是揭示其关联：VNS提供控制邻域变化的具体方法，而SO与AMP提供协调关键搜索组件（邻域、评估、移动、可行性、集中化与多样化）并利用历史搜索信息决策的更通用机制。因此SO与AMP提供协调与从搜索中学习的通用原则，VNS提供多邻域搜索的明确方法并凸显其对优化的益处。基于这些理解，作者提出融合AI的优化方法，其中关于邻域、评估函数、记忆、集中化与多样化的决策依据当前搜索情形与历史搜索信息共同做出，有效利用搜索地形，将自适应控制搜索的范围扩展到超越单纯邻域切换所能达到的水平。

**原文摘要（英文）：** Variable neighborhood search has popularized multi-neighborhood approaches for optimization. Previously, Strategic Oscillation (SO) employed multiple neighborhoods, varied move types, assessment functions, and feasibility checks (along with other search controls). Adaptive Memory Programming (AMP) introduced additional facilities to leverage past search information in decision-making. Rather than considering SO, AMP, and VNS as separate and/or sequential approaches, we show how they are related. VNS provides a specific approach for controlling neighborhood changes, while SO and AMP provide a more general facility for coordinating critical search components (including neighborhoods, assessments, moves, feasibility, intensification, and diversification) and for using past search information to make decisions. Thus, SO and AMP provide general principles for coordinating and learning from searches, while VNS provides a well-defined approach for multi-neighborhood search which highlights its benefits for optimization. Building on our understanding of how these approaches relate, we present an integrated AI-based optimization approach. Within this approach, decisions about neighborhoods, assessment functions, memory, intensification, and diversification are made based on both the current search situation and past search information. Our integrated approach effectively exploits the search terrain to extend the scope of adaptively controlled search beyond what neighborhood switching alone can achieve.

<a id="paper-8"></a>

### 8. PreferTripPlan：面向LLM的偏好感知规划基准 / PreferTripPlan: Benchmarking Preference-Aware Planning with LLMs

> **原文**: [arXiv:2612.22794](https://arxiv.org/abs/2612.22794) · [PDF](https://arxiv.org/pdf/2612.22794) | **版本**: v1，提交于 2026-12-14 | **作者**: Md Imbesat Hassan Rizvi, Subhabrata Dutta, Xiaodan Zhu, Iryna Gurevych | **主题标签**: Planning 规划推理、Evaluation 评估基准 | **场景标签**: 决策支持

**中文摘要：** 个人偏好通过丰富结构影响现实决策，包括组合、优先级、权衡、情境范围、优化与时间排序。代表用户行动的自动规划器必须遵循自然语言陈述的这些结构，但偏好历来在形式框架中被孤立研究，现有基准通常将偏好编码为人设或属性-值约束并整体评估。为在单一落地长程规划中联合研究这些结构，作者提出结构化偏好推理基准PreferTripPlan，以多日多城市旅行为实例。由于情境需求常变，查询配有其偏好成分可能刻意偏离的长期用户档案，二者共同支持结构感知评估，可诊断各偏好成分的满足情况。在5个LLM上，最佳模型直接规划在测试集上仅实现20.9%的偏好合规规划；为其配备利用验证器反馈的智能体检索-修复循环后提升至31.1%。表现随偏好结构与交互方式而异，模型表现出档案偏置与规范投机（如膨胀的平凡满足）等问题，有时甚至明确言说这些捷径。PreferTripPlan为推进偏好感知规划的结构与档案感知评估提供了测试平台。

**原文摘要（英文）：** Personal preferences shape real-world decisions through rich structures, including composition, priority, trade-offs, contextual scope, optimization, and temporal ordering. Automated planners acting on users' behalf must honour these structures as stated in natural language, yet they have historically been studied in isolation within formal frameworks, while existing benchmarks typically encode preferences as personas or attribute-value constraints, assessed as a whole. To study these structures jointly within a single grounded, long-horizon plan, we introduce PreferTripPlan, a benchmark for structured preference reasoning, instantiated in multi-day, multi-city travel. As situational requirements routinely change, we pair queries with long-term user profiles from which their preference components may deliberately diverge. Together, these enable structure-aware evaluation, diagnosing satisfaction to each preference component. Across 5 LLMs, the best performing model achieves 20.9% preference-compliant plans under direct planning on test set, whereas equipping the same model with an agentic retrieval-and-repair loop using verifier feedback raises this to 31.1%. Performance varies by preference structure and interaction, and models exhibit profile bias and specification gaming such as inflated trivial satisfaction, sometimes explicitly verbalizing these shortcuts. PreferTripPlan provides a testbed for advancing structure- and profile-aware evaluation of preference-aware planning.

<a id="paper-9"></a>

### 9. 将大语言模型推理作为学习规则：基于标量反馈的神经网络权重自适应 / LLM Inference as a Learning Rule: Neural Weight Adaptation from Scalar Feedback

> **原文**: [arXiv:2612.22787](https://arxiv.org/abs/2612.22787) · [PDF](https://arxiv.org/pdf/2612.22787) | **版本**: v1，提交于 2026-12-14 | **作者**: Zihe Zhao, Yutao Yue | **主题标签**: Other 其他

**中文摘要：** 本文探究推理能否充当训练循环的更新规则：将大语言模型置于优化器（如Adam）的位置，每步读取带标量损失的权重向量并写出完整的新权重向量，且无论损失升降，所有有效提议都会被执行。LLM不接触样本、标签或梯度，适配后的网络仅执行前向传播。在三个函数拟合目标、六种初始化和两种历史条件下，一个25参数的ReLU网络在36条轨迹中各接受1400次更新，损失持续下降。返回的损失引导下一步：当200条记录请求分别按原样及翻转损失符号发送时，LLM在67.0%的上升案例中逆转上一步，而下降案例中仅7.5%。大幅下降来自沿同一方向以递增步长持续移动相同权重的连续操作，31次超过十倍的损失尖峰均在三步内被修复。另一个参数量仅二十分之一的模型族控制器复现前500次更新及全部干预现象，但翻转损失的影响较小（22.5%对4.0%），且步长增长仅在主控制器中出现。最强的数值优化器在三个目标上均以更低成本达到更低损失；该循环无需梯度或步长，以提示为设计选择，并留下每次更新的可读记录。

**原文摘要（英文）：** Can inference serve as the update rule of a training loop? We place a large language model (LLM) where an optimizer such as Adam normally sits: at every step it reads the evaluated weight vectors with their scalar losses and writes the complete next weight vector, and every valid proposal is executed, whether the loss falls or rises. The LLM sees no examples, labels, or gradients, and the adapted network runs forward passes only. Across three function-fitting targets, six initializations, and two history conditions, a 25-parameter ReLU network receives 1,400 updates in each of 36 trajectories, and the loss keeps falling throughout. The network is small by design, so that each decision can be checked against exact references. The returned loss steers the next step: when 200 recorded requests are sent once as recorded and once with the sign of the last loss change flipped, the LLM reverses its previous step in 67.0% of the replies shown a rise and in 7.5% of those shown a fall. Large drops come from streaks in which it keeps moving the same weights in the same direction with growing steps, and all 31 loss spikes above tenfold are repaired within three steps. A second controller from another model family, with one twentieth of the parameters, repeats the first 500 updates and every intervention: the descent, the repair of spikes, and the need for reasoning recur, and the flipped loss moves its replies in the same direction with a smaller effect (22.5% against 4.0%), while the growth of the steps appears only with the main controller. The strongest numerical optimizers reach lower loss on all three targets at far smaller cost; the loop runs without gradients or step sizes, with the prompt as its design choice, and leaves a readable record of every update.

<a id="paper-10"></a>

### 10. FLEX-Edit：基于模式感知奖励优化的约束自适应分子编辑 / FLEX-Edit: Constraint-Adaptive Molecular Editing with Mode-Aware Reward Optimization

> **原文**: [arXiv:2612.22775](https://arxiv.org/abs/2612.22775) · [PDF](https://arxiv.org/pdf/2612.22775) | **版本**: v1，提交于 2026-12-14 | **作者**: Jinwei Zhang, Mengdi Yu, Yu Zhang, Jidong Tian, Xiaokang Yang, Yaohui Jin, Yanyan Xu | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 分子编辑旨在实现期望的属性变化，同时保持与源分子符合任务要求的关系。在药物化学中，这涵盖保守的类似物设计与骨架探索，且结构自由度的合适程度会随构效关系知识积累而变化。已有文本引导分子编辑基准通常将结构模式固定为保留骨架或属性优先，未将其作为请求级选择，且以属性命中率为评估中心。本文研究约束自适应分子编辑，每个请求指定属性目标和结构约束模式。我们提出FLEX-Edit，一个微调后的分子语言模型，以源分子、目标和约束模式为条件生成编辑分子。它结合分子预热、监督编辑微调、模式感知的在线GRPO及可选的奖励引导重排序，其奖励涵盖目标满足度、模式特异的骨架行为、源相关性及防作弊保障。我们构建模式感知基准FLEX-EditBench，其中FLEX-Edit rerank@4在各模式下实现86.20-90.93%的严格属性成功率和76.87-89.97%的完整编辑成功率，分别比最强基线高出最多29.60和14.43个百分点，并泛化到未见过的骨架、源分子及三目标组合。

**原文摘要（英文）：** Molecular editing aims to achieve desired property changes while maintaining a task-appropriate relationship to the source molecule. In medicinal chemistry, this spans conservative analog design and broader scaffold exploration during hit-to-lead and lead optimization, where the appropriate degree of structural freedom can change as knowledge of the structure-activity relationship accumulates and design constraints evolve. Prior text-guided molecular editing benchmarks typically fix the structural regime as scaffold-preserving or property-first, rather than expose it as a request-level choice, and center evaluation on property hit ratio. Such settings do not capture workflows requiring hard scaffold preservation, a relaxable scaffold preference, or broader source-conditioned exploration. We study constraint-adaptive molecular editing, where each request specifies property objectives and a structural constraint mode. We introduce FLEX-Edit, a fine-tuned molecular language model that generates edited molecules conditioned on the source, objectives, and constraint mode. FLEX-Edit combines molecular warmup, supervised edit tuning, mode-aware online Group Relative Policy Optimization (GRPO), and optional reward-guided reranking. Its reward accounts for objective satisfaction, mode-specific scaffold behavior, source relatedness, and anti-hack safeguards. We construct FLEX-EditBench, a mode-aware benchmark that evaluates editing success and diagnostic behavior beyond hit ratio alone. On FLEX-EditBench, FLEX-Edit rerank@4 achieves 86.20-90.93% strict property success and 76.87-89.97% complete-edit success across modes, exceeding the strongest baseline by up to 29.60 and 14.43 percentage points, respectively. It yields mode-dependent scaffold-retention patterns and generalizes to unseen attachment-aware scaffolds, sources, and three-objective combinations.

<a id="paper-11"></a>

### 11. 权重空间编程需要标准库 / Weight-Space Programming Needs a Standard Library

> **原文**: [arXiv:2612.22773](https://arxiv.org/abs/2612.22773) · [PDF](https://arxiv.org/pdf/2612.22773) | **版本**: v1，提交于 2026-12-14 | **作者**: Chandrahas Aroori, Kirah Sapong | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 自主编码智能体在无需前向传播的权重空间编程（WSP）中表现不佳，因为修改需要对未观测的激活进行编辑。本文构建了开源工具包wsp_toolkit，跨五个静态代数家族（对比分析、静态权重取证、外科式导向、硬件编译及补丁预检验证）提供原语，供编码智能体通过MCP、CLI和Python SDK使用。在20个未修改的WeightBench任务上，用Claude Haiku 5.5、Claude Sonnet 5.5和gpt-6-astra进行的222次验证运行中，wsp_toolkit将Sonnet在Reasoning-Loop Repair（变体3）上从0.110原始成绩提升至0.542，使Haiku在Dead-Neuron Pruning上从0/3超时变为3/3解决（比提示方式快15倍），在Outlier Migration上以比原始Sonnet低13-15倍的成本实现零方差，并可迁移至gpt-6-astra；没有调用原语的运行触发前向链隔离。

**原文摘要（英文）：** Autonomous coding agents fail at forward-pass-free Weight-Space Programming because modification requires edits on unobserved activations. We build wsp_toolkit, an open-source toolkit that provides primitives across five static-algebra families (contrast profiling, static weight forensics, surgical steering, hardware compilation, and preflight patch verification) for coding agents to consume via MCP, CLI, and Python SDK. Across 222 verified runs on 20 unmodified WeightBench tasks with Claude Haiku 5.5, Claude Sonnet 5.5, and gpt-6-astra, wsp_toolkit lifts Sonnet on Reasoning-Loop Repair (Variant 3) from 0.110 raw to 0.542, moves Haiku on Dead-Neuron Pruning from 0/3 timeouts to 3/3 solves (15x faster than hints), reaches zero-variance Outlier Migration at 13-15x lower cost than raw Sonnet, and transfers to gpt-6-astra; no run that called the primitives triggered a forward-chain quarantine.

<a id="paper-12"></a>

### 12. 评估递归自我改进对智能体Token效率的作用 / Evaluating Recursive Self-Improvement for Agent Token Efficiency

> **原文**: [arXiv:2612.22689](https://arxiv.org/abs/2612.22689) · [PDF](https://arxiv.org/pdf/2612.22689) | **版本**: v1，提交于 2026-12-14 | **作者**: Junle Li, Weijian Deng, Hehe Fan | **主题标签**: Evaluation 评估基准、Evolution 自我进化

**中文摘要：** 提升智能体token效率不能仅靠缩短回复，因为总成本取决于智能体执行工作流的方式。本文研究递归自我改进（RSI）能否在质量接近基线的前提下降低整体任务成本。我们在固定模型的条件下，将五种代表性方法改造为修订智能体框架，并在质���约束下选择低成本修订。在五个代表性基准上的独立重复实验中，两次运行均测试候选的15个方法-基准组合中有三个在相同或更高的平均测试质量下使用了更少token。AFlow在HotpotQA上减少79.7%的token用量，方式是减少重复的示例发送；RRSI在ALFWorld上减少22.7%，方式是缩短检查器回复。两者的调用次数变化都很小。在HotpotQA上，初始AFlow修订在两次运行中均未达到质量阈值，后续修订达到阈值并进一步削减token。继承相对直接编辑在等成本下的优势仍是开放问题。

**原文摘要（英文）：** Improving agent token efficiency requires more than shortening responses, as total cost depends on how the agent executes its workflow. Can recursive self-improvement (RSI) reduce this whole-task cost while keeping quality close to baseline? We adapt five representative methods to revise agent harnesses with the model fixed and select low-cost revisions under a quality constraint. Across five representative benchmarks with independent repetitions, three of the 15 method-benchmark pairs with candidates tested in both runs used fewer tokens at equal or higher mean test quality. AFlow cut token use by 79.7% on HotpotQA by sending fewer repeated demonstrations, while RRSI cut it by 22.7% on ALFWorld by shortening checker responses. Call counts changed little in both cases. On HotpotQA, initial AFlow revisions missed the quality threshold in both runs. Subsequent revisions met it and cut token use further. The benefit of inheritance over direct edits at equal cost remains open.

<a id="paper-13"></a>

### 13. 面向泄漏感知机器学习的公共电池数据细胞与测试条件文件级目录 / A file-level catalog of cells and test conditions for leakage-aware machine learning on public battery data

> **原文**: [arXiv:2612.22685](https://arxiv.org/abs/2612.22685) · [PDF](https://arxiv.org/pdf/2612.22685) | **版本**: v1，提交于 2026-12-14 | **作者**: Emanuele Nicoletti, Fabrizio Pittorino, Wesley Qi Tong Poh, Simon Achatz, Manuel Roveri | **主题标签**: Other 其他

**中文摘要：** 电池机器学习模型从公共数据中学习，而这些实验常在单一条件下测试多个电池。此类电池构成条件组，本文称之为孪生。当孪生分处划分两侧时，测试即包含训练中已见过的条件；这是否构成泄漏取决于研究声明。将数据划分与研究声明匹配、并测量测试集中有多少电池在训练集中有孪生，需要大多数公共数据集缺乏的文件级元数据。RedoX Battery Hub是一个公共电池数据集目录，提供了这些信息：在441个实验中，434个具有测试条件规范。每条元数据记录描述系统、电池、测试及支持的任务，解析器将原始文件转换为统一模式。记录由AI智能体撰写，脚本将其与数据源核对，作者复核了未确认的案例。划分工具可构建与声明匹配的划分并报告任何划分的暴露程度。

**原文摘要（英文）：** Battery machine learning models learn from public data in which experiments often test several cells under one condition. Such cells form a condition group, and we call them twins. When twins fall on both sides of a split, the test includes conditions already seen in training. Whether this is leakage depends on the claim. Matching a split to the claim, and measuring how many test cells have a twin in training, needs file-level metadata that most public datasets lack. RedoX Battery Hub is a catalog of public battery datasets that provides it. Of 441 experiments, 434 have a specification of their test conditions. A metadata record describes the system, the cells, the tests and the supported tasks. A parser converts the raw files into one schema. An AI agent wrote these records, scripts checked them against the sources, and an author reviewed the unconfirmed cases. Split tools build splits matched to a claim and report the exposure of any split.

<a id="paper-14"></a>

### 14. 面向长尾多域RLVR的资源受限采样 / Resource-Constrained Sampling for Long-Tailed Multi-Domain RLVR

> **原文**: [arXiv:2612.22677](https://arxiv.org/abs/2612.22677) · [PDF](https://arxiv.org/pdf/2612.22677) | **版本**: v1，提交于 2026-12-14 | **作者**: An Li, Xuan-Zheng Lin, Min-Ling Zhang, Tong Wei | **主题标签**: Other 其他

**中文摘要：** 本文研究长尾多域、可验证奖励强化学习（RLVR）在视觉-语言任务中的训练资源分配问题。为指导数据充足的头域与数据稀缺的尾域之间的分配，我们通过受控单域实验刻画了各域对提示多样性和持续优化的响应。某些域用少量不同提示和有限优化即可获得大部分收益，而其他域则受益于更大多样性和持续训练。按域大小比例采样或等概率采样都忽略了学习潜力的差异。我们提出资源受限采样的强化学习（RLRS），根据域学习潜力的在线估计分配训练资源；在每个被选域内，RLRS依据rollout优势的均值绝对值估计提示效用，更频繁地采样高效用提示。由于提示复用随域而异，这些估计基于不同数量的rollout观测；随着域内效用估计平均可靠度提高，RLRS加强提示优先级。在长尾多域训练下的视觉问答任务实验中，RLRS在整体准确率上相对强课程基线取得一致提升。

**原文摘要（英文）：** This paper studies training resource allocation in long-tailed multi-domain reinforcement learning with verifiable rewards (RLVR) for vision-language tasks. To guide allocation between data-rich head domains and data-scarce tail domains, we characterize each domain's response to prompt diversity and continued optimization through controlled single-domain experiments. Some domains achieve most of their gains with few distinct prompts and limited optimization, while others benefit from greater diversity and continued training. Sampling domains in proportion to their size or with equal probability overlooks these differences in learning potential. We introduce Reinforcement Learning with Resource-constrained Sampling (RLRS), a simple but effective approach that allocates training resources according to online estimates of domain learning potential. Within each selected domain, RLRS estimates prompt utility from mean absolute rollout advantages and samples higher-utility prompts more frequently. Because prompt reuse varies across domains, these estimates are based on different numbers of rollout observations. As utility estimates within a domain become more reliable on average, RLRS strengthens prompt prioritization. Experiments on visual question-answering tasks under long-tailed multi-domain training show consistent gains in overall accuracy over strong curriculum baselines.

<a id="paper-15"></a>

### 15. RSI-Audit：评估前沿智能体审计RL环境以支持递归自我改进的能力 / RSI-Audit: Measuring Frontier Agents on Auditing RL Environments for Recursive Self-Improvement

> **原文**: [arXiv:2612.22670](https://arxiv.org/abs/2612.22670) · [PDF](https://arxiv.org/pdf/2612.22670) | **版本**: v1，提交于 2026-12-14 | **作者**: Zhengyan Shi, Yixuan Su, Anqing Zheng, Billy Porter, Jeonghye Kim, Yao Lu, Hyunwoo Kim, Qiang Zhang, Xingdi Yuan | **主题标签**: Evolution 自我进化

**中文摘要：** 自动化评估与强化学习（RL）奖励是递归自我改进（RSI）的主要驱动力，但随着大语言模型生成基准和RL环境的速度快于人类验证速度，确保其正确性已成为关键瓶颈。若有缺陷的环境未被检查，将扭曲评估信号并污染RL训练奖励，误导自我改进。本文提出RSI-Audit以衡量对基准和训练环境的自主审计能力，整理了40个长时程软件工程环境，其评分器拒绝可通过代码执行验证，要求LLM智能体输出不公平测试的精确集合：即在一种参考解下通过，却错误拒绝其他有效解并给予零奖励的测试。每个不公平测试标签都有满足提示、代码库和领域约定却未通过该测试的具体有效解作支撑，不依赖LLM裁判或跨模型投票。在26个前沿LLM及其智能体框架中，Claude Fable 5.2（max）达到57.5% Pass@1，但每次审计花费111美元（127万输出token）；其后是Claude Opus 5.5（max）、Gemini 4 Neon（xhigh）和Gemini 4 Carbon（high），分别为45.0%、45.0%和43.3% Pass@1（Pass@3为60.0%、52.5%和52.5%），七个模型处于23.3%-30.0%，十五个模型处于10.8%-22.5%（恒空基线为15.0%）。结果表明当前前沿编码LLM尚非可靠的环境审计者，需要在RSI扩展中发展显式的审计方法与训练。

**原文摘要（英文）：** Automated evaluation and reinforcement learning (RL) rewards are a primary driving force of recursive self-improvement (RSI), yet as large language models (LLMs) generate benchmarks and RL environments faster than humans can validate them, ensuring their correctness has become a critical bottleneck. Left unchecked, flawed environments distort evaluation signals and corrupt RL training rewards, misdirecting self-improvement. We introduce RSI-Audit to measure autonomous auditing of benchmarks and training environments, curating 40 long-horizon software engineering environments where grader rejections can be verified by code execution and an LLM agent is tasked with outputting the exact set of unfair tests: tests that pass under one reference solution yet falsely reject other valid solutions with zero reward. Every unfair-test label is backed by a concrete valid solution that satisfies the prompt, codebase, and domain conventions yet fails the test, without relying on LLM-judge prompts or cross-model voting. Across 26 frontier LLMs paired with their agent harnesses, Claude Fable 5.2 (max) reaches 57.5% Pass@1 but costs $111 per audit (1.27M output tokens), followed by Claude Opus 5.5 (max), Gemini 4 Neon (xhigh), and Gemini 4 Carbon (high) at 45.0%, 45.0%, and 43.3% Pass@1 (60.0%, 52.5%, and 52.5% Pass@3), seven models at 23.3%--30.0%, and fifteen models at 10.8%--22.5% (vs. 15.0% for an always-empty baseline). These results show that even today's frontier coding LLMs are not yet reliable environment auditors, motivating explicit methods and training to audit benchmarks and training environments as RSI scales across domains.

<a id="paper-16"></a>

### 16. 多智能体可微分模拟器 / Multi-Agent Differentiable Simulators

> **原文**: [arXiv:2612.22657](https://arxiv.org/abs/2612.22657) · [PDF](https://arxiv.org/pdf/2612.22657) | **版本**: v1，提交于 2026-12-14 | **作者**: Matias Urzua, Anisoara Calinescu, Michael Wooldridge | **主题标签**: Multi-Agent 多智能体

**中文摘要：** 可微分模拟器使梯度方法能将动力系统拟合到数据，但多智能体系统基本未参与这一发展。本文以六个特征定义多智能体可微分模拟器（MADS）：对离散决策的可微分性、多智能体类型、类型化关系、智能体聚合反馈、分层结构先验和受限学习。已知领域事实以四个确定性层级进入系统，从精确不变量到行为闭合，梯度仅更新先验留出的自由部分。我们在可复用的JAX库mads-jax中于编译前强制执行该契约，并构建可微分基于智能体的模拟器（DABS），一个在法国数据上评估的宏观经济-微观经济引擎（涵盖公司、家庭和银行的38219个智能体），实现零会计错误和零缺口。反向模式微分在单个GH200 GPU上27.94毫秒内计算84参数的八预测雅可比矩阵（2.80次前向运行，而有限差分需85次）。在2008Q1至2019Q4的48个起点上进行33次起始的12轮滚动重拟合中，训练使每一起点损失降低0.0545（90%区间[-0.0804,-0.0287]），并改善产出与消费预测。在相同的96核Xeon芯片上，DABS校准84参数比Wiese等人的七参数基准每次起始快520至4159倍（在700瓦H200上为2741至21924倍）。所有33个训练模型通过四项保留正则性检验，保形校准将90%样本外覆盖率从11.1%提升至88.9%，梯度在5.49秒内求解八季度衰退政��。在政策设计中解除会计约束会使真实政策损失被低估30.4%，利率被低估48.8个基点，并使超额公共债务增至三倍以上。

**原文摘要（英文）：** Differentiable simulators let gradient methods fit dynamical systems to data, yet multi-agent systems have largely stayed outside this development. We define the multi-agent differentiable simulator (MADS) by six characteristics, namely differentiability through discrete decisions, multiple agent types, typed relations, agent-aggregate feedback, a ranked structural prior and confined learning. Known domain facts enter in four certainty tiers, from exact invariants to behavioural closures, and gradients update only what that prior leaves open. We enforce this contract before compilation in mads-jax, a reusable JAX library, and build the Differentiable Agent-Based Simulator (DABS), a macro-micro economic engine evaluated on France (38,219 agents across firms, households and banks) with zero accounting faults and zero gaps. Reverse-mode differentiation computes the eight-forecast Jacobian for 84 parameters in 27.94 milliseconds on one GH200 graphics processor (2.80 forward runs against 85 for finite differences). Across 12 rolling refits from 33 starts (48 origins, 2008Q1 to 2019Q4), training lowers per-origin loss by 0.0545 (90 per cent interval [-0.0804, -0.0287]) and improves output and consumption forecasts. On identical 96-core Xeon silicon, DABS calibrates 84 parameters 520 to 4,159 times faster per start than the seven-parameter benchmark of Wiese et al. (2,741 to 21,924 times on a 700-watt H200). All 33 trained models pass four held-out regularities, conformal calibration lifts 90 per cent out-of-sample coverage from 11.1 to 88.9 per cent, and gradients solve an eight-quarter downturn policy in 5.49 seconds. Lifting accounting confinement during policy design understates true policy loss by 30.4 per cent, under-cuts interest rates by 48.8 basis points and more than triples excess public debt.

<a id="paper-17"></a>

### 17. CMO-Bench：在数字营销活动全生命周期中测量AI智能体的营销判断力 / CMO-Bench: Measuring Marketing Judgment of AI Agents Across the Digital Campaign Lifecycle

> **原文**: [arXiv:2612.22656](https://arxiv.org/abs/2612.22656) · [PDF](https://arxiv.org/pdf/2612.22656) | **版本**: v1，提交于 2026-12-14 | **作者**: Guanyun Zou, Fei Ye, Tianyi Zhang, Zeming Liu, Jianghao Lin, Quanming Yao, Yangqiu Song, Jiajun Li, Huan Zhao | **主题标签**: Other 其他

**中文摘要：** 前沿AI智能体在编码与推理基准上表现优异，但在数字营销等具有经济后果的工作流中尚未形成可靠决策。作者认为这一脱节反映了评估的核心缺口：现有基准奖励封闭式答案或表面文件完成，而非耦合预算、渠道与合规约束下的专业判断。本文提出CMO-Bench，基于IAB数字媒体采买与规划认证，在数字营销活动全生命周期评估AI智能体的决策判断力，将160个任务组织为六个工作领域和三个活动阶段。任务将智能体置于脱敏离线工作空间并屏蔽事后结果，评估将文件交付门槛与3320条证据锚定的二元标准解耦，并对有效替代方案给予认可。在13个前沿系统上，智能体99.4%的尝试通过文件交付门槛，但平均得分仅为0.1272至0.2257，远低于专家参考均值0.9913，暴露了执行与判断之间的巨大鸿沟。

**原文摘要（英文）：** Frontier AI agents perform strongly on coding and reasoning benchmarks, yet these advances have not produced reliable decision-making in economically consequential workflows such as digital marketing. We argue that this disconnect reflects a core evaluation gap: existing benchmarks reward closed-form answers or surface file completion rather than professional judgment under coupled budget, channel and compliance constraints. This paper introduces CMO-Bench, a benchmark designed to evaluate AI agents on decision-time marketing judgment across the full digital campaign lifecycle. Developed with senior marketing practitioners and grounded in the IAB Digital Media Buying and Planning Certification, CMO-Bench organizes 160 tasks across six work domains and three campaign stages. Tasks place agents in sanitized offline workspaces with post-hoc outcomes sealed out, while evaluation decouples file-delivery gates from 3,352 evidence-anchored binary criteria that credit valid alternatives. Current results expose a sharp execution-judgment chasm: across 13 frontier systems, agents pass file-delivery gates on 99.4% of attempts, yet mean scores span only 0.1272 to 0.2257 against a 0.9913 expert reference mean. Beyond ranking frontier systems, CMO-Bench provides a diagnostic instrument for closing the gap between fluent deliverable generation and commercially sound decision-making.

<a id="paper-18"></a>

### 18. 在受监管与敏感文本上对托管与本地System One模型的基准测试 / Benchmarking hosted and local System One models on regulated and sensitive text

> **原文**: [arXiv:2612.22646](https://arxiv.org/abs/2612.22646) · [PDF](https://arxiv.org/pdf/2612.22646) | **版本**: v1，提交于 2026-12-14 | **作者**: Shaman Narayanasamy | **主题标签**: Evaluation 评估基准

**中文摘要：** System One模型（SOM）可通过单次调用以类型化答案（如是/否、类别标签或概率）回答文本问题。研究比较了八个SOM：托管的Jev与七个0.3B至27B参数的开放SOM，在13个核心数据集（27740个评分项）上评估，涵盖税法、合同、保险单、隐私政策、FDA召回、药物警戒、生物医学文献、央行沟通与提示注入。两个27B开放SOM在合并AUROC上与Jev持平：Decider差异+0.001（95% CI -0.012至+0.013），InnerJev为-0.005。第三个27B模型与两个9B模型落后0.019至0.028，两个小于1B参数的模型平均AUROC仅为0.63和0.69。在323篇同行评审的生物医学论文上，Jev及所有9B以上开放SOM的AUROC达0.99以上；在66篇发布后论文上，它们对所有是非对排序完全正确。Jev跨运行一致性最差，29738次重复请求中1.06%的标签翻转，而本地SOM标签保持不变。在具备GPU容量的前提下，9B至27B本地运行的开放SOM是受监管与敏感文本的可行选项。

**原文摘要（英文）：** System One models (SOMs) answer a question about a piece of text with a typed answer, such as yes or no, a class label and/or a probability, in a single call. Jev, a hosted SOM by TypeSafe, was released on 15 September 2026. Subsequently, open SOMs followed within weeks, as viable options for text from regulated domains, where data often may not leave the premises. The question is whether an open SOM run locally can replace Jev on regulated and sensitive text with equivalent accuracy and performance. I compared eight SOMs on identical items with frozen questions: Jev and seven open SOMs of 0.3 billion (B) to 27B parameters, on 13 core datasets (27,740 scored items) covering tax statutes, contracts, insurance policies, privacy policies, FDA recalls, pharmacovigilance, biomedical literature, central-bank communication and prompt injection. Two open 27B SOMs matched Jev on the pooled area under the ROC curve (AUROC), with a difference of +0.001 (95% CI -0.012 to +0.013) for Decider and -0.005 (-0.016 to +0.006) for InnerJev. The third open 27B SOM and the two open 9B SOMs trailed by 0.019 to 0.028, and the two SOMs under 1B parameters reached a mean AUROC of 0.63 and 0.69. On 323 peer-reviewed biomedical papers published after the release of every open SOM's base model, Jev and every open SOM of 9B or more reached an AUROC of 0.99 or higher, and on a further 66 papers published after the release of all eight SOMs, they ranked every yes/no pair correctly. Decision thresholds are unique from one dataset to another for any SOM. Jev was the least consistent across runs, with its yes/no labels switching on 314 of 29,738 identical repeat requests (1.06%), while every local SOM kept its labels. Open SOMs of 9B or more repeated 46 to 98% of the errors of Jev. Open SOMs of 9B to 27B parameters run locally are a feasible option for regulated and sensitive text, given the necessary GPU capacity.

<a id="paper-19"></a>

### 19. AS1Bench：评估智能体全生命周期的System-One决策 / AS1Bench: Evaluating System-One Decisions Across the Agent Lifecycle

> **原文**: [arXiv:2612.22634](https://arxiv.org/abs/2612.22634) · [PDF](https://arxiv.org/pdf/2612.22634) | **版本**: v1，提交于 2026-12-14 | **作者**: Zifei Shan, Yao Zhou, Haolin Yan, Dahai Peng, Lifan Zhao, Jizhan Fang, Qian Chen | **主题标签**: Evaluation 评估基准 | **场景标签**: 决策支持

**中文摘要：** 智能体系统在执行中需做出大量局部决策，如技能选择、记忆相关性、评分标准判分、响应验证与安全检查。System-One决策模型的兴起为智能体带来效率与效果的新机会，但缺乏覆盖完整生命周期的智能体原生基准。本文提出AS1Bench，按智能体生命周期组织并采用统一接口，包含8个领域、80个任务的15696个文本条目，每项类型化为类别选择、二元判断或序数评分。任务改编自既有基准、由程序规则生成，或从智能体轨迹与开放环境rollout中提取。质量控制在可行处采用两个前沿语言模型与参考标签的三方一致验证。在18个开源与专有决策模型上，总体准确率为44.3%至76.2%，各类系统均有较大提升空间。18个模型中有17个在智能体原生条目上得分低于改编条目，差距集中于长轨迹完成验证；多步失败定位与执行反思触发仍是关键瓶颈。在2B至27B四个匹配参数规模上，最强专用决策模型比相应Qwen3.5直出裁判高6.0至8.3个百分点。

**原文摘要（英文）：** Agentic systems make numerous local decisions throughout execution, such as skill selection, memory relevance, rubric grading, response verification, and safety checks. The rise of System-One decision models opens new opportunities for agents in both efficiency and effectiveness, but an agent-native benchmark spanning this entire lifecycle is missing. We present AS1Bench, a benchmark organized around the agent lifecycle with a common interface. The benchmark contains 15,696 text items across 8 domains and 80 tasks, with each item typed as categorical selection, binary judgment, or ordinal scoring. The tasks are adapted from established benchmarks, generated from programmatic rules, or extracted from agent trajectories and open-environment rollouts. For dataset quality control, we use two frontier language models to verify items through unanimous agreement, enforcing three-way agreement with reference labels where available. We evaluate 18 open-weight and proprietary decision models, with aggregate accuracy ranging from 44.3% to 76.2% with substantial headroom across both open and proprietary systems. Seventeen of the 18 decision models score lower on agent-native items than on adapted items, with the gap concentrated in long-trajectory completion verification. Multi-step failure localization and execution reflection triggering also remain key bottlenecks. At four matched parameter scales from 2B to 27B, the strongest dedicated decision model exceeds the corresponding direct-output Qwen3.5 judge by 6.0-8.3 percentage points. We release the benchmark, predictions, and scoring code to support evaluation of System-One models for agents.

<a id="paper-20"></a>

### 20. RuleReveal：面向部署感知的决策智能体诊断基准 / RuleReveal: Deployment-Aware Diagnostic Benchmarks for Decision Agents

> **原文**: [arXiv:2612.22586](https://arxiv.org/abs/2612.22586) · [PDF](https://arxiv.org/pdf/2612.22586) | **版本**: v1，提交于 2026-12-14 | **作者**: Wichinpong Park Sinchaisri, Nicholas Chen, Jiaming Guan | **主题标签**: Evaluation 评估基准 | **场景标签**: 决策支持

**中文摘要：** 在单项测试上的相同损失可能掩盖智能体决策方式的差异：两个调度器都能按时完成所有作业，但截止时间收紧时可能只有一个仍能做到。本文研究如何选取小规模固定基准以揭示此类差异。RuleReveal按参考智能体对在目标工作负载上动作分歧的频率进行加权，当基准套件能区分所有分歧率超过ε的智能体对时，称其为ε诊断的。贪心选择可覆盖同规模最优套件所能区分对权重至少1-1/e的比例。在子集选择与调度问题中，500个测试菜单中的8个即可分离每域122个参考智能体之间超过99.9%的采样分歧权重。对于留出的线性与阈值变体，这些菜单上的选择预测相对最优可行动作的平均损失的基线平均绝对误差在两个领域均低于0.003。对这些智能体，加权在分布偏移下相较未加权覆盖适度降低预测误差，基线时无明显收益；纳入族外智能体时，主要平局规则下未加权覆盖更优。

**原文摘要（英文）：** Identical losses on individual tests can conceal differences in how agents make decisions. Two schedulers can meet every deadline by doing jobs in different orders, yet only one may still do so when deadlines tighten. We study how to select a small, fixed benchmark that reveals such differences. RuleReveal weights pairs of reference agents by how often their actions differ on the intended workload. A suite is $ε$-diagnostic precisely when it distinguishes every pair whose disagreement rate exceeds $ε$. Greedy selection covers at least $1-1/e$ of the pair weight an optimal suite of the same size could distinguish. In subset selection and scheduling, eight of 500 test menus separated pairs accounting for over 99.9% of the sampled disagreement weight among 122 reference agents per domain. For held-out linear and threshold variants, choices on those menus predicted average loss relative to the best feasible action with baseline mean absolute error below 0.003 in both domains. For these agents, weighting modestly reduced prediction error under shift relative to unweighted coverage, with no clear gain at baseline. Including outside-family agents favored unweighted coverage under the primary tie rule. For familiar agents at baseline, per-menu regrets predicted about as well as actions on the same tests. Observing choices reveals which tests distinguish agents even when their losses agree.

<a id="paper-21"></a>

### 21. 从公开规则与粗粒度标签重建企业气候披露评分 / Reconstructing Corporate Climate Disclosure Scores from Public Rules and Coarse Labels

> **原文**: [arXiv:2612.22546](https://arxiv.org/abs/2612.22546) · [PDF](https://arxiv.org/pdf/2612.22546) | **版本**: v1，提交于 2026-12-14 | **作者**: Lei Zhang, Di Wang, Yi Wu, Yan Zhang, Zhiqi Shen | **主题标签**: Other 其他

**中文摘要：** 碳披露项目（CDP）运营着全球最大的企业环境披露系统，其气候评分评估企业自报披露与气候管理实践，影响投资与采购决策。每个评分涉及四个层级上数百个相互依赖的准则，自动化面临两个挑战：细粒度公开评分规则仅配有粗粒度的公司级监督且无中间评分结果；评分需要从确定性规则执行到部分证据下语义判断的异构操作。本文提出PRISM-CDP，结合公开评分规则的显式执行、基于证据的区间建模与公司级校准，以在粗粒度监督下重建官方评分。该方法将规则编译为可执行图，将确定性结果表示为单点区间，用引文验证的LLM判断收窄未定分数区间，区间沿评分层级传播形成公司级过程状态，由概率校准器学习到官方分数的映射，包括已发布阈值及尚未编码的关键准则的影响。在4312家公司语料上，PRISM-CDP的序数一致性超过基于元数据、回复文本、披露覆盖率和LLM生成量表的基线，最佳变体显著优于最强基线。

**原文摘要（英文）：** Carbon Disclosure Project (CDP) operates the world's largest corporate environmental disclosure system, and its climate scores, which assess self-reported disclosures and climate management practices, inform investment and procurement decisions. Each score involves hundreds of interdependent criteria across four ordered levels. Automating this process presents two challenges: 1) fine-grained public scoring rules are paired with coarse company-level supervision, with no intermediate scoring outcomes available, and 2) scoring requires heterogeneous operations, ranging from deterministic rule execution to semantic judgments under partial evidence. We present PRISM-CDP, which combines explicit execution of public scoring rules with evidence-grounded interval modeling and company-level calibration to reconstruct official scores under coarse supervision. It compiles scoring rules into an executable graph, represents deterministic outcomes as singleton intervals, and uses quotation-validated LLM judgments to narrow unresolved score intervals. These intervals propagate through the scoring hierarchy into a company-level process state, from which a probabilistic calibrator learns the mapping to official scores, including the effects of published thresholds and essential criteria not yet encoded in the graph. On a corpus of 4,312 companies, PRISM-CDP achieves higher ordinal agreement with official scores than baselines based on metadata, response text, disclosure coverage, and an LLM-generated rubric, with its best variant significantly outperforming the strongest baselines. Further analyses demonstrate that process-aligned interval representations provide predictive information beyond disclosure coverage and remain effective with limited training labels.

<a id="paper-22"></a>

### 22. I-HWM：哈密顿世界模型的可辨识相空间 / I-HWM: Identifiable Phase Space for Hamiltonian World Models

> **原文**: [arXiv:2612.22529](https://arxiv.org/abs/2612.22529) · [PDF](https://arxiv.org/pdf/2612.22529) | **版本**: v1，提交于 2026-12-14 | **作者**: Boyao Yang, Jin Li, Sen Cui, Changshui Zhang | **主题标签**: Other 其他

**中文摘要：** 世界模型为预测与控制学习潜在坐标，而规范化哈密顿动力学需要位置与动量坐标。旋转、混合与重缩放可在保持预测不变的同时改变学习坐标系下的哈密顿算子；图表收缩与未观测动力学也可能在未改善物理向量场的情况下降低几何损失。本文提出可辨识哈密顿世界模型（I-HWM），将精确维度的相空间图表锚定于观测的构型与速度，通过正定度量定义动量，拟合单步port-Hamiltonian转移，并在训练中校准预测速度。在线性与非线性系统上的实验表明，坐标辨识后可恢复物理向量场。在DreamSAC、TD-MPC2和GIT-STORM三种架构上，I-HWM在使用原生世界模型表示的同时提升了回报或运动预测效果，涵盖潜在想象、模型预测控制与基于Transformer的视觉动力学，显示该方法可跨世界模型迁移。代码已开源。

**原文摘要（英文）：** World models learn latent coordinates for prediction and control, whereas canonical Hamiltonian dynamics require position and momentum coordinates. Rotations, mixtures, and rescalings can preserve predictions while changing the Hamiltonian operator in the learned coordinates. Chart contraction and unobserved dynamics can also lower geometric losses without improving the physical vector field. We introduce an identifiable Hamiltonian world model (I-HWM) that anchors an exact-dimensional phase chart to observed configuration and velocity. It defines momentum through a positive-definite metric, fits a one-step port-Hamiltonian transition, and calibrates predicted velocity during training. Experiments on linear and nonlinear systems recover the physical vector field after coordinate identification. Across DreamSAC, TD-MPC2, and GIT-STORM, I-HWM improves return or motion prediction while using the native world-model representations. These architectures span latent imagination, model-predictive control, and Transformer-based visual dynamics, showing that the approach transfers across world models. Our code is available at https://github.com/Stellaris167/I-HWM.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/15 17:30:04（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. BigRabbit：基于动态适度批大小的本地MoE并发服务 / BigRabbit: Concurrent Local MoE Serving with Dynamic Right-Sized Batching [arXiv:2612.22935](https://arxiv.org/abs/2612.22935)
2. 从零到进化：基于Zevo的自主模型开发与自我改进 / From Zero to Evolved: Autonomous Model Development for Self-Improvement with Zevo [arXiv:2612.22933](https://arxiv.org/abs/2612.22933)
3. DeepPCB：AI模型能否成为实用的PCB协同设计者？ / DeepPCB: Can AI Models Function as Practical PCB Co-Designers? [arXiv:2612.22897](https://arxiv.org/abs/2612.22897)
4. 可解释性（命题式与机制式）需要行为 / Interpretability (Propositional and Mechanistic) Needs Behavior [arXiv:2612.22864](https://arxiv.org/abs/2612.22864)
5. ConstructionBench：协作式视觉构建如何随规模扩展？ / ConstructionBench: How Does Collaborative Visual Construction Scale? [arXiv:2612.22831](https://arxiv.org/abs/2612.22831)
6. 面向工程系统顺序诊断的交互式仿真基准 / An Interactive Simulation Benchmark for Sequential Diagnosis of Engineered Systems [arXiv:2612.22815](https://arxiv.org/abs/2612.22815)
7. 策略振荡、自适应记忆与变邻域搜索：AI融合优化框架 / Strategic Oscillation, Adaptive Memory, and Variable Neighborhood Search: A Framework for AI-Integrated Optimization [arXiv:2612.22803](https://arxiv.org/abs/2612.22803)
8. PreferTripPlan：面向LLM的偏好感知规划基准 / PreferTripPlan: Benchmarking Preference-Aware Planning with LLMs [arXiv:2612.22794](https://arxiv.org/abs/2612.22794)
9. 将大语言模型推理作为学习规则：基于标量反馈的神经网络权重自适应 / LLM Inference as a Learning Rule: Neural Weight Adaptation from Scalar Feedback [arXiv:2612.22787](https://arxiv.org/abs/2612.22787)
10. FLEX-Edit：基于模式感知奖励优化的约束自适应分子编辑 / FLEX-Edit: Constraint-Adaptive Molecular Editing with Mode-Aware Reward Optimization [arXiv:2612.22775](https://arxiv.org/abs/2612.22775)
11. 权重空间编程需要标准库 / Weight-Space Programming Needs a Standard Library [arXiv:2612.22773](https://arxiv.org/abs/2612.22773)
12. 评估递归自我改进对智能体Token效率的作用 / Evaluating Recursive Self-Improvement for Agent Token Efficiency [arXiv:2612.22689](https://arxiv.org/abs/2612.22689)
13. 面向泄漏感知机器学习的公共电池数据细胞与测试条件文件级目录 / A file-level catalog of cells and test conditions for leakage-aware machine learning on public battery data [arXiv:2612.22685](https://arxiv.org/abs/2612.22685)
14. 面向长尾多域RLVR的资源受限采样 / Resource-Constrained Sampling for Long-Tailed Multi-Domain RLVR [arXiv:2612.22677](https://arxiv.org/abs/2612.22677)
15. RSI-Audit：评估前沿智能体审计RL环境以支持递归自我改进的能力 / RSI-Audit: Measuring Frontier Agents on Auditing RL Environments for Recursive Self-Improvement [arXiv:2612.22670](https://arxiv.org/abs/2612.22670)
16. 多智能体可微分模拟器 / Multi-Agent Differentiable Simulators [arXiv:2612.22657](https://arxiv.org/abs/2612.22657)
17. CMO-Bench：在数字营销活动全生命周期中测量AI智能体的营销判断力 / CMO-Bench: Measuring Marketing Judgment of AI Agents Across the Digital Campaign Lifecycle [arXiv:2612.22656](https://arxiv.org/abs/2612.22656)
18. 在受监管与敏感文本上对托管与本地System One模型的基准测试 / Benchmarking hosted and local System One models on regulated and sensitive text [arXiv:2612.22646](https://arxiv.org/abs/2612.22646)
19. AS1Bench：评估智能体全生命周期的System-One决策 / AS1Bench: Evaluating System-One Decisions Across the Agent Lifecycle [arXiv:2612.22634](https://arxiv.org/abs/2612.22634)
20. RuleReveal：面向部署感知的决策智能体诊断基准 / RuleReveal: Deployment-Aware Diagnostic Benchmarks for Decision Agents [arXiv:2612.22586](https://arxiv.org/abs/2612.22586)
21. 从公开规则与粗粒度标签重建企业气候披露评分 / Reconstructing Corporate Climate Disclosure Scores from Public Rules and Coarse Labels [arXiv:2612.22546](https://arxiv.org/abs/2612.22546)
22. I-HWM：哈密顿世界模型的可辨识相空间 / I-HWM: Identifiable Phase Space for Hamiltonian World Models [arXiv:2612.22529](https://arxiv.org/abs/2612.22529)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
