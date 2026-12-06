---
title: 22 篇 Agent 相关候选论文速览（2026-12-04）
description: 2026-12-04 从 arXiv cs.AI 当日列表初筛 22 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。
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
abbrlink: 13755
date: 2026-12-04 17:30:00
---

本文从 papers.cool/arxiv/cs.AI 当日列表按关键词初筛，共检查 25 篇论文，得到 22 篇 Agent 相关候选论文。候选集仍需逐篇复核；主题和场景标签由关键词规则生成且可能重叠，arXiv 预印本结论应结合原文和实验设置判断。

**自动化整理说明：** 以下中文摘要为机器辅助翻译/概括，可能存在遗漏或错误。涉及医学、航空、安全等高风险领域的结论请直接核对原论文。

**主题概览：** Other 其他（16 篇，标签可重叠）、Safety 安全对齐（2 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [FireAnt：高效的端上智能体手机控制](#paper-1) — Other 其他
2. [GLANCE：面向脑-语言句子检索的神经与上下文嵌入全局-局部对齐](#paper-2) — Safety 安全对齐
3. [有限二维铺砌问题的混合整数优化方法](#paper-3) — Other 其他
4. [风格还是签名？拉取请求中AI编程智能体的表情符号指纹](#paper-4) — Other 其他
5. [等待哥德尔：自我改进的智能体在改进能力上有提升吗？](#paper-5) — Other 其他
6. [MedLean：在MLLM时代重振形式化医疗验证作为安全世界模型的一小步](#paper-6) — Safety 安全对齐
7. [USC AIHub：面向高等教育的共享生成式AI基础设施的设计与实证表征](#paper-7) — Other 其他
8. [StageGate-RSI：面向智能体漏洞发现的阶段解耦归因与统计门控递归自我改进](#paper-8) — Evolution 自我进化
9. [HealthOpsBench：门诊神经科的行政管理工作](#paper-9) — Other 其他
10. [EVA-Reason：学习自适应证据获取的神经影像推理](#paper-10) — Other 其他
11. [掩码扩散语言模型的多跳注意力图采样](#paper-11) — Other 其他
12. [面向RMFS订单-货架联合优化的两阶段LLM驱动通用框架](#paper-12) — Engineering 工程架构
13. [CADAgentBench：在端到端机械工程工作流上评测LLM智能体](#paper-13) — Evaluation 评估基准
14. [廉价约会？测量智能体AI情感诈骗的成本](#paper-14) — Other 其他
15. [RLVR让智能体赢得更多，但推理未必更可靠](#paper-15) — Other 其他
16. [TraceMetis：迈向智能体可理解性](#paper-16) — Other 其他
17. [从静态组合到在线切换：基于轨迹感知选择的鲁棒MaxSAT随机局部搜索](#paper-17) — Other 其他
18. [ESTA-Mem：将多智能体轨迹编译为可审计记忆以支持高分辨率视觉推理](#paper-18) — Memory 记忆系统、Multi-Agent 多智能体
19. [诊断智能体生成代码中的状态有效性](#paper-19) — Other 其他
20. [谁偷了我的重力？在常规玩法之外探测前沿模型](#paper-20) — Other 其他
21. [使用决策树和神经网络评估知识产权相关纠纷调解的风险因素](#paper-21) — Other 其他
22. [HyFi-Flow：面向混合金融数据合成的依赖保持潜在生成](#paper-22) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 16 |
| Safety 安全对齐 | 2 |
| Evolution 自我进化 | 1 |
| Engineering 工程架构 | 1 |
| Evaluation 评估基准 | 1 |
| Memory 记忆系统 | 1 |
| Multi-Agent 多智能体 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 决策支持 | 3 |
| 企业自动化 | 2 |
| 创意与内容 | 1 |
| 科学研究 | 1 |
| 信息检索与问答 | 1 |
| 代码开发 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. FireAnt：高效的端上智能体手机控制 / FireAnt: Efficient on-device agentic phone control

> **原文**: [arXiv:2612.06285](https://arxiv.org/abs/2612.06285) · [PDF](https://arxiv.org/pdf/2612.06285) | **版本**: v1，提交于 2026-12-03 | **作者**: Amir Jalalirad, Tribhuvanesh Orekondy, Aleix Torres-Camps, Alex Batlle Casellas, Aleksandr Ermolov, Arnau Padres Masdemont, Motasem Alfarra, Dharmesh Tailor, Corrado Rainone, Davide Belli, Suparna S Nair, Christos Louizos, Jordi Ros-Giralt, Ork de Rooij, Arash Behboodi, Bence Major | **主题标签**: Other 其他

**中文摘要：** 多数自主手机控制研究将效率视为纯智能体设计问题，即缩小或加速策略，而忽略几乎总是通过截图和视觉语言模型驱动的真实GUI应用环境。本文主张效率是环境与智能体的端到端属性，应从一开始联合设计。作者提出API优先的FireAnt框架：目标应用以轻量FastAPI服务器模拟替代完整GUI栈，为数据生成和训练提供廉价可扩展的基础；智能体仅在结构化API上规划与行动，不基于像素；可移植动作层协调模拟训练环境与真实端上部署环境的接口差异，使同一策略无需重训练即可部署。在MobileWorld和MobileGym++上，该策略在成功率与效率上帕累托优于基于GUI的前沿通用基线，并能在端上内存和延迟约束下高效控制真实手机应用。

**原文摘要（英文）：** Most work on autonomous phone control treats efficiency as a question of agent design alone: shrink or speed up the policy while leaving the environment it acts in - almost always a real, GUI-first application, driven through screenshots and a vision-language backbone - untouched. This default is not incidental: public benchmarks that control include the controlling of real apps don't offer workarounds when those apps only expose GUI as interfacing option. As a result, the strongest available agents for that interface are large vision-language models (LVMs). Attempts at increasing system efficiency start from LVMs as starting point, rather than as a property of the system as a whole. We argue efficiency is instead an end-to-end property of the environment and the agent together, and should be designed for jointly from the outset. We instantiate this view with an API-first framework for agentic phone control, called FireAnt: target applications are mocked as lightweight FastAPI servers rather than full GUI stacks, giving a cheap, scalable substrate for data generation and training; the agent plans and acts exclusively over these structured APIs, never over pixels; and a Portable Action Layer reconciles the interface differences between this mocked training-time environment and the real, on-device target environment, so the same policy deploys to either without retraining. Our harness is also flexible and enables different common agentic functionalities (like context management or safety). Training with the mock environments and the Portable Action Layer, the resulting policy Pareto-dominates the GUI-grounded and frontier general-purpose baselines in success rate versus efficiency on both MobileWorld and MobileGym++, and we show it enables efficient control of real phone applications under the memory and latency constraints of on-device deployment.

<a id="paper-2"></a>

### 2. GLANCE：面向脑-语言句子检索的神经与上下文嵌入全局-局部对齐 / GLANCE: Global-Local Alignment of Neural and Contextual Embeddings for Brain-Language Sentence Retrieval

> **原文**: [arXiv:2612.06225](https://arxiv.org/abs/2612.06225) · [PDF](https://arxiv.org/pdf/2612.06225) | **版本**: v1，提交于 2026-12-03 | **作者**: Mehrnaz Asadi, Parsa Razmara, Saba A. Farahani, S. Alireza Seyyed Mousavi, Hung Cao, Amir M. Rahmani, Terence D. Sanger | **主题标签**: Safety 安全对齐

**中文摘要：** 从神经活动中识别听到的语言需要将分布式的时变脑信号与语言表示对齐。本文提出GLANCE框架，用于自然观影条件下立体脑电（sEEG）的句子检索，结合循环时间编码、空间注意力以及互补的全局与局部匹配路径：全局路径将神经句子表示与候选句嵌入对齐，局部路径将时间分辨的神经特征与上下文候选词嵌入比较，无需词起始监督或固定词-时间对齐。训练采用考虑重复文本的多正样本对比目标、冻结文本特征的轻量适配及全/部分遮蔽神经视图对。在Brain Treebank四位被试的13次记录、时间分块划分下，100路片内检索中GLANCE被试平均Recall@10为15.13%（标准候选）和14.20%（时长匹配候选），所有13次记录均超过10%的随机排序基准。

**原文摘要（英文）：** Identifying heard language from neural activity requires models that align distributed, time-varying brain signals with linguistic representations. We introduce GLANCE (Global-Local Alignment of Neural and Contextual Embeddings), a framework for sentence retrieval from stereo-electroencephalography (sEEG) recorded during naturalistic movie viewing. GLANCE combines recurrent temporal encoding and spatial attention with complementary global and local matching pathways. The global pathway aligns a neural sentence representation with candidate sentence embeddings, while the local pathway compares time-resolved neural features with contextual candidate-word embeddings, without requiring word-onset supervision or a fixed word-to-time alignment. Training combines a multi-positive contrastive objective that accounts for repeated transcripts, lightweight adaptation of frozen text features, and paired full and partially masked neural views. We evaluate GLANCE on 13 recordings from four Brain Treebank participants using temporally blocked splits. Under 100-way within-movie retrieval, GLANCE achieves subject-averaged Recall@10 of 15.13% with standard candidates and 14.20% with duration-matched candidates. Mean Recall@10 exceeds the 10% random-ranking reference in all 13 recordings under both protocols. These findings support global-local embedding alignment for retrieving heard sentences from intracranial activity during naturalistic movie viewing.

<a id="paper-3"></a>

### 3. 有限二维铺砌问题的混合整数优化方法 / A Mixed-Integer Optimization Approach for Finite 2D Tiling Problems

> **原文**: [arXiv:2612.06175](https://arxiv.org/abs/2612.06175) · [PDF](https://arxiv.org/pdf/2612.06175) | **版本**: v1，提交于 2026-12-03 | **作者**: Yossi Daniel, Hillel Kugler | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 二维多边形铺砌因有效排列的组合爆炸而成为具有挑战性的优化任务。本文提出混合整数二阶锥规划（MI-SOCP）框架，将连续搜索空间映射到离散格点网格，通过受网格限制的平移产生初始近似解；随后微调优化（FTO）阶段将这些离散平移细化为连续坐标。为保证大变量空间上的可计算性，高效的几何预处理流水线在优化前剪除对称和冗余的拓扑状态。在基准七巧板难题上的实验表明，该方法高效产生高质量近似解，并进一步细化为满足严格数值几何判据的连续坐标构型。该方法可推广至三维及其他二维铺砌问题，在DNA计算、先进制造中的堆积结构及空间优化方面具有潜在应用。

**原文摘要（英文）：** Two-dimensional (2D) polygonal tiling presents challenging optimization tasks due to the combinatorial explosion of valid arrangements. We introduce a mixed-integer second-order cone programming (MI-SOCP) framework that maps the continuous search space to a discrete lattice grid, producing initial approximate solutions with grid-restricted translations. A final Fine-Tuning Optimization (FTO) stage then refines these discrete translations into continuous coordinates. To ensure computational tractability over large variable spaces, an efficient geometric preprocessing pipeline prunes symmetric and redundant topological states prior to optimization. Experiments on benchmark Tangram puzzles demonstrate that this approach efficiently yields high-quality approximate solutions, which are subsequently refined into continuous-coordinate configurations that satisfy a strict numerical geometric criterion. Our method can be generalized to 3D and other 2D tiling problems, with potential applications to DNA computing, to packing structures for advanced manufacturing and to spatial optimization.

<a id="paper-4"></a>

### 4. 风格还是签名？拉取请求中AI编程智能体的表情符号指纹 / Style or Signature? Emoji Fingerprints of AI Coding Agents in Pull Requests

> **原文**: [arXiv:2612.06172](https://arxiv.org/abs/2612.06172) · [PDF](https://arxiv.org/pdf/2612.06172) | **版本**: v1，提交于 2026-12-03 | **作者**: Zainb Maged Arafa Zahran, Fatma Yousuf Mohamed Abu Al Wafa, Wafaa Mohamed Elsayed Ahmed, Mostafa Mohamed Mostafa Mohamed Elsayed, Timofey Sanko, Yuan Tian | **主题标签**: Other 其他 | **场景标签**: 企业自动化

**中文摘要：** AI编程智能体如今在GitHub上开启数百万拉取请求（PR），其描述常含表情符号。若每个智能体以自己的方式使用表情符号，它们可作为指纹揭示PR的作者。但许多表情符号来自模板：工具或其配置添加到大量PR的页脚、标题前缀等文本，而非智能体为该PR撰写的内容。基于模板的指纹反映的是工具签名而非智能体风格。作者在AIDev语料���来自六种AI编程智能体的769万条PR）上，使用严格的Unicode表情符号与GitHub短代码检测器（排除ASCII颜文字）及分离模板文本与撰写文本的频率过滤器考察这一区别。41%的PR含表情符号，但移除模板后仅8.4%仍含，约五分之四含表情符号的PR只含模板表情符号。标题模板对Google Jules影响最大。智能体撰写的表情符号在密度、位置和范围上仍存在差异，在训练未见过的仓库上识别智能体的macro-F1达0.62，远高于随机的0.17。因此AI编程智能体的表情符号指纹主要是签名，但智能体特有风格仍然存在；使用PR文本描述或识别智能体的研究应先移除模板。

**原文摘要（英文）：** AI coding agents now open millions of pull requests (PRs) on GitHub, and their descriptions often contain emoji. If each agent uses emoji in its own way, emoji could act as a fingerprint that reveals which agent wrote a PR. However, many of these emoji come from templates: footers, title prefixes and other text that the tool or its configuration adds to many PRs, rather than text the agent writes for that PR. A fingerprint built on templates would reflect the tool's signature, not the agent's style. We examine this distinction on AIDev, a corpus of 7.69M PRs from six AI coding agents, using a strict detector of Unicode emoji and GitHub shortcodes (ASCII emoticons excluded) and a frequency-based filter that separates template text from composed text. Of all PRs, 41% contain an emoji, but only 8.4% still do once templates are removed: about four in five emoji-bearing PRs contain template emoji only. Title templates matter most for Google's Jules, whose titles often open with a fixed emoji persona prefix. The emoji that agents do compose still differ across agents in density, position and range, and on their own identify the agent well above chance in repositories unseen during training (macro-F1 0.62 vs. 0.17 for chance). The emoji fingerprint of AI coding agents is therefore mostly signature, but an agent-specific style remains. Studies that use PR text to describe or identify agents should remove templates first, since templates inflate the differences between agents.

<a id="paper-5"></a>

### 5. 等待哥德尔：自我改进的智能体在改进能力上有提升吗？ / Waiting for Gödel: Do Self-Improving Agents Improve at Improving?

> **原文**: [arXiv:2612.06167](https://arxiv.org/abs/2612.06167) · [PDF](https://arxiv.org/pdf/2612.06167) | **版本**: v1，提交于 2026-12-03 | **作者**: Anja Surina, Thomas Foster, Louis Kirsch, Edward Hughes | **主题标签**: Other 其他

**中文摘要：** 递归自我改进（RSI）是一种反馈循环，即对系统的改进也使其更善于产生进一步改进。随着AI模型参与其后继模型的研发，衡量这一反馈强度日益重要。试图通过寻找加速的基准表现来检测RSI可能有误导性——基准改进不一定隔离出系统产生进一步改进能力的变化。本文区分自我改进智能体的两种角色：执行修改的编辑者和被修改的目标。通过比较初始智能体与自我修改后的智能体作为相同目标的编辑者，可量化模型的递归自我改进能力。作者将该方法应用于五种模型、三个基准上的智能体框架自我修改。结果显示，自我改进提升了所有模型的验证任务表现，但演化出的编辑者并不持续产生比初始版本更好的编辑，即使对编辑者优势进行显式选择也是如此；不过其每次编辑产生的token更少。作者重新审视先前工作中看似矛盾的证据，发现仅修改提示即可大幅缩小所报告的演化编辑者优势。

**原文摘要（英文）：** Recursive self-improvement (RSI) is a feedback loop in which improvements to a system also make it better at producing further improvements. As AI models contribute to the research and engineering behind their successors, measuring the strength of this feedback becomes increasingly important. Attempting to detect RSI by looking for accelerating benchmark performance can be misleading - benchmark improvements do not necessarily isolate changes in a system's ability to produce further improvements. We distinguish two roles of a self-improving agent: the editor making a modification and the target being modified. By comparing initial and self-modified agents as editors of the same targets, we can quantify a model's capability to recursively self-improve. We apply our evaluation method to the self-modification of agent harnesses across five models and three benchmarks. Our results show that self-modification improves validation task performance across all models, but evolved editors do not consistently produce better edits than their initial counterparts, even with explicit selection for editor advantage. They do, however, generate fewer tokens per edit. We revisit apparently conflicting evidence from prior work and find that a simple prompt change substantially narrows the reported advantage of evolved editors. By isolating changes in improving ability, our methodology can inform efforts to understand and steer recursive self-improvement.

<a id="paper-6"></a>

### 6. MedLean：在MLLM时代重振形式化医疗验证作为安全世界模型的一小步 / MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs

> **原文**: [arXiv:2612.06157](https://arxiv.org/abs/2612.06157) · [PDF](https://arxiv.org/pdf/2612.06157) | **版本**: v1，提交于 2026-12-03 | **作者**: Zhihao Tang, Chao Li, Jun Zhao | **主题标签**: Safety 安全对齐

**中文摘要：** 形式化医疗验证将临床指南编码为数理逻辑以审计医疗方案，但传统工具因编码负担重、病历需人工提取和输出不透明而停滞。多模态与大语言模型（MLLM/LLM）擅长临床文本处理，但在检测缺失时仍会释放禁忌疗法并遗漏强制临床职责。本文研究形式化医疗验证能否与MLLM并存并作为其交互式安全世界模型。聚焦肿瘤学，作者提出两阶段Lean 4框架MedLean：离线编译器与Z3全空间审计器（MedLean-Compiler）覆盖四份NCCN和CSCO指南（1,861条可执行规则）；在线验证内核经23个机器检查定理证明（MedLean-Verifier）。静态审计发现362处二元负默认泄漏及指南原文中的真实矛盾。在428个多癌种病例上，MedLean使DeepSeek-V4.1-Flash和GPT-6.2-Astra的高风险释放降至0%，整体方案认证率升至98.4%和100%。二元规则引擎会使强制职责完成度低于未验证LLM；安全优先模型部分通过保守省略实现基础认证，需配合咨询目标问责机制。

**原文摘要（英文）：** Formal medical verification encodes clinical guidelines into mathematical logic to audit care plans, yet traditional tools stalled under heavy coding burdens, manual record extraction, and opaque outputs. Conversely, multimodal and large language models (MLLMs and LLMs) excel at clinical text processing but still release contraindicated therapies under missing tests and omit mandatory clinical duties. We investigate whether formal medical verification can be revived alongside MLLMs as their interactive safety world model. Focusing on oncology, we introduce MedLean, a two-stage Lean 4 framework comprising an offline compiler and Z3 full-space auditor (MedLean-Compiler) over four NCCN and CSCO guidelines (1,861 executable rules) and an online verification kernel proved across 23 machine-checked theorems (MedLean-Verifier). Static auditing uncovers 362 binary negative-default leaks alongside genuine published-guideline contradictions. Across 428 multi-cancer cases with DeepSeek-V4.1-Flash and GPT-6.2-Astra, MedLean drives high-risk releases to 0% and lifts whole-plan certification to 98.4% and 100%. Binary rule engines actively degrade mandatory-duty completion below unverified LLMs, and safety-first models achieve full base certification partly through conservative omission unless paired with consultation-target accountability.

<a id="paper-7"></a>

### 7. USC AIHub：面向高等教育的共享生成式AI基础设施的设计与实证表征 / USC AIHub: Design and Empirical Characterization of Shared Generative AI Infrastructure for Higher Education

> **原文**: [arXiv:2612.06141](https://arxiv.org/abs/2612.06141) · [PDF](https://arxiv.org/pdf/2612.06141) | **版本**: v1，提交于 2026-12-03 | **作者**: Nathan Elger, Jun Zhou, Ben Torkian, Adam Frederiksen, Myk Milligan, Bob Doran, David Reddy, Beth Woods, Harry Jenkins, Chris Drake, Austin Blackwell, Paul Sagona | **主题标签**: Other 其他 | **场景标签**: 创意与内容

**中文摘要：** 大学在管理GPU容量、服务治理和模型集成的约束下，面临日益增长的生成式AI需求。本文介绍USC AIHub，一个大学自托管的生成式AI服务，在配备四块NVIDIA H100 GPU的服务器上集成Open WebUI、LiteLLM、Ollama和vLLM。作者通过四类代表性工作负载（学术问答、智能体编程、检索增强生成和多模态图像理解）及并发推理基准对平台进行表征。在1,500条MMLU请求、五种模型上，Nemotron实现92.7%端到端任务成功率；GPT-OSS-20B实现91.3%，中位延迟0.62秒。GPT-OSS-20B直接生成通过92.1%的HumanEval任务。RAG使知识覆盖的SciQ问题成功率从93.9%提升至99.0%，近期机构文档问题从14.6%提升至53.1%。两个多模态模型正确回答全部360道受控合成视觉问题，并在视觉证据缺失时适当弃权。本地vLLM基准显示并发1-64范围内输出token吞吐量提升16.8倍，但首token延迟增加（该测试不含网关开销）。结果刻画了共享大学AI基础设施的能力与局限，为机构AI服务部署和容量规划提供实证基础。

**原文摘要（英文）：** Universities face growing demand for generative AI while managing constraints in GPU capacity, service governance, and model integration. We present USC AIHub, a university-hosted generative AI service integrating Open WebUI, LiteLLM, Ollama, and vLLM on a server equipped with four NVIDIA H100 GPUs. We characterize the platform through four representative workload families: academic question answering, agentic programming, retrieval-augmented generation (RAG), and multimodal image understanding, complemented by a concurrent inference benchmark.
  On 1,500 MMLU requests across five models, Nemotron achieves 92.7\% end-to-end task success, while GPT-OSS-20B achieves 91.3% with a median latency of 0.62 seconds. Direct GPT-OSS-20B generation passes 92.1% of HumanEval tasks, outperforming the evaluated Codex configurations while requiring substantially less runtime and fewer reported tokens in the first Codex run. RAG improves task success from 93.9% to 99.0% on knowledge-covered SciQ questions and from 14.6% to 53.1% on recent institutional-document questions under provisional AI-assisted grading. Both evaluated multimodal models correctly answer all 360 controlled synthetic visual questions and appropriately abstain when visual evidence is unavailable and abstention is permitted. A local vLLM benchmark demonstrates a 16.8-fold increase in output-token throughput across concurrency limits of 1--64, accompanied by increased first-token latency. This backend-only test excludes gateway overhead.
  These results characterize the capabilities and limitations of shared university AI infrastructure and highlight workload-dependent trade-offs among correctness, response coverage, retrieval effectiveness, and inference efficiency. The study provides an empirical foundation for institutional AI service deployment and future capacity planning.

<a id="paper-8"></a>

### 8. StageGate-RSI：面向智能体漏洞发现的阶段解耦归因与统计门控递归自我改进 / StageGate-RSI: Stage-Decoupled Attribution and Statistically Gated Recursive Self-Improvement for Agentic Vulnerability Discovery

> **原文**: [arXiv:2612.06134](https://arxiv.org/abs/2612.06134) · [PDF](https://arxiv.org/pdf/2612.06134) | **版本**: v1，提交于 2026-12-03 | **作者**: Jingyang Lu, Jingwei Zhang, Jialin Yu, Ting Liu, Huang Xia, Ke Huang, Paul Zhou, Shawn Yang, Yang Chen, Huayi Li, Yulong Zhang, Zhixian Yan | **主题标签**: Evolution 自我进化 | **场景标签**: 科学研究

**中文摘要：** 由大语言模型驱动的自主漏洞发现智能体有望审计生产代码库，但让其从自身执行轨迹递归自我改进（RSI）面临三大障碍：历史基准污染泄漏标签或反转修复前后极性；修复后特异性崩塌，端到端智能体修复前召回率达74.84%-76.96%但修复后特异性接近随机（39.22%-43.12%）；高方差随机优化使朴素反思演化过拟合验证噪声。本文提出StageGate-RSI框架：首先通过五阶段自动整理流水线构建两个零泄漏配对基准（PairVuln-Multi含203对提交，PairVuln-Single含1,241对）；其次用教师强制假设卡将阶段一假设生成与阶段二智能体验证解耦；最后设计包含四象限对比配对反思和预注册多门统计防御协议的七槽RSI外循环。阶段解耦归因显示，PairVuln-Single上56.9%的端到端修复后误报源于阶段一修复后主题偏移；修复前假设强制使修复后特异性提升32.36个百分点至75.48%，配对准确率提升14.25点至73.23%。仅位置卡下约70%的阶段二修复后误报转向无关的次要代码异味。门控RSI外循环消除赢家诅咒与阈值漂移，确认带来2.26个百分点搜索增益和1.83点保留验证增益（特异性6.67点）。

**原文摘要（英文）：** Autonomous vulnerability discovery agents powered by large language models (LLMs) hold promise for auditing production codebases, yet enabling them to recursively self-improve (RSI) from their own execution trajectories faces three obstacles: (i) historical benchmark contamination that leaks ground-truth labels or inverts pre/post-fix polarity; (ii) a post-fix specificity collapse, where end-to-end agents achieve high pre-fix recall (74.84%-76.96%) but near-random post-fix specificity (39.22%-43.12%); and (iii) high-variance stochastic optimization, where a 14%-15% per-sample trajectory flip rate causes naive reflective evolution to overfit validation noise or trade recall for specificity. We introduce StageGate-RSI, a framework for evaluating and recursively self-improving such agents. First, we construct two zero-leakage paired benchmarks (PairVuln-Multi, 203 commit pairs; PairVuln-Single, 1,241 commit pairs) via a five-stage automated curation pipeline. Second, we decouple Stage-1 hypothesis generation from Stage-2 agentic verification using Teacher-Forced Hypothesis Cards. Third, we design a seven-slot RSI outer loop featuring four-quadrant contrastive pair reflection and a pre-registered multi-gate statistical defense protocol. Stage-decoupled attribution reveals that 56.9% of end-to-end post-fix false positives on PairVuln-Single stem from Stage-1 post-fix topic shift; pre-fix hypothesis forcing lifts post-fix specificity by 32.36 percentage points to 75.48% and paired accuracy by 14.25 points to 73.23%. Under location-only cards, about 70% of Stage-2 post-fix false alarms pivot to unrelated secondary code smells. Finally, our gated RSI outer loop neutralizes the Winner's Curse and threshold shifts, achieving a confirmed 2.26 percentage point search gain and a 1.83 point held-out validation gain (6.67 points specificity) via section-bounded base rubric evolution.

<a id="paper-9"></a>

### 9. HealthOpsBench：门诊神经科的行政管理工作 / HealthOpsBench: Administrative Work in Outpatient Neurology

> **原文**: [arXiv:2612.06078](https://arxiv.org/abs/2612.06078) · [PDF](https://arxiv.org/pdf/2612.06078) | **版本**: v1，提交于 2026-12-03 | **作者**: Umang Malik, Sohil Bhagat, Mayank Kumar, Shuvi Shrivastava, Suhana Bedi, Aditya Narayan | **主题标签**: Other 其他

**中文摘要：** 现有医疗智能体基准大多聚焦临床工作，但诊疗实践的运转和收费很大程度上依赖行政事务。本文提出HealthOpsBench，包含来自美国门诊神经科真实去标识化记录的40项行政任务：6项传真事先授权、13项支付方门户网站事先授权、12项理赔决定和9项转诊接收。智能体需跨就诊记录、行政记录、扫描文档和账单历史查找并核对证据，随后交付下游所需的输出（如可提交的支付方表格或有依据的理赔决定）。智能体通过文件系统、FHIR兼容服务器及模拟EHR和支付门户操作。六个前沿模型各尝试三次，Gemini 4 Neon综合完成率最高（46.7%），Claude Opus 5.5次之（42.1%），但无模型全面领先。消融实验用API访问替换EHR界面后，计算机操作最弱的模型提升最大，但其余失败仍存，最优完成率达56%。

**原文摘要（英文）：** Agent benchmarks in healthcare have focused largely on clinical work, yet much of what lets a practice treat and bill its patients is administrative. We introduce HealthOpsBench, 40 administrative tasks from US outpatient neurology built from de-identified records of real practices: 6 prior authorizations by fax, 13 by payer portal, 12 claim decisions and 9 referral intakes. To finish a task, an agent must find and reconcile evidence across visit notes, administrative notes, scanned documents and billing history, then deliver the output the next person needs, such as a payer form ready for submission or a justified decision to file or hold a claim. Agents work through a file system, a FHIR-compatible server, and a simulated EHR and payer portal that they operate by computer use. Six frontier models each made three attempts on every task. Gemini 4 Neon had the highest combined completion rate (46.7%), followed by Claude Opus 5.5 (42.1%), but no model led everywhere: Neon was strongest at finding the evidence that matters, Opus at resolving conflicting records and GPT-6.2 Astra on the tasks that require computer use. In an ablation that replaces the EHR screens with API access to the same charts, the models weakest at computer use improved the most, but other failures remained and the best completion rate on these tasks reached 56%.

<a id="paper-10"></a>

### 10. EVA-Reason：学习自适应证据获取的神经影像推理 / EVA-Reason: Learning Adaptive Evidence Acquisition for Neuroimaging Reasoning

> **原文**: [arXiv:2612.06066](https://arxiv.org/abs/2612.06066) · [PDF](https://arxiv.org/pdf/2612.06066) | **版本**: v1，提交于 2026-12-03 | **作者**: Mohammad H. Abbasi, Gustavo Chau Loo Kung, Ehsan Adeli | **主题标签**: Other 其他

**中文摘要：** 强多模态模型常难以直接从MRI回答困难的神经影像问题。本文表明这些失败不能简单归因于预测信号缺失：在受控任务上，端到端CNN达0.962平衡准确率，Qwen2.5-VL投影后线性探针达0.897，而直接生成仅为随机水平（0.333），语言侧微调后也仅升至0.743。我们评测了九个前沿及开放权重的多模态模型，在最难问题（L3）上无工具准确率为36.4%-56.4%，四个前沿模型借助工具显著提升至75.6%-80.0%，其余模型提升甚微或退化。我们提出EVA-Reason框架，用Claude Sonnet 4.6和Gemini 2.5 Pro构建多步寻证轨迹并微调3B VLM。在NeuroQA留存问题上，归一化精确匹配下总体准确率96.4%，L3达89.3%；静态对照组达94.6/88.9%；EVA-Reason超过训练好的单步选择器6.7个L3百分点，并可零训练迁移到训练中未出现的题目形式（71.3%对39.6%）。零样本下EVA-Reason的L3达89.3%，优于三个前沿模型（80.0/79.6/79.1%）；加入三个示例后与Sonnet 5和GPT-5.5差距不显著。推理无需调用前沿模型，可在单GPU上本地运行。

**原文摘要（英文）：** Strong multimodal models often struggle to answer difficult neuroimaging questions directly from MRI. We show that these failures are not simply explained by a lack of predictive signal: on the same controlled task, an end-to-end CNN reaches 0.962 balanced accuracy and a Qwen2.5-VL post-projector linear probe reaches 0.897, while direct generation is at chance (0.333) and rises only to 0.743 after language-side fine-tuning. We then evaluate nine frontier and open-weight multimodal models with and without quantitative measurement tools. On the hardest questions (L3), Tool-OFF accuracy ranges from 36.4% to 56.4%; four frontier models improve significantly with tools, reaching 75.6% to 80.0%, while other models improve little or degrade, showing that tool access alone is insufficient. We introduce EVA-Reason, a framework for learning adaptive evidence acquisition in neuroimaging. We construct multi-step evidence-seeking trajectories using Claude Sonnet 4.6 and Gemini 2.5 Pro and use them to fine-tune a 3B VLM. On held-out questions drawn from NeuroQA, under normalized exact-match scoring, EVA-Reason achieves 96.4% overall accuracy and 89.3% L3 accuracy. A matched static control supplied upfront with a prespecified relevant-evidence set reaches 94.6/88.9%; EVA-Reason reaches the same L3 accuracy without any prespecified mapping, exceeds a trained one-shot selector by 6.7 L3 points, and transfers without retraining to question forms absent from training (71.3% vs. 39.6% for answer-only supervision). Under zero-shot exact match, EVA-Reason reaches 89.3% L3 versus 80.0/79.6/79.1% for Sonnet 5/Gemini 2.5 Pro/GPT-5.5; with three demonstrations and option-prefix scoring, the gaps to Sonnet 5 and GPT-5.5 are not significant. EVA-Reason requires no frontier-model calls at inference and runs locally on a single GPU.

<a id="paper-11"></a>

### 11. 掩码扩散语言模型的多跳注意力图采样 / Multi-Hop Attention Graph Sampling for Masked Diffusion LLMs

> **原文**: [arXiv:2612.06029](https://arxiv.org/abs/2612.06029) · [PDF](https://arxiv.org/pdf/2612.06029) | **版本**: v1，提交于 2026-12-03 | **作者**: Harel Mendelman, Shaked Brody, Roi Ronen, Tsachi Blau, Niv Nayman, Shai Mazor, Ronen Talmon, Shahar Tsiper, Alona Golts | **主题标签**: Other 其他

**中文摘要：** 掩码扩散语言模型可通过并行解码加速生成，但并行揭示不兼容的token组合会降低质量。近期基于注意力的依赖感知采样器将掩码位置建为节点、注意力权重为边，虽加速显著，但仅考虑直接或单跳关系，忽略多跳连通性。我们提出GRID（图电阻独立解码），一种免训练采样器，用有效电阻（聚合直接与间接路径的无参连通性度量）替代直接边耦合分数。为分析采样器在复杂多跳图结构上的表现，我们构建Dep-Bench，涵盖四种图结构和不同深度已知依赖的五个数据集。在Dep-Bench上，GRID相对直接边方法的优势随深度持续增长。在公开并行解码基准ParallelBench上，在达到类别级top-1分数95%质量阈值下，GRID比最快竞争采样器提速最多2倍解码步数。在16个模型与推理基准组合上，GRID相对top-1解码提速3-10倍，相对最快竞争采样器提升7-11%，且准确率相当。结果验证多跳连通性是依赖感知并行解码中一个有价值且未充分利用的信号。

**原文摘要（英文）：** Masked Diffusion LLMs can accelerate language generation through parallel decoding, but unmasking incompatible token combinations can degrade quality. Recent attention-based dependency-aware samplers construct a graph where the masked positions are nodes and the edges correspond to direct attention map weights. Though achieving impressive acceleration, these consider only direct or single-hop relations in the graph, disregarding multi-hop connectivity. We introduce GRID -- Graph Resistance Independent Decoding -- a training-free sampler that replaces the direct-edge coupling score with effective resistance, a parameter-free connectivity measure that aggregates both direct and indirect routes between masked positions. To analyze how samplers perform on complex multi-hop graph structures, we introduce Dep-Bench, a controlled benchmark with five datasets spanning four graph structures and known dependencies at varying depths. On Dep-Bench, GRID's advantage over direct-edge methods grows consistently with depth. On ParallelBench, a public benchmark focused on parallel decoding, GRID achieves up to 2x decoding-step speedup over the fastest competing sampler, for a given quality threshold of 95% of the category-level top-1 score. Finally, across 16 leading model and LLM reasoning benchmark combinations, GRID achieves 3-10x speedup over top-1 decoding and 7-11% improvement over the fastest competing sampler, at comparable accuracy. The combined results validate that multi-hop connectivity is a valuable and underutilized signal for dependency-aware parallel decoding.

<a id="paper-12"></a>

### 12. 面向RMFS订单-货架联合优化的两阶段LLM驱动通用框架 / A Two-Stage LLM-Driven Generalized Framework for Joint Order-Rack Optimization in RMFS

> **原文**: [arXiv:2612.06025](https://arxiv.org/abs/2612.06025) · [PDF](https://arxiv.org/pdf/2612.06025) | **版本**: v1，提交于 2026-12-03 | **作者**: Hao Chen, Jiayuan Li, Jiyu Yao, Xiang Shi, Fang Deng | **主题标签**: Engineering 工程架构 | **场景标签**: 决策支持

**中文摘要：** 在机器人移动 fulfillment 系统（RMFS）中，订单分配与货架选择的联合优化（JOARS）对拣选效率至关重要。然而，动态的订单量和工作站容量形成不同的拣选需求场景，而现有方法大多针对特定场景设计、缺乏通用性。为此，本文提出两阶段LLM驱动的JOARS通用框架：第一阶段通过智能体推理过程自适应地为整单分配和拆单分配两类场景生成初始分配方案；第二阶段对候选解进行确定性验证，检测到违规时尝试基于LLM的修复，并仅改进通过验证的解。在跨两个场景、10种配置共50个测试用例上的实验表明，所有最终输出均通过了确定性验证。

**原文摘要（英文）：** In Robotic Mobile Fulfillment Systems (RMFS), joint optimization of order assignment and rack selection (JOARS) is critical to picking efficiency. However, dynamic order volumes and workstation capacities give rise to distinct picking demand scenarios, while most existing methods are designed for a specific scenario and lack generalizability. To address this limitation, this paper proposes a two-stage LLM-driven generalized framework for JOARS. The first stage adaptively generates initial assignment solutions for both full-orders and partial-orders assignment scenarios through an agentic reasoning process. The second stage deterministically verifies candidate solutions, attempts LLM-based repair when violations are detected, and improves only verified solutions. Experiments on 50 test cases grouped into 10 configurations across two scenarios show that every final output passed deterministic verification.

<a id="paper-13"></a>

### 13. CADAgentBench：在端到端机械工程工作流上评测LLM智能体 / CADAgentBench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows

> **原文**: [arXiv:2612.06015](https://arxiv.org/abs/2612.06015) · [PDF](https://arxiv.org/pdf/2612.06015) | **版本**: v1，提交于 2026-12-03 | **作者**: Jiale Liu, Guanguan Ke, Shaokun Zhang, Xinchen Zhang, Huazheng Wang, Qingyun Wu | **主题标签**: Evaluation 评估基准 | **场景标签**: 企业自动化

**中文摘要：** LLM智能体在自动化机械零件开发（从图纸与标准阅读到CAD和物理仿真）方面前景可观，但现有基准较为碎片化，多只测试无结构物理的单轮形状生成，或依赖基于模型的评判。我们提出CADAgentBench，一个涵盖封闭式重建与开放式结构设计优化的端到端机械工程智能体基准。每项任务提供带3D渲染与在环求解器的交互沙盒，由隔离的基于规则的验证器评估真实尺度几何与未见的载荷检验。我们基于真实工业零件和公开标准构建200项公开任务，通过扰动尺寸限制对先验知识的依赖，并验证任务可解性。评测11个前沿LLM智能体发现，最强者总体达75.0%，不同模型家族在两条赛道上各自领先。轨迹分析进一步表明，即便有3D渲染，密集图纸仍然困难；设计智能体则会过拟合在环检验而在最终评判中失败。这些发现为研究社区提供了实用指导。

**原文摘要（英文）：** Large language model (LLM) agents show strong promise for automating mechanical part development, from reading drawings and standards to computer-aided design and physics simulation. However, existing benchmarks remain fragmented, mostly testing single-turn shape generation without structural physics or relying on model-based judges. We introduce CADAgentBench, an agentic benchmark for end-to-end mechanical engineering workflows across closed-ended reconstruction and open-ended structural design optimization. Each task provides an interactive sandbox with 3D rendering and an in-loop solver, while an isolated rule-based verifier grades true-scale geometry and unseen load checks. We ground 200 public tasks in real industrial parts and published standards, perturbing dimensions to limit reliance on prior knowledge and verifying task solvability. We benchmark 11 frontier LLM agents, finding that the strongest achieves 75.0% overall and different model families lead two different tracks. Trajectory analysis further reveals that dense drawings remain hard despite 3D rendering, whereas design agents overfit in-loop checks and fail the final judge. These findings provide practical guidance for the broader research community.

<a id="paper-14"></a>

### 14. 廉价约会？测量智能体AI情感诈骗的成本 / Cheap Date? Measuring The Cost of Agentic AI Romance Scam

> **原文**: [arXiv:2612.06014](https://arxiv.org/abs/2612.06014) · [PDF](https://arxiv.org/pdf/2612.06014) | **版本**: v1，提交于 2026-12-03 | **作者**: John Francis, Jonathan Bright, John D Gallacher | **主题标签**: Other 其他

**中文摘要：** AI智能体执行复杂社会工程攻击的能力日益增强。但考虑到运行前沿AI模型的成本，对于想实施情感诈骗的犯罪者而言，相比诈骗工厂中的人工劳动力，AI智能体是否真是更现实的替代方案？我们在一个合成在线环境中考察运行情感诈骗的成本。研究发现，前沿AI模型的安全特性对此类诈骗具有稳健性，而极小模型缺乏独立实施诈骗的能力。然而，中等规模的开源模型既易被诈骗者滥用，又能以远低于人力的成本部署为AI智能体，使诈骗成本降低超过90%。这表明智能体AI情感诈骗未来很可能只增不减。

**原文摘要（英文）：** AI agents are increasingly capable of executing sophisticated social engineering attacks. But given the costs of running these frontier AI models, are AI agents truly a more realistic alternative for criminals seeking to run a romance scam compared to human labour in scam centres? Here we examine the cost of running a romance scam using a synthetic online environment. We find that the safety features of frontier AI models are robust to such scams, and that very small models lack the capability to sufficiently run these scams independently. However, moderately sized open-source models are both vulnerable to misuse by scammers and can be deployed as AI agents at a fraction of the cost of human labour, decreasing the cost of scams by more than 90%. This suggests that agentic AI romance scams are only likely to increase in the future.

<a id="paper-15"></a>

### 15. RLVR让智能体赢得更多，但推理未必更可靠 / RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably

> **原文**: [arXiv:2612.06002](https://arxiv.org/abs/2612.06002) · [PDF](https://arxiv.org/pdf/2612.06002) | **版本**: v1，提交于 2026-12-03 | **作者**: Wenhao Lu, Josua Spisak, Jae Hee Lee, Stefan Wermter | **主题标签**: Other 其他

**中文摘要：** 可验证奖励强化学习（RLVR）能显著提升语言与视觉-语言智能体的任务表现，但结果收益并不能反映智能体可见推理的质量。在交互式环境中，这一关切随观察和动作结果的累积贯穿多轮，评估智能体如何可靠地维护正在进行的交互记录尤为重要，尤其当其轨迹被用于人类理解或审计监督时。为此，我们系统评估RLVR过程中交互智能体的推理轨迹，将轨迹可靠性操作化为三个评分维度：对当前观察的扎根性、推理与所选动作的一致性、以及与交互历史的时间一致性。实证结果显示，任务表现与轨迹可靠性可在训练中同步提升，但在同一检查点内，高表现轨迹的推理往往并未实质性更可靠；即使在最终成功的轨迹中，可靠性也趋于在后期轮次下降。定性审计进一步显示，智能体常在动作失败后将过时或无依据的任务状态信念带入后续推理。这些分析澄清了RLVR在产生全程可靠推理上的局限，并指出多轮监督与恢复轨迹可靠性的努力应聚焦之处。

**原文摘要（英文）：** Reinforcement learning from verifiable rewards (RLVR) can substantially improve the task performance of language and vision-language agents. Yet outcome gains do not reveal the quality of an agent's visible reasoning. In interactive settings, this concern extends across turns as observations and action outcomes accumulate, making it important to assess how reliably an agent maintains a running account of the ongoing interaction, especially when its traces are used for human understanding or auditor oversight. To address this need, we systematically evaluate reasoning traces from interactive agents throughout RLVR, with reasoning trace reliability as a multidimensional target operationalized by three rubrics: grounding in the current observation, coherence between reasoning and the selected action, and temporal consistency with interaction history. Empirical results show that task performance and trace reliability may improve together across training, yet within a fixed checkpoint, traces from higher-performing trajectories are often not materially more reliable. Reliability also tends to decline toward later interaction turns, even in trajectories that ultimately succeed. Qualitative trace audits further show that agents often carry stale or unsupported task-state beliefs into later-turn reasoning after failed actions. Together, these analyses clarify the limits of RLVR in producing reasoning that remains reliable throughout an interaction, even when it appears plausible, and identify where multi-turn oversight and efforts to recover trace reliability should focus.

<a id="paper-16"></a>

### 16. TraceMetis：迈向智能体可理解性 / TraceMetis: Towards Agent Comprehensibility

> **原文**: [arXiv:2612.05953](https://arxiv.org/abs/2612.05953) · [PDF](https://arxiv.org/pdf/2612.05953) | **版本**: v1，提交于 2026-12-03 | **作者**: Zhao Zhang, Chao Peng, Peijie Dong, Laiheng Song, Guoqing Wang, Hande Dong, Qiang Lin, Yingfei Xiong | **主题标签**: Other 其他

**中文摘要：** LLM智能体如今执行跨越数百步骤、耗时数小时或数天的任务，人们越来越只在里程碑或任务结束时才审查。为信任一次运行，审查者需要知道智能体追求了哪些子目标、哪些尝试失败、为何改变方法、结果有哪些限定条件，我们称之为智能体可理解性。运行轨迹记录每个动作，却不直接回答这些问题：它交错不同目标的动作，将服务同一目标的动作分散于日志中，且在单个动作与整体运行之间缺乏分组。基于人类以目标层级理解目的性活动的证据，我们将轨迹重组为目标树：每个动作挂接到其服务的目标，每个目标挂接到更大目标直至用户任务，并为每个目标说明其意图与产出。我们提出TraceMetis，可从WorkBuddy、Claude Code、Codex、Cursor、Pi和Antigravity等智能体的未修改日志重建目标树并在运行中更新。由于动作目的常需后续动作才明朗，TraceMetis随批次到达用LLM修订树并用代码校验每次修订。网页查看器将子目标绘制于父目标内，仅标记失败等异常，并将每条陈述链接到底层原始动作。在盲评成对研究中，14位智能体用户就142个自己的会话比较六个LLM构建的树，认为78.7%的树有助于理解运行，在超过450个动作的会话中升至86.8%。GPT-6.1 Sol、Gemini 4 Carbon和Claude Opus 5.5的树在约73%的比较中胜过其余三个模型，被偏好的树往往目标和层级更多。

**原文摘要（英文）：** Large language model (LLM) agents now carry out tasks that span hundreds of steps over hours or days, and people increasingly review such runs only at milestones or after they finish. To trust a run, a reviewer must tell which subgoals the agent pursued, which attempts failed, why it changed approach, and what caveats qualify its result; we call this property agent comprehensibility. The trace of a run records every action, yet it answers none of these questions directly: it interleaves actions from different goals, scatters actions serving the same goal across the log, and provides no grouping between a single action and the whole run. Following evidence that people understand purposeful activity as a hierarchy of goals, we reorganize the trace into a goal tree, which attaches each action to the goal it served and each goal to the larger goal it served, up to the user's task, and states for every goal what it set out to do and what it produced. We present TraceMetis, which reconstructs goal trees from unmodified logs of agents such as WorkBuddy, Claude Code, Codex, Cursor, Pi, and Antigravity, and updates them while the agent runs. Because the purpose of an action often becomes clear only from later actions, TraceMetis revises the tree with an LLM as each batch arrives and checks every revision with code. A web viewer draws child goals inside their parents, marks only exceptions such as failures, and links every statement to the raw actions behind it. In a blind pairwise study, 14 agent users compared trees built by six LLMs on 142 of their own sessions. They judged 78.7% of the trees helpful for understanding the run, rising to 86.8% for sessions longer than 450 actions. Trees from GPT-6.1 Sol, Gemini 4 Carbon, and Claude Opus 5.5 were preferred in about 73% of comparisons against the other three LLMs, and preferred trees tended to have more goals and levels.

<a id="paper-17"></a>

### 17. 从静态组合到在线切换：基于轨迹感知选择的鲁棒MaxSAT随机局部搜索 / From Static Portfolios to Online Switching: Robust MaxSAT Stochastic Local Search with Trajectory-Aware Selection

> **原文**: [arXiv:2612.05946](https://arxiv.org/abs/2612.05946) · [PDF](https://arxiv.org/pdf/2612.05946) | **版本**: v1，提交于 2026-12-03 | **作者**: Furong Ye, Jianqiang Wang, Chuan Luo, Yi Chu, Thomas Bäck, Niki van Stein | **主题标签**: Other 其他 | **场景标签**: 信息检索与问答

**中文摘要：** 随机局部搜索（SLS）求解器是求解MaxSAT最流行且最有效的方法之一，但其性能在不同问题实例或搜索过程中差异很大，难以获得单一求解器在异构实例上持续表现优异。本文提出基于多样化组合构建与轨迹感知在线算法选择（OAS）的鲁棒MaxSAT局部搜索框架：构建在不同实例上表现互补的配置-求解器组合；训练预测模型，仅根据求解器搜索轨迹估计候选配置的未来表现，无需人工设计的特定问题特征。该框架支持一次性算法选择（AS）与保留求解器内部状态的重复在线选择。在四个SLS求解器上加权与非加权赛道的实验表明，在八个求解器-赛道场景中有七个，所提AS或OAS的平均得分超过最佳单一组合配置，且OAS可进一步改进热启动AS。结果说明在线轨迹信息是适配SLS配置、提升异构实例性能鲁棒性的有效信号。

**原文摘要（英文）：** Stochastic Local Search (SLS) solvers are among the most popular and effective approaches for MaxSAT. However, their performance can vary substantially across problem instances or throughout an entire search process, such that it is challenging to obtain a single solver to achieve consistently strong performance across heterogeneous problem instances. We present a framework for robust MaxSAT local search based on diverse portfolio construction and trajectory-aware online algorithm selection (OAS). In practice, we construct complementary configuration-solver portfolios that exhibit distinct performance across problem instances. Prediction models have been constructed to estimate the future performance of candidate configurations solely from the search trajectory of solvers, without requiring handcrafted problem-specific features. The resulting framework supports both one-shot algorithm selection (AS) and repeated online algorithm selection while preserving the internal states of solvers throughout the optimization process. We have examined our framework on four SLS solvers, testing on both weighted and unweighted tracks. Experimental results show that at least one of the proposed AS and OAS achieves a higher average score than the best individual portfolio configuration in seven of the eight evaluated solver-track scenarios, and OAS can further improves one-shot warm-start AS. These results demonstrate that online trajectory information provides an effective signal for adapting SLS configurations and improving performance robustness across heterogeneous instances.

<a id="paper-18"></a>

### 18. ESTA-Mem：将多智能体轨迹编译为可审计记忆以支持高分辨率视觉推理 / ESTA-Mem: Compiling Multi-Agent Trajectories into Auditable Memory for High-Resolution Visual Reasoning

> **原文**: [arXiv:2612.05939](https://arxiv.org/abs/2612.05939) · [PDF](https://arxiv.org/pdf/2612.05939) | **版本**: v1，提交于 2026-12-03 | **作者**: Ziwei Yan, Yunkai Dang, Tianyu Ding, Qi Fan, Wenbin Li, Yang Gao | **主题标签**: Memory 记忆系统、Multi-Agent 多智能体

**中文摘要：** 认知科学表明，人类视��记忆会将观察与其来源绑定以做出可靠决策。多模态大语言模型（MLLM）已接近人类视觉推理能力，但处理高分辨率图像仍具挑战。现有智能体方法增强MLLM的视觉感知，多智能体系统通过任务拆分与角色分工进一步提升复杂推理，但随着交互增多，共享历史不断增长且视觉发现与推理结论之间缺乏清晰关联。受认知科学启发，本文提出ESTA-Mem，一种事件溯源、类型化且可审计的记忆系统，将交互历史整合为不断演化的任务状态：链接结构显式地将候选答案与对应观察和验证记录绑定，记忆智能体提出更新，各智能体通过角色定制视图获取这些关系，避免从混杂历史中反复重构。在五个高分辨率基准上，ESTA-Mem在V$^\star$和TreeBench上分别较基线提升2.6和4.2个百分点，优于所比较的记忆方法，表明记忆组织本身即可在无需更强模型或更长推理的情况下改进视觉推理。

**原文摘要（英文）：** Cognitive science shows that human visual memory binds observations to their sources for reliable decisions. In recent years, multimodal large language models (MLLMs) have approached human visual reasoning ability, but processing high-resolution images remains challenging. Existing agent methods enhance the visual perception ability of MLLMs, and multi-agent systems further improve complex reasoning by splitting tasks and assigning them to specialized roles. However, as multi-agent interactions increase, the shared history grows longer without clear links between visual findings and reasoning conclusions. Inspired by cognitive science, we propose ESTA-Mem, an Event-Sourced, Typed, and Auditable Memory system that integrates interaction history into an evolving task state. Linked structures explicitly bind candidate answers to corresponding observations and verification records, while a memory agent proposes updates. Each agent receives these relations through a view tailored to its role, avoiding repeated reconstruction from mixed histories. This clarifies the current task state and next steps for each agent, making memory an active driver of multi-agent visual reasoning. We test our method on five high-resolution benchmarks. ESTA-Mem improves the baseline by 2.6 and 4.2 percentage points on V$^\star$ and TreeBench, respectively, and outperforms the compared memory methods. Results show that memory organization itself matters, improving visual reasoning without stronger models or longer reasoning.

<a id="paper-19"></a>

### 19. 诊断智能体生成代码中的状态有效性 / Diagnosing State Validity in Agent-Generated Code

> **原文**: [arXiv:2612.05893](https://arxiv.org/abs/2612.05893) · [PDF](https://arxiv.org/pdf/2612.05893) | **版本**: v1，提交于 2026-12-03 | **作者**: Abhishek Kaushik, Jordan Feldstein, Dalila Pîrvu, Krishnendu Ray, Leo Tsourides | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 在精确搜索与优化中，程序必须决定表示、更新和保留哪些部分解；错误决策可能删除达到最优所需的信息，即使程序通过所有隐藏测试。本文考察了七个精确优化任务上由编码智能体编写的十五个程序，它们均通过全部隐藏测试并获得满分验证奖励，但每个程序在某个有效输入上都不正确。错误通过与参考解无关的方式独立确立（证明、穷举预言机或经任务导出的模拟器检查的许可方案）。随后考察错误是否源于程序对工作状态的表示、更新或保留：八个程序表现出特定状态缺陷（六个中修改相关保留或转移决策可恢复暴露错误输入上的独立确立比较值，两个呈现合并或缺失的历史且无恢复性修改）；五个在从近似回退切换到自身精确分支后返回正确答案；一个在激活回退的输入上失败，一个未定位。没有任何修改能确立全局正确性。这些案例确立了验证器假阳性的具体实例，而非其普遍性或对训练的影响，提示评估应同时检验状态表示、更新与保留决策是否保存后续决策所需信息。

**原文摘要（英文）：** In exact search and optimization, programs must decide which partial solutions to represent, update, and retain. An incorrect decision can remove information needed to reach the optimum, even when the program passes every hidden test. We examine fifteen programs written by coding agents for seven exact optimization tasks. Each passed every hidden test and received full verifier reward, yet each is incorrect on a valid input.
  We establish each error independently of the task's reference solution, using a proof, an exhaustive oracle, or a permitted plan checked by a simulator derived from the task statement. We then investigate whether the error arises from how the program represents, updates, or retains its working state. Eight programs show evidence of a specific state defect: in six, changing the implicated retention or transition decision restores an independently established comparison value on the input that exposed the error; in two, we exhibit merged or omitted histories without a restoring edit. Five more return the correct answer when switched from an approximate fallback to their own exact branch, without locating the error within the fallback. One fails on an input that activates its fallback, with no edit tested, and one remains unlocalized. No edit establishes global correctness.
  Some hidden suites never reached the decisions implicated in these failures; others reached them without exposing an incorrect answer. These cases establish concrete false-positive verifier outcomes, not their prevalence or any effect on training. These failures suggest that evaluations should test not only whether a program produces the correct output, but also whether its state representation, updates, and retention decisions preserve the information required for later decisions.

<a id="paper-20"></a>

### 20. 谁偷了我的重力？在常规玩法之外探测前沿模型 / Who Stole My Gravity? Probing Frontier Models Beyond Conventional Play

> **原文**: [arXiv:2612.05882](https://arxiv.org/abs/2612.05882) · [PDF](https://arxiv.org/pdf/2612.05882) | **版本**: v1，提交于 2026-12-03 | **作者**: Mingyu Zhang, Yan Li, Yanjie Chen, Siyuan Chen, Tianxi Tan, Yuxiang Wu, Mohan Chen, Tianhao Cai, Bowen Ma, Youbin He, Kexuan Zhou, Jiaxin Li, Cewu Lu, Yong-Lu Li | **主题标签**: Other 其他

**中文摘要：** 随着前沿模型成为能力日益增强的智能体，当任务需求或世界动态变化时，它们能在多大程度上通过交互进行适应？现有基准既显示了进展也暴露了局限，但熟悉任务上的得分无法区分策略复用与通过交互的适应。为此本文引入CounterPlay，一个覆盖108款电子游戏、共615个任务的交互基准，其诊断子集在视觉与操作复杂的游戏中配对改变机制、目标和约束。匹配比较将��能变化与任务条件、可用反馈和响应时间关联，为诊断失败提供依据。在六个前沿模型中，GPT-6 Astra总体领先，但即使在反事实适应、快速反应和长期记忆方面，最强模型仍远低于人类水平。这些差距之下仍保留了能力：在有先前上下文可用时，领先模型可在间隔任务后遵循早期要求；减速、保留反馈的重试以及经探索改进的代码可恢复部分初始失败。这些发现使能力边界在变化条件下可测试，并将失败诊断与改进交互智能的具体目标联系起来。

**原文摘要（英文）：** As frontier models become increasingly capable agents, how far can they adapt through interaction when task demands or world dynamics change? Existing benchmarks reveal both progress and limitations, but scores on familiar tasks alone do not distinguish strategy reuse from adaptation through interaction. To probe this distinction, we introduce CounterPlay, an interaction benchmark of 615 tasks across 108 video games. Its diagnostic subset pairs changes to mechanics, goals, and constraints within visually and operationally complex games. Here, matched comparisons connect performance changes to task conditions, available feedback, and response time, providing a basis for diagnosing failures. Among six frontier models, GPT-6 Astra leads overall, yet even the strongest models remain far below human performance in counterfactual adaptation, rapid reaction, and long-term memory. Yet these gaps conceal retained abilities: with prior context available, leading models follow early requirements despite intervening tasks. Moreover, slowdown, feedback-retaining retries, and exploration-refined code recover some initial failures. Together, these findings make capability boundaries testable under changing conditions, connecting failure diagnosis to concrete targets for improving interactive intelligence.

<a id="paper-21"></a>

### 21. 使用决策树和神经网络评估知识产权相关纠纷调解的风险因素 / Using Decision Trees and Neural Networks to assess risk factors towards mediation of IP-related disputes

> **原文**: [arXiv:2612.05852](https://arxiv.org/abs/2612.05852) · [PDF](https://arxiv.org/pdf/2612.05852) | **版本**: v1，提交于 2026-12-03 | **作者**: Spyridon Spyratos, Anton Petrov, Tamar Aanen, Rubén López Smets | **主题标签**: Other 其他 | **场景标签**: 决策支持

**中文摘要：** 使用替代性纠纷解决（ADR）方法友好解决知识产权相关纠纷，可为知识产权局和企业带来快速解决冲突、降低企业成本、保护商业关系等实质益处。本文提出一种评估ADR过程冲突风险的算法，帮助识别哪些商标纠纷需要投入更多努力和资源以确保ADR成功。为估计调解过程的冲突风险，该算法分析商标名称的文本相似度、图形要素的图像相似度以及商品和服务描述的相似度等因素。对这三个变量，在特定相似度百分比区间内冲突风险较低，表明两商标存在一定相似性但不完全相同；这表明当纠纷结果对双方都不确定时，各方可能更倾向于调解。利用历史数据，该算法以81%的准确率识别低冲突风险的调解案例、以93%的准确率识别低冲突风险的和解案例。研究局限包括遗漏了企业指标（如组织规模、行业分类）、地理与市场情境变量以及争议方历史行为指标，这些因素可能对调解结果提供更深入洞察。

**原文摘要（英文）：** The use of alternative dispute resolution (ADR) methods for amicable settlement of disputes related to intellectual property can result in substantial benefits for both Intellectual Property (IP) offices and businesses. Such benefits include speedy conflict resolution, lower cost for businesses, and protection of business relationships, among others. In this study we present an algorithm for assessing the risk of conflict in an ADR process, to help identify which Trademark disputes will require more effort and resources to ensure success in an ADR process. To estimate the risk of conflict of a mediation process, the proposed algorithm analyses factors such as the degree of textual similarity between trademark denominations, image similarity of figurative elements, and similarity of goods and services descriptions. For all three variables, there was a low risk of conflict within a specific range of similarity percentages which indicated that the two trademarks share a degree of similarity yet are not identical. These results suggests that parties might be more oriented to mediation when the outcome of a dispute is uncertain for both parties. Leveraging historical data, the algorithm has shown the potential to identify mediation cases with a low risk of conflict with 81% accuracy and conciliation cases with a low risk of conflict with 93% accuracy. Our study's limitations include the omission of corporate metrics like organizational scale and industry classification, geographic and market context variables, as well as historical behavioural indicators of the disputing parties' , all of which could yield deeper insights into mediation outcomes.

<a id="paper-22"></a>

### 22. HyFi-Flow：面向混合金融数据合成的依赖保持潜在生成 / HyFi-Flow: Dependency-Preserving Latent Generation for Hybrid Financial Data Synthesis

> **原文**: [arXiv:2612.05829](https://arxiv.org/abs/2612.05829) · [PDF](https://arxiv.org/pdf/2612.05829) | **版本**: v1，提交于 2026-12-03 | **作者**: Yayun Xu, Yongqing Zheng, Chunyan Miao, Yuliang Shi, Yuehan Su, Di Wang | **主题标签**: Other 其他

**中文摘要：** 个人金融风险建模通常同时依赖客户画像与时序金融记录，二者共同构成混合金融数据。此类数据价值很高，但访问常受隐私法规和机构数据孤岛限制，因而亟需高保真合成金融数据生成。其关键挑战在于保持客户画像属性与时序金融记录之间的结构依赖关系，而多数现有生成范式并未显式建模。为此本文提出HyFi-Flow，一种保持依赖的混合金融数据潜在生成端到端模型，利用门控依赖感知注意力机制和潜在流匹配学习依赖感知的潜在表示，并在保持客户画像属性与时序金融记录结构依赖的同时生成合成样本。该工作将依赖保持视为核心目标而非生成的隐含结果，为混合金融数据合成提供新视角。在两个大规模公开数据集（Home Credit和Fannie Mae）及一个真实专有金融数据集上的大量实验表明，HyFi-Flow在竞争基线中总体表现最强，在分布保真度、时序一致性、结构依赖保持和下游预测效用方面获得最多的前两名排名；消融研究进一步验证了设计与各组件的贡献。

**原文摘要（英文）：** Modeling personal financial risk often relies on both customer profile and temporal financial records, which together constitute hybrid financial data. Though highly valuable, access to such data is often restricted by privacy regulations and institutional data silos, creating a paramount need for high-fidelity synthetic financial data generation. A key challenge of such data generation lies in preserving the structural dependencies between customer profile attributes and temporal financial records, which most existing generative paradigms do not explicitly model. To address this challenge, we propose HyFi-Flow, an end-to-end model for dependency-preserving latent generation of hybrid financial data. HyFi-Flow leverages a gated dependency-aware attention mechanism and latent flow matching to learn dependency-aware latent representations and generate synthetic samples while preserving structural dependencies between customer profile attributes and temporal financial records. This work provides a new perspective on hybrid financial data synthesis by explicitly treating dependency preservation as a central objective rather than an implicit consequence of generation. Extensive experiments on two large-scale public datasets (Home Credit and Fannie Mae) and a real-world proprietary financial dataset show that HyFi-Flow delivers the strongest overall performance among competitive baselines, attaining the most top-two rankings across distributional fidelity, temporal consistency, structural dependency preservation, and downstream predictive utility. Ablation studies further demonstrate the effectiveness of the proposed design and the contribution of individual components.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/4 17:30:01（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. FireAnt：高效的端上智能体手机控制 / FireAnt: Efficient on-device agentic phone control [arXiv:2612.06285](https://arxiv.org/abs/2612.06285)
2. GLANCE：面向脑-语言句子检索的神经与上下文嵌入全局-局部对齐 / GLANCE: Global-Local Alignment of Neural and Contextual Embeddings for Brain-Language Sentence Retrieval [arXiv:2612.06225](https://arxiv.org/abs/2612.06225)
3. 有限二维铺砌问题的混合整数优化方法 / A Mixed-Integer Optimization Approach for Finite 2D Tiling Problems [arXiv:2612.06175](https://arxiv.org/abs/2612.06175)
4. 风格还是签名？拉取请求中AI编程智能体的表情符号指纹 / Style or Signature? Emoji Fingerprints of AI Coding Agents in Pull Requests [arXiv:2612.06172](https://arxiv.org/abs/2612.06172)
5. 等待哥德尔：自我改进的智能体在改进能力上有提升吗？ / Waiting for Gödel: Do Self-Improving Agents Improve at Improving? [arXiv:2612.06167](https://arxiv.org/abs/2612.06167)
6. MedLean：在MLLM时代重振形式化医疗验证作为安全世界模型的一小步 / MedLean: A Modest Step Toward Reviving Formal Medical Verification as a Safety World Model in the Era of MLLMs [arXiv:2612.06157](https://arxiv.org/abs/2612.06157)
7. USC AIHub：面向高等教育的共享生成式AI基础设施的设计与实证表征 / USC AIHub: Design and Empirical Characterization of Shared Generative AI Infrastructure for Higher Education [arXiv:2612.06141](https://arxiv.org/abs/2612.06141)
8. StageGate-RSI：面向智能体漏洞发现的阶段解耦归因与统计门控递归自我改进 / StageGate-RSI: Stage-Decoupled Attribution and Statistically Gated Recursive Self-Improvement for Agentic Vulnerability Discovery [arXiv:2612.06134](https://arxiv.org/abs/2612.06134)
9. HealthOpsBench：门诊神经科的行政管理工作 / HealthOpsBench: Administrative Work in Outpatient Neurology [arXiv:2612.06078](https://arxiv.org/abs/2612.06078)
10. EVA-Reason：学习自适应证据获取的神经影像推理 / EVA-Reason: Learning Adaptive Evidence Acquisition for Neuroimaging Reasoning [arXiv:2612.06066](https://arxiv.org/abs/2612.06066)
11. 掩码扩散语言模型的多跳注意力图采样 / Multi-Hop Attention Graph Sampling for Masked Diffusion LLMs [arXiv:2612.06029](https://arxiv.org/abs/2612.06029)
12. 面向RMFS订单-货架联合优化的两阶段LLM驱动通用框架 / A Two-Stage LLM-Driven Generalized Framework for Joint Order-Rack Optimization in RMFS [arXiv:2612.06025](https://arxiv.org/abs/2612.06025)
13. CADAgentBench：在端到端机械工程工作流上评测LLM智能体 / CADAgentBench: Benchmarking LLM Agents on End-to-End Mechanical Engineering Workflows [arXiv:2612.06015](https://arxiv.org/abs/2612.06015)
14. 廉价约会？测量智能体AI情感诈骗的成本 / Cheap Date? Measuring The Cost of Agentic AI Romance Scam [arXiv:2612.06014](https://arxiv.org/abs/2612.06014)
15. RLVR让智能体赢得更多，但推理未必更可靠 / RLVR Makes Agents Win More, but Not Necessarily Reason More Reliably [arXiv:2612.06002](https://arxiv.org/abs/2612.06002)
16. TraceMetis：迈向智能体可理解性 / TraceMetis: Towards Agent Comprehensibility [arXiv:2612.05953](https://arxiv.org/abs/2612.05953)
17. 从静态组合到在线切换：基于轨迹感知选择的鲁棒MaxSAT随机局部搜索 / From Static Portfolios to Online Switching: Robust MaxSAT Stochastic Local Search with Trajectory-Aware Selection [arXiv:2612.05946](https://arxiv.org/abs/2612.05946)
18. ESTA-Mem：将多智能体轨迹编译为可审计记忆以支持高分辨率视觉推理 / ESTA-Mem: Compiling Multi-Agent Trajectories into Auditable Memory for High-Resolution Visual Reasoning [arXiv:2612.05939](https://arxiv.org/abs/2612.05939)
19. 诊断智能体生成代码中的状态有效性 / Diagnosing State Validity in Agent-Generated Code [arXiv:2612.05893](https://arxiv.org/abs/2612.05893)
20. 谁偷了我的重力？在常规玩法之外探测前沿模型 / Who Stole My Gravity? Probing Frontier Models Beyond Conventional Play [arXiv:2612.05882](https://arxiv.org/abs/2612.05882)
21. 使用决策树和神经网络评估知识产权相关纠纷调解的风险因素 / Using Decision Trees and Neural Networks to assess risk factors towards mediation of IP-related disputes [arXiv:2612.05852](https://arxiv.org/abs/2612.05852)
22. HyFi-Flow：面向混合金融数据合成的依赖保持潜在生成 / HyFi-Flow: Dependency-Preserving Latent Generation for Hybrid Financial Data Synthesis [arXiv:2612.05829](https://arxiv.org/abs/2612.05829)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
