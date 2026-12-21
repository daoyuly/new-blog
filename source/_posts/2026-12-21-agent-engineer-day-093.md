---
title: "AI Agent 工程师 Day 93：Attention 深入：QK^T → Softmax → ×V"
date: 2026-12-21 10:30:00
tags:
  - AI Agent 工程师
  - Attention
  - Memory Traffic
  - HBM
  - GPU
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 93/168 | M4 Attention 机制 | Attention 深入：QK^T → Softmax → ×V。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, Attention 机制, Attention, Memory Traffic, HBM, GPU"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 93：Attention 深入：QK^T → Softmax → ×V

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 93/168
> 
> **今日主题**: Attention 机制

---

# Attention 深入：QK^T → Softmax → ×V

## 开篇结论

**一句话结论：标准 Attention 的计算本身并不贵，贵的是它对 HBM（High Bandwidth Memory，高带宽显存）的反复读写——中间矩阵 S = QK^T 和 P = softmax(S) 必须物化到显存再读回来，导致 Memory Traffic 放大数倍，Arithmetic Intensity（算术强度，即 FLOPs/Bytes 比值）极低，GPU 大量算力空转。**

具体来说，一次标准 Attention forward 中，QKV 三个矩阵从 HBM 读入，S、P 两个中间矩阵要写回 HBM 再读出，最后输出 O 还要写回。对于序列长度 N 和 head 维度 d，中间矩阵是 O(N²) 大小，而计算量也是 O(N²·d)——当 d 较小时，每个中间元素只被使用寥寥几次，却经历了完整的 HBM 往返。这正是 FlashAttention 要解决的因果链起点：**不是数学错了，是访存模式错了**。理解这条数据流，是从“会用 Attention”到“能优化 Attention”的分水岭。

---

## 背景与动机

在 6 个月 AI Agent 工程师路线中，这一节位于 **M4（系统级理解）的第 2 周**。前面的月份里你大概率已经“用过” Attention——调 API、跑微调、读 Transformer 代码。但工程师的分水岭在于：当 Agent 的上下文从 4K ��到 128K，当推理延迟从 200ms 涨到 2s，你要能回答“瓶颈到底在哪”。

答案是：**长上下文场景下，Attention 的显存访问往往比矩阵计算更是瓶颈**。GPU 的算力每年翻倍，但 HBM 带宽的增速远跟不上（量级上，H100 算力约 1000 TFLOPS，HBM 带宽约 3.35 TB/s，两者比值约 300 FLOPs/Byte——低于这个比值，你的 kernel 就是在“等数据”而不是“算数”）。

而 FlashAttention、PagedAttention、MQA/GQA 这些你在 Agent 推理栈里天天见到的名词，全部建立在对标准 Attention 数据流的批判之上。不搞懂“标准版为什么慢”，你就永远只是在背诵优化名词，而不是理解因果链。

---

## 核心内容

### 1. Self Attention 的完整计算流程

**Self Attention（自注意力）** 的输入是一个序列的隐藏状态 X ∈ ℝ^(N×d_model)，N 是序列长度。注意我们下面讨论通常针对单个 head（维度 d），多头只是把 d_model 切成若干 d 并行做同样的事。

完整流程五步：

1. **线性投影**：Q = X·W_Q，K = X·W_K，V = X·W_V，得到三个 N×d 矩阵。
2. **打分**：S = Q·K^T，得到 N×N 的分数矩阵，S[i][j] 表示第 i 个 token 对第 j 个 token 的“关注度原始分”。
3. **归一化**：P = softmax(S / √d)，按行归一化，每行和为 1，得到注意力权重。
4. **加权求和**：O = P·V，输出 N×d，每个 token 的表示是所有 V 的加权和。
5. **输出投影**：O·W_O。

数学上极其优雅：**Attention(Q,K,V) = softmax(QK^T/√d)·V**。但请立刻建立一个工程直觉：这个公式里有**三次矩阵乘法**和**一个逐元素 softmax**，前两次乘法产生 N×N 的中间结果。N=4096、64 个 head、FP16 存储时，一个 S 矩阵是 4096² × 2B = 32MB，一个 batch 里所有 head 的 S+P 合计可达数 GB。**这就是问题的种子：O(N²) 的中间物。**

### 2. QK^T → Softmax → ×V 的数据流

现在把公式翻译成 GPU kernel 的视角。朴素实现（PyTorch 早期就是这样）会把它拆成一系列独立的 kernel：

```
kernel 1: S = Q @ K^T          (GEMM)
kernel 2: S_scaled = S * scale (elementwise, 读写 S)
kernel 3: P = softmax(S)       (row-wise, 读 S 写 P)
kernel 4: M = M + mask(P)      (可选，又是读写)
kernel 5: O = P @ V            (GEMM)
```

关键在于：**每个 kernel 启动前，输入必须已在 HBM 中；结束后，输出写回 HBM**。GPU 的 SM（Streaming Multiprocessor）上的 SRAM 只有约 20MB 量级（以 H100 为例，shared memory 每 SM ~228KB），根本装不下 N=4096 时的 S 矩阵（单 head 32MB）。

于是数据流是：Q、K 读入算出 S → **S 写入 HBM** → 再**从 HBM 读出 S** 做 softmax → **P 写入 HBM** → 再**读出 P** 与 V 相乘 → O 写入 HBM。每个中间矩阵都经历至少一次完整的写+读往返。

一条数据从 HBM 搬到计算单元再搬回去，路上耗费的时间和计算本身相当甚至更长——这就是“Memory Traffic（显存流量）成为瓶颈”的直接原因。

### 3. 数据在哪里、中间结果在哪里、HBM 搬了多少数据

建立一张精确的“数据驻留地图”：

| 数据 | 位置 | 大小（单 head，FP16） | 是否必须落 HBM |
|---|---|---|---|
| Q, K, V | HBM → SRAM（分块读取） | 各 N×d | 输入，必须读一次 |
| S = QK^T | SRAM 算出 → **HBM** | N² | 朴素实现：是（问题所在） |
| P = softmax(S) | **HBM 读 S** → SRAM → **HBM 写 P** | N² | 朴素实现：是 |
| O = P·V | **HBM 读 P** + 读 V → SRAM → HBM 写 O | N×d | 输出，必须写一次 |

统计朴素实现的 HBM 访问量（单 head forward，忽略 mask 等额外 kernel）：

- 读：Q(N·d) + K(N·d) + V(N·d) + S(N²) + P(N²)
- 写：S(N²) + P(N²) + O(N·d)

**总计 ≈ 3Nd + 4N² + Nd = 4N² + 4Nd 个元素**（单位乘以 dtype 字节数）。

代入 N=4096, d=128, FP16：4N²·2B ≈ **128MB**，而 4Nd·2B ≈ 4MB——O(N²) 项完全统治。对比“理想下界”（只读一次 QKV、写一次 O ≈ 8MB），**朴素实现搬运了约 17 倍的数据**。再考虑 backward（需要重算或物化更多中间量），Traffic 更是雪上加霜。

### 4. Arithmetic Intensity 分析

**Arithmetic Intensity（算术强度，AI）** = FLOPs / Memory Bytes，即每搬运 1 字节能做多少次浮点运算。它是 Roofline Model（屋顶线模型）的核心指标：

- AI 高于机器的“平衡点”（FLOPS ÷ Bandwidth），kernel 是 **compute-bound（算力受限）**
- 低于平衡点，kernel 是 **memory-bound（带宽受限）**，算力闲置

标准 Attention 的 FLOPs：两次 N²·d 的 GEMM 加 softmax 的 O(N²) 操作 ≈ **2N²d**。

朴素实现的 Bytes ≈ **(4N² + 4Nd) × 2**（FP16）。

所以：

```
AI_standard ≈ 2N²d / (8N² + 8Nd) ≈ d/4    (当 N >> d 时)
```

d=128 时 AI ≈ 32 FLOPs/Byte。看起来不算太惨？但注意两点：

第一，这是把 GEMM 和 memory-bound 的 softmax kernel 混在一起平均了。**单独看 softmax kernel：FLOPs ≈ N² 量级（几次 exp/归一化），Bytes ≈ 4N²，AI ≈ 0.5 左右——纯 bandwidth-bound，GPU 算力利用率可能不到 5%**。整个 Attention 的时间被这些低 AI kernel 拖垮。

第二，对比硬件平衡点：H100 FP16 算力/带宽比约 300 FLOPs/Byte。即使平均 AI = 32，也只有平衡点的 1/10，意味着 GPU 绝大部分时间在等 HBM。

| 维度 | 标准 Attention | 理想（Flash 式） |
|---|---|---|
| 中间矩阵 S, P | 物化到 HBM | 留在 SRAM，tiling 增量计算 |
| HBM 访问 | O(N² + Nd) | O(N² ⁰ 不可能，但约 O(N²d/SRAM容量) → 实际 O(N)级读取 + 常数次写) |
| Softmax kernel AI | ~0.5 | 融合进 GEMM，不单独存在 |
| 瓶颈属性 | 强 memory-bound | 接近 compute-bound |

### 5. 为什么普通 Attention 产生大量 Memory Traffic

因果链收拢成三步：

**原因一：SRAM 太小，装不下 N²。** 这是物理约束。N=4096 单 head 的 S 就超了所有 SM shared memory 的总和，更长序列更不可能。

**原因二：kernel 融合缺失。** S、P、mask、softmax 是逐个独立 kernel，每个都强制走一遍 HBM 往返。framework（早期 PyTorch/TensorFlow）为了通用性，默认所有中间张量落 HBM，由 autograd 体系管理生命周期。

**原因三：softmax 的行归一化看似不可分。** 传统理解认为 softmax 需要看到整行才能归一化，所以必须物化完整 S——这个“看似”后来被 FlashAttention 用 **online softmax（在线 softmax，分块流式归一化）** 推翻：维护运行中的 row max 与 sum，逐块修正。数学上完全等价。

三者叠加的结果：**每 1 字节有效输入/输出，搬运了十几字节的中间数据；GPU 的数千 TFLOPS 在等待中闲置**。这就是为什么长上下文推理的 prefill 阶段、训练中的每一步，Attention 都曾是显著的 latency/吞吐杀手。

（因果链的后半段——FlashAttention 如何用 tiling + online softmax + recomputation 把 HBM 访问降到 O(N)——是下一篇的主题，此处埋下钩子。）

---

## 图示：标准 Attention 的数据流

```
        HBM (3.35 TB/s, ~80GB)              SRAM/Shared (~20MB total)
┌─────────────────────────────┐      ┌──────────────────────────┐
│                             │ read │                          │
│   Q    K    V   (N×d each) ├─────►│  Q·K^T  = S  (N×N)       │
│                             │      │        │                 │
│                             │◄─────┤   write S                │
│                             │      │                          │
│   S  (N×N) ★第1次往返       ├─────►│  softmax(S/√d)           │
│                             │◄─────┤   write P                │
│                             │      │                          │
│   P  (N×N) ★第2次往返       ├─────►│  P·V                     │
│   V                         │      │        │                 │
│                             │◄─────┤   write O                │
│   O  (N×d)                  │      │                          │
└─────────────────────────────┘      └──────────────────────────┘

★ = 纯粹因为 SRAM 装不下 + kernel 未融合而付出的代价
   N=4096 时，每次往返约 32MB/head × 2（读+写）× 多个 kernel
```

对比 FlashAttention 的思路（预告）：

```
Q 分块 ──► ┌───────────────────────┐
           │ SRAM 内: Qi·Kj^T 块    │
K 分块 ──► │ → 块 softmax          │  S、P 从不落 HBM
           │ → online 归一化修正    │
V 分块 ──► │ → 累加 O 的部分和      │
           └───────────┬───────────┘
                       ▼
                    O 直接写回（只此一次）
```

## 代码：用公式验证访问量

```python
import torch

N, d = 4096, 128
q = torch.randn(N, d, dtype=torch.float16, device="cuda")
k = torch.randn(N, d, dtype=torch.float16, device="cuda")
v = torch.randn(N, d, dtype=torch.float16, device="cuda")

# 朴素 Attention：每个操作一个 kernel，S/P 物化到 HBM
S = q @ k.T            # kernel1: 读 QK(2Nd) 写 S(N²)
S = S / (d ** 0.5)     # kernel2: 读写 S (4N² bytes 中的 2N²)
P = S.softmax(dim=-1)  # kernel3: 读 S 写 P
O = P @ v              # kernel4: 读 PV(N²+Nd) 写 O(Nd)

# HBM 元素访问量（粗略，忽略 in-place 优化）:
reads  = 2*N*d + 2*N**2 + N**2 + N**2 + N*d
writes = N**2 + N**2 + N**2 + N**2 + N*d
total_elements = reads + writes
print(f"N² 项占: {4*N**2 / total_elements:.1%}")   # > 90%

# Arithmetic Intensity
flops = 2 * N**2 * d + 5 * N**2        # 两次 GEMM + softmax 近似
bytes = total_elements * 2              # FP16
print(f"AI = {flops / bytes:.1f} FLOPs/Byte")      # ~30，远低于 H100 平衡点 ~300
```

## 实践练习与思考题

1. **动手算**：N=16384（16K 上下文），d=128，batch=1，heads=32，FP16。计算标准 Attention forward 的 HBM 访问总量（GB 级），以及 S 矩阵单独占多少显存。再推算在 3.35 TB/s 带宽下，纯搬运需要多少毫秒。
2. **测量**：用 PyTorch profiler 分别 profile 上面代码中的 `q@k.T`、`softmax`、`P@v` 三个 kernel，记录各自的算力利用率（SM Throughput vs Memory Throughput），验证 softmax 是 memory-bound。
3. **思考题一**：如果把 mask 步骤也拆成独立 kernel，访问量公式怎么改？（提示：多一次 S 的读写，即 +2N²。）
4. **思考题二**：为什么 backward 阶段更糟？（提示：需要 P 重算或物化 softmax 的统计量；思考 activation 存储与 recomputation 的权衡。）
5. **思考题三**：MQA/GQA 减少的是公式里的哪一项流量？它和 FlashAttention 解决的是同一个问题吗？（提示：一个砍 N·d 项与 KV 复用，一个砍 N² 项的往返。）

## 与 Agent Engineering 的关联

Agent 系统里，Attention 的 Memory Traffic 问题直接决定你的成本与延迟：

- **长上下文 Agent**：Agent 的 prompt 会携带工具返回结果、历史对话、检索片段，N 轻松上万。prefill 阶段的 Attention 如果低效，用户感知到的就是“首 token 时间”飞涨。
- **KV Cache 与服务成本**：推理时 K、V 逐 token 追加并常驻 HBM，这就是 PagedAttention 存在的原因——它管理的正是本文地图里“K、V 必须落 HBM”那一行，只不过把存储从连续大块改成分页小块。
- **选型能力**：当你评估 vLLM、SGLang、不同量化方案时，“这个优化动的是算力还是带宽”是比跑分更本质的判断框架。本文的 Arithmetic Intensity 工具就是那把尺子。
- **Agent 工程师不是 kernel 工程师**，但你需要能读懂数据流分析，在架构决策（如上下文压缩、KV 复用、prefix caching）上做出有依据的选择。

## FAQ

**Q1: Attention 的计算复杂度和显存复杂度是一回事吗？**
不是。计算是 O(N²d)，显存/流量在朴素实现下也是 O(N²)，但 FlashAttention 表明：计算复杂度无法降（数学决定），而**显存流量**可以从 O(N²) 降到近似 O(N)——这正是“复杂度不变但快很多”的原因。

**Q2: Arithmetic Intensity 多低才算 memory-bound？**
取决于硬件。经验法则：AI < 机器平衡点（FLOPS ÷ HBM 带宽）即 bandwidth-bound。H100 FP16 平衡点约 300 FLOPs/Byte，标准 Attention 的 softmax kernel AI 约 0.5，差 600 倍，是极端的 memory-bound。

**Q3: 为什么不直接把 SRAM 做大来装下 S 矩阵？**
SRAM 是片上存储，单位面积容量小、功耗高、成本随面积上升。N² 增长太快：N 翻 4 倍，S 面积翻 16 倍。硬件路线选择“小 SRAM + 大 HBM”，软件必须用 tiling（分块）适配——这是体系结构与算法的共演化。

**Q4: FlashAttention 是近似算法吗？**
不是。它通过 online softmax 和分块重算得到与标准 Attention 数值上等价（浮点误差级别内）的精确结果。它改变的是**计算顺序与数据驻留位置**，而非数学。

**Q5: 推理 decode 阶段也是 memory-bound 吗？**
是，但原因不同。decode 时每步只算一个新 token 的 query，FLOPs 很少，但每步都要读完整的 KV Cache（O(N·d)），AI 极低。这是为什么 decode 吞吐主导成本、以及 KV Cache 量化/压缩技术流行的原因——和 prefill 阶段的 O(N²) 中间矩阵问题，是两个不同瓶颈。

## 参考资料

- FlashAttention 原论文：Dao et al., *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness* (arXiv:2205.14135)
- FlashAttention-2：Dao, 2023 (arXiv:2307.08691)
- NVIDIA H100 架构白皮书（SM/Shared Memory/HBM 带宽规格）
- Williams et al., *Roofline: An Insightful Visual Performance Model for Multicore Architectures*（Arithmetic Intensity 的出处）
- PagedAttention / vLLM 论文：Kwon et al., *Efficient Memory Management for LLM Serving with PagedAttention* (arXiv:2309.06180)
- PyTorch 官方文档：`torch.nn.functional.scaled_dot_product_attention` 及其 backend 选择

---

## 📋 本日知识点清单

- [ ] Self Attention 的完整计算流程
- [ ] QK^T → Softmax → ×V 的数据流
- [ ] 数据在哪里、中间结果在哪里、HBM 搬了多少数据
- [ ] Attention 的 Arithmetic Intensity 分析
- [ ] 为什么普通 Attention 产生大量 Memory Traffic

## 📝 实践练习

分析标准 Attention 的 HBM 访问次数，计算 Arithmetic Intensity。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
