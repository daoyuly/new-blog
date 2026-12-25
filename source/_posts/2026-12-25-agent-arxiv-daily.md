---
title: "19 篇 Agent 相关候选论文速览（2026-12-25）"
description: "2026-12-25 从 arXiv cs.AI 当日列表初筛 19 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-25 17:30:00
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

**主题概览：** Other 其他（13 篇，标签可重叠）、Multi-Agent 多智能体（2 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [Ramulus：支持从最初构想到问题终结的持续性研究的多智能体系统](#paper-1) — Multi-Agent 多智能体
2. [MO-GEPA：反思式文本演化中的帕累托感知多目标搜索](#paper-2) — Other 其他
3. [末位记忆：具有有界净损失的有损代码智能体存储记录](#paper-3) — Memory 记忆系统
4. [RSI-Galaxy：面向通用智能体的演化、扩展与内化框架](#paper-4) — Engineering 工程架构
5. [NumericBridge：大规模缓解现有GPU与NPU栈中的数值差异](#paper-5) — Other 其他
6. [断连智能体何时可以行动？陈旧状态下的预算化策略租约与安全弃权](#paper-6) — Other 其他
7. [MurdokuBench：具有可验证解的交互式多模态推理基准](#paper-7) — Other 其他
8. [超越目标分数优化：临床AI智能体的安全门控递归自我改进](#paper-8) — Safety 安全对齐、Evolution 自我进化
9. [HyLin：面向高效长上下文视觉-语言模型的模态感知混合注意力](#paper-9) — Other 其他
10. [RL4BEM：面向建筑能源管理的强化学习框架](#paper-10) — Engineering 工程架构
11. [审计匮乏：预算受限的LLM智能体监督如何忽视违规类型及修复方案](#paper-11) — Other 其他
12. [双重对比稀疏自编码器揭示音乐诠释的特征](#paper-12) — Other 其他
13. [DuetQ：联合优化码本与分配的低比特训练后量化](#paper-13) — Other 其他
14. [Parrot：面向深度学习系统组合扰动测试的Pareto引导搜索](#paper-14) — Other 其他
15. [通过大规模物化探索LLM中的论辩知识](#paper-15) — Other 其他
16. [ODE与SDE之间有利于少步扩散采样的区域](#paper-16) — Other 其他
17. [自决策蒸馏：从词元预测到Jev式类型化决策](#paper-17) — Other 其他
18. [表层、成对还是联合：在可归约不确定性下何时升级上下文选择](#paper-18) — Other 其他
19. [GCL-MAD：面向LLM多智能体辩论的图引导冲突定位](#paper-19) — Multi-Agent 多智能体

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 13 |
| Multi-Agent 多智能体 | 2 |
| Engineering 工程架构 | 2 |
| Memory 记忆系统 | 1 |
| Safety 安全对齐 | 1 |
| Evolution 自我进化 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 信息检索与问答 | 4 |
| 决策支持 | 2 |
| 代码开发 | 2 |
| 科学研究 | 1 |
| 企业自动化 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. Ramulus：支持从最初构想到问题终结的持续性研究的多智能体系统 / Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure

> **原文**: [arXiv:2612.41435](https://arxiv.org/abs/2612.41435) · [PDF](https://arxiv.org/pdf/2612.41435) | **版本**: v1，提交于 2026-12-24 | **作者**: Guanlin Mo, Kangke Cheng, Hu Ding | **主题标签**: Multi-Agent 多智能体 | **场景标签**: 科学研究、信息检索与问答

**中文摘要：** 困难的研究问题需要长期解决：问题被提出，部分结果在多年间积累，直到问题被闭合。基于大语言模型的智能体虽能证明研究级定理，但单个智能体仅覆盖研究链条的一小段，其判断力在长会话中会退化。本文提出多智能体系统Ramulus，将每条研究线保存在由普通程序维护的声明树中，使研究得以跨智能体、跨研究活动延续。Ramulus确定了悬置近四十年的平面Delaunay三角剖分最坏情况拉伸因子问题（此前下界1.5932、上界1.5949），并用两种方式证明该值恰为1.5934986...：第一种证明分两次活动完成，先找到候选精确值及从下方逼近的构造，再证明该值；第二种直接在三角剖分上工作，不依赖自2011年以来证明最佳界所用的圆盘链。两个证明的数值步骤均经区间算术验证。Ramulus还能从一段主题描述出发提出研究问题，评估其影响力、新颖性与可行性，其中一项活动完成了对稠密检索索引无法检索内容的逐查询认证研究。

**原文摘要（英文）：** Hard research problems are solved over the long term. A question is posed, partial results accumulate over years, and the line of research ends only when the question is closed. Agents built on large language models can now prove research-level theorems, but one agent covers only a short part of such a line: its judgment degrades over a long session, and its work ends with the session. Here we present Ramulus, a multi-agent system for sustained research. Ramulus keeps each line of research in a tree of claims that an ordinary program maintains, so the research continues from one agent to the next and from one campaign to the next. Ramulus determined the worst-case stretch factor of planar Delaunay triangulations, a problem that had been open for nearly four decades. The best known bounds were 1.5932 from below and 1.5949 from above. Ramulus proved in two different ways that the value is exactly 1.5934986... The first proof took two campaigns: one found a candidate for the exact value, together with constructions that approach it from below, and the next started from its claims and proved the value. The second proof works directly on the triangulations, without the chains of disks through which the best bounds had been proved since 2011. We have checked both proofs, and their numerical steps are verified with interval arithmetic. Ramulus also starts lines of research. From one paragraph that describes a topic, it poses research questions and assesses the impact, novelty and feasibility of each question after a first attempt to answer it. A campaign on one of these questions produced a complete study that certifies, query by query, what a dense retrieval index cannot retrieve. Together, these results span every stage of a line of research, from the first idea to closure.

<a id="paper-2"></a>

### 2. MO-GEPA：反思式文本演化中的帕累托感知多目标搜索 / MO-GEPA: Pareto-Aware Multi-Objective Search in Reflective Text Evolution

> **原文**: [arXiv:2612.41428](https://arxiv.org/abs/2612.41428) · [PDF](https://arxiv.org/pdf/2612.41428) | **版本**: v1，提交于 2026-12-24 | **作者**: Shabnam Hassani, Amin Nikanjam, Soroosh Shahtalebi | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 大语言模型对提示设计高度敏感，促使反思式优化方法自动改进提示。现有方法如GEPA利用自然语言反思诊断失败并提出提示变异，但实际优化常涉及相互冲突的目标，如在最大化任务准确率的同时最小化推理成本。本文提出多目标GEPA（MO-GEPA），扩展GEPA的帕累托优化，引���帕累托感知的候选选择与多样性感知档案，以发现并保留不同的准确率—成本权衡。与依赖模板交叉和改写的MO-CAPO不同，MO-GEPA通过反思执行反馈生成变异。在三个任务和两个开源模型上的评估显示，三种MO-GEPA变体在六个模型—数据集设置中的五个上取得优于MO-CAPO和NSGA-II-PO的nR2及超体积指标。多样性感知档案保留的提示数比完整候选池前沿少36%，平均保留99.2%的训练集超体积；其选定提示在18次运行的12次中在测试数据上保持非支配，优于纯帕累托变体的7次。从每个前沿选最高准确率提示，以2.3-9.2倍更低的推理成本达到与单目标GEPA相差0.03以内的准确率。

**原文摘要（英文）：** Large language models are highly sensitive to prompt design, motivating reflective optimization methods that automate prompt refinement. Recent approaches such as GEPA use natural-language reflection to diagnose failures and propose prompt mutations. However, practical optimization often involves competing objectives, such as maximizing task accuracy while minimizing inference cost. We propose Multi-Objective GEPA (MO-GEPA), which extends GEPA's Pareto-based optimization with Pareto-aware candidate selection and a diversity-aware archive to discover and retain distinct accuracy--cost trade-offs. Unlike cost-aware methods such as MO-CAPO, which rely on template-based crossover and rephrasing, MO-GEPA generates mutations through reflection on execution feedback. Evaluations across three tasks and two open-weight models show that all three MO-GEPA variants achieve better noisy R2 (nR2) and optimistic and pessimistic hypervolume than MO-CAPO and NSGA-II-PO in five of six model--dataset settings. The diversity-aware archive retains 36% fewer prompts than the full candidate-pool front while preserving 99.2% of its training-set hypervolume on average. Its selected prompts also remain non-dominated on test data in 12 of 18 runs, compared with 7 for the Pareto-based variant. Furthermore, selecting the highest-accuracy prompt from each front achieves accuracy within 0.03 of single-objective GEPA at 2.3-9.2x lower inference cost. These results highlight the potential of reflective prompt evolution for multi-objective optimization and demonstrate the value of diversity preservation in producing compact, practical accuracy--cost trade-offs.

<a id="paper-3"></a>

### 3. 末位记忆：具有有界净损失的有损代码智能体存储记录 / Memory in the Last Place: Stored Records for Coding Agents with a Bounded Net Loss

> **原文**: [arXiv:2612.41406](https://arxiv.org/abs/2612.41406) · [PDF](https://arxiv.org/pdf/2612.41406) | **版本**: v1，提交于 2026-12-24 | **作者**: Mehmet Iscan | **主题标签**: Memory 记忆系统

**中文摘要：** 大语言模型代码智能体会检索历史问题记录作为记忆，但不合适的记录可能使智能体失败于本可独立解决的任务。已有保证仅在期望或高概率意义下成立。本文提出带预付损失账户的末位记忆规则：智能体先无记忆地工作，仅当所有尝试未通过测试时，才在干净上下文中放置一条记录做最后一次尝试，且仅在通过测试时保留。所有最后尝试共享一个账户，预算覆盖每次尝试的成本与最坏危害，直至人工或隐藏测试评估。该规则在Qwen3.5-4B和Qwen2.5-1.5B对274个MBPP+和108个HumanEvalFix错误函数的输出上离线评估。较大模型获得含修复的构造记录后，最后尝试相比再一次重试，每个失败函数净增0.461个解决（95% CI 0.346至0.576）；仅描述故障的记录未给较小模型带来显著增益。给予错误补丁时，相对停止的损失低于0.05，相对重试为0.082。在400个含通过测试的错误补丁的回放流中，预算为5时最大净损失为4.0个函数，无预算时为30.8。理论证明：若评估正确，成本与危害有界且问题互不影响，则已通过测试的解永不被替换，每次运行的净损失保持在预算之内。

**原文摘要（英文）：** Large language model (LLM) coding agents retrieve records of earlier issues as memory. An unsuitable record can make an agent fail tasks it would solve alone. For agents with memory, known guarantees hold in expectation or with high probability, not in every run. In this study, a last-place memory rule with a prepaid loss account is developed. The LLM first works without memory. Only when all its attempts fail the tests is one record placed in a clean context for a last attempt, kept only if it passes. Last attempts share an account, whose budget covers the cost and worst-case harm of each until a person or hidden tests assess it. The rule was evaluated offline on outputs of Qwen3.5-4B and Qwen2.5-1.5B for 274 faulty MBPP+ and 108 HumanEvalFix functions. To test the gain on MBPP+, the larger LLM was given constructed records with the repair. Over another retry, the last attempt gained a net 0.461 solved functions per failed one (95% CI 0.346 to 0.576). Records only describing the fault gave the smaller LLM no such significant gain. To test the harm, it was given incorrect patches that tests mostly rejected. Any loss against stopping was below 0.05, but against another retry it was 0.082. In 400 streams replayed from 16 HumanEvalFix functions with incorrect patches that pass tests, a budget of 5 held the maximum net loss of the larger LLM to 4.0 functions, against 30.8 without one. Three properties are proved for any record, if assessments are correct, cost and harm are bounded, and no issue affects another. A solution that passed the tests is never replaced. While the budget lasts, even an oracle selector of the same retry or last attempt gains at most the cost of one per failed issue over making both, apart from test errors. In every run, the net loss of last attempts stays within the budget. Memory can add solutions within a preset loss limit, without learning which records to trust.

<a id="paper-4"></a>

### 4. RSI-Galaxy：面向通用智能体的演化、扩展与内化框架 / RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents

> **原文**: [arXiv:2612.41368](https://arxiv.org/abs/2612.41368) · [PDF](https://arxiv.org/pdf/2612.41368) | **版本**: v1，提交于 2026-12-24 | **作者**: Yingxin Li, Mingqiao Liu, Kaiyu Jiang, Yiyang Fan, Muxi Diao, Lele Yang, Chunyang Li, Xikai Liu, Xiaohui Chen, Bin Wen, Tingting Gao | **主题标签**: Engineering 工程架构

**中文摘要：** 长时程LLM智能体在复杂工具使用环境中的可靠执行，很大程度上取决于其周围智能体框架，即管理提示、规划、工具、记忆与上下文工程的脚手架。本文提出RSI-Galaxy，一个统一三个耦合阶段的递归自我改进框架。Evolve阶段将不变机制固定于即插即用的主循环，并通过有界的生成→分析→演化循环，按任务优化提示、规划、工具、记忆与压缩五个模块。Scale阶段将1000+开源MCP服务聚合为可验证的RSI-Task Galaxy（10000+任务），并组合式扩展RSI-Harness Galaxy。Internalize阶段进行训练时框架蒸馏，将多样化的高效通过轨迹转化为通用智能体。在DeepSeek-V4.1-Flash-1017上，即插即用演化使AutomationBench提升6.33个百分点、MCPMark Verified提升5.51、SkillsBench提升4.79，并在Codex上复现增益（平均+4.48）。有界演化将训练池覆盖率从52.4%提升至79.5%，中位轮数降至24（原40），SFT长度从155.9k降至126.6k。内化到Qwen3.6-27B后，在三个基准上均超过静态Pass@4（MCPMark 79.53对73.23，AutomationBench 52.33对47.17，SkillsBench 62.92对49.26）。

**原文摘要（英文）：** Reliable execution of long-horizon LLM agents in complex tool-use environments depends decisively on the surrounding agent harness - the scaffold governing prompts, planning, tools, memory, and context engineering. We address this in RSI-Galaxy (Evolve, Scale and Internalize Harness for General Agents), a recursive self-improvement framework unifying three coupled stages. First, Evolve pins invariant mechanics in a plug-and-play Fixed Main Loop and optimizes five selectively activated modules - Prompt, Plan, Tool, Memory, and Compact - per task via a bounded Generate $\to$ Analyze $\to$ Evolve loop. Second, Scale aggregates 1,000+ open-source Model Context Protocol (MCP) services into the verifiable RSI-Task Galaxy (10,000+ tasks) and grows a combinatorially diverse RSI-Harness Galaxy. Third, Internalize performs train-time harness distillation, converting diverse, high-efficiency passing traces - including hard cases unreachable by static retries - into one general agent via supervised fine-tuning. At test time on DeepSeek-V4.1-Flash-1017, plug-and-play evolution atop ReAct lifts AutomationBench (+6.33 pp), MCPMark Verified (+5.51 pp), and SkillsBench (+4.79 pp), and reproduces gains on Codex (avg. +4.48 pp), concentrated on non-Easy tasks. At collection scale, bounded evolution lifts training-pool coverage from 52.4% at $h_0$ to 79.5% (+27.1 pp across $h_1$--$h_5$, vs. 47.8% for static harness pass@4; 65.4% on 0/4 hard cases), cutting median turns 1.67$\times$ (40 $\to$ 24) and SFT length (155.9k $\to$ 126.6k). Internalized into Qwen3.6-27B, task-by-harness scaling beats Static Pass@4 across all three benchmarks - MCPMark 79.53 (vs. 73.23), AutomationBench 52.33 (vs. 47.17), and SkillsBench 62.92 (vs. 49.26; avg. 64.93 vs. 56.55) - under native harnesses.

<a id="paper-5"></a>

### 5. NumericBridge：大规模缓解现有GPU与NPU栈中的数值差异 / NumericBridge: Mitigating Numerical Discrepancies in Existing GPU and NPU Stacks at Scale

> **原文**: [arXiv:2612.41334](https://arxiv.org/abs/2612.41334) · [PDF](https://arxiv.org/pdf/2612.41334) | **版本**: v1，提交于 2026-12-24 | **作者**: Xinyuan Xie, Zheng Yu, Ruijie Zhang, Yibo Feng, Peizheng Yuan, Yexing Zhang, Xinfei Deng, Shuncai Wang, Liang Zhang, Tian Ding, Xiang Li, Bingyi Jing, Benyou Wang | **主题标签**: Other 其他

**中文摘要：** 在大语言模型于现有GPU和NPU栈之间迁移时，其预测和参数更新可能发生变化。对AI基础设施工程师而言，在不同软件版本间复现、诊断并修复这些数值差异非常耗时，缺乏NPU经验的用户在结果与GPU基线不一致时往往不知如何修改。本文介绍开源框架NumericBridge，用于在推理、监督微调和强化学习之间诊断与缓解数值差异。给定单一自然语言请求，智能体即可自主适配两个环境、运行实验、定位原因、��现并验证修复，并起草上游拉取请求。此外建立了开放社区，开发者可共享案例并扩展新的测量、测试与修复，供智能体在后续调查中复用。截至2026年12月，NumericBridge社区已记录1109个案例、677个问题和279个经验证的修复，贡献者向21个上游项目提交了45个拉取/合并请求，其中3个已被合并。

**原文摘要（英文）：** Moving large language models between existing GPU and NPU stacks can change their predictions and parameter updates. For AI infrastructure engineers, reproducing, diagnosing, and fixing these discrepancies across software versions can be time-consuming. Users with limited NPU experience may be unsure what to change when their results differ from a GPU baseline. We introduce NumericBridge, an open-source framework for diagnosing and mitigating numerical discrepancies across inference, supervised fine-tuning, and reinforcement learning. Given a single natural-language request, an agent can autonomously adapt both environments, run experiments, identify the cause, implement and verify a fix, and draft an upstream pull request. We also establish an open community where developers extend shared cases with new measurements, tests, and fixes that agents can reuse in later investigations. By December 2026, the NumericBridge community had documented 1,109 cases, 677 issues, and 279 validated repairs. Contributors had also submitted 45 pull and merge requests to 21 upstream projects, with three already merged.

<a id="paper-6"></a>

### 6. 断连智能体何时可以行动？陈旧状态下的预算化策略租约与安全弃权 / When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State

> **原文**: [arXiv:2612.41317](https://arxiv.org/abs/2612.41317) · [PDF](https://arxiv.org/pdf/2612.41317) | **版本**: v1，提交于 2026-12-24 | **作者**: Muralidhar Kurni, Ramesh Krishnamaneni | **主题标签**: Other 其他

**中文摘要：** AI智能体可能在缺乏当前工具调用权限的情况下离线规划。本文研究陈旧策略状态下的可靠授权，采用有期限、由权限强制执行的谓词承诺（策略租约），而非缓存判定。预算化租约选择在灵活性下限约束下最大化加权可认证的允许与拒绝决策，该目标区别于行动延续。针对具有树形任务交互的独立策略模块，自适应通道分解推理（ACFI）可在保留可行签名相关性的同时计算精确消息。本文确立了精确性、结构复杂性与证书语言边界。在九个合成配置（108次计时运行）中，四个精确求解器在每个配置内的根节点精确预算表上结果一致。在一个稠密二值案例中，语义ACFI耗时50.25毫秒，而显式直接接口商需477.39毫秒（9.50倍），匹配的分解核仅需30.84毫秒。在720个工具提案模拟中，预算化租约认证92个允许和183个拒绝决策，零错误授权；陈旧缓存授权在配对更新尝试下产生136个错误允许，全盘失败关闭则无。拒绝加权回合无任何认证允许，揭示了认证与延续的区别。租约阻止了78次更新尝试中的13次。这些结果刻画的是条件式授权门，而非端到端智能体安全：未评估任何LLM、生产智能体、真实工具执行或物理设备。

**原文摘要（英文）：** An AI agent may plan offline without current authority to invoke tools. We study sound authorization under stale policy state using timebounded, authority-enforced predicate commitments (policy leases), not cached verdicts. Budgeted lease selection maximizes weighted certifiable ALLOW and DENY decisions under a flexibility floor; this objective is distinct from action continuation. For independent policy modules with tree-shaped task interactions, adaptive channel-factored inference (ACFI) computes exact messages while retaining feasible signature correlations. We establish exactness, structural complexity and certificate language boundaries. In nine synthetic configurations (108 timed runs), four exact solvers agree on root exact budget tables within each configuration. In one dense binary case semantic ACFI takes 50.25 ms versus 477.39 ms for explicit direct interface quotient (9.50-fold), but a matched factored kernel takes 30.84 ms. In a separate scripted-tool-proposal simulation (720 proposals across three episodes), budgeted leases certify 92 ALLOW and 183 DENY decisions with zero false authorizations under enforced commitments. Stale-cache authorization returns 136 false allows under paired attempted updates; blanket fail-closed admits none. The deny weighted episode yields no certified allows, exposing the difference between certification and continuation. Leases block 13 of 78 attempted policy updates. These results characterize a conditional authorization gate, not endto-end agent safety: no LLM, production agent, real tool execution or physical device is evaluated

<a id="paper-7"></a>

### 7. MurdokuBench：具有可验证解的交互式多模态推理基准 / MurdokuBench: Interactive Multimodal Reasoning with Verifiable Solutions

> **原文**: [arXiv:2612.41301](https://arxiv.org/abs/2612.41301) · [PDF](https://arxiv.org/pdf/2612.41301) | **版本**: v1，提交于 2026-12-24 | **作者**: Kefei Yan, Ziyi Yang, Hanlong Liu | **主题标签**: Other 其他

**中文摘要：** 智能体能否分别从平面图和文字描述解决同一逻辑谜题？MurdokuBench在1000个谜题上配对这两种视图，并包含60个更大的文本谜题。智能体可检查并编辑棋盘、运行代码，须正确放置每个人并找出凶手。三个模型在文本界面中解决了98.1-98.7%的配对谜题，在截图界面中为47.3-71.0%。在160个中等和困难谜题上，向首张截图添加准确描述使解决率提升33-59个百分点。添加模型自身转录对解决率的影响为Qwen3.8 +3.75点、Qwen4 -2.50点，两者的95%配对区间均包含零。在回顾性审计中，求解器检查每个转录棋盘是否仍具有相同的唯一解：相对原始截图运行，Qwen3.8在转录保持原解时多解18题、未保持时少解12题，Qwen4分别为+9和-13。无法构建可用棋盘时复用截图结果。Qwen3.8对同等长度填充也呈现类似分裂。

**原文摘要（英文）：** Can an agent solve the same logic puzzle from a floor plan and from a written description of it? MurdokuBench pairs these views on 1,000 puzzles and includes 60 larger text puzzles. Agents can inspect and edit the board and run code. They must place every person correctly and identify the culprit. Three models solved 98.1-98.7% of the paired puzzles in a text interface and 47.3-71.0% in a screenshot interface. On 160 medium and hard puzzles, adding an accurate description to the first screenshot raised solve rates by 33-59 percentage points. Adding the model's own transcription changed solve rates by +3.75 points for Qwen3.8 and -2.50 for Qwen4. Both 95% paired intervals included zero. In a retrospective audit, a solver checked whether each transcribed board still had the same unique solution. Relative to the original screenshot runs, Qwen3.8 solved 18 more puzzles when its transcription preserved the original solution and 12 fewer when it did not. For Qwen4 the differences were +9 and -13. When no usable board could be built, we reused the screenshot result. Qwen3.8 showed a similar split against padding of comparable length.

<a id="paper-8"></a>

### 8. 超越目标分数优化：临床AI智能体的安全门控递归自我改进 / Beyond target-score optimization: safety-gated recursive self-improvement of clinical AI agents

> **原文**: [arXiv:2612.41292](https://arxiv.org/abs/2612.41292) · [PDF](https://arxiv.org/pdf/2612.41292) | **版本**: v1，提交于 2026-12-24 | **作者**: Suyang Xi, Songtao Hu, Shansong Wang, Mojtaba Safari, Mingzhe Hu, Qiyi Xie, Chenxi Yang, Luke del Balzo, Zhaolin Chen, Xiaofeng Yang | **主题标签**: Safety 安全对齐、Evolution 自我进化 | **场景标签**: 决策支持

**中文摘要：** 递归自我改进使AI智能体能重写自身程序及生成重写的流程。但在临床决策中，修正一个决策的编辑可能破坏其他决策，且目标分数上升无法区分编辑流程是否真正改进还是补丁堆积。本文提出ClinEvolve，其中沙盒化的元智能体根据观察到的故障修复可执行临床决策程序并重写自身的修复程序，仅当每项修改在留出患者上通过预设安全门时才被接受。在2400名急腹症患者上，ClinEvolve将治疗指南错误率从32.6%降至23.3%，新错误决策患者比例（10.1%）接近未变更智能体的重跑变异（9.7%）。移除安全门与版本归档可获得更大的目标分数增益，但该比例几乎翻倍。删除所有演化任务程序后，自修改修复器仍使新智能体的指南错误降低10.5个百分点，高于原修复器的7.3，并在不同模型骨干上保持优势。利用64名患者反馈自我改进的修复器在未参与演化的疾病上也优于原版。按后代增益而非自身得分选择版本的谱系引导搜索优于贪心搜索，两种修复器均在独立电子病历环境中提升了任务成功率。临床自我改进应按每次编辑破坏了什么以及编辑流程本身是否改进来评判，而非仅看目标分数增益。

**原文摘要（英文）：** Recursive self-improvement lets artificial intelligence agents rewrite their own programs and the procedures that generate those rewrites. In clinical decision-making, however, an edit that corrects one decision can break others, and a rising target score cannot reveal whether the editing procedure has improved or patches have merely accumulated. Here we present ClinEvolve, in which a sandboxed meta-agent repairs executable clinical decision programs from observed failures and rewrites its own repair program, accepting each change only if it passes prespecified safety gates on held-out patients. Across 2,400 patients with acute abdominal conditions, ClinEvolve reduced treatment-guideline errors from 32.6% to 23.3%, with the proportion of patients given newly incorrect decisions (10.1%) close to the rerun variability of an unchanged agent (9.7%). Removing the safety gates and version archive yielded larger target gains but nearly doubled this proportion. After every evolved task program was deleted, the self-modified repairer still reduced treatment-guideline errors in a fresh agent by 10.5 percentage points, compared with 7.3 for the original repairer, and retained its advantage on a different model backbone. A repairer that improved itself using feedback from 64 patients also outperformed the original on diseases withheld from evolution. Lineage-guided search, which selects versions by their descendants' gains rather than their own scores, outperformed greedy search, and both repairers improved task success in an independent electronic health record environment. Clinical self-improvement should therefore be judged by what each edit breaks and whether the editing process itself improves, not by target-score gains alone.

<a id="paper-9"></a>

### 9. HyLin：面向高效长上下文视觉-语言模型的模态感知混合注意力 / HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models

> **原文**: [arXiv:2612.41283](https://arxiv.org/abs/2612.41283) · [PDF](https://arxiv.org/pdf/2612.41283) | **版本**: v1，提交于 2026-12-24 | **作者**: Xuerui Qiu, FangZhi Zhong, Shaowei Gu, Jianing Liu, JiaKui Hu, Jiabo Tong, Anjie Hu, Yitong Duan, Bo XU, Guoqi Li | **主题标签**: Other 其他

**中文摘要：** 大型视觉-语言模型在扩展到超长序列时，softmax注意力的二次复杂度成为多模态理解与视频生成的瓶颈。已有方法或保留昂贵的全注意力层，或忽略模态特有结构。作者发现不同模态、注意力头和深度存在显著异质性：视觉行可压缩，文本行适合精确token级检索，跨模态异质性使统一替换不安全。因此提出混合线性架构HyLin，其核心是模态路由的混合注意力模块HLWA，将视觉查询路由到常数状态的线性注意力流，对文本前缀使用因果softmax注意力，再恢复多模态行序。理论与下游敏感性分析识别高风险层，保留25%为全注意力。四阶段课程包括算子对齐、层选择、蒸馏与监督微调。HyLin-7B在多个基准上紧追全注意力教师模型，在64K token下实现2.1倍预填充、3.6倍解码加速和3.4倍内存缩减；视频DiT变体使HunyuanVideo-13B加速1.94倍且VBench质量具竞争力。

**原文摘要（英文）：** While large vision-language models scale to ultra-long sequences, the quadratic complexity of softmax attention becomes a severe bottleneck for both multimodal understanding and video generation. Existing inter-layer hybrids retain expensive full-attention layers, uniform intra-layer hybrids ignore modality-specific structure, and sparse video methods often preserve the full KV cache. We argue that efficient attention must combine global context compression with exact token-level retrieval. Our analysis reveals substantial heterogeneity across modalities, heads, and depth: visual rows are often diffuse and compressible, whereas text rows motivate exact token-level retrieval, and heterogeneous cross-modal mass makes universal replacement unsafe. We therefore propose HyLin, a Hybrid Linear architecture centered on a modality-routed hybrid attention module, HLWA. In replaceable VLM layers, HLWA routes visual queries through a constant-state global Linear Attention stream and applies causal softmax attention over the full text prefix, and then restores multimodal row order. Theory-guided calibration and downstream sensitivity identify high-risk layers, with 25% retained as full attention. A four-stage curriculum performs operator alignment, layer selection, vision-language distillation, and supervised fine-tuning. For video DiTs, we instantiate the principle of combining global compression with exact retrieval with a distinct bidirectional operator. HyLin-7B closely tracks its full-attention teacher on numerous benchmarks while delivering $2.1\times$ prefill and $3.6\times$ decode speedup together with $3.4\times$ memory reduction at 64K tokens; the video-DiT variant accelerates HunyuanVideo-13B by $1.94\times$ with competitive VBench quality.

<a id="paper-10"></a>

### 10. RL4BEM：面向建筑能源管理的强化学习框架 / RL4BEM: a Reinforcement Learning Framework for Building Energy Management

> **原文**: [arXiv:2612.41278](https://arxiv.org/abs/2612.41278) · [PDF](https://arxiv.org/pdf/2612.41278) | **版本**: v1，提交于 2026-12-24 | **作者**: Tiziano Tezze, Alessandro Farinelli, Alberto Castellini | **主题标签**: Engineering 工程架构

**中文摘要：** 混合能源系统（如多源热泵）可利用可再生能源提升HVAC与建筑能源管理（BEM）效率，但其可用性受天气等可变条件影响，带来较大不确定性。强化学习可学习自适应控制策略以应对变化的运行条件并改善舒适度、降低能耗与维护成本，然而面向BEM的专用RL环境仍有限。本文提出模块化框架RL4BEM，用于设计、实现和评估基于RL的BEM策略，兼容标准RL算法与库，并提供可扩展接口将自定义Python系统与EnergyPlus集成，实现跨住宅建筑和运行条件的物理化评估。作为概念验证，作者构建了基于真实案例的环境Living Lab，配备多源热泵与热电池，RL代理生成热负荷、选择热源并调节电池运行以维持用户设定舒适度。实验结果展示了RL4BEM在复杂设备配置和天气条件下相对规则策略的开发与评估潜力。

**原文摘要（英文）：** Hybrid energy systems, such as multi-source heat pumps, can improve HVAC and Building Energy Management (BEM) efficiency by exploiting renewable energy sources. However, their availability may depend on several variable conditions, such as weather, which introduce substantial uncertainty. Reinforcement Learning (RL) can address this challenge by learning adaptive control policies that respond to changing operating conditions while improving occupant comfort and reducing energy and maintenance costs. Yet, dedicated environments for developing and benchmarking RL methods in HVAC and BEM remain limited. We address this gap with Reinforcement Learning for Building Energy Management (RL4BEM), a modular framework for designing, implementing, and evaluating RL-based BEM strategies. RL4BEM is compatible with standard RL algorithms, environments, and libraries, and provides an extensible interface for integrating custom Python-implemented systems with EnergyPlus, enabling physically grounded evaluation across residential buildings and operating conditions. As a proof of concept, we introduce Living Lab, an environment based on the real-world case study. Living Lab is equipped with a multi-source heat pump and thermal battery. The RL agent generates the required thermal load, selects the most suitable heat source, and regulates battery operation to maintain a user-defined comfort level. Experimental results demonstrate the potential of RL4BEM for developing and evaluating RL-based BEM controllers against rule-based strategies to exploit multiple available resources across complex device configurations and weather conditions.

<a id="paper-11"></a>

### 11. 审计匮乏：预算受限的LLM智能体监督如何忽视违规类型及修复方案 / Audit Starvation: When Budget-Constrained Oversight of LLM Agents Neglects Violation Types, and What Fixes It

> **原文**: [arXiv:2612.41276](https://arxiv.org/abs/2612.41276) · [PDF](https://arxiv.org/pdf/2612.41276) | **版本**: v1，提交于 2026-12-24 | **作者**: Aymen Fakhreddine | **主题标签**: Other 其他

**中文摘要：** 本文研究对基于大语言模型的智能体的预算受限监督如何在各类指令违规之间分配人工审计。此类监督依赖不完美的监测器和有限审计预算，通常按监测器打分排序选择最可疑动作。按真实似然比排序可在给定分布下最大化总体违规召回率，但总体召回率对各违规类型取平均。基于三个智能体环境、两个工作者模型和10800个标注决策，作者观察到：两个廉价监测器（语义熵与LLM裁判）存在互补盲区；按拟合似然比排序审计在所有预算下捕获裁判所遗漏类型的频率低于随机审计；且聚合指标无法揭示这一点。裁判消融表明盲区主要源于信息缺失。修复盲区可能使匮乏转移到另一监测器遗漏的类型上。作者将补救措施评估为多目标问题，权衡总体召回与最差类型召回；基于监测器分数分层的鲁棒线性规划在所有环境中恢复了被匮乏类型，但其相对优势仅在严重匮乏配置下显著。

**原文摘要（英文）：** We investigate how budget-constrained oversight of agents built on large language models (LLMs) distributes human audits across kinds of instruction violations. Such oversight rests on imperfect monitors and a small audit budget, usually spent on the actions the monitors score as most suspicious. Ranking by the true likelihood ratio of the monitor scores maximizes overall violation recall at a fixed budget under the assumed deployment distribution, but overall recall averages over violation types. Using three agentic environments, two worker models, and 10,800 labeled decisions, we observe: two cheap monitors (semantic entropy and an LLM judge) have complementary blind spots; auditing by a fitted approximation of the likelihood-ratio ranking catches the type the judge misses less often than random auditing would, at every budget we test; and aggregate metrics do not reveal this. A judge ablation shows that one blind spot comes largely from missing information: revealed the principal's true requirement, the judge ranks those violations about as well as the others. Repairing it, however, can move the starvation to the type the remaining monitor misses, and for a worker whose violations are dominated by one type, score-ranked auditing misses whole types even with the informed monitor (an observational finding). We evaluate remedies as a multi-objective problem, trading overall recall against worst-type recall. In pooled evaluation with full calibration labels, a robust linear program over monitor-score strata recovers the starved type in all environments, but its advantage over the best mixture of ranking and random audits is significant only in configurations with severe starvation; selection rules do not improve on a fixed policy. Analyses of the expanded errands dataset followed a plan frozen before three new seeds were collected, including a prospective evaluation on those seeds.

<a id="paper-12"></a>

### 12. 双重对比稀疏自编码器揭示音乐诠释的特征 / Dual-Contrastive Sparse Autoencoders Reveal Features of Musical Interpretation

> **原文**: [arXiv:2612.41246](https://arxiv.org/abs/2612.41246) · [PDF](https://arxiv.org/pdf/2612.41246) | **版本**: v1，提交于 2026-12-24 | **作者**: Jan Chen, Manuel Cherep, Pattie Maes, Nikhil Singh | **主题标签**: Other 其他 | **场景标签**: 代码开发、企业自动化

**中文摘要：** 哲学家和音乐学家长期争论表演的哪些特征属于作品本身、哪些体现诠释方式，而计算证据难以获得：音频嵌入模型将作品身份与表演风格混淆，现有音乐生成器的可解释性工具恢复的字典也混杂两者。本文提出双重对比稀疏自编码器（DC-SAE），利用粗粒度作品级元数据将冻结的音乐变换器残差流分解为作品身份子空间和表演变化子空间。在爵士标准曲、古典作品和流行翻唱语料及两个生成式音乐变换器（MusicGen与Magenta RealTime 2）上，探针与特征画廊支持该分解并呈现可音乐解释的概念。无需表演者监督，变化分支可预测表演者标签（这些语料中与乐器、场地和��作纠缠）。沿单个变化分支特征引导生成会使输出朝特征描述偏移，听者评价其拟合优于替代方案。结果表明生成式音乐变换器包含可恢复、解释和引导的音乐诠释内部表示。

**原文摘要（英文）：** For decades, philosophers and musicologists have debated which features of a performance are constitutive of the work and which express how it is being interpreted. Computational evidence has been hard to assemble: audio embedding models conflate work identity with performance style, and existing interpretability tools for music generators recover flat dictionaries that mix the two. We address this gap with the dual-contrastive sparse autoencoder (DC-SAE), a two-branch sparse autoencoder that uses coarse work-level metadata to factor a frozen music transformer's residual stream into work-identity and performance-variation subspaces. Across jazz-standard, classical-work, and pop-cover corpora of Western art and popular music, and two generative music transformers (MusicGen and Magenta RealTime 2), the resulting decomposition is supported by probes and a feature gallery that surfaces musically interpretable concepts. Without performer supervision, the variation branch predicts performer labels, which on these corpora entangle musicianship with instrumentation, venue, and production. Steering generation along single variation-branch features shifts outputs toward the features' descriptions, which listeners rate as a better fit than alternatives. Together, these results indicate that generative music transformers contain a model-internal representation of musical interpretation that can be recovered, interpreted, and steered.

<a id="paper-13"></a>

### 13. DuetQ：联合优化码本与分配的低比特训练后量化 / DuetQ: Jointly Optimizing Codebooks and Assignments for Low-Bit Post-Training Quantization

> **原文**: [arXiv:2612.41241](https://arxiv.org/abs/2612.41241) · [PDF](https://arxiv.org/pdf/2612.41241) | **版本**: v1，提交于 2026-12-24 | **作者**: Zhexuan Gu, Zonglin Yang, Guan Wang, Yancheng Yuan | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 训练后量化（PTQ）可显著降低大语言模型的部署成本，但在极低比特下保持模型质量仍具挑战。本文提出高效优化框架DuetQ，联合优化PTQ的码本与分配，核心思想是通过等价重构将连续的逐层重建损失与离散量化解耦，且所得量化子问题对仿射量化和非均匀标量码本均有精确解。作者建立了DuetQ的收敛性证明，并给出渐近R线性收敛速率，从理论上论证其高效性。在1B到14B参数的三个LLM上的实验表明，DuetQ在困惑度和平均零样本任务准确率上持续优于竞争性PTQ基线。作者还将DuetQ扩展到扩散变换器，在4比特权重量化下生成图像对全精度的保真度更优，并发布了Mistral-7B和PixArt-Σ的量化检查点。

**原文摘要（英文）：** Post-training quantization (PTQ) substantially reduces the deployment costs of large language models (LLMs), yet preserving model quality remains challenging at extremely low bit widths. In this paper, we propose DuetQ, an efficient optimization framework that jointly optimizes the codebooks and assignments for PTQ. The key idea is to decouple continuous layer-wise reconstruction loss from discrete quantization by an equivalent reformulation. Importantly, the resulting quantization subproblems admit exact solutions for both affine quantizers and nonuniform scalar codebooks. We establish the convergence of the DuetQ method for PTQ. Moreover, we establish an asymptotic R-linear rate of the sequence generated by DuetQ, which justifies its efficiency for PTQ from the theoretical perspective. Extensive experiments across three LLMs with model parameters from 1B to 14B demonstrate that DuetQ consistently outperforms competing PTQ baselines in both perplexity and average zero-shot task accuracy. We also extend DuetQ to diffusion transformers, achieving superior fidelity to full-precision image generations under 4-bit weight quantization. We release quantized checkpoints for Mistral-7B and PixArt-$Σ$ at https://huggingface.co/Pi-y.

<a id="paper-14"></a>

### 14. Parrot：面向深度学习系统组合扰动测试的Pareto引导搜索 / Parrot: Pareto-Guided Search for Compositional Perturbation Testing of Deep Learning Systems

> **原文**: [arXiv:2612.41227](https://arxiv.org/abs/2612.41227) · [PDF](https://arxiv.org/pdf/2612.41227) | **版本**: v1，提交于 2026-12-24 | **作者**: Arooj Arif, Tobias Hartung, Elena Botoeva, Alexandros Koliousis | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 深度学习模型对输入扰动仍脆弱，多种损坏并存时尤甚。组合鲁棒性测试面临两个挑战：扰动空间的组合爆炸，以及在不严重扭曲输入的前提下发现暴露模型弱点的配置。本文提出配置级组合鲁棒性测试的Pareto引导框架Parrot，将测试形式化为双目标优化，利用模态特定指标联合最大化性能退化与输入保真度，并以NSGA-II为默认优化器逼近离散多扰动空间的全局Pareto前沿。在涵盖视觉、自然语言和代码生成的四个基准上（每个基准两种保真度指标：视觉用SSIM和KID，语言与代码用chrF和BERT-F1），Parrot达到98-100%的平均最终Pareto前沿召回（覆盖率），平均惩罚恢复成本（空间）为配置空间的49-78%（十个搜索种子的舍入均值）。结构化查询进一步揭示局部Pareto前沿，发现被全局支配或排除的配置的区域性权衡，同时复用先前评估。

**原文摘要（英文）：** Deep learning models remain vulnerable to input perturbations, particularly when multiple corruptions co-occur. Compositional robustness testing poses two challenges: the combinatorial growth of the perturbation space and identifying configurations that expose model weaknesses without severely distorting the inputs. We present Parrot, a Pareto-guided framework for configuration-level compositional robustness testing. Parrot formulates testing as bi-objective optimisation, jointly maximising performance degradation and input fidelity, measured using modality-specific metrics. Using NSGA-II as its default optimiser, Parrot approximates the global Pareto front of a discrete multi-perturbation space. Across four benchmarks spanning vision, natural language, and code generation, with two fidelity metrics per benchmark (SSIM and KID for vision; chrF and BERT-F1 for language and code), Parrot achieves mean final Pareto front recall (Coverage) of 98-100% and mean penalised recovery costs (Space) of 49-78% of the configuration space, reported as rounded means over ten search seeds. Structural queries further uncover local Pareto fronts, revealing region-specific trade-offs involving configurations dominated globally or excluded from global Pareto analysis, while reusing previous evaluations.

<a id="paper-15"></a>

### 15. 通过大规模物化探索LLM中的论辩知识 / Exploring Argumentative Knowledge in LLMs through Large-Scale Materialization

> **原文**: [arXiv:2612.41160](https://arxiv.org/abs/2612.41160) · [PDF](https://arxiv.org/pdf/2612.41160) | **版本**: v1，提交于 2026-12-24 | **作者**: Martin Diller, Sarah Alice Gaggl, Yujia Hu, Abdul Rehman Huzaifa, Simon Razniewski, Doreen Straß | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 大语言模型的成功很大程度上归功于内化的知识，其性质与范围仍知之甚少，实质性论辩知识（关于争议话题的论证与反驳的知识）尤甚。鉴于LLM日益用于论辩任务和下游论证生成，且论证也被提议作为提升LLM输出准确性、透明性与多样性的推理支架，理解此类知识的范围与质量尤为重要。基于从LLM大规模物化事实知识的近期工作，本文提出并评估一个递归物化论辩知识的流水线，以抽象论证图形式表示，节点代表被视为彼此改述的论证聚类，边代表攻击关系。物化由争议问题发起，通过递归引出反驳来探索该问题诱导的更广泛论辩空间。在四个问题上应用Llama-3.3-70B-Instruct，每个问题产出约47300至57700个论证聚类及100000至108900个有向攻击关系。作者研究了图的生长、结构与内容；针对素食主义问题的初步人工评估表明引出的论证总体构成良好，但也揭示了识别改述与保持攻击关系方面的挑战。

**原文摘要（英文）：** Large language models (LLMs) owe much of their success to internalized knowledge whose nature and scope remain poorly understood. This holds in particular for substantive argumentative knowledge - knowledge of arguments and counterarguments on controversial topics. Understanding the extent and quality of this knowledge is of particular interest as LLMs are increasingly used for argumentative tasks and for generating arguments in downstream applications, and as argumentation has also been proposed as a reasoning scaffold for improving the accuracy, transparency, and diversity of LLM outputs. Building on recent work on large-scale materialization of factual knowledge from LLMs, we present and evaluate a pipeline for recursively materializing argumentative knowledge in the form of abstract argumentation graphs, where nodes represent clusters of arguments judged to be rephrasings of one another and edges represent attacks. The materialization process is initiated by a controversial question. Through the recursive elicitation of counterarguments, we aim to explore the broader argumentative space induced by that question, including arguments concerning subsidiary issues. Applied to four questions using Llama-3.3-70B-Instruct, the pipeline yielded approximately 47,300 to 57,700 argument clusters and 100,000 to 108,900 directed attack relations per question. We investigate the growth, structure, and content of the resulting graphs. A preliminary human evaluation for one of the questions, concerning vegetarianism, suggests that the elicited arguments are generally well formed, while also highlighting challenges in identifying rephrasings and preserving attack relations during consolidation.

<a id="paper-16"></a>

### 16. ODE与SDE之间有利于少步扩散采样的区域 / A Favorable Regime Between ODE and SDE for Few-Step Diffusion Sampling

> **原文**: [arXiv:2612.41046](https://arxiv.org/abs/2612.41046) · [PDF](https://arxiv.org/pdf/2612.41046) | **版本**: v1，提交于 2026-12-24 | **作者**: Yihao Bu, Dan Lian, Zhenguo Gao | **主题标签**: Other 其他

**中文摘要：** 少步扩散采样加剧了ODE与SDE动力学之间的张力。在低函数评估次数（NFE）下，ODE和SDE采样器可达到不同的质量-覆盖率工作点，增加随机性未必提高Recall。因此问题不在于是否应加入随机性，而在于哪些驱动器性质能让随机校正贡献扩散而不失去有限步控制。本文证明该权衡由两个驱动器级量决定：设定ODE-SDE谱上有效扩散水平的渐近协方差Q，以及控制有限步余项的Poisson解范数C_χ。高斯驱动器的C_χ为无穷大，其有限步余项无法被同一界一致控制。平衡Q设定的扩散水平与C_χ设定的有限步控制，形式化了具有中等扩散强度的有界结构化驱动器的有利区域。该区域直接给出结构化校正方法，以shuffled-Lorenz驱动器实现为Fast-Driver Sampler（FDS）。FDS在DiT-XL/2和EDM2上显著提升少步采样质量，优于ODE与SDE基线；在固定NFE下相对ODE将FID在DiT上降低最多17.5%、EDM2上降低15.4%。代码已开源。

**原文摘要（英文）：** Few-step diffusion sampling sharpens the tension between ODE and SDE dynamics. At low numbers of function evaluations (NFE), ODE and SDE samplers can reach different quality--coverage operating points, and added stochasticity need not increase Recall. The challenge is therefore not simply whether stochasticity should be added, but which driver properties allow stochastic correction to contribute diffusion without losing finite-step control. We show that this tradeoff is governed by two driver-level quantities, the asymptotic covariance $Q$, which sets the effective diffusion level on the ODE-to-SDE spectrum, and the Poisson solution norm $C_χ$, which controls the finite-step remainder. Gaussian drivers have $C_χ= \infty$, so this finite-step remainder is not uniformly controlled by the same bound. Balancing the diffusion level set by $Q$ with the finite-step control set by $C_χ$ formalizes a favorable regime for bounded structured drivers with intermediate diffusion strength. This regime directly gives a structured correction method, instantiated as Fast-Driver Sampler (FDS) with the shuffled-Lorenz driver. FDS delivers substantial improvements in few-step sampling quality on DiT-XL/2 and EDM2, outperforming ODE and SDE baselines and advancing the quality--compute frontier of training-free diffusion sampling. At fixed NFE, it reduces FID over ODE by up to 17.5\% on DiT and 15.4\% on EDM2. Code is available in our \href{https://github.com/boolyes1/FDS}{GitHub repository}.

<a id="paper-17"></a>

### 17. 自决策蒸馏：从词元预测到Jev式类型化决策 / Self Decision Distillation: From Token Prediction to Jev-Like Typed Decision Making

> **原文**: [arXiv:2612.41022](https://arxiv.org/abs/2612.41022) · [PDF](https://arxiv.org/pdf/2612.41022) | **版本**: v1，提交于 2026-12-24 | **作者**: Haobo Fu, Weiming Liu, Zhengcheng Wang, Hanlin Yang, Xinzhe Ni, Liang Zhu, Zhe Ni, Wentao Zhou, Baofeng Zhang, Liwen Zhu, Wenkai Fang, Yingsha Xie, Xiliang Zhang, Xianliang Wang, Jiahao Wu, Zihang Ma, Xincheng Yao, Haitong Ma, Stefano V. Albrecht, Shumin Deng, Li Shen, Shuai Li, Jialin Liu, Kai Li, Junliang Xing, Fangyun Zhou, Minwen Deng, Qiang Fu, Wei Yang | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** TypeSafe的System-1模型Jev在System-1决策任务上以更低的成本和延迟比肩前沿大语言模型。本文研究LLM2Jev，即如何在标注任务上把预训练LLM改造为单次前向的Jev模型，在不进行自回归解码的情况下最大化类型化决策质量。由于LLM的准确率常依赖自回归的逐词元推理，本文探索能否将这种推理蒸馏为快速的直觉式决策。为此提出自决策蒸馏（SDD）：LLM将自身推理蒸馏到由其自身初始化、经最小而有效架构修改的Jev学生模型。SDD使用轻量打分头的选项交叉熵损失，以及由自生成推理依据监督的、基于原始语言建模头的选项条件化下一词元预测辅助损失（推理时丢弃）。此外，通过注意力掩码实现的信息瓶颈将依据监督与决策读出耦合，得到优于仅标签监督的决策表示。在多个System-1基准上，SDD在数据效率和最终性能上超过仅标签微调及其他推理蒸馏基线。值得注意的是，SDD微调的Qwen3-4B-Jev在LLM游戏基准Orak上超越更大的零样本前沿模型，端到端服务平均比第二名GPT-6.2 Sol快约40倍、便宜约284倍。

**原文摘要（英文）：** TypeSafe's System-1 model, Jev, matches frontier large language models (LLMs) on System-1 decision tasks at much lower cost and latency. We study LLM2Jev -- how to adapt a pretrained LLM on labeled tasks into a single-pass Jev model to maximize typed decision quality without autoregressive decoding. Since an LLM's accuracy often relies on autoregressive token-by-token reasoning, we ask whether such reasoning can be distilled into fast intuition, i.e., how Jev makes decisions. To this end, we propose Self Decision Distillation (SDD), where an LLM distills its own reasoning into a Jev student initialized from itself with minimal and effective architectural changes. SDD trains the student with (i) a cross-entropy loss over options via a lightweight scoring head and (ii) an auxiliary, option-conditioned next-token prediction loss supervised by self-generated reasoning rationales via the original pretrained language modeling head (discarded at inference). Moreover, an information bottleneck via an attention mask couples rationale supervision with decision readout, leading to better representations for decision making than label-only supervision. Across multiple System-1 benchmarks, SDD improves data efficiency and final performance over label-only fine-tuning and alternative reasoning distillation baselines. Notably, our SDD-fine-tuned Qwen3-4B-Jev surpasses much larger zero-shot frontier LLMs on the LLM game benchmark Orak, while being on average $\sim 40\times$ faster and $\sim 284\times$ cheaper in end-to-end serving than the second-best, GPT-6.2 Sol.

<a id="paper-18"></a>

### 18. 表层、成对还是联合：在可归约不确定性下何时升级上下文选择 / Surface, Pairwise, or Joint: When to Escalate Context Selection under Reducible Uncertainty

> **原文**: [arXiv:2612.41020](https://arxiv.org/abs/2612.41020) · [PDF](https://arxiv.org/pdf/2612.41020) | **版本**: v1，提交于 2026-12-24 | **作者**: Guoquan Qi, Zhilin He, Hongming Zhang, Bo Xu | **主题标签**: Other 其他

**中文摘要：** 当语言智能体的历史超出其上下文预算时，选择保留内容颇具挑战：消息级得分可能偏向重复信息，而成对价值可能遗漏仅在更大集合间显现的冗余。现有方法利用新近性、重要性和相关性检索记忆，在活动上下文与外部记忆之间分页信息，并链接记忆笔记，但仍难以证明固定大小的选择能否保留跨消息联合承载的任务信息。本文提出认证升级（CE），利用证书判定固定大小选择何时最大化保留的任务信息。CE构建表层、成对与联合查询的层级，通过成对比较检测冗余、用联合证书检查代表元素、并在拒绝时触发针对性审计。在精确查询下，接受可保证单调次模目标的最优性；审计可在分析的recap及不相交copy-plus-recap族上恢复最优解。使用提示式评判模型时，同一检验可作为语言智能体的实用停止准则。本文还在共享词预算下区分选择遗漏与压缩损失，说明仅靠压缩无法恢复选择阶段丢失的信息。在受控任务与智能体基准上，CE在答案准确率和证据保留方面优于查询无关的压缩。

**原文摘要（英文）：** When a language agent's history exceeds its context budget, selecting what to retain is challenging because message-level scores can favor repeated information, while pairwise values can miss redundancy that emerges only across larger sets. Existing methods retrieve memories using recency, importance, and relevance, page information between active context and external memory, and link memory notes. However, they remain limited in certifying whether a fixed-size selection preserves task information carried jointly across messages. We introduce Certified Escalation (CE), which uses a certificate to establish when a fixed-size selection maximizes retained task information. We first characterize a hierarchy of surface, pairwise, and joint queries that guides CE to detect redundancy through pairwise comparisons, check representatives with a joint certificate, and trigger a targeted audit upon rejection. Under exact queries, acceptance guarantees optimality for monotone submodular objectives, while auditing recovers an optimum on the analyzed recap and disjoint copy-plus-recap families. With prompted judges, the same check provides a practical stopping test for language agents. We further separate selection omission from compression loss under a shared word budget, showing why compression alone cannot recover information lost during selection. Across controlled tasks and agent benchmarks, CE improves answer accuracy and evidence retention over query-agnostic compression.

<a id="paper-19"></a>

### 19. GCL-MAD：面向LLM多智能体辩论的图引导冲突定位 / GCL-MAD: Graph-Guided Conflict Localization for LLM Multi-Agent Debate

> **原文**: [arXiv:2612.41017](https://arxiv.org/abs/2612.41017) · [PDF](https://arxiv.org/pdf/2612.41017) | **版本**: v1，提交于 2026-12-24 | **作者**: Qiqi Wan, Jingyun Zhang, Hao Peng, Li Sun, Zhenhao Huang, Na Han, Cunli Mao, Min He, Hui Lin | **主题标签**: Multi-Agent 多智能体

**中文摘要：** 多智能体辩论（MAD）已成为提升大语言模型推理能力的前沿范式，但现有MAD的最终决策可能受表达更流畅或更自信的论点影响，而非推理本身的正确性；同时，中间推理错误常嵌入看似完整的推理轨迹中，难以定位导致错误结论的具体步骤。为此，本文提出GCL-MAD，一个结构化多智能体辩论框架，将辩论从交换完整推理轨迹转变为对可验证认知组件的推理。具体而言，具有互补角色的智能体输出被组织为结构化字段（如答案、假设、质疑点或边界条件），每个填充字段表示为一个认知组件节点。图构建智能体将这些组件间的潜在关系组织为认知冲突图，冲突边带有描述其底层原因的明确依据。在该图引导下，GCL-MAD识别与冲突相关的边及其关联组件，仅在这些区域进行针对性验证，而非重新验证完整推理轨迹。在六个推理基准和两个骨干模型上的实验表明，GCL-MAD持续提升推理性能，并通过局部化验证支持更可靠的答案修正。

**原文摘要（英文）：** Multi-agent debate (MAD) has emerged as a promising paradigm for improving the reasoning capabilities of large language models. However, final decisions in existing MAD may be influenced by arguments presented with greater fluency or confidence rather than the actual correctness of reasoning. Moreover, intermediate reasoning errors are often embedded within plausible complete reasoning trajectories, making it difficult to identify which specific steps are responsible for an incorrect conclusion. To address these limitations, we propose \method{}, a structured multi-agent debate framework that shifts debate from exchanging complete reasoning trajectories to reasoning about verifiable epistemic components. Specifically, outputs from agents with complementary roles are organized into structured fields, such as an answer, assumptions, or skeptical points or boundary conditions, with each populated field represented as one epistemic component node. Based on these components, a graph-construction agent organizes potential relationships among these components into an Epistemic Conflict Graph, where conflict edges are associated with explicit rationales describing their underlying causes. Guided by this graph, \method{} identifies conflict-related edges and their associated components, enabling targeted verification only within these regions rather than re-verifying complete reasoning trajectories. Experiments across six reasoning benchmarks and two backbone models show that \method{} consistently improves reasoning performance and supports more reliable answer correction through localized verification.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/25 17:30:06（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. Ramulus：支持从最初构想到问题终结的持续性研究的多智能体系统 / Ramulus: A Multi-Agent System for Sustained Research, from First Idea to Closure [arXiv:2612.41435](https://arxiv.org/abs/2612.41435)
2. MO-GEPA：反思式文本演化中的帕累托感知多目标搜索 / MO-GEPA: Pareto-Aware Multi-Objective Search in Reflective Text Evolution [arXiv:2612.41428](https://arxiv.org/abs/2612.41428)
3. 末位记忆：具有有界净损失的有损代码智能体存储记录 / Memory in the Last Place: Stored Records for Coding Agents with a Bounded Net Loss [arXiv:2612.41406](https://arxiv.org/abs/2612.41406)
4. RSI-Galaxy：面向通用智能体的演化、扩展与内化框架 / RSI-Galaxy: Evolve, Scale and Internalize Harness for General Agents [arXiv:2612.41368](https://arxiv.org/abs/2612.41368)
5. NumericBridge：大规模缓解现有GPU与NPU栈中的数值差异 / NumericBridge: Mitigating Numerical Discrepancies in Existing GPU and NPU Stacks at Scale [arXiv:2612.41334](https://arxiv.org/abs/2612.41334)
6. 断连智能体何时可以行动？陈旧状态下的预算化策略租约与安全弃权 / When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State [arXiv:2612.41317](https://arxiv.org/abs/2612.41317)
7. MurdokuBench：具有可验证解的交互式多模态推理基准 / MurdokuBench: Interactive Multimodal Reasoning with Verifiable Solutions [arXiv:2612.41301](https://arxiv.org/abs/2612.41301)
8. 超越目标分数优化：临床AI智能体的安全门控递归自我改进 / Beyond target-score optimization: safety-gated recursive self-improvement of clinical AI agents [arXiv:2612.41292](https://arxiv.org/abs/2612.41292)
9. HyLin：面向高效长上下文视觉-语言模型的模态感知混合注意力 / HyLin: Modality-Aware Hybrid Attention for Efficient Long-Context Vision-Language Models [arXiv:2612.41283](https://arxiv.org/abs/2612.41283)
10. RL4BEM：面向建筑能源管理的强化学习框架 / RL4BEM: a Reinforcement Learning Framework for Building Energy Management [arXiv:2612.41278](https://arxiv.org/abs/2612.41278)
11. 审计匮乏：预算受限的LLM智能体监督如何忽视违规类型及修复方案 / Audit Starvation: When Budget-Constrained Oversight of LLM Agents Neglects Violation Types, and What Fixes It [arXiv:2612.41276](https://arxiv.org/abs/2612.41276)
12. 双重对比稀疏自编码器揭示音乐诠释的特征 / Dual-Contrastive Sparse Autoencoders Reveal Features of Musical Interpretation [arXiv:2612.41246](https://arxiv.org/abs/2612.41246)
13. DuetQ：联合优化码本与分配的低比特训练后量化 / DuetQ: Jointly Optimizing Codebooks and Assignments for Low-Bit Post-Training Quantization [arXiv:2612.41241](https://arxiv.org/abs/2612.41241)
14. Parrot：面向深度学习系统组合扰动测试的Pareto引导搜索 / Parrot: Pareto-Guided Search for Compositional Perturbation Testing of Deep Learning Systems [arXiv:2612.41227](https://arxiv.org/abs/2612.41227)
15. 通过大规模物化探索LLM中的论辩知识 / Exploring Argumentative Knowledge in LLMs through Large-Scale Materialization [arXiv:2612.41160](https://arxiv.org/abs/2612.41160)
16. ODE与SDE之间有利于少步扩散采样的区域 / A Favorable Regime Between ODE and SDE for Few-Step Diffusion Sampling [arXiv:2612.41046](https://arxiv.org/abs/2612.41046)
17. 自决策蒸馏：从词元预测到Jev式类型化决策 / Self Decision Distillation: From Token Prediction to Jev-Like Typed Decision Making [arXiv:2612.41022](https://arxiv.org/abs/2612.41022)
18. 表层、成对还是联合：在可归约不确定性下何时升级上下文选择 / Surface, Pairwise, or Joint: When to Escalate Context Selection under Reducible Uncertainty [arXiv:2612.41020](https://arxiv.org/abs/2612.41020)
19. GCL-MAD：面向LLM多智能体辩论的图引导冲突定位 / GCL-MAD: Graph-Guided Conflict Localization for LLM Multi-Agent Debate [arXiv:2612.41017](https://arxiv.org/abs/2612.41017)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
