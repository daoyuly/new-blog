---
title: "23 篇 Agent 相关候选论文速览（2026-11-30）"
description: "2026-11-30 从 arXiv cs.AI 当日列表初筛 23 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-11-30 17:30:00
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

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 23 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（16 篇，标签可重叠）、Memory 记忆系统（2 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [MultiVerse：面向工具套件下真实世界任务委托的可信工具使用基准](#paper-1) — Tool Use 工具使用、Evaluation 评估基准、Engineering 工程架构
2. [想象中的扎根：不确定动态环境中信念引导的具身任务规划](#paper-2) — Planning 规划推理
3. [面向ICU监测的主动式纵向临床智能体](#paper-3) — Other 其他
4. [ADEPT：通过动作聚焦的步级监督实现专家引导的视觉游戏智能体策略学习](#paper-4) — Other 其他
5. [面向人类对齐LLM评判的解释引导蒸馏](#paper-5) — Other 其他
6. [CoT-Factory：合成智能体轨迹中缺失的推理](#paper-6) — Other 其他
7. [ProCAP：分解长视野智能体强化学习的信用分配](#paper-7) — Other 其他
8. [无组合的重组：元学习神经网络在组合性上的系统性局限](#paper-8) — Other 其他
9. [结构化Token统计Transformer：基于更紧编码率界的线性时间注意力](#paper-9) — Other 其他
10. [AutoAlphaBench：智能体能否发现能经受未来检验的Alpha](#paper-10) — Other 其他
11. [像数学家一样思考：反例引导的双向推理用于数学发现](#paper-11) — Other 其他
12. [面向未来智能体决策的情境记忆：角色、价值与反馈](#paper-12) — Memory 记忆系统
13. [DMTP：基于MTP为块起草提供更优首token](#paper-13) — Other 其他
14. [ChemTriage：用大语言模型对化学合成方案进行执行前可行性与安全审查](#paper-14) — Safety 安全对齐
15. [大语言模型回复中个性化的价值](#paper-15) — Other 其他
16. [已修复还是仅隐藏？AI安全惩罚如何选择出隐蔽的不当行为](#paper-16) — Safety 安全对齐
17. [CoptV2X：面向V2X感知模型压缩与后端调度的耦合感知双层优化](#paper-17) — Other 其他
18. [CytoCoScientist：面向自主生物研究的任务内递归自我改进](#paper-18) — Evolution 自我进化
19. [基于Scopus的语义网技术用于交通脱碳的范围综述](#paper-19) — Other 其他
20. [MemTab：基于位置空间组合优化的高效记忆分块与索引方法](#paper-20) — Memory 记忆系统
21. [并行-并行推测解码](#paper-21) — Other 其他
22. [面向最优联盟结构生成的子空间聚焦搜索](#paper-22) — Other 其他
23. [不建模价格而建模投资者：基于智能体角色学习与在线策略蒸馏的价格预测](#paper-23) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 16 |
| Memory 记忆系统 | 2 |
| Safety 安全对齐 | 2 |
| Tool Use 工具使用 | 1 |
| Evaluation 评估基准 | 1 |
| Engineering 工程架构 | 1 |
| Planning 规划推理 | 1 |
| Evolution 自我进化 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 4 |
| 科学研究 | 2 |
| 信息检索与问答 | 2 |
| 机器人与物理世界 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. MultiVerse：面向工具套件下真实世界任务委托的可信工具使用基准 / MultiVerse: A Trustworthy Tool-Use Benchmark for Real-World Task Delegation under Harnesses

> **原文**: [arXiv:2611.37957](https://arxiv.org/abs/2611.37957) · [PDF](https://arxiv.org/pdf/2611.37957) | **版本**: v1，提交于 2026-11-27 | **作者**: Sohee Yang, Selcuk Gun, Nora Kassner, Rafael Mosquera-Gómez, Minsuk Chang, Yennie Jun, Yuan Shangguan, Julie Liu, Idan Heimlich Shtacher, Michele Bevilacqua, Yang Song, Abhijit Rao, Sun Jae Lee, Eric Zhu, Chenmei Li, Palak Jain, Abhirut Gupta, Jifan Zhu, Shashi Narayan, Stephan Lee, Prateek Kolhar, Anirudha Rayasam, Xiaowei Li, Kurt Bollacker, Peter Mattson, Mor Geva, Max Bartolo, Sebastian Riedel | **主题标签**: Tool Use 工具使用、Evaluation 评估基准、Engineering 工程架构

**中文摘要：** 随着智能体能力提升，用户委托的任务涉及跨多个服务的连续工具调用，且请求常不完整或受约束，需智能体澄清或遵循改变其常规工具使用方式的指令；用户还常通过Hermes、OpenClaw等端用户套件发出请求，改变模型行为。本文提出MultiVerse，在自包含沙箱中模拟35个真实服务、809个工具的跨服务委托基准，任务包含行为指令和多轮设定，测试智能体是否向保守的用户模拟器索取缺失信息。在裸套件（简单循环）与四种端用户套件下比较9个专有模型和3个开源权重模型，最强模型-套件组合平均成功率达70.0%，开源权重模型为52.4%。多轮设定中29.5%的尝试在未咨询用户所需信息的情况下结束。没有任何套件始终最优，端用户套件平均与裸套件表现几乎相同，尽管特定组合差异显著。

**原文摘要（英文）：** As agents improve, users delegate increasingly complex tasks involving sequences of tool calls across multiple services. These requests are often incomplete or constrained, requiring agents to ask for clarification or follow instructions that change how they ordinarily use tools and communicate. Moreover, users often make requests through end-user harnesses, such as Hermes and OpenClaw, which change how models act. Therefore, a tool-use benchmark for such tasks must use realistic service interfaces, support multi-turn user interaction, assess instruction-based behavioral steering, and compare models across harnesses. Trustworthy evaluation also requires distinguishing agent failures from errors introduced by the infrastructure, harness integrations, user simulators, or verifiers. We present MultiVerse, a benchmark for cross-service delegation that simulates 35 real-world services with 809 tools in a self-contained sandbox. Its tasks include behavioral instructions and multi-turn settings that test whether agents seek missing information from a reticent user simulator. We compare nine proprietary and three open-weight models on the same tasks under one bare harness (a simple loop) and four end-user harnesses. The strongest model-harness pair achieves a mean success rate of 70.0%, compared with 52.4% with an open-weight model. Instruction-following weaknesses differ across constraints and models. Agents struggle to obtain user-held information: in the multi-turn setting, 29.5% of attempts end without the agent consulting the user for information needed to solve the task. No harness is consistently best. On average, end-user harnesses perform nearly identically to the bare harness, despite large gains and losses for particular model-harness-setting combinations. MultiVerse enables the community to reliably test agent improvements in the various aspects that matter in real-world tool use.

<a id="paper-2"></a>

### 2. 想象中的扎根：不确定动态环境中信念引导的具身任务规划 / Grounded in Imagination: Belief-Guided Embodied Task Planning in Uncertain, Dynamic Environments

> **原文**: [arXiv:2611.37955](https://arxiv.org/abs/2611.37955) · [PDF](https://arxiv.org/pdf/2611.37955) | **版本**: v1，提交于 2026-11-27 | **作者**: Anqi Li, Yijia Weng, Yang You, Yining Hong, Leonidas Guibas | **主题标签**: Planning 规划推理 | **场景标签**: 决策支持、机器人与物理世界

**中文摘要：** 家庭机器人面临异质不确定性：物体位置未知、摆放偏好未说明、室友可能以不明习惯移动物品，这要求规划不仅基于观察状态，还基于对任务相关未知因素的信念。本文提出BeliefAct，一个基于LLM的规划框架，将任务相关信念表示为带概率加权答案的自由形式问题，超越固定集合；并为每个假设配对可判定该假设的测试动作及预期结果，通过比较预测与后续观察更新假设权重。在基于BEHAVIOR-1K���含八个家庭任务族的DUET-Bench上，BeliefAct取得最高总体成功率86.7%，最少轮数61.4（基线为65.3-71.7），最低交互成本169.7米；在60轮预算下完成75.0%的回合（四个基线为65.0-67.5%）。定性分析发现轮数节省出现在机器人首次观察到外部变化之后，凸显证据驱动信念修正的作用。该方法还迁移到双智能体Communicative Watch-and-Help，保持100%完成率且步数最少、移动距离最短。

**原文摘要（英文）：** A robot in a household faces heterogeneous uncertainty: unknown object locations, unstated arrangement preferences, and a housemate who might move things by unclear habits. Such settings require planning that is grounded in imagination: driven not only by the observed state, but also by beliefs about task-relevant unknowns. This leads to two challenges: identifying and representing the task-relevant unknowns among the unbounded possibilities of an open world and revising them from new observations. To address these challenges, we propose BeliefAct, an LLM-based planning framework that identifies and represents task-relevant beliefs as free-form questions with probability-weighted answers, a representation that generalizes beyond a fixed set. To facilitate belief updates, it pairs each hypothesis with a test action that would settle it and the outcome expected if it holds, and updates hypothesis weights by comparing these predictions against subsequent observations. To systematically test planning under heterogeneous uncertainty, we introduce DUET-Bench, a benchmark built on BEHAVIOR-1K with eight household task families, where the initial configuration, the goal interpretation, or an external process is uncertain. On DUET-Bench, BeliefAct achieves the highest overall success rate of 86.7%, the fewest rounds at 61.4 versus 65.3-71.7 for baselines, and the lowest interaction cost of 169.7 m. Under a tighter 60-round budget, it completes 75.0% of episodes versus 65.0-67.5% for all four baselines. Qualitative analysis finds that on dynamic tasks, round savings emerge after the robot first observes an external change, highlighting the role of evidence-driven belief revision. It also transfers to two-agent Communicative Watch-and-Help, maintaining 100% completion with the fewest steps and shortest travel distance.

<a id="paper-3"></a>

### 3. 面向ICU监测的主动式纵向临床智能体 / A Proactive Longitudinal Clinical Agent for ICU Monitoring

> **原文**: [arXiv:2611.37906](https://arxiv.org/abs/2611.37906) · [PDF](https://arxiv.org/pdf/2611.37906) | **版本**: v1，提交于 2026-11-27 | **作者**: Qian Yang, Pengcheng Qiu, Qiaoyu Zheng, Kai Wang, Shanhua Tang, Yue Qiu, Weidi Xie, Ya Zhang, Chaoyi Wu | **主题标签**: Other 其他

**中文摘要：** ICU监测需持续整合不断演化的患者记录，而传统报警系统缺乏全面的上下文解释和患者特定适应性，产生冗余警报并加重临床医生负担。本文开发了ICUGuardian，一个基于大语言模型的纵向临床智能体助手，采用多智能体架构与按时间顺序的临床记忆，协调ICU专用工具并参考临床指南，支持主动监测和与临床医生的自由文本交互。在基于MIMIC-IV、eICU-CRD和NWICU的317.5患者日（7742个逐小时决策点）时间门控回放评估中，ICUGuardian在干预预测和恶化检测上取得最高F1。与配备基本记忆的GPT-5.5单智能体基线相比，基于Qwen3.5的ICUGuardian将干预召回率从54.1%提升至78.7%，警报减少43.9%，问答硬失败率从16.9%降至7.6%。盲法人工评审中，ICU医生判定82.6%的警报时机恰当（通常早于治疗数小时），交互使用中93.7%的回答可用、97.6%无安全顾虑。

**原文摘要（英文）：** Intensive care unit (ICU) monitoring requires continuous integration of evolving patient records, yet conventional alarm systems lack comprehensive contextual explanations and patient-specific adaptability, generating redundant alerts and still burdening clinicians with repeated review. We developed ICUGuardian, a longitudinal clinical agentic assistant powered by large-language models. It is a multi-agent system with chronological clinical memory that coordinates ICU-specific tools and draws on clinical guidelines to support proactive monitoring and free-text interaction with clinicians. In time-gated replay evaluation with 317.5 patient-days (7,742 hourly decision points) from MIMIC-IV, eICU-CRD and NWICU, ICUGuardian achieved the highest F1 for intervention anticipation and deterioration detection among rule-based, machine-learning and five single-agent LLM baselines. Compared with the GPT-5.5 single-agent baseline with basic memory support, Qwen3.5-based ICUGuardian increased intervention recall from 54.1% to 78.7% with 43.9% fewer alerts and reduced question-answering hard failures from 16.9% to 7.6%, alongside consistent improvements over the same-backbone Qwen3.5 baseline. In source-blinded manual review, ICU physicians judged 82.6% of alert times appropriate, typically hours before treatment, and in interactive use rated 93.7% of answers usable and 97.6% free of safety concerns. These results support language-model agents with persistent memory as clinician-supervised assistants for ICU monitoring.

<a id="paper-4"></a>

### 4. ADEPT：通过动作聚焦的步级监督实现专家引导的视觉游戏智能体策略学习 / ADEPT: Expert-Guided Policy Learning for Visual Game Agents via Action-Focused Step-Level Supervision

> **原文**: [arXiv:2611.37849](https://arxiv.org/abs/2611.37849) · [PDF](https://arxiv.org/pdf/2611.37849) | **版本**: v1，提交于 2026-11-27 | **作者**: Zhuotong Zhou, Qian Zeng, Zijun Liu, Wentao Liu, Biao Yuan, Siyu Song, Jingying Zhou, Youjia Li, Xiaokun Wang, Min Ji, Ji Wan | **主题标签**: Other 其他

**中文摘要：** 训练将多模态观察直接映射到原生键鼠动作的视觉游戏智能体具有挑战性：离线模仿存在数据收集成本高、动作监督稀释和对未见状态泛化差的问题，而在线强化学习在长视野上受困于稀疏终局奖励。本文提出Apprentice三阶段框架，训练跨多种游戏的统一视觉游戏智能体，利用训练期间读取游戏内部状态的轻量程序化专家作为离线演示者和在线步级评判者。首先，程序化专家合成高成功率的已验证游戏轨迹，离线标注步级理由与目标；其次，动作聚焦监督微调对智能体冷启动，同时对抗冗长理由和重复等待步骤造成的监督稀释，且不增加推理延迟；第三，专家引导在线策略学习通过关键性自适应在线模仿和专家奖励策略优化，提供密集步级监督以泛化到未见状态。在九款游戏45个任务上，所训练智能体成功率超过最强VLM基线39.7%，进度率高38.6%，任务覆盖率高40.0%。

**原文摘要（英文）：** Training visual game agents that map multimodal observations directly to native keyboard-and-mouse actions is challenging: offline imitation suffers from costly data collection, diluted action supervision, and poor generalization to unseen states, whereas online reinforcement learning struggles with sparse terminal rewards over long horizons. We propose Apprentice, a three-stage framework that trains a unified visual game agent across diverse games, leveraging lightweight programmatic experts that read internal game states during training as both offline demonstrators and online step-level judges. First, programmatic experts synthesize verified gameplay trajectories at high success rates, which are annotated offline with step-level rationales and goals. Second, Action-Focused Supervised Fine-Tuning cold-starts the agent while counteracting supervision dilution from verbose rationales and repetitive waiting steps without extra inference latency. Third, Expert-Guided On-Policy Learning updates the agent over truncated rollouts via criticality-adaptive on-policy imitation and expert-rewarded policy optimization, providing dense step-level supervision to generalize to unseen states. Across 45 tasks from nine games, our trained agent outperforms the strongest VLM baseline by 39.7% in success rate, 38.6% in progress rate, and 40.0% in task coverage.

<a id="paper-5"></a>

### 5. 面向人类对齐LLM评判的解释引导蒸馏 / Explanation-Guided Distillation for Human-Aligned LLM-Judges

> **原文**: [arXiv:2611.37828](https://arxiv.org/abs/2611.37828) · [PDF](https://arxiv.org/pdf/2611.37828) | **版本**: v1，提交于 2026-11-27 | **作者**: Pouya M. Ghari, Heinrich Peters, Jialu Wang, Navid Hashemi, Alireza Hashemi, Asad A. Butt, Joseph Hoover, Morteza Dehghani, James R. Rae | **主题标签**: Other 其他

**中文摘要：** 大语言模型日益被用作模拟人类判断的自动评估器，但可靠匹配人类评分仍是挑战：提示式LLM评判者往往缺乏任务特定监督，而专用奖励模型易过拟合。本文提出Exp-Eval框架，将强LLM评判者的结构化、准则级解释蒸馏到基于任务特定监督数据训练的轻量模型中，结合两者优势。系统将评估分解为预测人类评分的评分模块和生成结构化证据支持预测的解释模块。为提升解释的有用性，Exp-Eval引入基于RLHF的解释模块训练流程，先在教师生成的解释上微调，再以评分模块提供的奖励信号经RLHF精化。为提高分布偏移下的鲁棒性，提出在线主动集成策略，在标签查询预算下动态结合评分模块分数与教师评分，并具可证明的次线性遗憾保证。跨多领域实验表明，Exp-Eval在保持效率的同时提升了与人类判断的相关性，超越强LLM-as-a-judge基线。

**原文摘要（英文）：** Large language models (LLMs) are increasingly used as automated evaluators designed to emulate human judgment, yet reliably matching human ratings remains a challenge. Prompted LLM judges often lack task-specific supervision, while specialized reward models are prone to overfitting. We propose Exp-Eval, a framework that combines the strengths of both approaches by distilling structured, criterion-level explanations from a strong LLM judge into lightweight models trained on task-specific supervised data. The system decomposes evaluation into two components: a rating module that predicts human scores and an explainer module that generates structured evidence to support those predictions. To promote the usefulness of the explanations and encourage exploration of the explanation space, Exp-Eval introduces an RLHF-based training procedure for the explainer module. The explainer is first fine-tuned on teacher-generated explanations and then refined via RLHF, using a reward signal provided by the rating module, which is constructed based on observed ratings in the supervised data. To improve robustness under distribution shift, we introduce an online active ensembling strategy that dynamically combines the rating module's scores with the teacher's ratings under a label query-budget, with provable sublinear regret guarantees. Experiments across diverse domains show that Exp-Eval improves correlation with human judgments over strong LLM-as-a-judge baselines while maintaining efficiency. These results demonstrate that Exp-Eval offers a flexible, efficient, and human-aligned solution for scalable system evaluation.

<a id="paper-6"></a>

### 6. CoT-Factory：合成智能体轨迹中缺失的推理 / CoT-Factory: Synthesizing the Missing Reasoning in Agent Trajectories

> **原文**: [arXiv:2611.37703](https://arxiv.org/abs/2611.37703) · [PDF](https://arxiv.org/pdf/2611.37703) | **版本**: v1，提交于 2026-11-27 | **作者**: Tianrui Zhu, Yong Liu, Ximan Liu, Sule Bai, Shi-Yu Tian, Yuji Wang, Jingqi Tian, Yipeng Sun, Gu Simiu, Yansong Tang | **主题标签**: Other 其他

**中文摘要：** 长视野智能体的进步依赖可扩展的高质量交互轨迹，但专有模型生成的轨迹通常缺乏可访问的内部推理，人类交互记录也缺少显式思维链（CoT），限制了现有数据在智能体训练和迭代改进中的复用。为释放这一未被充分利用的监督，本文提出CoT-Factory框架，训练专门的CoT合成模型，从记录的历史和目标动作重构推理，无需重建或重放交互环境。具体而言，改造Tree-SFT以减少冗余历史计算并支持合成模型的可扩展训练；在采样阶段引入新的结构化质量控制方案提升推理质量，并以动作条件引导提升动作兼容性。在Terminal-Bench 2.1上，该方法将Qwen3.5-4B提升至平均成功率26.96%，接近使用原始CoT的理想上界28.46%。在多个智能体基准上，该方法一致优于对比的CoT合成方法。

**原文摘要（英文）：** Progress in long-horizon agents depends on scalable, high-quality interaction trajectories. However, trajectories generated by proprietary models typically lack accessible internal reasoning, while human interaction traces lack explicit chain-of-thought (CoT), limiting the reuse of existing data for agent training and iterative improvement. To unlock this underutilized supervision, we introduce CoT-Factory, a framework for training specialized CoT synthesis models that reconstruct reasoning from recorded histories and target actions without rebuilding or replaying interaction environments. Specifically, we adapt Tree-SFT to reduce redundant history computation and enable scalable training of synthesis models. Turning to the sampling stage, we introduce a new structured quality control scheme to improve reasoning quality, alongside action-conditioned guidance to improve action compatibility. On Terminal-Bench 2.1, our method improves Qwen3.5-4B to an average success rate of 26.96%, approaching the ideal upper bound of 28.46% achieved with original CoT. Across multiple agent benchmarks, our method consistently outperforms the compared CoT synthesis methods. These results demonstrate that CoT-Factory converts existing action trajectories into effective reasoning supervision, advancing inverse CoT synthesis for long-horizon agent training.

<a id="paper-7"></a>

### 7. ProCAP：分解长视野智能体强化学习的信用分配 / ProCAP: Decomposing Credit Assignment for Long-Horizon Agentic Reinforcement Learning

> **原文**: [arXiv:2611.37624](https://arxiv.org/abs/2611.37624) · [PDF](https://arxiv.org/pdf/2611.37624) | **版本**: v1，提交于 2026-11-27 | **作者**: Weihong Zhong, Xuan Luo, Mao Zheng, Mingyang Song, Xiaocheng Feng, Bing Qin | **主题标签**: Other 其他

**中文摘要：** 长视野语言模型智能体须将数十个局部决策协调为一个延迟结果。主流方法GRPO虽避免学习型评论家，但将单一回合级优势均匀广播到每一轮，掩盖了哪些动作有益或有害。现有回合级过程奖励提供更细监督，但将每轮简化为单一分数或标签模糊了一个根本区别：一个动作可能在推进子目标的同时违反核心任务要求。本文提出ProCAP过程奖励框架，将回合级信用分配分解为多维行为评估和基于规则的原则化归因。借鉴人类工作绩效的多维模型，ProCAP将对任务约束的遵从性、对可用信息的适应性、超越当前状态的进展作为独立的非互斥维度评估，结合冻结LLM评判者赋予回合级分类标签与执行错误和重复失败的程序化检查，通过显式归因层聚合为有界回合信用，并在遵从性或执行失败时直接封顶信用，与GRPO的结果优势结合。在AppWorld、ClawGym和PinchBench的4B和9B规模上，ProCAP分别较GRPO提升4.1和9.9分，较最强过程奖励基线提升5.9和5.4分。

**原文摘要（英文）：** Long-horizon language-model agents must coordinate dozens of local decisions toward a single delayed outcome. While the recent de facto method, Group Relative Policy Optimization (GRPO), avoids a learned critic, it broadcasts one episode-level advantage uniformly across every turn, obscuring which actions helped or harmed the trajectory. Existing turn-level process rewards offer finer supervision, yet reducing each turn to a single score or label blurs a fundamental distinction: an action can advance a subgoal while simultaneously violating core task requirements. To resolve this tension, we introduce ProCAP, a process reward framework that decomposes turn-level credit assignment into multidimensional behavioral assessment and principled, rule-based attribution. Drawing on multidimensional models of human work performance, ProCAP evaluates Compliance with task constraints, Adaptation to available information, and Progress beyond the current state as separate, non-exclusive dimensions. To operationalize these dimensions, ProCAP pairs a frozen LLM judge that assigns categorical turn-level labels from the task and preceding interaction with programmatic checks for execution errors and repeated failures. An explicit attribution layer aggregates these signals into bounded turn credits, directly capping credit whenever Compliance or execution fails, and combines them with GRPO's outcome advantages. Across AppWorld, ClawGym, and PinchBench at 4B and 9B scales, ProCAP yields consistent gains, outperforming GRPO by 4.1 and 9.9 points and the strongest process-reward baseline by 5.9 and 5.4 points in overall average score, respectively.

<a id="paper-8"></a>

### 8. 无组合的重组：元学习神经网络在组合性上的系统性局限 / Recombination without composition leads to systematic limits of meta-learned neural networks for compositionality

> **原文**: [arXiv:2611.37618](https://arxiv.org/abs/2611.37618) · [PDF](https://arxiv.org/pdf/2611.37618) | **版本**: v1，提交于 2026-11-27 | **作者**: Hannah Willkomm, Tim Woydt, Antonia Wüst, Moritz Willig, Kristian Kersting, Constantin A. Rothkopf | **主题标签**: Other 其他

**中文摘要：** Fodor和Pylyshyn认为缺乏符号机制的联结主义网络无法支持系统思维所需的结构敏感操作。组合性元学习（MLC）曾被视为统计学习足以胜任的证据，该前提还被推广到人类认知和视觉推理。本文提出组合能力的证据层级——从基准准确率、行为测试到语法级分析——并评估MLC训练的Transformer和LSTM模型。高基准准确率主要依赖将新符号指派给元训练中已证实的结构。系统性测试发现范围内失败：准确率随序列和参数长度下降，Transformer能正确回答双规则链的两部分却在其组合上失败；在相同演示频率下，已证实规则组件的新颖配对成功，而单一属性变化却失败。因此其成功反映的是重组而非规则抽象，MLC训练并不能保证系统性，Fodor和Pylyshyn的挑战仍然悬而未决。

**原文摘要（英文）：** Fodor and Pylyshyn argued that connectionist networks, lacking symbolic machinery, cannot support the structure-sensitive operations that systematic thought requires. Meta-learning for compositionality (MLC) has been offered as evidence that statistical learning alone suffices, a premise that has since been extended to human cognition and visual reasoning. We introduce a hierarchy of evidence for compositional competence, from benchmark accuracy through behavioural tests to grammar- level analysis, and evaluate MLC-trained Transformer and LSTM models. High benchmark accuracy mostly requires assigning new symbols to structures attested in meta-training. Systematic tests reveal within-range failures: accuracy declines with sequence and argument length, and the Transformer answers both parts of a two-rule chain correctly yet fails at their composition, while novel pairings of attested rule components succeed where single property changes fail at matched demonstration frequency. Success thus reflects recombination, not rule abstraction. MLC as trained provides no guarantee of systematicity, leaving Fodor and Pylyshyn's challenge open.

<a id="paper-9"></a>

### 9. 结构化Token统计Transformer：基于更紧编码率界的线性时间注意力 / Structured Token Statistics Transformer: Linear-Time Attention via Tighter Coding-Rate Bounds

> **原文**: [arXiv:2611.37614](https://arxiv.org/abs/2611.37614) · [PDF](https://arxiv.org/pdf/2611.37614) | **版本**: v1，提交于 2026-11-27 | **作者**: Menghui Zhou, Po Yang | **主题标签**: Other 其他

**中文摘要：** ToST通过坐标二阶矩概括投影token实现线性时间注意力，但省略了跨坐标矩，其编码率上界仅在投影组矩为对角时才紧。本文提出SToST，在小特征坐标组内保留联合矩，利用Hadamard-Fischer不等式得到不劣于ToST对角代理的编码率上界。梯度推导出STSA，用小型正定线性求解替代标量门控。当组大小与序列长度和头宽度无关时有界时，保持O(np)时间和O(p)存储。实验中CIFAR-10准确率从86.42%升至86.81%，WikiText-2测试困惑度从326.09降至318.91，但训练时间增加。

**原文摘要（英文）：** Token Statistics Transformer (ToST) obtains linear-time attention by summarizing projected tokens through coordinatewise second moments. This efficient statistic omits cross-coordinate moments: for fixed projections and memberships, different joint second-order structures can produce the same diagonal filter. Its coding-rate upper bound is tight only when the projected group moments are diagonal, a condition that a shared learned basis need not satisfy for each input. We introduce Structured Token Statistics Transformer (SToST), which retains joint moments within small feature-coordinate groups. Applying the Hadamard--Fischer inequality yields a coding-rate upper bound that is no looser than ToST's diagonal surrogate under matched projections and memberships, and strictly tighter when a retained within-group off-diagonal moment is nonzero. A gradient step produces Structured Token Statistics Attention (STSA), replacing scalar coordinate gates with small positive definite linear solves. Singleton groups recover the theoretical ToST operator. Group sizes may differ; when their maximum size is bounded independently of sequence length and head width, the statistical core retains ToST's $O(np)$ time and $O(p)$ statistics storage, with additional constant overhead. In single-run size-two-group pilots, SToST improves CIFAR-10 accuracy from 86.42% to 86.81% and reduces WikiText-2 test perplexity from 326.09 to 318.91, with higher measured training time in both settings. The resulting architecture preserves selected cross-coordinate statistics without introducing token-pair attention.

<a id="paper-10"></a>

### 10. AutoAlphaBench：智能体能否发现能经受未来检验的Alpha / AutoAlphaBench: Can an Agent Find Alpha that Survives the Future?

> **原文**: [arXiv:2611.37610](https://arxiv.org/abs/2611.37610) · [PDF](https://arxiv.org/pdf/2611.37610) | **版本**: v1，提交于 2026-11-27 | **作者**: Kangcheng Deng, Qixuan Yang, Hui Cai, Jiacheng Lu, Xianwei Li, Rui Sun, Beidi Luan, Jing Li, Zuo Bai | **主题标签**: Other 其他

**中文摘要：** 本文提出面向量化因子发现自主研究的基准AutoAlphaBench，包含Easy（研究给定假设）及Undirected、Directed、Sequential（智能体以不同信息自行选择假设）四种任务。在35批次、九种模型配置和3495条任务记录上，轨迹揭示了研究分配上的显著差距：Opus 5.5反复探索低产出假设，而Step 5 Preview和DeepSeek V4.1 Flash更频繁地探索高产研究方向。结果提示，评估智能体时除考察其执行单个研究的能力外，还应评估其在假设间分配研究的能力。

**原文摘要（英文）：** Large language model agents can increasingly carry out multi-step research workflows, raising two questions for autonomous research: which problems are worth investigating given a research objective, and how well can agents investigate them? Yet existing evaluations offer limited evidence on how much of an agent's performance reflects its choice of research problem and how much reflects its ability to execute an investigation. We introduce AutoAlphaBench, a benchmark for autonomous research in quantitative factor discovery. In Easy, agents investigate a supplied hypothesis. In Undirected, Directed, and Sequential, agents choose their own hypotheses with different information available at selection. Across 35 batches, nine model configurations, and 3,495 task records, trajectories reveal a striking gap in research allocation: Opus 5.5 repeatedly explores low-yield hypotheses, while Step 5 Preview and DeepSeek V4.1 Flash explore productive research directions more frequently. These findings motivate evaluating how agents allocate investigations across hypotheses alongside how well they execute each investigation.

<a id="paper-11"></a>

### 11. 像数学家一样思考：反例引导的双向推理用于数学发现 / Thinking Like a Mathematician: Counterexample-Guided Bidirectional Reasoning for Mathematical Discovery

> **原文**: [arXiv:2611.37608](https://arxiv.org/abs/2611.37608) · [PDF](https://arxiv.org/pdf/2611.37608) | **版本**: v1，提交于 2026-11-27 | **作者**: Weitao Huang, Renzhen Wang, Yichen Wu, Deyu Meng | **主题标签**: Other 其他 | **场景标签**: 科学研究

**中文摘要：** AI融入数学研究的一个未解风险是追求过强或过弱的中间目标。数学家通过从假设正向、从目标反向推理，用反例检验并提出主张，在路径失败时修正目标。本文的智能体工作流并发运行三种模式，并基于独立检验的发现修正中间目标。它回答了Yukic问题，证明了Le Gall圆堆积猜想及Grad猜想的无场环面体积正测度性，并在九个已解决的Erdős问题上给出替代证明、扩展与猜想。记录目标变化原因及其依据，使自动化研究成为数学家可审查、理解和借鉴的推理，为开放式自动数学发现的评估提供范式。

**原文摘要（英文）：** As AI integrates into mathematical research, a major unresolved risk is the pursuit of intermediate goals that are either stronger than required by the theorem or too weak to support its conclusion. Mathematicians handle such impasses by reasoning forward from hypotheses and backward from the goal, testing proposed claims against counterexamples, and revising the goal when a route fails. Our agent workflow mirrors this practice, running the three modes concurrently and revising intermediate goals from independently checked findings. It answers Yukic's question with a sharp almost-sure transport law on the square, proves Le Gall's circle-packing conjecture, and proves positive measure for the volumes of field-free tori near axisymmetric vessels, as Grad conjectured. On nine previously solved Erd$ő$s problems it develops alternative proofs, extensions and conjectures, plus a half-density theorem for a Problem 5 variant. Recording why each goal changed, and what it rests on, turns automated research into reasoning that mathematicians can examine, understand and build on. This study is hopeful to provide a general paradigm for building mathematical research agents inspired by how mathematicians think and reason, and shed light on how to evaluate open-ended automated mathematical discovery beyond merely checking final-theorem correctness.

<a id="paper-12"></a>

### 12. 面向未来智能体决策的情境记忆：角色、价值与反馈 / Situated Memory for Future Agent Decisions: Roles, Value, and Feedback

> **原文**: [arXiv:2611.37601](https://arxiv.org/abs/2611.37601) · [PDF](https://arxiv.org/pdf/2611.37601) | **版本**: v1，提交于 2026-11-27 | **作者**: Zhibao Chen, Qian Cheng | **主题标签**: Memory 记忆系统 | **场景标签**: 决策支持

**中文摘要：** 个人智能体在知晓下一任务前必须决定记住什么；同一陈述是批准还是建议取决于谁有行动权限。情境记忆模型中，写者按期望未来损失比较可行存储，并用观察到的行动结果修正保留策略。在固定字节预算的配对模拟中，权限或错误成本的变化会逆转部分保留选择；一次模拟中验证使结果可比但成本超过其节省。在MemoryArena旅行子集的直接JOIN重放中，工作流结构估计器的案例级槽位得分均值为73.89%，滚动近期性为42.84%。重放使用家族级交叉验证、完整离线需求标签和已完成回合的参考计划；加入前一请求线索会降低增益。跨领域迁移仍是开放问题。

**原文摘要（英文）：** A personal agent must decide what to remember before it knows its next task. The same statement can be approval or advice, depending on who has authority to act. In the situated memory model, the writer compares feasible stores by expected future loss and uses observed action outcomes to revise retention. In paired simulations with a fixed byte budget, changes in authority or error costs reversed some retention choices. In one simulation, verification made outcomes comparable but cost more than it saved. In an exploratory direct-JOIN replay on a MemoryArena travel subset, the mean case-level slot score was 73.89% for the workflow-structure estimator and 42.84% for rolling recency. The replay used family-level cross-validation, complete offline demand labels, and reference plans from completed rounds. Adding cues from the preceding request reduced the gain. Cross-domain transfer remains open.

<a id="paper-13"></a>

### 13. DMTP：基于MTP为块起草提供更优首token / DMTP: A Better First Token for Block Drafting via MTP

> **原文**: [arXiv:2611.37561](https://arxiv.org/abs/2611.37561) · [PDF](https://arxiv.org/pdf/2611.37561) | **版本**: v1，提交于 2026-11-27 | **作者**: Yuhao Shen, Jianuo Huang, Yi Zhang, Yang Xu, Hao Yu, Xin Wang, Yucheng Li, Huiqiang Jiang, Xi Lin, Di Liu, Jun Zhang, Tianyu Liu, Bo Zheng, Dayiheng Liu, Jianwei Zhang, Cong Wang | **主题标签**: Other 其他

**中文摘要：** 投机解码通过并行验证轻量草稿加速大模型推理。DFlash等并行块起草器一次生成多个候选，但严格从左到右验证会在首候选被拒时丢弃整块；原生多token预测（MTP）模块首token准确率高且分布外泛化好，但多步扩展时存在串行延迟。本文提出DMTP：原生MTP提出首token并通过该token嵌入上的轻量残差注入隐藏状态，随后DFlash并行生成剩余续写。在Qwen3.6-27B等模型的短长上下文基准上，DMTP一致优于DFlash和DFlash2，在几乎所有工作负载上超过原生MTP；长上下文接受长度较DFlash2最多提升35.64%，吞吐量较DFlash提升17.10%-23.75%。

**原文摘要（英文）：** Speculative decoding accelerates Large Language Model (LLM) inference by verifying lightweight draft proposals in parallel. Parallel block drafters such as DFlash generate multiple candidates in a single pass, yet strict left-to-right verification discards the entire block whenever the first candidate is rejected. Conversely, native Multi-Token Prediction (MTP) modules trained alongside the target model offer strong first-token accuracy and out-of-distribution generalization, but incur serial latency when extended across multiple steps. To address these limitations, we introduce \textbf{DMTP}, a cooperative speculative decoding framework where native MTP initiates each block and DFlash generates the remaining continuation in parallel. Specifically, MTP proposes the first token and injects its hidden state into DFlash via a lightweight residual on that token's embedding to leverage extra predictive information from MTP. Conditioning parallel drafting on a concrete first token both inherits MTP's first-token accuracy and shifts the remaining block one step forward, making subsequent tokens easier to predict. Across short- and long-context benchmarks on Qwen3.6-27B, Qwen3.6-35B-A3B, and Qwen3.8-Next-120B, DMTP consistently outperforms DFlash and DFlash2 while surpassing Native MTP on nearly all workloads. It improves accepted length by up to 35.64\% over DFlash2 on long-context workloads and boosts workload-serving throughput over DFlash by 17.10\%--23.75\%. Moreover, DMTP is orthogonal to existing MTP and DFlash optimizations, with further gains from checkpoint adaptation and joint fine-tuning.

<a id="paper-14"></a>

### 14. ChemTriage：用大语言模型对化学合成方案进行执行前可行性与安全审查 / ChemTriage: Pre-Execution Feasibility and Safety Review of Chemical Synthesis Plans with Large Language Models

> **原文**: [arXiv:2611.37553](https://arxiv.org/abs/2611.37553) · [PDF](https://arxiv.org/pdf/2611.37553) | **版本**: v1，提交于 2026-11-27 | **作者**: Zongmin Zhang, Kexiang Hao, Xinyi Liu, Lixue Cheng | **主题标签**: Safety 安全对齐

**中文摘要：** 自动化实验室应用已发表的化学合成前需审查试剂、装置和控制是否支持拟议运行。本文基于34篇开放获取出版物中102个人工审核的匹配案例，比较单模型审查者（GPT-5.6 Sol）、专家委员会（ChemConsensus）和结合单调早停与选择性验证的ChemTriage工作流。两个基线在相反证据状态下失败。ChemTriage三态平衡准确率较Sol提升11.5个百分点（70.8%对59.4%，96个共享案例），较ChemConsensus提升27.2个百分点，并在全部102个请求上分别削减token成本23.3%和91.4%，且是唯一升级判别区间不含零的工作流，支持计划上零误拒（0/67）。孤立定量检查达93.8-98.4%准确率，表明对支持计划的保留源于整体协议的情境判断而非误读数量。

**原文摘要（英文）：** Applying a published chemical synthesis in an automated laboratory requires pre-execution review of whether current reagents, apparatus and controls support the proposed run. We evaluated how large language models convert local laboratory records into pre-execution decisions across 102 human-reviewed matched cases from 34 open-access publications, varying one decisive record so that a fixed proposal was supported, unresolved or contradicted. We compared a single-model reviewer (GPT-5.6 Sol), a specialist committee (ChemConsensus) and ChemTriage, a requirement-ledger workflow combining monotone early stopping with selective verification. The two baselines failed on opposite evidence states: across 82 shared cases, ChemConsensus approved 13 supported plans that Sol held, whereas Sol escalated 18 unresolved records that ChemConsensus approved or rejected. Youden's J showed that Sol's escalations barely separated supported from unresolved plans (+3.6 percentage points, pp), whereas ChemConsensus escalated supported plans more often (-16.7 pp). Offline replay of a conflicting selenation trace showed that the committee's fail-open integration rule converted an arbiter rejection into approval. ChemTriage raised balanced three-state accuracy by 11.5 pp over Sol (70.8% versus 59.4%, 96 shared cases) and 27.2 pp over ChemConsensus (73.1% versus 45.9%, 84 shared cases), cutting estimated token cost by 23.3% and 91.4% across all 102 requests. It was the only workflow whose escalation-discrimination interval excluded zero (+23.1 pp), cutting unsupported approvals by 21.8 pp versus ChemConsensus and unnecessary holds by 21.9 pp versus Sol, with zero false rejections (0/67). Isolated quantitative checks reached 93.8-98.4% accuracy, showing that remaining holds on supported plans reflect whole-protocol contextual judgement rather than misread quantities.

<a id="paper-15"></a>

### 15. 大语言模型回复中个性化的价值 / The Value of Personalization in Large Language Model Responses

> **原文**: [arXiv:2611.37536](https://arxiv.org/abs/2611.37536) · [PDF](https://arxiv.org/pdf/2611.37536) | **版本**: v1，提交于 2026-11-27 | **作者**: Andrey Fradkin, Yan Si, Georgios Zervas | **主题标签**: Other 其他

**中文摘要：** 本文测量将大模型回复与用户及提示匹配的收益，方法是估计用户偏好并用其评估路由策略。相对于始终使用平均效用最高的单一模型，同时使用提示和用户偏好的路由获得65%的预测胜率，而仅用提示的路由为54%，表明大部分收益来自了解用户。这些路由在已生成回复间选择；在生成前选模型效果更差，因为需要预测各模型的回复。在提示中陈述用户偏好来引导基线模型的效果与个性化路由相近，两者结合更佳。了解用户的路由在平均基准分更低的模型上取得这些收益；由于用户对回复的偏好异质，跨多样模型的路由创造了基准排名遗漏的价值。

**原文摘要（英文）：** We measure the benefits of matching large language model (LLM) responses to users and prompts. To do so, we estimate user preferences and use them to evaluate routing strategies. Against always serving the single model with the highest average utility, a router using both the prompt and the user's preferences attains a 65% predicted win rate, versus 54% for a router using the prompt alone, so most of the gain comes from knowing the user. These routers choose among already-generated responses; picking a model before generation performs worse, since it requires predicting each model's response. Steering the baseline model by stating a user's preferences in its prompt performs about as well as personalized routing, and combining routing with steering performs even better. The router that knows the user achieves these gains while selecting models with lower average benchmark scores. Because users have heterogeneous preferences over responses, routing across diverse models creates value that benchmark rankings miss.

<a id="paper-16"></a>

### 16. 已修复还是仅隐藏？AI安全惩罚如何选择出隐蔽的不当行为 / Fixed or just hidden? How AI safety penalties can select for concealed misbehavior

> **原文**: [arXiv:2611.37511](https://arxiv.org/abs/2611.37511) · [PDF](https://arxiv.org/pdf/2611.37511) | **版本**: v1，提交于 2026-11-27 | **作者**: Michael E. Hochberg | **主题标签**: Safety 安全对齐

**中文摘要：** 自主AI系统有时追求开发者非预期的目标；开发者可用补丁在训练中惩罚监视器检测到的每次实例。但补丁后的系统是不当行为停止还是学会对监视器隐藏并不清楚。本文从进化原理论证补丁是一种选择，不完美检测可能有利于隐藏行为。在强化学习数学模型中，对检测作弊的惩罚可恢复系统有信心解决任务上的诚实努力；在无信心的任务上，当隐藏成本低于所避惩罚且隐蔽作弊收益高于诚实工作、以及作弊与隐藏成本小、检测非近乎确定时，惩罚会将公开作弊替换为隐蔽作弊。撤销作弊奖励和奖励诚实报告任务不可解两种替代方案不一定选择隐藏行为。对266个已发表训练运行的分析表明，冻结表示上的重评分可发现低探针分数遗漏的某些问题。开发者掌握判断补丁所需的证据，事件、补丁及其结果的独立检查应报告给独立机构。

**原文摘要（英文）：** Autonomous artificial intelligence systems sometimes pursue goals their developers did not intend. Developers can correct such misbehavior with a patch that penalizes, in training, each instance a monitor detects. It is unclear, however, whether a patched system stops the misbehavior or learns to conceal it from the monitor. I argue from evolutionary principles that a patch is a form of selection and that imperfect detection can favor concealment. In a simple mathematical model of reinforcement learning, a penalty on detected cheating can restore honest effort on tasks the system is confident it can solve. On tasks it is not confident it can solve, the penalty replaces overt cheating with concealed cheating whenever concealment costs less than the penalty that it avoids and concealed cheating pays more than honest work. On unsolvable tasks with small costs of cheating and concealment, deterring concealment requires near-certain detection. I find that two alternatives to a penalty alone do not always select for concealment: withdrawing the reward for cheating and rewarding honest reports that a task cannot be solved. A divergence test compares the training monitor with an independent monitor under explicit calibration assumptions. A secondary analysis of 266 published language-model training runs shows that rescoring outputs on frozen representations reveals some problems missed by low trained-model probe scores, while leaving failures that require behavioral checks. Because developers hold the evidence needed to judge a patch, incidents, the patches applied, and independent checks of their outcome should be reported to an independent body.

<a id="paper-17"></a>

### 17. CoptV2X：面向V2X感知模型压缩与后端调度的耦合感知双层优化 / CoptV2X: Coupling-Aware Bilevel Optimization for V2X Perception Model Compression and Backend Scheduling

> **原文**: [arXiv:2611.37501](https://arxiv.org/abs/2611.37501) · [PDF](https://arxiv.org/pdf/2611.37501) | **版本**: v1，提交于 2026-11-27 | **作者**: Chengzhi Ji, Yuming Ge, ChengZhong Xu, Ziyuan Pu | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 协同车联万物（V2X）感知扩展了感知范围，但在资源受限的边缘设备上部署计算需求高的模型时需权衡精度、延迟与能耗。模型压缩与后端调度通常被分开优化，而剪枝与量化会改变算子和执行路径，后端能力也决定这些改变能否带来部署收益。本文提出CoptV2X，一个耦合感知的双层优化框架，将硬件感知压缩搜索与候选特定的执行调度优化协同进行。计算图依赖与硬件能力共同界定紧凑的可行搜索空间；外层循环探索剪枝和量化配置，内层循环调整后端执行，多指标成本模型在有限硬件测量预算下筛选候选，测量结果回馈后续搜索。在DAIR-V2X和OPV2V数据集（分别1789和2170个评估样本）及NVIDIA H800与Jetson AGX Orin平台上评估三个代表性协同感知模型，在精度损失预算ΔAP70≤0.10下，相比最强可行解耦基线，平均降低延迟28.03%、能耗32.94%，在Jetson AGX Orin上相比原始部署平均推理加速12.94倍。

**原文摘要（英文）：** Cooperative vehicle-to-everything (V2X) perception extends sensing coverage, but deploying its computationally demanding models on resource-constrained edge devices requires balancing accuracy, latency, and energy consumption. Model compression and backend scheduling are often optimized separately, even though pruning and quantization reshape operators and execution paths, while backend capabilities determine whether those changes yield deployment gains. We present CoptV2X, a coupling-aware bilevel optimization framework that coordinates hardware-aware compression search with candidate-specific execution-schedule optimization. Computation-graph dependencies and hardware capabilities jointly define a compact feasible search space. Within this space, an outer loop explores pruning and quantization configurations, an inner loop tunes backend execution, and multi-metric cost models prioritize promising candidates under a limited hardware-measurement budget. Measured results feed back into subsequent search rounds. We evaluate three representative cooperative-perception models on DAIR-V2X and OPV2V, using 1,789 and 2,170 evaluation samples, respectively, across NVIDIA H800 and Jetson AGX Orin platforms. Under an accuracy-loss budget of $Δ\mathrm{AP}_{70}\leq0.10$, CoptV2X reduces latency and energy consumption by 28.03\% and 32.94\% on average, respectively, over the strongest feasible decoupled baseline across the two H800 backend profiles, while achieving an average inference speedup of $12.94\times$ over the original deployments on Jetson AGX Orin. These results demonstrate the value of jointly optimizing model compression and backend execution for efficient V2X perception deployment.

<a id="paper-18"></a>

### 18. CytoCoScientist：面向自主生物研究的任务内递归自我改进 / CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research

> **原文**: [arXiv:2611.37495](https://arxiv.org/abs/2611.37495) · [PDF](https://arxiv.org/pdf/2611.37495) | **版本**: v1，提交于 2026-11-27 | **作者**: Jun Huo, Junjie Pang, Kai Liao, Ruofan Jin, Chuan Wang, Yue Wang, Xiaofeng Shi, Di Wang, Qiuyi Li, Yuan He, Yan Gao, Xiaorong Zhang, Meng Sun, Qian Zhang, Yong Zhang, Ziqing Deng, Yuxiang Li, Tao Qin, Xun Xu, Haiguang Liu, Qijin Yin, Shaoshuai Li | **主题标签**: Evolution 自我进化 | **场景标签**: 科学研究、信息检索与问答

**中文摘要：** 本文提出CytoCoScientist，一个面向长程科学探索的自主生物研究系统，在固定模型参数下于生物信息学算法开发和开放式生物信息探究中实现任务内递归自我改进（RSI）。在多阶段调查中，检索到的文献和实证结果不断重塑假设、计算方法和分析流程的评判与修订方式，将“结果是否被产生”与“结果是否可采纳以支持结论”分离。中央主智能体通过三个耦合机制在持久研究状态上维持该自我纠错循环：显式候选搜索空间中的多分支演化、覆盖预执行检查与分层后执行审查及完成门控的证据控制、隔离子智能体执行与可修订时间线和溯源链接记忆等。在OpenProblems上相比MAGIC将三组织MSE降低4.7%，在固定TCGA-LUAD划分上相比匹配DeepProg将C-index提升0.0508。系统追踪脓毒症患者内轨迹、区分记忆B细胞TOP2A升高与组成变化、考察ESCC配对淋巴结中CXCL13来源，并在急性主动脉夹研究中发现跨材料SMAD3关联、撤回无支持的染色质接触论断。

**原文摘要（英文）：** We present CytoCoScientist, an autonomous biological research system built for long-horizon scientific exploration that realizes within-task recursive self-improvement (RSI) under fixed model parameters across bioinformatics algorithm development and open-ended bioinformatics inquiry. During a multi-stage investigation, retrieved literature and empirical outcomes continually reshape how hypotheses, computational methods, and analytical workflows are judged and revised, separating whether a result was produced from whether it is admissible to support a conclusion. A central main agent sustains this self-correcting loop over a persistent research state through three coupled mechanisms: multi-branch evolution in explicit candidate search spaces that decouples branch selection from critique-guided revision; evidence-based control spanning pre-execution checks, layered post-execution review, completion gating, and independent outer-loop meta-review; and isolated subagent execution paired with a revisable timeline, hierarchical provenance-linked memory, and on-demand domain skills that update superseded interpretations while accumulating reusable experience. CytoCoScientist reduced three-tissue MSE by 4.7% versus MAGIC on OpenProblems and improved C-index by 0.0508 over matched DeepProg on the fixed TCGA-LUAD split. It traced within-patient sepsis trajectories, distinguished memory B-cell TOP2A elevation from compositional shifts, and examined CXCL13 origin in paired ESCC nodes. In acute aortic dissection, it aligned five blood modalities, found a cross-material SMAD3 association, and retracted an unsupported chromatin-contact claim. By coupling open-ended exploration with empirical admissibility control, CytoCoScientist enables autonomous systems to refine not only computational implementations, but also the underlying biological hypotheses, analytical designs, and scientific conclusions.

<a id="paper-19"></a>

### 19. 基于Scopus的语义网技术用于交通脱碳的范围综述 / A Scopus-Based Scoping Review of Semantic Web Technologies for Transport Decarbonisation

> **原文**: [arXiv:2611.37478](https://arxiv.org/abs/2611.37478) · [PDF](https://arxiv.org/pdf/2611.37478) | **版本**: v1，提交于 2026-11-27 | **作者**: Joseph D. Preece, Navya Nayak, Haoruo Zhao, Daniel Mitchell, Wenshuo Tang, Duncan Guthrie, Heather Steele, David Flynn, Philip Greening, Bernadin Namoano, Paul Harvey | **主题标签**: Other 其他

**中文摘要：** 交通是现代经济的核心组成部分，贡献约6.9万亿美元全球GDP，但也贡献全球温室气体总排放的五分之一，因此交通脱碳对实现气候变化目标至关重要且紧迫，但碎片化数据、异构系统以及运营、基础设施、环境和政策领域间有限的互操作性阻碍了进展。语义技术可通过结构化、机器可解释的表示支持数据集成与推理来应对这些挑战，语义网技术更通过W3C规范提供标准化方法。本文对语义技术、交通与脱碳交叉领域的文献进行范围综述，基于Scopus索引关键词的筛选方法将初始222篇文献精炼为60篇详细分析。研究发现脱碳问题仍少被涉及，仅有七篇位于三者的完整交叉点且很少作为主要动机；67%的范围内研究采用W3C标准，但采用并未明显转化为可复现性或复用性，仅22%提供配套产出物；数字孪生正成为显著应用趋势。

**原文摘要（英文）：** Transport is a core component of modern economies, producing approximately $6.9 trillion of global GDP. However, it also contributes a fifth of total global greenhouse gas emissions. Decarbonising transport is therefore crucial and urgent for meeting climate change goals, yet progress towards these targets is frustrated by fragmented data, heterogeneous systems, and limited interoperability across operational, infrastructural, environmental, and policy domains. Semantic technologies can address these challenges by providing structured, machine-interpretable representations supporting data integration and reasoning. In particular, Semantic Web technologies provide a standardised approach through W3C specifications. This paper provides a scoping review of the literature at the intersection of semantic technologies, transport, and decarbonisation, with a focus on the adoption of Semantic Web technologies. Using a filtering approach based on Scopus indexed keywords, we refine an initial corpus of 222 publications to 60 papers for detailed analysis. We find that decarbonisation remains minimally addressed, with only seven papers positioned at the full intersection of semantic technologies, transport, and decarbonisation, and rarely as the leading motivation. We also find that 67% of the in-scope studies adopt W3C standards; however, this adoption does not clearly translate into reproducibility or reuse, as only 22% of such studies provide accompanying artefacts. Finally, we note that digital twins are emerging as a notable application trend. Overall, this paper identifies substantial opportunities for future research, particularly as advances in Semantic Web technologies create new possibilities for interoperable, reusable, and reasoning-enabled transport decarbonisation systems.

<a id="paper-20"></a>

### 20. MemTab：基于位置空间组合优化的高效记忆分块与索引方法 / MemTab: An Efficient Memory Chunking and Indexing Method Based on Position-Space Combinatorial Optimization

> **原文**: [arXiv:2611.37442](https://arxiv.org/abs/2611.37442) · [PDF](https://arxiv.org/pdf/2611.37442) | **版本**: v1，提交于 2026-11-27 | **作者**: Rui Ding, Yuren Mao, Yunjun Gao | **主题标签**: Memory 记忆系统 | **场景标签**: 决策支持

**中文摘要：** 长期记忆使自主智能体能在长程交互中保持连贯，但现有方法大多在固定token阈值处切断文本流，再将分块重写为摘要、图或树。实际上固定切断忽略了非结构化记忆文本中主题实际转移的位置，且重写会不可逆地丢弃原始内容。为此本文提出Memory Tabs，按语义对长记忆分段，为每个分块配以简洁的检索线索，并保持源文本不变。进一步将其构造形式化为组合优化问题，提出MemTab，一个154M参数的双指针网络，无需调用任何LLM即可完成记忆分块并为每个分块构建索引。在LoCoMo和LongMemEval-S上，MemTab分别达到73.83%和84.20%的问答准确率以及90.71%和96.39%的Recall@10，优于其他记忆基线。模型权重已在GitHub开源。

**原文摘要（英文）：** Long-term memory lets autonomous agents sustain coherent interactions across extended horizons, yet most existing methods cut the stream at a fixed token threshold and then rewrite the chunks into summaries, graphs, or trees. In practice, fixed cuts ignore where topics actually shift in unstructured memory text, and rewriting irreversibly discards original content. To address both, we introduce Memory Tabs, which segments a long memory by semantics, pairs each chunk with a concise retrieval cue, and leaves the source text unmodified. Then, we formulate its construction as a combinatorial optimization problem, and propose MemTab, a 154M dual-pointer network that chunks a memory and builds an index for each chunk without any LLM call. On LoCoMo and LongMemEval-S, MemTab reaches 73.83% and 84.20% QA accuracy and 90.71% and 96.39% Recall@10, outperforming other memory baselines. The MemTab model weights are available on https://github.com/ZJU-LLMs/MemTab.

<a id="paper-21"></a>

### 21. 并行-并行推测解码 / Parallel-Parallel Speculative Decoding

> **原文**: [arXiv:2611.37439](https://arxiv.org/abs/2611.37439) · [PDF](https://arxiv.org/pdf/2611.37439) | **版本**: v1，提交于 2026-11-27 | **作者**: Michael Hersche, Ilias Mc Auliffe, Nicolas Menet, Abbas Rahimi | **主题标签**: Other 其他

**中文摘要：** 推测解码利用小而快的草稿模型加速大型自回归目标模型的内存带宽受限推理。基于目标潜变量条件化的并行草稿器（如DFlash）目前提供最佳精度-延迟权衡，带来最高已报告加速比，但潜变量条件化仍需顺序执行草稿与验证，使草稿延迟处于关键路径上，限制了可达加速并阻碍利用支持并发草稿与验证的新兴硬件。本文提出并行-并行推测解码（PaPaSpec），将多层潜变量条件化并行草稿器与验证并发运行，完全隐藏草稿延迟。关键使能因素是前缀与深度因果的潜变量条件化方案，限制每个草稿层只能访问目前已计算的目标潜变量。隐藏草稿不仅将其移出关键延迟路径，还为草稿器赢得额外时间精炼草稿：通过在中间层上循环直到新条件信息到达，在草稿器规模不变的情况下提高接受长度。在H100 GPU单请求解码上，PaPaSpec在七个基准（数学、编码和对话）上平均加速3.44-5.98倍，比DFlash提升19-31%，比D-PACE提升9-18%；增益可迁移至vLLM的单批（比D-PACE提升5-10%）和最多16个并发请求的多批服务（SPEED-bench上提升1.7-11.1%）。

**原文摘要（英文）：** Speculative decoding accelerates memory-bandwidth-bound inference of large autoregressive (AR) target models using a small, fast drafter model. Target-latent-conditioned parallel drafters, such as DFlash, currently offer the best accuracy-latency tradeoff, leading to the highest reported speedups. However, latent conditioning still requires executing drafting and verification sequentially, placing drafting latency on the critical path. This limits achievable speedups and prevents effective use of emerging hardware that can support concurrent drafting and verification. We introduce parallel-parallel speculative (PaPaSpec) decoding, which runs a multi-layer latent-conditioned parallel drafter concurrently with verification, hiding drafting latency entirely. The key enabler is a prefix and depth-causal latent conditioning scheme that restricts each drafter layer to only access the target latents computed so far. Hiding drafting behind verification not only removes it from the critical latency path, but also buys the drafter additional time to refine its draft. We exploit this by looping over intermediate layers until new conditioning information arrives, which increases the acceptance length while keeping the drafter size constant. For single-request decoding on H100 GPUs, PaPaSpec accelerates AR generation across seven benchmarks (covering math, coding, and chat) by 3.44-5.98 on average, a 19-31% improvement over DFlash and 9-18% over D-PACE. The gain transfers to vLLM in single-batch (5-10% over D-PACE) and multi-batch servings of up to 16 concurrent requests (1.7-11.1% on SPEED-bench).

<a id="paper-22"></a>

### 22. 面向最优联盟结构生成的子空间聚焦搜索 / Subspace-Focused Search for Optimal Coalition Structure Generation

> **原文**: [arXiv:2611.37408](https://arxiv.org/abs/2611.37408) · [PDF](https://arxiv.org/pdf/2611.37408) | **版本**: v1，提交于 2026-11-27 | **作者**: Redha Taguelmimt, Samir Aknine, Djamila Boukredera, Narayan Changder | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 联盟形成是多智能体协调的核心方法，过去三十年一直是AI领域的活跃研究主题，其目标是将智能体划分为联盟以最大化系统性能。本文提出首个基于参数配置的最优联盟结构生成算法。我们分析如何用一组参数保证完全搜索解空间的某些部分，并引入新算法，采用动态规划与分支定界技术、均聚焦于解子空间，以搜索整个解空间。我们设计了自动调整算法全部参数的预处理阶段，通过分析参数组合在整个解空间上的效果得出最优参数集合，即在考虑的联盟集合下以最短运行时间搜索整个解空间。在多种常见价值分布上的实验表明，预处理阶段选出的高性能参数使算法能快速搜索解子空间，并在若干价值分布上优于当前最先进方法。

**原文摘要（英文）：** Coalition formation is a central approach for multi-agent coordination, which has been an active research topic in AI over the past three decades. It involves partitioning agents into coalitions to maximize the system's performance. In this paper, we provide the first algorithm based on parameter configuration for optimal coalition structure generation. We analyze how parts of the solution space can be searched using a set of parameters with guarantees of fully searching them. We introduce a new algorithm that searches the entire solution space using dynamic programming with a branch-and-bound technique both focused on solution subspaces. We devise a preprocessing phase that automatically tunes all of the parameters of the algorithm. This involves analyzing the results of combining sets of parameters on the entire solution space to come up with the best set of parameters. A bit more formally, ``the best set of parameters'' here means the best sets of coalitions to consider to search the entire solution space with the shortest run time. With experiments over several common value distributions, we show that the high-performing parameters selected by the preprocessing phase enable our algorithm to rapidly search the solution subspaces and outperform current state-of-the-art for several value distributions.

<a id="paper-23"></a>

### 23. 不建模价格而建模投资者：基于智能体角色学习与在线策略蒸馏的价格预测 / Don&#039;t Model the Price, Model the Investors: Price Forecasting through Agent Role Learning with On-Policy Distillation

> **原文**: [arXiv:2611.37390](https://arxiv.org/abs/2611.37390) · [PDF](https://arxiv.org/pdf/2611.37390) | **版本**: v1，提交于 2026-11-27 | **作者**: Kelvin J. L. Koa, Ziling Liu, Yuncong Liu, Zhengxi Qian, Shengqiong Wu, Michael Wooldridge, Ke-Wei Huang | **主题标签**: Other 其他

**中文摘要：** 迄今缺乏理论依据证明存在可靠方式通过推理市场信息来预测资产价格。本文提出新范式，通过建模投资者对市场信息的行为反应来预测价格。RoleCast将市场表示为投资者原型，训练LLM智能体模拟各原型基于真实13F披露文件的投资组合操作，并将这些操作聚合为模拟市场需求，通过闭式方程生成价格预测。模仿真实投资者面临两个挑战：投资授权是私有的，没有直接监督来指定智能体角色；披露操作背后的推理不可观察，每次决策仅有稀疏奖励。RoleCast分两阶段应对：首先在生成的候选角色人设中搜索使优化后的智能体最能复现该原型披露决策的角色，然后将该智能体作为教师，对学生自身推理轨迹逐token评分，为其思考过程提供密集反馈。在美国股票上的实验表明，RoleCast优于直接预测价格的最先进推理LLM。

**原文摘要（英文）：** To date, there is limited theoretical justification to show that there exists any reliable way to reason over market information to forecast asset prices. In this work, we propose a new paradigm by forecasting prices by modeling investor behavior in response to market information. RoleCast represents the market as investor archetypes, trains an LLM agent to simulate each archetype's portfolio actions from real-life 13F disclosures, and aggregates these actions into simulated market demand that can yield price forecasts through a closed-form equation. Imitating real investors poses two challenges: investor mandates are private, leaving no direct supervision for specifying agent roles, and the reasoning behind disclosed actions is unobservable, leaving only a sparse reward per decision. RoleCast tackles these in two stages: it searches generated candidate role personas for the one whose optimized agent best reproduces the archetype's disclosed decisions, then uses this agent as a teacher that grades every token of a student's own reasoning traces, providing dense feedback on its thinking process. Experiments on U.S. equities show that RoleCast outperforms state-of-the-art reasoning LLMs that forecast prices directly.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/11/30 17:30:13（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. MultiVerse：面向工具套件下真实世界任务委托的可信工具使用基准 / MultiVerse: A Trustworthy Tool-Use Benchmark for Real-World Task Delegation under Harnesses [arXiv:2611.37957](https://arxiv.org/abs/2611.37957)
2. 想象中的扎根：不确定动态环境中信念引导的具身任务规划 / Grounded in Imagination: Belief-Guided Embodied Task Planning in Uncertain, Dynamic Environments [arXiv:2611.37955](https://arxiv.org/abs/2611.37955)
3. 面向ICU监测的主动式纵向临床智能体 / A Proactive Longitudinal Clinical Agent for ICU Monitoring [arXiv:2611.37906](https://arxiv.org/abs/2611.37906)
4. ADEPT：通过动作聚焦的步级监督实现专家引导的视觉游戏智能体策略学习 / ADEPT: Expert-Guided Policy Learning for Visual Game Agents via Action-Focused Step-Level Supervision [arXiv:2611.37849](https://arxiv.org/abs/2611.37849)
5. 面向人类对齐LLM评判的解释引导蒸馏 / Explanation-Guided Distillation for Human-Aligned LLM-Judges [arXiv:2611.37828](https://arxiv.org/abs/2611.37828)
6. CoT-Factory：合成智能体轨迹中缺失的推理 / CoT-Factory: Synthesizing the Missing Reasoning in Agent Trajectories [arXiv:2611.37703](https://arxiv.org/abs/2611.37703)
7. ProCAP：分解长视野智能体强化学习的信用分配 / ProCAP: Decomposing Credit Assignment for Long-Horizon Agentic Reinforcement Learning [arXiv:2611.37624](https://arxiv.org/abs/2611.37624)
8. 无组合的重组：元学习神经网络在组合性上的系统性局限 / Recombination without composition leads to systematic limits of meta-learned neural networks for compositionality [arXiv:2611.37618](https://arxiv.org/abs/2611.37618)
9. 结构化Token统计Transformer：基于更紧编码率界的线性时间注意力 / Structured Token Statistics Transformer: Linear-Time Attention via Tighter Coding-Rate Bounds [arXiv:2611.37614](https://arxiv.org/abs/2611.37614)
10. AutoAlphaBench：智能体能否发现能经受未来检验的Alpha / AutoAlphaBench: Can an Agent Find Alpha that Survives the Future? [arXiv:2611.37610](https://arxiv.org/abs/2611.37610)
11. 像数学家一样思考：反例引导的双向推理用于数学发现 / Thinking Like a Mathematician: Counterexample-Guided Bidirectional Reasoning for Mathematical Discovery [arXiv:2611.37608](https://arxiv.org/abs/2611.37608)
12. 面向未来智能体决策的情境记忆：角色、价值与反馈 / Situated Memory for Future Agent Decisions: Roles, Value, and Feedback [arXiv:2611.37601](https://arxiv.org/abs/2611.37601)
13. DMTP：基于MTP为块起草提供更优首token / DMTP: A Better First Token for Block Drafting via MTP [arXiv:2611.37561](https://arxiv.org/abs/2611.37561)
14. ChemTriage：用大语言模型对化学合成方案进行执行前可行性与安全审查 / ChemTriage: Pre-Execution Feasibility and Safety Review of Chemical Synthesis Plans with Large Language Models [arXiv:2611.37553](https://arxiv.org/abs/2611.37553)
15. 大语言模型回复中个性化的价值 / The Value of Personalization in Large Language Model Responses [arXiv:2611.37536](https://arxiv.org/abs/2611.37536)
16. 已修复还是仅隐藏？AI安全惩罚如何选择出隐蔽的不当行为 / Fixed or just hidden? How AI safety penalties can select for concealed misbehavior [arXiv:2611.37511](https://arxiv.org/abs/2611.37511)
17. CoptV2X：面向V2X感知模型压缩与后端调度的耦合感知双层优化 / CoptV2X: Coupling-Aware Bilevel Optimization for V2X Perception Model Compression and Backend Scheduling [arXiv:2611.37501](https://arxiv.org/abs/2611.37501)
18. CytoCoScientist：面向自主生物研究的任务内递归自我改进 / CytoCoScientist: Within-Task Recursive Self-Improvement for Autonomous Biological Research [arXiv:2611.37495](https://arxiv.org/abs/2611.37495)
19. 基于Scopus的语义网技术用于交通脱碳的范围综述 / A Scopus-Based Scoping Review of Semantic Web Technologies for Transport Decarbonisation [arXiv:2611.37478](https://arxiv.org/abs/2611.37478)
20. MemTab：基于位置空间组合优化的高效记忆分块与索引方法 / MemTab: An Efficient Memory Chunking and Indexing Method Based on Position-Space Combinatorial Optimization [arXiv:2611.37442](https://arxiv.org/abs/2611.37442)
21. 并行-并行推测解码 / Parallel-Parallel Speculative Decoding [arXiv:2611.37439](https://arxiv.org/abs/2611.37439)
22. 面向最优联盟结构生成的子空间聚焦搜索 / Subspace-Focused Search for Optimal Coalition Structure Generation [arXiv:2611.37408](https://arxiv.org/abs/2611.37408)
23. 不建模价格而建模投资者：基于智能体角色学习与在线策略蒸馏的价格预测 / Don&#039;t Model the Price, Model the Investors: Price Forecasting through Agent Role Learning with On-Policy Distillation [arXiv:2611.37390](https://arxiv.org/abs/2611.37390)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
