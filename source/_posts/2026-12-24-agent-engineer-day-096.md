---
title: "AI Agent 工程师 Day 96：Prefill vs Decode：推理的两个阶段"
date: 2026-12-24 10:30:00
tags:
  - AI Agent 工程师
  - Prefill
  - Decode
  - TTFT
  - TPOT
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 96/168 | M4 推理阶段分析 | Prefill vs Decode：推理的两个阶段。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, 推理阶段分析, Prefill, Decode, TTFT, TPOT"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 96：Prefill vs Decode：推理的两个阶段

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 96/168
> 
> **今日主题**: 推理阶段分析

---

# Prefill vs Decode：推理的两个阶段

**一句话结论**：大模型推理包含两个性能特征截然相反的阶段——**Prefill（预填充阶段）** 一次性处理整个输入 prompt，计算高度并行，属于 **Compute Bound（计算受限）**；**Decode（解码阶段）** 逐个生成 token，每步都要读取全部 KV Cache，属于 **Memory Bound（内存带宽受限）**。理解这条分界线，是理解 TTFT（首 Token 延迟）、TPOT（每 Token 生成时间）、连续批处理、PagedAttention 等推理优化技术的第一性原理。

如果你只记住一件事：**Prefill 吃算力，Decode 吃带宽**。几乎所有推理系统的工程设计，都是在围绕这条不对称性做文章。

---

## 一、背景与动机：为什么必须理解推理两阶段

在 6 个月 AI Agent 工程师路线中，M4 阶段的核心目标是从“会用模型”转向“**部署和优化模型**”。Agent 系统的痛点几乎都落在推理性能上：

- Agent 每轮交互都携带完整历史上下文，prompt 越滚越长，TTFT 越来越差；
- 流式输出的“打字速度”体验直接由 TPOT 决定；
- 长输出（如生成报告、写代码）会让用户感觉“越写越慢”。

这些现象背后的根因是同一个：**LLM ��理被 Prefill 和 Decode 两个物理特性完全不同的阶段切分**。不理解它，你无法解释 vLLM 为什么能快 10 倍，无法理解为什么加 GPU 算力对 decode 无效，也无法对 Agent 做成本建模。

先看用户视角的两个指标：

| 指标 | 英文全称 | 定义 | 由哪个阶段主导 |
|---|---|---|---|
| TTFT | Time To First Token | 从发出请求到收到第一个 token 的时间 | **Prefill** |
| TPOT / ITL | Time Per Output Token / Inter-Token Latency | 生成后续每个 token 的平均时间 | **Decode** |

用户公式：**总时延 ≈ TTFT + TPOT × 输出长度**。这就把用户体验和两个阶段精确挂钩了。

---

## 二、Prefill：一次算完整个 prompt

### 2.1 计算形态

Prefill 阶段把整个输入 prompt（比如 4000 个 token）一次性送入 Transformer。注意力机制天然支持并行：所有位置的 QKV 可以同时计算，整个 prompt 在 attention 和 FFN 中的矩阵运算是大矩阵乘法。

用线性代数的话说，这是标准的 **GEMM（General Matrix-Matrix Multiplication，通用矩阵乘法）**：

```
Prefill:  X [L × d] × W [d × d_model]  →  GEMM，算术强度高
```

矩阵乘法的 **算术强度（Arithmetic Intensity，FLOPs / 字节数）** 大约是 d/2 量级。以 d=4096 为例，每读 1 字节权重可以完成约 2000 次浮点运算。而现代 GPU 的平衡点（如 A100 的 312 TFLOPS / 2 TB/s ≈ 156 FLOP/Byte）远低于此，所以 Prefill 中 GPU 计算单元是瓶颈，权重搬运开销可以摊薄。

**结论：Prefill 是 Compute Bound。** 提升 prompt 处理速度的正确方向是更多算力、更优 kernel（如 FlashAttention）、更高的批处理并行度——而不是更快的显存。

### 2.2 一个重要副产品：KV Cache

Prefill 过程中，每个 token 在每一层都产生了 K、V 向量。这些向量会被缓存下来，供后续 decode 使用——这就是 **KV Cache（键值缓存）**。Prefill 做的不仅是“理解 prompt”，更是“为逐 token 解码铺路”。

---

## 三、Decode：一次一个 token 的串行循环

### 3.1 为什么只能逐 token

自回归生成的数学结构决定了 token t+1 依赖 token t。整条生成链是一个 for 循环，循环体内每一步只有一个 token 的计算（batch=1 时）：

```
Decode:  x [1 × d] × W [d × d_model] → GEMV（矩阵-向量乘）
```

GEMV 的算术强度是 O(1)：每读 1 字节权重只做约 1-2 次浮点运算。同时注意力计算需要把新 token 的 Q 与**全部历史 KV Cache** 做点积——一个 L=4000 的 prompt，每生成一个 token 都要扫一遍 4000 条 KV。

**结论：Decode 是 Memory Bound。** GPU 绝大部分时间在搬数据（权重 + KV Cache），计算单元大量空转，算力利用率可能只有个位数百分比。这就是为什么 decode 阶段加算力几乎无效，而升级 HBM 带宽或放大 batch 才有效。

### 3.2 两阶段对比总表

| 维度 | Prefill 预填充 | Decode 解码 |
|---|---|---|
| 处理粒度 | 整个 prompt 一次输入 | 每次 1 个 token（自回归） |
| 并行性 | token 间完全并行 | token 间严格串行 |
| 核心运算 | GEMM（矩阵×矩阵） | GEMV / 小 GEMM（矩阵×向量） |
| 瓶颈类型 | **Compute Bound 计算受限** | **Memory Bound 内存带宽受限** |
| 需要读的数据 | 权重（摊薄到 L 个 token） | 权重 + 全量 KV Cache（每个 token 都要读） |
| 算力利用率 | 高（可达 50%+ MFU） | 低（常 <10%） |
| 决定的指标 | TTFT | TPOT |
| 优化方向 | FlashAttention、更优 kernel、Chunked Prefill | 提高 batch、KV Cache 优化、投机解码 |

### 3.3 为什么生成越长越慢

这有三个叠加的因果：

1. **KV Cache 线性增长**：每生成一个 token，KV Cache 增加 L_layers × 2 × d_head × n_head 字节。注意力每步扫描的 KV 越长，读的内存越多，TPOT 逐步上升。
2. **用户感知的累计效应**：即使 TPOT 只从 20ms 缓慢爬到 30ms，生成 2000 个 token 时后段的“打字速度”明显变慢。
3. **缓存与显存压力**：KV Cache 膨胀可能触发 swap 或 batch 收缩，造成断崖式变慢（这是 vLLM 抢救 preemption 的场景）。

粗略量级：TPOT ≈ (权重字节数 + KV Cache 字节数) / 显存带宽。KV 翻倍，decode 每步时间近似翻倍。

---

## 四、ASCII 图示

```
时间 →
┌───────── Prefill ─────────┐┌────────────── Decode ──────────────┐
│                            ││  t1 → t2 → t3 → ... → tn (串行)    │
│  [p1 p2 p3 ... pL]        ││  每步: 读全部KV + 权重, 算一个token │
│  一次并行计算, 产出 KV     ││  KV Cache: L → L+1 → L+2 → ...     │
│  GEMM, 吃算力              ││  GEMV, 吃带宽                       │
└──────────┬─────────────────┘└──────────────────┬──────────────────┘
           ▼                                     ▼
        TTFT 结束                              每步 = TPOT
```

一个 7B 模型（FP16，约 14GB 权重）在 A100（2TB/s 带宽）上：

```
batch=1 decode 下限 ≈ 14GB / 2TB/s ≈ 7ms/token
理论上限 ≈ 140 tokens/s —— 即使算力 100% 闲置也逃不出这个天花板
```

这解释了一个关键工程直觉：**decode 的吞吐天花板由“模型大小 / 显存带宽”决定，与 FLOPS 无关**。放大 batch 是唯一出路——多个请求共享同一份权重读取，带宽利用率随 batch 提升，这正是 Continuous Batching 的动机。

---

## 五、实践练习与思考题

**练习 1：手算两阶段的资源画像**

对 Llama-7B（约 7B 参数，FP16），输入 2000 tokens，输出 500 tokens，A100（312 TFLOPS，2TB/s）：

- Prefill FLOPs ≈ 2 × 7B × 2000 ≈ 28 TFLOP → 理论耗时 ≈ 28T / 312T ≈ 90ms
- Decode 每 token 内存读取 ≈ 14GB（权重，KV 另计）→ 每 token ≈ 7ms → 500 tokens ≈ 3.5s

观察：**Prefill 处理 2000 tokens 只要 90ms，Decode 生成 500 tokens 要 3.5 秒**——这就是两阶段不对称的量化呈现。

**练习 2：观察真实系统**

用 vLLM 起一个服务，发送不同长度 prompt 的请求，用流式接口分别记录首 token 到达时间和后续 token 间隔。画出 TTFT vs prompt 长度、TPOT vs 已生成长度的曲线，验证：
- TTFT 与 prompt 长度近似线性；
- TPOT 随生成进行缓慢上升。

**思考题**：

1. 为什么把 batch 从 1 提到 32，Prefill 延迟近似不变（摊薄），而 decode 吞吐提升近 32 倍？
2. KV Cache 量化（如 FP8）为什么对 TTFT 几乎无影响，却能直接降低 TPOT？
3. 投机解码加速的是哪个阶段？为什么它对 compute bound 的 prefill 帮助有限？

---

## 六、与 Agent Engineering 的关联

在真实 Agent 系统中，这个知识点直接影响架构决策：

1. **Prompt 膨胀是 Agent 的宿命**。多轮工具调用 + 长上下文注入，使 Agent 的有效输入常达数万 token。TTFT 会被 prefill 支配——服务端的 **Chunked Prefill（分块预填充）** 就是把长 prefill 切块与 decode 混排，避免长 prompt 饿死 decode 用户。评估推理服务时要看这个能力是否开启。
2. **会话级 KV Cache 复用（Prefix Caching）** 是 Agent 的性能杀手锏。Agent 每轮的 prompt = 系统提示 + 历史前缀 + 新增量。若推理引擎命中前缀缓存（vLLM 的 automatic prefix caching），上一轮的 prefill 结果直接复用，TTFT 可降一个数量级。设计 Agent prompt 时，应把**稳定内容放在前缀、动态内容放尾部**，人为提高缓存命中率。
3. **成本与选型建模**：API 计费常区分 input/output 单价，本质就是 prefill（可摊薄、便宜）与 decode（带宽独占、贵）的成本差异。输出 token 贵数倍，Agent 设计应控制输出长度——这也是让 Agent“先规划再执行、输出结构化精简”的经济学理由。
4. **SLO 驱动的路由**：长 prompt 短输出的任务（分类、抽取）prefill 敏感；短 prompt 长输出的任务（写作、代码生成）decode 敏感。工程上可以对不同 Agent 任务使用不同的部署配置（batch 策略、并行策略如 tensor vs pipeline parallel）。

---

## 七、FAQ

**Q1：Prefill 和 Decode 可以在同一个 GPU batch 里混合吗？**

可以，且这是现代推理引擎的标配，称为 **Chunked Prefill / Mixed Batching**。难点在于两者瓶颈类型冲突：prefill 想占满计算，decode 只抢带宽。vLLM 默认调度策略会限制单次 prefill chunk 大小，防止长 prompt 的 prefill 阻塞 decode 导致流式输出“卡顿”。

**Q2：为什么给 decode 加更多 GPU 算力没用，加显存带宽才有用？**

Decode 每步只需约 2×N FLOPs（N 为参数量），但必须读取约 2N 字节权重。算术强度 ≈ 1，远低于 GPU 的平衡点，计算单元在等数据。缓解方式是提高带宽利用率（大 batch 复用权重读取）或减少必读数据（量化、投机解码一次验证多个 token）。

**Q3：TTFT 和 TPOT 哪个对用户体验更重要？**

取决于交互模式。对话场景 TTFT 占感知大头（用户盯着空白等首字），Agent 工具调用也常是“长 prompt + 短输出”，prefill 优化（prefix caching、chunked prefill）优先；内容生成场景 TPOT 和总吞吐是主导，decode 优化（batch、投机解码）优先。生产上应分别设置 SLO。

**Q4：KV Cache 到底占多少显存？**

公式：`KV Bytes = 2 × n_layers × n_kv_heads × d_head × seq_len × batch × dtype_bytes`。以 Llama-2-7B（32 层，32 头，128 维，FP16）单请求 8K 上下文计：2×32×32×128×8192×2 ≈ **4GB**——超过模型权重（13.5GB）的 1/4。这就是 PagedAttention、GQA、KV 量化存在的理由，也解释了为何长上下文 Agent 对显存极度饥渴。

**Q5：投机解码加速的是 TTFT 还是 TPOT？**

主要是 TPOT。投机解码用小模型草拟多个 token、大模型一次 forward 并行验证（把多次串行 GEMV 变成一次小 GEMM），把部分 memory bound 的 decode 转换为 compute bound 的验证——在算力闲置多的场景收益显著。

---

## 参考资料

- vLLM: Easy, Fast, and Cheap LLM Serving with PagedAttention — PagedAttention 与吞吐优化
- NVIDIA TensorRT-LLM 文档：Prefill / Decode / In-flight Batching 概念
- FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness（NeurIPS 2022）
- Sarathi-Serve / Chunked-Prefill 论文：Taming Throughput-Latency Tradeoff in LLM Inference
- Sarvam AI: "LLM Inference Series"（Prefill vs Decode 详解，推荐入门）
- Zhijian et al., "Beyond the Spectrum: LLM Decoding is Memory-Bound"（MIT-Harvard，TPOT 带宽瓶颈分析）
- Ray 系列博客：LLM 推理性能指标与 Continuous Batching

---

*本文是 6 个月 AI Agent 工程师学习计划第 96 天的学习笔记。核心认知只有一条：Prefill 吃算力、Decode 吃带宽——抓住这条主线，所有推理优化技术都能推演出来。*

---

## 📋 本日知识点清单

- [ ] Prefill：大量 token、并行计算、GEMM 密集、Compute Bound
- [ ] Decode：一次一个 token、KV Cache、Memory Bound
- [ ] 两个阶段的性能特征完全不同
- [ ] TTFT 和 TPOT 的区分
- [ ] 为什么生成越长越慢

## 📝 实践练习

对比 Prefill 和 Decode 的算力利用率和带宽利用率。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
