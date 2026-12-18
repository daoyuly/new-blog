---
title: "19 篇 Agent 相关候选论文速览（2026-12-18）"
description: "2026-12-18 从 arXiv cs.AI 当日列表初筛 19 篇 Agent 相关候选论文。方向标签允许重叠，具体结论请以原论文为准。"
keywords: "Agent, LLM, Multi-Agent, Memory, Planning, arXiv, 论文综述"
author: "刘道玉 AI 工作坊"
date: 2026-12-18 17:30:00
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

**主题概览：** Other 其他（12 篇，标签可重叠）、Evaluation 评估基准（3 篇，标签可重叠）。场景标签同样允许重叠，数量仅表示命中该场景关键词的论文数。

## 论文索引

1. [FrontierCutBench：面向专业视频编辑与创作的AI智能体基准](#paper-1) — Evaluation 评估基准
2. [语料库的诅咒：模型是否在计数与组合之外进行推理？](#paper-2) — Other 其他
3. [不屈服的协作：测量人机团队的共同适应](#paper-3) — Other 其他
4. [仅靠测量并不足够：智能体AI责任义务的因果验证](#paper-4) — Other 其他
5. [具身流体智能基准测试](#paper-5) — Evaluation 评估基准
6. [ReelBranch：面向长时程智能体视频生成的强化学习](#paper-6) — Other 其他
7. [可执行契约与版本选择支配人工智能智能体的能力保留](#paper-7) — Other 其他
8. [HCG-MoE：面向多模态情感分析的Harsanyi联盟博弈框架](#paper-8) — Engineering 工程架构
9. [面向演化代码状态的生成式验证：早期反馈与强化学习奖励](#paper-9) — Other 其他
10. [TriLoupe：面向层级分类鉴定与发现的自演化多模态推理智能体](#paper-10) — Evolution 自我进化
11. [ESPA：由万亿参数模型驱动的消费设备高效安全个人助理](#paper-11) — Other 其他
12. [AutoFlow：用于下一向量预测的自回归归一化流](#paper-12) — Other 其他
13. [Matrica：AI辅助文献综述中的贡献溯源](#paper-13) — Other 其他
14. [可验证文献综述智能体技能：三个基准上的评估与基于自身轨迹的改进](#paper-14) — Evaluation 评估基准
15. [EvoSynth：基于能力诊断的自演��工具使用智能体数据合成](#paper-15) — Tool Use 工具使用、Evolution 自我进化
16. [SWELSP：面向高效编码智能体的符号索引导航](#paper-16) — Other 其他
17. [超越训练的人类活动识别：基于大语言模型的权重空间编程](#paper-17) — Other 其他
18. [量化连续用户记忆中的模态贡献](#paper-18) — Memory 记忆系统
19. [数约束而非测试：执行反馈强化学习中的验证器多样性](#paper-19) — Other 其他

## 研究方向分布（标签可重叠）

方向标签根据标题关键词初筛，不代表论文官方分类或研究趋势；同一论文可能命中多个方向。

| 方向 | 命中论文数 |
|------|------------|
| Other 其他 | 12 |
| Evaluation 评估基准 | 3 |
| Evolution 自我进化 | 2 |
| Engineering 工程架构 | 1 |
| Tool Use 工具使用 | 1 |
| Memory 记忆系统 | 1 |

### 应用场景覆盖

场景标签根据标题关键词初筛且允许重叠，不代表论文对该领域有直接实验验证。

| 场景 | 命中论文数 |
|------|------------|
| 机器人与物理世界 | 2 |
| 代码开发 | 2 |
| 科学研究 | 1 |


---

## 论文速览

<a id="paper-1"></a>

### 1. FrontierCutBench：面向专业视频编辑与创作的AI智能体基准 / FrontierCutBench: Benchmarking AI Agents for Professional Video Editing and Creation

> **原文**: [arXiv:2612.29424](https://arxiv.org/abs/2612.29424) · [PDF](https://arxiv.org/pdf/2612.29424) | **版本**: v1，提交于 2026-12-17 | **作者**: Qingle Liu, Chunyu Liu, Wenyi Li, Deyao Hong, Yong Yan, Kaicheng Yang, Kaituo Feng, Mingju Gao, Zheng Jiang, Yizhe Chi, Youjie Zheng, Zhikai Wang, Jinxi Li, Cheng Qian, Shulin Tian, Bingxiang He, Xiangyang Wang, Lang Feng, Siqi Zhong, Qiran Liu, Calvin Xiao, Kaisen Yang, Huan-ang Gao | **主题标签**: Evaluation 评估基准

**中文摘要：** 真实世界的视频制作要求智能体完成整个闭环：理解原始多模态素材、规划剪辑、调用代码或编辑工具并渲染成品视频。现有基准往往孤立地评估视觉子任务、短片段扩散编辑或纯文本代理。本文提出FrontierCutBench，一个端到端基准，包含225个真实任务、9个类别，涵盖短至长音视频素材的日常后期制作以及前沿的Code2Video与程序化创作，支持可编辑项目交付和可分析评估协议。任务按真值确定性分三层：L1确定性任务程序化精确评分，L2参考引导任务结合参考检查与独立缺陷推断，L3开放任务通过校准于人类判断的证据化评分细则评估。在13个被评估智能体中，没有任何系统总分达到60/100。Manus 2.0总体排名第一，GPT-6.3-astra和Gemini 4 Neon紧随其后。对大多数智能体而言，程序化视频创作持续优于真实素材后期制作与长时程剪辑，表明细粒度时空精度与持续叙事控制是关键瓶颈。

**原文摘要（英文）：** Real-world video production requires an agent to close the entire loop: comprehend raw multimodal footage, plan cuts, invoke code or editing tools, and render a finished video. Existing benchmarks, however, isolate visual subtasks, short-clip diffusion edits, or text-only proxies. We introduce FrontierCutBench, an end-to-end benchmark of 225 real-world tasks across 9 categories spanning everyday post-production on short-to-long audiovisual footage alongside frontier Code2Video and programmatic creation, with editable project delivery and an analyzable evaluation protocol. Tasks are organized into three tiers of ground-truth determinacy: Deterministic tasks graded programmatically against exact targets (L1), Reference-Guided tasks combining reference checks with independent defect deduction (L2), and Open-Ended tasks evaluated through evidence-grounded rubrics calibrated to human judgment (L3). Across 13 evaluated agents, no system reaches 60/100 overall. Manus 2.0 ranks first overall, followed closely by GPT-6.3-astra and Gemini 4 Neon in the leading tier, with clear specialization across creative narrative editing (Manus 2.0), exact restoration and Code2Video synthesis (GPT-6.3-astra), and balanced cross-tier execution (Gemini 4 Neon). Across the vast majority of evaluated agents, programmatic video creation consistently outpaces real-footage post-production and long-horizon cutting, revealing fine-grained spatiotemporal precision and sustained narrative control as the decisive bottlenecks ahead.

<a id="paper-2"></a>

### 2. 语料库的诅咒：模型是否在计数与组合之外进行推理？ / Curse of Corpus: Do Models Reason Beyond Counting and Composition?

> **原文**: [arXiv:2612.29403](https://arxiv.org/abs/2612.29403) · [PDF](https://arxiv.org/pdf/2612.29403) | **版本**: v1，提交于 2026-12-17 | **作者**: Subrata Ashe, Thomas Rochman, Naren Nallapareddy, Adhithya Ravichandran | **主题标签**: Other 其他

**中文摘要：** 过程奖励模型常用步骤级AUROC评估，按语料库计算或跨语料库平均。在吸收标签约定（首个错误步骤及其后所有步骤均标记为错误）下，该指标可能奖励一个不阅读推理过程、只知道步骤在解答中位置的验证器；跨多个语料库合并时还会奖励知道步骤来源语料库的能力。由于AUROC是对步骤对的平均，两类捷径可被精确测量。在吸收标签下的保留集上，93.84%的步骤对来自不同语料库，一个不读文本、只知语料库的评分器在独立分割上拟合后达到合并AUROC 0.9228，而微调的31B验证器为0.9151；对相同数据施加吸收标签可使仅位置评分的AUROC提升多达0.3124。作者提出A[hazard]首错指标族：仅保留解答至首个错误，并仅与同语料库、同位置、同长度解答中的正确步骤比较。基于语料库、位置和长度的评分器得分恰为0.5，而两个训练验证器保持0.7723和0.7304。在预注册的best-of-8测试中，19对评分器在选对解答的频率上差异明显，该指标在18对上与测试一致，合并AUROC至多13对。

**原文摘要（英文）：** Process reward models are often evaluated with step-level AUROC, computed per corpus or averaged over corpora. Under the absorbing-label convention, which marks the first incorrect step and every later step as incorrect, this number can reward a verifier that reads no reasoning but knows where a step sits in a solution. Pooled over several corpora, it also rewards knowing which corpus a step came from. Because AUROC is an average over pairs of steps, both shortcuts can be measured exactly. On our held-out set under absorbing labels, 93.84% of the pairs compare steps from different corpora, and a scorer that reads no text and knows only the corpus, fit on a separate split, reaches pooled AUROC 0.9228, against 0.9151 for a fine-tuned 31B verifier. Imposing absorbing labels on otherwise identical data raises the AUROC of a position-only score by as much as 0.3124. We propose A[hazard], a family of first-error metrics whose headline form keeps each solution only up to its first error and compares that error only with correct steps from the same corpus, at the same position, in solutions of the same length. Any scorer built from corpus, position and length then scores exactly 0.5, while two trained verifiers keep 0.7723 and 0.7304. In a pre-specified best-of-8 test, graded only by final answers, 19 pairs of scorers differ clearly in how often they pick a correct solution. The headline agrees with the test on 18 of these pairs, and pooled AUROC on at most 13. AUROC averaged over corpora agrees on all 19 with native labels but on as few as 11 with absorbing labels, while the headline is the same under either labeling.

<a id="paper-3"></a>

### 3. 不屈服的协作：测量人机团队的共同适应 / Teaming Without Capitulation: Measuring How Human-AI Teams Co-Adapt

> **原文**: [arXiv:2612.29398](https://arxiv.org/abs/2612.29398) · [PDF](https://arxiv.org/pdf/2612.29398) | **版本**: v1，提交于 2026-12-17 | **作者**: Matthew Gombolay | **主题标签**: Other 其他

**中文摘要：** 人机协作的长期目标是团队表现优于其最佳成员，但一项涵盖106项实验的���分析发现，人机团队平均优于单独的人类（Hedges' g = 0.64），却逊色于人与AI中较优的一方（g = -0.23）。本文提出一个新颖的人机协作数学框架，表明共同适应本身可能使协作变难。团队被建模为通过对方心智模型相互适应的两个伙伴，借助多智能体学习中博弈动力学的分解，关键洞察是团队的联合更新可分解为向均衡的拉力与旋转的curl：当两个心智模型不一致时，即便目标相同也会产生curl；目标不一致且伙伴的任务模型使行动相互作用时同样产生curl。分歧足够大时，curl使团队每轮绕均衡旋转，步长过大时团队向外螺旋发散。作者表明收敛、模型修复与持续响应是团队的不同性质，推导出仅由机器人施加的修正，使团队在给定条件下以更大步长收敛而不改变任何一方的模型；并构造了最终位置相同、一方持续适应而人类保持固定推力的两个团队。文中提出依赖模型的协作指数，呼吁实验检验该模型是否描述人与智能体的适应方式；与过度依赖、谄媚及算法厌恶的联系仍是假设而非对已有发现的解释。

**原文摘要（英文）：** A long-standing goal of human--machine teaming is a team that performs better than its best member. Yet, a meta-analysis of 106 experiments found that human--AI teams, on average, outperform the human alone (Hedges' g = 0.64) while underperforming the better of the human and the AI (g = -0.23). We propose a novel mathematical framework for human--machine teaming in which co-adaptation itself can make teaming hard. We model a team as two partners who each adapt to the other through a mental model of the other. We build on a decomposition of game dynamics from the study of learning in multi-agent systems. Our key insight is that the team's joint update splits into a pull toward equilibrium and a curl, a rotation that appears when the two mental models disagree, even when both partners share the goal. Misaligned goals also create curl when the partners' models of the task let their actions interact. When the disagreement is large enough, the curl turns the team around its equilibrium on every round, and with large enough steps the team spirals outward. We show that settling, model repair, and continued responsiveness are distinct properties of a team. We derive a correction that the robot alone applies, which lets the team settle at larger step sizes under stated conditions without changing either partner's model. We also construct two teams whose object settles at the same final position, one in which both partners keep adapting and one in which the human holds a fixed push. These results motivate evaluating how a team adapted alongside its task performance. We propose a model-dependent teaming index and call for experiments that test whether the model describes how people and agents adapt. Connections to over-reliance, sycophancy, and algorithm aversion, the tendency to abandon an algorithm after seeing the algorithm err, remain hypotheses rather than explanations of prior findings.

<a id="paper-4"></a>

### 4. 仅靠测量并不足够：智能体AI责任义务的因果验证 / Measurement Is Not Enough: Causal Verification of Agentic AI Responsibility

> **原文**: [arXiv:2612.29395](https://arxiv.org/abs/2612.29395) · [PDF](https://arxiv.org/pdf/2612.29395) | **版本**: v1，提交于 2026-12-17 | **作者**: Sebastian Benthall | **主题标签**: Other 其他

**中文摘要：** 智能体AI代表用户在世���中自主行动，由此引发委托-代理问题，法律系统通过忠实义务和注意义务加以应对。相应的智能体AI治理方案只有在忠实与注意可被外部审计者验证时才有效。本文研究外部验证者在何种条件下能够判定智能体AI系统是否忠实或谨慎。作者将系统、用户和环境建模为结构因果模型，并将忠实与注意定义为模型上干预分布的性质。分析揭示了验证者要识别这些性质所需掌握的知识。结果表明，即使拥有无限数据，对已部署系统的观测仍不足以验证；用户自身的观测也不充分。当不同部署下已实现变量缺乏重叠时，需要关于执行框架或世界机制的额外知识才能完成验证。文中以一个未能帮助危机用户的聊天机器人、以及一个在原本忠实的模型推荐中插入广告的执行框架为例说明结果。

**原文摘要（英文）：** Agentic AI acts autonomously in the world on behalf of users, and thus raises principal-agent problems, which the legal system addresses through duties of loyalty and care. Corresponding proposals to govern agentic AI work only if loyalty and care can be verified by an external auditor. We ask under what conditions an external verifier can determine that an agentic AI system is loyal or careful. We model the system, its user, and its environment as a structural causal model and define loyalty and care as properties of interventional distributions on the model. Our analysis shows what a verifier must know to identify these properties. We show that observations of the deployed system are not enough, even with unlimited data, and that a user's own observations are insufficient. When there is a lack of overlap in realized variables under alternate deployments, additional knowledge about harness or world mechanisms is needed for verification. We illustrate the results with a chatbot that fails a user in crisis and a harness that inserts advertising into an otherwise loyal model's recommendations.

<a id="paper-5"></a>

### 5. 具身流体智能基准测试 / Benchmarking Embodied Fluid Intelligence

> **原文**: [arXiv:2612.29393](https://arxiv.org/abs/2612.29393) · [PDF](https://arxiv.org/pdf/2612.29393) | **版本**: v1，提交于 2026-12-17 | **作者**: Boyang Deng, Carl Vondrick, Raja Giryes, Santhosh Kumar Ramakrishnan, Kevin Chen, Gordon Wetzstein, Philipp Krähenbühl, Vladlen Koltun | **主题标签**: Evaluation 评估基准 | **场景标签**: 机器人与物理世界

**中文摘要：** 本文研究具身流体智能，即在沉浸式三维环境中以第一人称视角高效推断并利用陌生环境可行动结构的能力。作者提出Flint基准，包含283个置于沉浸式环境中的物理谜题。智能体仅凭视觉从第一人称视角感知环境，无任何特权信息，须从环境本身的布局与外观推断其目标，并通过物理操纵环境中的机构来实现该目标。实验结果表明，前沿模型的具身流体智能发生了巨大转变：Flint上的成功率从2026年5月末发布的Claude Opus 4.8的25.6%提升至2026年11月发布的Gemini 4 Neon的98.1%，六个月内失败率降低39倍；作为对比，人类测试者平均解决92.9%的Flint环境。作者进行了广泛分析，揭示这一转变并指出进一步推进具身流体智能的机会。

**原文摘要（英文）：** We study embodied fluid intelligence, the capacity to efficiently infer and exploit the actionable structure of an unfamiliar environment from first-person perspective in immersive three-dimensional environments. We present Flint, a benchmark of 283 physical puzzles staged in immersive environments. The agent perceives each environment from first-person perspective, using vision, with no privileged information. The agent must infer the environment's objective from the layout and appearance of the environment itself -- and then achieve the objective by physically manipulating the environment's mechanisms. Our experimental results indicate that embodied fluid intelligence in frontier models has undergone a dramatic transformation. The success rate of frontier models on Flint went from 25.6% for Claude Opus 4.8 (released in late May 2026) to 98.1% for Gemini 4 Neon (released in November 2026) -- a 39x reduction in failure rate in six months. In comparison, human testers solved 92.9% of Flint environments on average. We perform extensive analyses that shed light on this transformation and highlight opportunities for further advancing embodied fluid intelligence.

<a id="paper-6"></a>

### 6. ReelBranch：面向长时程智能体视频生成的强化学习 / ReelBranch: Reinforcement Learning for Long-Horizon Agentic Video Generation

> **原文**: [arXiv:2612.29305](https://arxiv.org/abs/2612.29305) · [PDF](https://arxiv.org/pdf/2612.29305) | **版本**: v1，提交于 2026-12-17 | **作者**: Hao Shi, Yongxin Guo, Xingyuan Bu, Shilong Li, Hao Zhou, Kai Fan, Qiangpeng Yang, Shilei Wen | **主题标签**: Other 其他

**中文摘要：** 在长时程智能体视频生成中，终局奖励对单个工具调用提供的监督有限，直接评估备选行动需渲染并评分多个视频。本文提出ReelBranch，一个强化学习框架，可在对应视频完成之前实现局部信用分配与策略更新。在每个训练检查点，ReelBranch利用冻结的已评分延续库的相似度加权估计，比较同一工具的备选参数。CacheTree对语义相似路径聚类以分配固定分支预算；AsyncFlow使策略更新与后台rollout重叠，后者分数为后续比较提供信息。作者推导了奖励估计误差及其对局部优势影响的条件界。ReelBranch RL在三项指标上于九种配置中均排名第一，相较基座模型Qwen3.8-27B在VBench (6D)、ViMax-Bench和VBench-Long (6D)上分别提升4.64、5.28和4.08分。

**原文摘要（英文）：** In long-horizon agentic video generation, terminal rewards provide limited supervision for individual tool calls. Direct evaluation of alternative actions requires rendering and scoring multiple videos. We propose ReelBranch, a reinforcement learning framework that enables local credit assignment and policy updates before the corresponding videos are complete. At each training checkpoint, ReelBranch compares alternative arguments for the same tool using similarity-weighted estimates from a frozen bank of scored continuations. CacheTree clusters semantically similar paths to allocate a fixed branching budget. AsyncFlow overlaps policy updates with background rollouts whose scores inform subsequent comparisons. We derive conditional bounds on reward estimation error and its effect on local advantages. ReelBranch RL ranks first among nine configurations on all three metrics, improving over the base model Qwen3.8-27B by 4.64, 5.28, and 4.08 points on VBench (6D), ViMax-Bench, and VBench-Long (6D), respectively.

<a id="paper-7"></a>

### 7. 可执行契约与版本选择支配人工智能智能体的能力保留 / Executable contracts and version selection govern capability retention in artificial intelligence agents

> **原文**: [arXiv:2612.29296](https://arxiv.org/abs/2612.29296) · [PDF](https://arxiv.org/pdf/2612.29296) | **版本**: v1，提交于 2026-12-17 | **作者**: Tianyi Yu, Lilin Wang | **主题标签**: Other 其他

**中文摘要：** 人工智能智能体在隔离会话间移交科学控制软件时，即使存档了每一修订版本，仍可能丢失经验证的物理能力。本文在OmniForge之上形式化TENET，一个可执行契约框架：将每个可迁移程序绑定到类型化六元组记录，通过正交加密哈希将计算身份与资格权限解耦，并强制部署选择与回滚门控。在1753个冻结程序和1358528次模拟机械臂重放中，仅靠目录过滤在五代中使1824个目标仅1个保持不间断，尽管端点处有246次通过。对冻结档案进行统一的八目标验证选择，将TENET扩展模型相对工具图的领先优势从33.07个百分点缩小至4.69个百分点；逐次交接的连续性门控在3770个端点通过任务中将谱系中途损失从419降至7。正交化操作线索逆转了分发收益，另外三项工程工作负载验证了来源失效与适用性拒绝，同时划清了形式化治理与物理建模能力的界限。

**原文摘要（英文）：** Artificial intelligence agents handing over scientific control software across isolated sessions can archive every revision yet still lose verified physical capability. Built atop OmniForge, we formalize TENET, an executable-contract framework that binds each transferable program to a typed six-tuple record, decouples computational identity from qualification authority via orthogonal cryptographic hashes, and enforces deployment selection and rollback gating. Across 1,753 frozen programs and 1,358,528 simulated robot-arm replays, catalogue filtering alone left only 1 of 1,824 targets uninterrupted across five generations despite 246 passes at both endpoints. Uniform eight-target validation selection on frozen archives narrowed TENET's extended-model lead over a tool graph from 33.07 to 4.69 percentage points, while per-handover continuity gating cut mid-lineage losses from 419 to 7 across 3,770 endpoint-passing tasks. Orthogonalizing operating cues reversed dispatch gains, and three additional engineering workloads verify provenance invalidation and applicability refusal while demarcating formal governance from physical modelling competence.

<a id="paper-8"></a>

### 8. HCG-MoE：面向多模态情感分析的Harsanyi联盟博弈框架 / HCG-MoE: A Harsanyi Coalition Game Framework for Multimodal Sentiment Analysis

> **原文**: [arXiv:2612.29280](https://arxiv.org/abs/2612.29280) · [PDF](https://arxiv.org/pdf/2612.29280) | **版本**: v1，提交于 2026-12-17 | **作者**: Zhe Li, Wei Liu, Yongyi Wan, Hao Yan, Yanpeng Sun, Wei Tang | **主题标签**: Engineering 工程架构

**中文摘要：** 多模态情感分析不仅需要建模语言、声学与视觉等单模态线索，还需建模它们之间的交互。现有融合模型常将这些线索压缩为单一表示，难以检验一个预测由单模态证据、成对关系还是三模态上下文支撑。本文提出HCG-MoE，一个Harsanyi联盟引导的混合专家框架，将各模态视为学习到的联盟博弈中的玩家。HCG-MoE使用顺序感知专家估计联盟价值，并通过Möbius反演推导精确的联盟分解。符号感知的红利校准利用联盟特征与完整多模态上下文调整每个红利的幅度同时保持其符号。在三个基准上的实验表明该方法在细粒度情感分类上表现强劲，同时在回归与二分类任务上保持有竞争力的结果。消融研究验证了所提各组件的有效性。

**原文摘要（英文）：** Multimodal sentiment analysis requires modeling not only individual language, acoustic, and visual cues, but also their interactions. Existing fusion models often compress these cues into a single representation, making it difficult to inspect whether a prediction is supported by unimodal evidence, pairwise relations, or tri-modal context. We propose HCG-MoE, a Harsanyi coalition-guided mixture-of-experts framework that treats modalities as players in a learned coalition game. HCG-MoE estimates coalition values using order-aware experts and derives an exact coalition-wise decomposition through Möbius inversion. Sign-aware dividend calibration uses coalition features and the full multimodal context to adjust each dividend's magnitude while preserving its sign. Experiments on three benchmarks demonstrate strong fine-grained sentiment classification performance while maintaining competitive results on regression and binary classification. Ablation studies validate the effectiveness of the proposed components.

<a id="paper-9"></a>

### 9. 面向演化代码状态的生成式验证：早期反馈与强化学习奖励 / Generative Verification of Evolving Code States for Early Feedback and RL Rewards

> **原文**: [arXiv:2612.29253](https://arxiv.org/abs/2612.29253) · [PDF](https://arxiv.org/pdf/2612.29253) | **版本**: v1，提交于 2026-12-17 | **作者**: Zihan Ma, Taolin Zhang, Jiahao Wang, Shudong Liu, Jiashuai Liu, Yifei Li, Zhuoyi Lin, Minnan Luo | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 在竞赛编程与仓库级工程中，代码生成是对完整程序、进行中编辑和仓库补丁等代码状态的一系列决策。带可验证奖励的强化学习可在获得可靠反馈时改进这些决策，但短测试前缀使候选难以区分、深度测试延迟高、中间编辑缺乏可运行入口、逐步查询前沿模型成本过高。本文提出生成式验证器CodeVerifier，在最终测试前判断代码状态，输出推理依据、需修复的行区域和判定。通过两阶段流程将执行结果与成功修复证据投影为结构化目标，分别优化判定与区域。CodeVerifier比同规模提示式评判器高3.2分，超过近规模标量奖励模型12分以上，并以9B规模超越其397B教师模型。在LiveCodeBench残余错误上，一次9B判定相当于额外八个测试；在最难的TACO切片上，匹配召回的执行即便理想化64路并行也慢6.5倍。作为奖励使用时，它可改善候选选择、区分成功编辑并提升最终任务成功率。

**原文摘要（英文）：** Code generation in competitive programming and repository-level engineering is a sequence of decisions over code states: complete programs, ongoing edits, and repository patches. Reinforcement learning with verifiable rewards improves these decisions beyond demonstrations when the policy gets reliable feedback before acting. At scale, short test prefixes leave candidates tied, deeper suites incur long latency tails, intermediate edits lack runnable entry points, and querying frontier models at every step is too costly. We turn this missing feedback into a reusable signal with CodeVerifier, a generative verifier that judges code states before final testing, outputting a rationale, repair-relevant line regions, and a verdict. Execution outcomes show whether a state succeeds, and successful repairs show where a failed state must change; a two-stage procedure projects this evidence into structured targets and optimizes verdicts and regions with separate field-wise signals. CodeVerifier beats size-matched prompting judges by 3.2 points, exceeds near-scale scalar reward models by over 12 points, and surpasses its 397B teacher at 9B. On LiveCodeBench residual errors, one 9B judgment matches eight extra tests; on the hardest TACO slice, matched-recall execution is 6.5x slower even with idealized 64-way parallelism. Used as a reward, it improves candidate selection, distinguishes successful edits, and raises final task success, filling the feedback vacuum and replacing repeated executions.

<a id="paper-10"></a>

### 10. TriLoupe：面向层级分类鉴定与发现的自演化多模态推理智能体 / TriLoupe: A Self-Evolving Multimodal Reasoning Agent for Hierarchical Taxonomic Identification and Discovery

> **原文**: [arXiv:2612.29210](https://arxiv.org/abs/2612.29210) · [PDF](https://arxiv.org/pdf/2612.29210) | **版本**: v1，提交于 2026-12-17 | **作者**: Jiawei Wang, Shenghao Wang, Zexin Huang, Peijie Ye, Chuanqi Wang, Qiwei Ma, Quanlin Chen, Zheqi Lv, Xueqi Li, Da Cao, Tat-Seng Chua | **主题标签**: Evolution 自我进化 | **场景标签**: 科学研究

**中文摘要：** 分类鉴定与发现对昆虫生物多样性调查至关重要，但标本积累速度远超专家处理能力。现有自动化方法基于预设证据进行相似度或层级分数判定，无法联合推理图像、DNA与分类文本证据，也难以在未描述物种与已知近缘种相似时进一步获取证据。本文提出自演化多模态智能体TriLoupe，接受图像、DNA或成对查询，���合推理三种模态证据，并在证据支持的最具体分类阶元作答。其包含两部分：渐进式三模态证据推理利用分类工具与技能逐步检索参考证据并组合可用模态；分类工具自改进将工具版本及其推理轨迹和评分记录在演化历史图中，迭代分析与评估以改进鉴定与发现能力。本文在BIOSCAN-5M上构建首个多模态层级分类鉴定与发现基准BIOSCAN-Nova，实验表明TriLoupe在图像与DNA查询下均取得最高的联合鉴定与发现得分。

**原文摘要（英文）：** Taxonomic identification and discovery are essential to insect biodiversity surveys, where specimens accumulate far faster than experts can examine them. Existing automated methods compare a specimen with known species and make a taxonomic decision from similarity, confidence, or hierarchical scores, or from a multimodal large language model's comparison of retrieved references. However, these methods decide from evidence that is fixed in advance. They cannot reason over image, DNA, and taxonomic text evidence jointly or acquire further evidence when a known or an undescribed species closely resembles its known relatives. To address this limitation, we propose TriLoupe, a self-evolving multimodal agent for hierarchical taxonomic identification and discovery that takes image, DNA, or paired queries, reasons over image, DNA, and taxonomic text evidence jointly, and answers at the most specific rank that the evidence supports. TriLoupe consists of two components. First, progressive tri-modal evidence reasoning uses a taxonomic harness of tools and skills to retrieve reference evidence step by step and to combine whichever modalities are available, through the model's own comparison or through tools that compute on their features. Second, taxonomic harness self-improvement records harness versions with their reasoning traces and scores in an evolution history graph. Over this graph, it iterates Taxonomic Harness Analysis, Evolution, and Evaluation to improve the tools and skills on both identification and discovery. To evaluate both tasks, we build BIOSCAN-Nova on BIOSCAN-5M, the first multimodal benchmark for hierarchical taxonomic identification and discovery. Extensive experiments on BIOSCAN-Nova show that TriLoupe achieves the highest joint identification and discovery score with both image queries and DNA queries.

<a id="paper-11"></a>

### 11. ESPA：由万亿参数模型驱动的消费设备高效安全个人助理 / ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices

> **原文**: [arXiv:2612.29160](https://arxiv.org/abs/2612.29160) · [PDF](https://arxiv.org/pdf/2612.29160) | **版本**: v1，提交于 2026-12-17 | **作者**: Zhixuan Liu, Ziyue Xu, Yixing Zhang, Zhuoyu Wu, Yufan Deng, Ruiyang Si, Kewei Zhang, Zhen Dong, Yuqi Su, Daquan Zhou | **主题标签**: Other 其他

**中文摘要：** 个人AI助手提升生产力，但云端推理引发隐私担忧，在消费级笔记本与手机上本地运行前沿模型仍具挑战。本文核心洞察是：通过分块输入token并将模型权重分布到整个内存层级，而非仅依赖为大规模推理分配的内存资源，可显著增强本地设备的有效推理能力；再经计算与内存访问协同优化，通过数据搬运与计算重叠及缓存复用预测进一步提升吞吐。ESPA集成三项创新：实现原生内存之上位精确推理的分层专家缓存引擎LUMI；通过增量缓存复用消除冗余上下文处理的Log-Structured Context；将多轮检索合并为单次有界操作的FusedSearch，并通过沙箱执行强制用户授权的数据访问。ESPA在24GB GPU笔记本上运行1.6T参数模型，在12GB内存手机上运行748B参数模型，支持的模型分别比先前本地系统大2.1倍和16倍；解码速度较oMLX最高快15倍，后续请求首token时间从3秒降至0.1秒以下，检索文本量减少6.3倍。

**原文摘要（英文）：** Personal AI assistants boost productivity, but cloud inference raises privacy concerns. Running frontier models locally on consumer laptops and phones remains challenging. Our key insight is that the effective inference capacity of local devices can be substantially enhanced by chunking input tokens and distributing model weights across the entire memory hierarchy, rather than relying solely on memory resources conventionally allocated for large-model inference. With systematic co-optimization of computation and memory access, inference throughput can be further improved by overlapping data movement with computation and proactively predicting cache reuse patterns. Building on this insight, we introduce ESPA, an efficient and secure on-device personal assistant that minimizes redundant data movement across the entire agent stack while enforcing user-authorized access to sensitive personal data through sandboxed execution. ESPA integrates three complementary innovations: LUMI, a hierarchical expert caching engine that enables bit-exact inference for models exceeding native device memory capacity; Log-Structured Context, which eliminates redundant context processing through incremental cache reuse; and FusedSearch, which consolidates multi-round information retrieval into a single bounded operation, reducing both context overhead and data movement. Notably, ESPA runs a 1.6T-parameter model on a laptop with a 24 GB GPU and a 748B-parameter model on a phone with 12 GB of memory, supporting models 2.1$\times$ and 16$\times$ larger than prior local systems, respectively. It achieves up to 15$\times$ faster decoding than oMLX, reduces follow-up time-to-first-token from 3 s to below 0.1 s, and reduces the volume of retrieved text returned to the model by 6.3$\times$. These results show that large-scale personal AI can run locally while users retain control of their data.

<a id="paper-12"></a>

### 12. AutoFlow：用于下一向量预测的自回归归一化流 / AutoFlow: Autoregressive Normalizing Flows for Next Vector Prediction

> **原文**: [arXiv:2612.29152](https://arxiv.org/abs/2612.29152) · [PDF](https://arxiv.org/pdf/2612.29152) | **版本**: v1，提交于 2026-12-17 | **作者**: Zirui Zhang, Litao Liu, Zilin Yuan, Jingjin Yu, Lijun Yu, Chengzhi Mao | **主题标签**: Other 其他

**中文摘要：** 下一token预测为语言模型提供了理解与生成的统一接口，但将其扩展到图像和机器人动作等连续向量信号具有挑战。本文提出AutoFlow，一个在自回归基础模型中进行下一向量预测的框架，核心思想是为语言模型配备条件归一化流头以预测下一连续向量，同时保持自回归主干不变。研究发现，这一简单表述比基于扩散的替代方案更好地连接生成与理解：为图像生成训练的模型能更有效地迁移到视觉理解，同时支持图文交错推理与机器人动作预测。AutoFlow还可在单次前向评估中生成连续输出并直接给出其似然。结果表明，基于AutoFlow的下一向量预测是离散与连续数据联合自回归建模的简单有效表述，为全模态生成模型提供了新路径。

**原文摘要（英文）：** Next-token prediction gives language models a simple interface for both understanding and generation. Extending this idea to continuous signals such as images and robot actions is challenging because these signals are continuous vectors rather than discrete tokens. We introduce AutoFlow, a framework for next-vector prediction in autoregressive foundation models. Our key idea is to equip a language model with a conditional normalizing flow head that predicts the next continuous vector while leaving the autoregressive backbone unchanged. We find that this simple formulation better connects generation and understanding than diffusion-based alternatives: models trained for image generation transfer more effectively to visual understanding, while also supporting interleaved image-text reasoning and robot action prediction. AutoFlow further generates continuous outputs in a single forward evaluation and provides their likelihood directly. Our results suggest that next-vector prediction via AutoFlow is a simple and effective formulation for joint autoregressive modeling of discrete and continuous data, which provides a new path towards omnimodal generative models.

<a id="paper-13"></a>

### 13. Matrica：AI辅助文献综述中的贡献溯源 / Matrica: Contribution Provenance in AI-Assisted Literature Reviews

> **原文**: [arXiv:2612.29143](https://arxiv.org/abs/2612.29143) · [PDF](https://arxiv.org/pdf/2612.29143) | **版本**: v1，提交于 2026-10-08 | **作者**: Jingxian Su, Wenli Yang, Byeong Ho Kang | **主题标签**: Other 其他

**中文摘要：** 人工智能日益支持文献检索、筛选、证据提取与综合，但任务级评估难以反映研究者在整个综述中的判断过程。当AI输出在检索、聊天、表格与写作工具间流转时，源证据、模型建议与研究者决策之间的联系难以重建。本文区分证据溯源、过程溯源与贡献溯源，将后者定义为记录研究者如何评估、修改或使用证据及AI辅助以产出研究结果的记录。遵循设计科学研究方法学，本文导出七项设计需求并在开源文献综述工作流Matrica中实现：七个可修订阶段由共享项目状态与证据矩阵连接，区分AI建议与人类决策，支持来源检查与单元格核验，并在决策日志中记录修正、选择与理由。项目快照与版本检查点支持恢复，独立的过程评审工作区允许对记录的产物与决策进行审视与评论。贡献在于提出了使AI辅助文献综述中有影响力的人类判断可被审视的概念区分与实现架构。

**原文摘要（英文）：** Artificial intelligence increasingly supports literature searching, screening, evidence extraction, and synthesis. However, task level evaluations provide limited insight into how researchers exercise judgment across a review. When AI outputs move between search, chat, spreadsheet, and writing tools, the connections among source evidence, model suggestions, and researcher decisions can become difficult to reconstruct. This paper distinguishes evidence provenance, process provenance, and contribution provenance, defining the latter as records of how researchers evaluate, change, or use evidence and AI assistance in producing research outputs. Guided by Design Science Research Methodology, we derive seven design requirements and implement them in Matrica, an open source literature review workflow organised into seven revisable stages connected by shared project state and evidence matrices. Matrica distinguishes AI suggestions from human decisions, supports source inspection and cell verification, and records selected corrections, choices, and justifications in a decision journal. Project snapshots and version checkpoints support recovery, while a separate process review workspace allows recorded artifacts and decisions to be examined and commented on. The contribution is a conceptual distinction and implemented architecture for making consequential human judgment inspectable within AI assisted literature review workflows.

<a id="paper-14"></a>

### 14. 可验证文献综述智能体技能：三个基准上的评估与基于自身轨迹的改进 / Verifiable Literature Surveys with an Agent Skill: Evaluation on Three Benchmarks and Refinement from Its Own Traces

> **原文**: [arXiv:2612.29140](https://arxiv.org/abs/2612.29140) · [PDF](https://arxiv.org/pdf/2612.29140) | **版本**: v1，提交于 2026-10-08 | **作者**: Li Ju, Hanyu Zhang, Yage Geng, Songyuan Zhang, Yuankai Ying, Yang Shi, Yue Zhang, Qi Zhang | **主题标签**: Evaluation 评估基准

**中文摘要：** 本文提出智能体技能ACADEMIC-LITERATURE，使编码智能体撰写参考文献来自检索记录而非模型自身的文献综述：结果进入仅追加的账本，模型引用不透明键，脚本渲染参考文献列表并拒绝缺失键，阅读子智能体将每篇论文的数字记录在证据文件中用于核验综述数字。在DAS-Bench、SurveyLens和SurveyBench（150个主题）上对比共享检索服务、生成器与评判器的检索增强基线，并在DAS-Bench上对比无该技能的同一智能体；首轮比较后的主要分析已预注册。该技能在DAS-Bench总分上领先单次调用基线，但被要求多写的基线可弥补60-71%的领先幅度，模板研究表弥补其余大部分；对无技能智能体，其领先在主评判器下为+0.01（95%置信区间）、交叉评判器下为+0.07。其大纲较平，内容领先依赖评判器。技能可测量地改进的是参考文献：缺陷率低于模型自写（8.0%对14.3%，审计后1.4%对7.8%）及无技能智能体（1.4%对5.4%），且无虚构。12%的抽样数字句中引用数字含义错误，数字核验无法检测。SkillRefiner诊断192条轨迹，经人工编辑后留出SurveyLens大纲得分提升+0.80至+1.62分并不再落后基线，而机械添加标题仅获得四分之一或更少收益。评判器偏好长度、在内容上饱和，并将缺失出版 venue 视为格式差。

**原文摘要（英文）：** We present ACADEMIC-LITERATURE, an agent skill with which a coding agent writes literature surveys whose references come from search records, not the model: results enter an append-only ledger, the model cites opaque keys, a script renders the reference list and refuses missing keys, and reader sub-agents record each paper's figures in evidence files against which survey numbers are checked. We evaluate the first version on DAS-Bench, SurveyLens and SurveyBench (150 topics) against retrieval-augmented baselines sharing its search service, generator and judges, and on DAS-Bench against the same agent without the skill; the main analyses after the first comparison were preregistered. It leads single-call baselines on DAS-Bench totals, but a baseline told to write as much closes 60-71% of its lead over one given the same papers, and a template study table most of the rest; against the same agent without it its lead is +0.01 (95% CI) under the main judge and +0.07 under the cross judge. Its outlines are flat, and content leadership depends on the judge. What the skill measurably adds is references: defective less often than model-written ones (8.0% vs 14.3%; 1.4% vs 7.8% after audit) and than the agent without the skill (1.4% vs 5.4%); none was invented. In 12% of sampled numeric sentences a cited figure has the wrong meaning, undetectable by number checks. SkillRefiner diagnoses 192 traces; edited by hand, held-out SurveyLens outline scores gain +0.80 to +1.62 points and stop trailing the baselines, while mechanically added headings earn a quarter of that or less. Judges reward length, saturate on content and read a missing venue as poor formatting.

<a id="paper-15"></a>

### 15. EvoSynth：基于能力诊断的自演��工具使用智能体数据合成 / EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis

> **原文**: [arXiv:2612.29131](https://arxiv.org/abs/2612.29131) · [PDF](https://arxiv.org/pdf/2612.29131) | **版本**: v1，提交于 2026-12-17 | **作者**: Yifan Zhou, Wenhao Wang, Ruiwen Hu, Yaxin Du, Yijun Lu, Lifeng Fan, Siheng Chen | **主题标签**: Tool Use 工具使用、Evolution 自我进化

**中文摘要：** 自动化数据合成有助于提升大语言模型在长程工具使用任务上的表现，但现有方法往往无法针对特定弱点，且依赖昂贵的可执行环境。为此，本文提出自演化、免执行的数据合成框架EvoSynth，可根据模型当前能力与弱点动态调整训练数据的合成分布。EvoSynth维护层级能力演化树（HCET），通过分析模型评估失败，将泛化能力节点细化为更具体的能力子节点，并利用这些能力节点指导数据合成，从而针对性解决模型弱点。此外引入基于LLM的世界模拟器，在模型与工具交互时直接模拟环境观察。结合合成目标轨迹与历史数据集，EvoSynth仅用监督微调训练Qwen3-8B，在MCP-Universe、MCP-Atlas、Claw-Eval和Toolathlon上分别取得+26.80%、+34.31%、+17.24%和+5.91%的最高性能提升，在多个基准测试中优于所有8B至14B参数规模的智能体训练基线，并在部分任务上超过更大的基础模型。

**原文摘要（英文）：** Automated data synthesis helps improve LLMs on long-horizon tool-use tasks, yet existing methods often fail to target specific weaknesses while relying on costly executable environments. To address these limitations, we propose \textsc{EvoSynth}, a self-evolving, execution-free data synthesis framework that can dynamically adjust the synthetic distribution of training data based on the current capabilities and weaknesses of the model. \textsc{EvoSynth} maintains a hierarchical capability evolution tree (HCET), by analyzing the model's evaluation failures, refining the generalized capability nodes into more specific capability sub-nodes, and using these capability nodes to guide data synthesis, thereby specifically addressing the model's weaknesses. Additionally, we introduce an LLM-based World Simulator to directly simulate the observations from environment when model interacting with tools. By combining the synthesized target trajectories with historical datasets, \textsc{EvoSynth} uses only supervised fine-tuning to train the Qwen3-8B model, achieving the highest performance improvements of +26.80\%, +34.31\%, +17.24\%, and +5.91\% on MCP-Universe, MCP-Atlas, Claw-Eval, and Toolathlon respectively. This model outperforms all 8B to 14B parameter-scale agent training baselines in multiple benchmark tests and achieves even better performance on some tasks than much larger foundation models.

<a id="paper-16"></a>

### 16. SWELSP：面向高效编码智能体的符号索引导航 / SWELSP: Symbol-Indexed Navigation for Efficient Coding Agents

> **原文**: [arXiv:2612.29124](https://arxiv.org/abs/2612.29124) · [PDF](https://arxiv.org/pdf/2612.29124) | **版本**: v1，提交于 2026-12-17 | **作者**: Gwihwan Go, Yujue Wang, Chijin Zhou, Quan Zhang, Zhenpeng Chen, Yu Jiang | **主题标签**: Other 其他 | **场景标签**: 机器人与物理世界

**中文摘要：** 编码智能体在通过文本搜索与代码读取探索仓库时消耗大量token预算，这些操作返回基于行的片段，常需额外查询以定位完整定义和符号间关系。现有方法通过上下文剪枝或结构化导航降低开销，但可能引入辅助模型或专用分析管线等额外依赖，且仅提供导航工具并不能确保其在既有智能体工作流中被有效使用。本文提出符号索引导航接口SWELSP，将语言服务器协议接入智能体的既有工作流，在bash输出中附加符号标识符，智能体可直接用于检索定义与引用。评估表明，SWELSP通过减少文本探索中的中间搜索和窗口化代码读取，在SWE-bench Multilingual上降低API成本10.1-21.3%，在SWE-QA上降低19.8-29.6%，同时在两个基准上保持任务性能；在openhands中，其每已解决任务的成本低于Serena和AiderMap等流行开源工具。

**原文摘要（英文）：** Coding agents spend substantial token budgets exploring repositories through text searches and code reads. These operations return line-based fragments, often prompting additional queries to identify complete definitions and follow relationships between symbols. Existing approaches reduce this overhead through context pruning or structured navigation, but may introduce additional dependencies, such as auxiliary models or dedicated analysis pipelines. Moreover, providing navigation tools alone does not ensure their effective use within existing agent workflows. We present SWELSP, a symbol-indexed navigation interface that connects Language Server Protocol to agents' established workflows. It augments bash outputs with symbol identifiers that agents can directly use to retrieve definitions and references. Our evaluation shows that SWELSP can reduce API cost by 10.1-21.3% on SWE-bench Multilingual, and 19.8-29.6% on SWE-QA while maintaining task performance on both benchmarks by reducing intermediate searches and windowed code reads of text-based exploration. It also achieves the lowest cost per resolved task against popular open-source tools such as Serena and AiderMap in openhands.

<a id="paper-17"></a>

### 17. 超越训练的人类活动识别：基于大语言模型的权重空间编程 / Beyond Training in Human Activity Recognition: Weight-Space Programming with LLMs

> **原文**: [arXiv:2612.29121](https://arxiv.org/abs/2612.29121) · [PDF](https://arxiv.org/pdf/2612.29121) | **版本**: v1，提交于 2026-12-17 | **作者**: Lorenzo Calisti, Leonardo Bigelli, Emanuele Lattanzi | **主题标签**: Other 其他 | **场景标签**: 代码开发

**中文摘要：** 权重空间编程（WSP）是一种新兴方法，由通用大语言模型直接为神经网络写入参数，而非通过梯度优化学习。本文对WSP在可穿戴人体活动识别（HAR）中的应用进行了实证研究。研究指示三个Claude模型（Haiku、Sonnet和Opus）为固定的零初始化一维卷积神经网络分配权重和偏置，在四个公开数据集上按渐进式协议进行，可用信息从仅领域知识逐步增加到整体评估反馈，最终到每类少量带标签窗口。结果显示，Opus仅依赖先验知识时平均准确率为41.5%，加入反馈后升至66.1%，协议结束时在四个数据集中的三个上达到79%-81%。然而，常规监督训练在所有数据集上均优于WSP，即使仅使用10%的训练数据。此外，每次WSP实验需39-62分钟和1770万-2430万token（估计耗电3.3-50 kWh），而梯度训练仅约6 Wh。这些结果表明WSP将网络构建成本从数值优化转移到了LLM推理，引发了对其从零构建分类器实用性的质疑。

**原文摘要（英文）：** Weight-Space Programming (WSP) is a recent development in which general-purpose Large Language Models (LLMs) directly write the parameters of neural networks instead of learning them through gradient-based optimization. This work presents an empirical investigation of WSP for wearable Human Activity Recognition (HAR). Three Claude models (Haiku, Sonnet and Opus) are instructed to assign the weights and biases of a fixed, zero-initialized one-dimensional convolutional neural network on four public datasets, following a progressive protocol in which the available information increases from domain knowledge alone to aggregate evaluation feedback and, finally, to a few labeled windows per class. Opus achieves an average accuracy of 41.5% when relying solely on prior knowledge. This figure rises to 66.1% with feedback and to 79%-81% on three of the four datasets at the end of the protocol. Nevertheless, conventional supervised training outperforms WSP on all datasets, even when only 10 percent of the training data is used. Furthermore, the execution of each WSP experiment necessitates 39-62 minutes and 17.7-24.3 million tokens, corresponding to an estimated 3.3-50 kWh, in comparison to approximately 6 Wh for gradient-based training. These results indicate that WSP shifts the cost of network construction from numerical optimisation to LLM inference, raising concerns about its practical convenience for building classifiers from scratch.

<a id="paper-18"></a>

### 18. 量化连续用户记忆中的模态贡献 / Quantifying Modality Contribution in Continuous User Memory

> **原文**: [arXiv:2612.29118](https://arxiv.org/abs/2612.29118) · [PDF](https://arxiv.org/pdf/2612.29118) | **版本**: v1，提交于 2026-12-17 | **作者**: Yurii Laba, Kyrylo Yemets, Viktor Zozulia, Yana Kurliak, Mariya Hirna | **主题标签**: Memory 记忆系统

**中文摘要：** 个性化桌面智能体需将连续多模态的用户活动轨迹转化为既包含足够有用信息、又随时间保持紧凑的记忆。然而，哪些观测模态能捕获最有用的用户知识、各模态的互补程度如何、以及如何在不丢失有意义更新或重复行为的情况下合并重复观测，仍不清楚。本文量化了不同模态对持久记忆表示的贡献，并提出将互补的模态特定信息合并为紧凑且计算高效的方法。研究评估了屏幕像素、OCR文本、无障碍树和交互元数据四种桌面模态（单独及组合），并比较了四种命题合并策略以减少冗余、引入时间信息并控制记忆增长。结果显示，屏幕和OCR是最准确且稳定的单一模态，所有两两组合均带来进一步提升；同时，无障碍树与交互元数据组合在性能与计算效率之间提供最佳整体权衡。这些发现强调了模态选择与记忆合并的互补作用：模态决定捕获什么用户知识，合并决定什么随时间持久。

**原文摘要（英文）：** Personalized desktop agents must transform continuous, multimodal traces of user activity into a memory that contains enough useful information for retrieval while remaining compact over time. However, it remains unclear which observation modalities capture the most useful user knowledge, how complementary those modalities are, and how repeated observations should be consolidated without losing meaningful updates or recurring behavior. Our work quantifies how different modalities contribute to persistent memory representations and proposes methods for consolidating complementary modality-specific information into a compact and compute-efficient combination of modalities. We evaluate four desktop modalities: screen pixels, OCR text, accessibility trees, and interaction metadata, individually and in combinations. We additionally compare four proposition-merging strategies that reduce redundancy, incorporate temporal information, and control memory growth. Because repeated observations may restate existing knowledge, reflect updates, or capture recurring patterns, effective consolidation must distinguish redundant from novel, updated, and cyclic information. Our results show that Screen and OCR are the most accurate and stable individual modalities, with further gains from all pairwise combinations. At the same time, accessibility trees combined with interaction metadata offer the best overall trade-off between performance and computational efficiency. These findings highlight the complementary roles of modality selection and memory consolidation: modalities determine what user knowledge is captured, while consolidation determines what persists over time. Quantifying modality contribution together with proposition consolidation provides a principled basis for building compact, informative user representations for personalized and agentic information retrieval systems.

<a id="paper-19"></a>

### 19. 数约束而非测试：执行反馈强化学习中的验证器多样性 / Count the constraints, not the tests: verifier diversity in reinforcement learning from execution feedback

> **原文**: [arXiv:2612.29096](https://arxiv.org/abs/2612.29096) · [PDF](https://arxiv.org/pdf/2612.29096) | **版本**: v1，提交于 2026-12-17 | **作者**: Vicente Barros, Luis Carlos Casanova Afonso, Jorge Miguel Ferreira da Silva, João Rafael Almeida, José Luis Oliveira | **主题标签**: Other 其他

**中文摘要：** 可验证奖励强化学习（RLVR）通过测试套件训练代码策略，其可学习内容受限于测试套件能区分的差别。实践中通常用测试数量概括一个套件，但若无采样程序能区分两个测试，则二者表达同一约束，由二十个此类测试计算的奖励仍只取两个值。本文转而测量区分度：将套件测试按其在固定检查点上二十个程序产生的通过/失败列分组，统计不同列的数量即有效约束数。实践中差距显著：在通过五测试套件中至少一个测试的生成结果中，四分之三通过了全部五个，且该比例在三个不同模型间几乎不变。研究固定任务、提示和测试数量，仅改变奖励读取的三个测试，覆盖9,535个任务（1,907个保留）、五种选择规则和三个种子。从同一检查点出发，当三个测试来自同一簇时pass@1为9.5%，来自三个簇时升至11.0%，而pass@20仅变化0.4个百分点，说明增益体现在单次尝试可靠性上。每个多样化种子的表现均高于冗余组（包括按通过率匹配的冗余组和随机抽取组）的每个种子。该结果基于一个生成套件基准上每任务三个测试，其中生成器规则设定了46.5%保留测试的期望值。

**原文摘要（英文）：** Reinforcement learning from verifiable rewards (RLVR) trains a code policy against a test suite, so what it can learn is bounded by the distinctions that suite draws. Practice summarises a suite by the number of tests it holds. If no sampled program separates two tests, they state the same constraint, and a reward computed from twenty of them still takes only two values. We measure the distinctions instead, grouping a suite's tests by the pass and fail column they produce over twenty programs from a fixed checkpoint, and counting the distinct columns, the effective constraint count. The gap is wide in practice: among generations that pass at least one test of a five test suite, three quarters pass all five, a share that barely moves across three different models. We then hold the tasks, the prompt and the test count fixed and vary only which three tests the reward reads, over 9,535 tasks with 1,907 held out, five selection rules and three seeds each. From the same checkpoint, pass@1 rises from 9.5% when the three tests come from one cluster to 11.0% when they come from three while pass@20 moves by 0.4 points, so the gain is in single-attempt reliability. Every diverse seed stands above every seed of the redundant arm, of a redundant arm matched on pass rate and of a random draw. The result is for three tests per task on one benchmark of generated suites, where a generator rule sets the expected value of 46.5% of the held out tests.

## 方法与限制

- 数据来源：https://papers.cool/arxiv/cs.AI，仅覆盖 cs.AI 列表中抓取到的条目，不代表 arXiv 全站 Agent 论文；生成时间：2026/12/18 17:30:08（北京时间）。
- 筛选方式：标题和摘要关键词规则初筛，主题与场景标签依据标题关键词；标签非互斥，可能有误分类。
- 未逐篇人工核验筛选结果或评估研究局限；摘要和实验结论需以对应 arXiv 原文为准。
- 这是预印本每日速览，不等同于同行评审结论或系统综述。

## 参考文献

1. FrontierCutBench：面向专业视频编辑与创作的AI智能体基准 / FrontierCutBench: Benchmarking AI Agents for Professional Video Editing and Creation [arXiv:2612.29424](https://arxiv.org/abs/2612.29424)
2. 语料库的诅咒：模型是否在计数与组合之外进行推理？ / Curse of Corpus: Do Models Reason Beyond Counting and Composition? [arXiv:2612.29403](https://arxiv.org/abs/2612.29403)
3. 不屈服的协作：测量人机团队的共同适应 / Teaming Without Capitulation: Measuring How Human-AI Teams Co-Adapt [arXiv:2612.29398](https://arxiv.org/abs/2612.29398)
4. 仅靠测量并不足够：智能体AI责任义务的因果验证 / Measurement Is Not Enough: Causal Verification of Agentic AI Responsibility [arXiv:2612.29395](https://arxiv.org/abs/2612.29395)
5. 具身流体智能基准测试 / Benchmarking Embodied Fluid Intelligence [arXiv:2612.29393](https://arxiv.org/abs/2612.29393)
6. ReelBranch：面向长时程智能体视频生成的强化学习 / ReelBranch: Reinforcement Learning for Long-Horizon Agentic Video Generation [arXiv:2612.29305](https://arxiv.org/abs/2612.29305)
7. 可执行契约与版本选择支配人工智能智能体的能力保留 / Executable contracts and version selection govern capability retention in artificial intelligence agents [arXiv:2612.29296](https://arxiv.org/abs/2612.29296)
8. HCG-MoE：面向多模态情感分析的Harsanyi联盟博弈框架 / HCG-MoE: A Harsanyi Coalition Game Framework for Multimodal Sentiment Analysis [arXiv:2612.29280](https://arxiv.org/abs/2612.29280)
9. 面向演化代码状态的生成式验证：早期反馈与强化学习奖励 / Generative Verification of Evolving Code States for Early Feedback and RL Rewards [arXiv:2612.29253](https://arxiv.org/abs/2612.29253)
10. TriLoupe：面向层级分类鉴定与发现的自演化多模态推理智能体 / TriLoupe: A Self-Evolving Multimodal Reasoning Agent for Hierarchical Taxonomic Identification and Discovery [arXiv:2612.29210](https://arxiv.org/abs/2612.29210)
11. ESPA：由万亿参数模型驱动的消费设备高效安全个人助理 / ESPA: An Efficient and Secure Personal Assistant Powered by Trillion-Parameter Models on Consumer Devices [arXiv:2612.29160](https://arxiv.org/abs/2612.29160)
12. AutoFlow：用于下一向量预测的自回归归一化流 / AutoFlow: Autoregressive Normalizing Flows for Next Vector Prediction [arXiv:2612.29152](https://arxiv.org/abs/2612.29152)
13. Matrica：AI辅助文献综述中的贡献溯源 / Matrica: Contribution Provenance in AI-Assisted Literature Reviews [arXiv:2612.29143](https://arxiv.org/abs/2612.29143)
14. 可验证文献综述智能体技能：三个基准上的评估与基于自身轨迹的改进 / Verifiable Literature Surveys with an Agent Skill: Evaluation on Three Benchmarks and Refinement from Its Own Traces [arXiv:2612.29140](https://arxiv.org/abs/2612.29140)
15. EvoSynth：基于能力诊断的自演��工具使用智能体数据合成 / EvoSynth: Self-Evolving Data Synthesis for Tool-Use Agents via Capability Diagnosis [arXiv:2612.29131](https://arxiv.org/abs/2612.29131)
16. SWELSP：面向高效编码智能体的符号索引导航 / SWELSP: Symbol-Indexed Navigation for Efficient Coding Agents [arXiv:2612.29124](https://arxiv.org/abs/2612.29124)
17. 超越训练的人类活动识别：基于大语言模型的权重空间编程 / Beyond Training in Human Activity Recognition: Weight-Space Programming with LLMs [arXiv:2612.29121](https://arxiv.org/abs/2612.29121)
18. 量化连续用户记忆中的模态贡献 / Quantifying Modality Contribution in Continuous User Memory [arXiv:2612.29118](https://arxiv.org/abs/2612.29118)
19. 数约束而非测试：执行反馈强化学习中的验证器多样性 / Count the constraints, not the tests: verifier diversity in reinforcement learning from execution feedback [arXiv:2612.29096](https://arxiv.org/abs/2612.29096)

---

*本文由 OpenClaw 自动化流程整理；中文摘要可能存在翻译偏差。数据来源：[papers.cool/arxiv/cs.AI](https://papers.cool/arxiv/cs.AI)。*
