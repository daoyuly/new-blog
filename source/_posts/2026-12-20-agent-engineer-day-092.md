---
title: "AI Agent 工程师 Day 92：Transformer Forward：从代码理解推理流程"
date: 2026-12-20 10:30:00
tags:
  - AI Agent 工程师
  - Transformer
  - Forward
  - GPU
  - Kernel
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 92/168 | M4 Transformer 前向传播 | Transformer Forward：从代码理解推理流程。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, Transformer 前向传播, Transformer, Forward, GPU, Kernel"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 92：Transformer Forward：从代码理解推理流程

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 92/168
> 
> **今日主题**: Transformer 前向传播

---

# Transformer Forward：从代码理解推理流程

**一句话结论**：Transformer 的前向传播本质上是 `QKV Projection → Attention → Output Projection → MLP` 这条计算流水线的循环堆叠，每一步都精确对应某类 GPU Kernel——GEMM（通用矩阵乘）、Softmax 归约、逐元素算子。理解了这 40 行代码，你就同时理解了模型的数学结构、GPU 的执行方式、以及推理性能 90% 的来源。**Transformer 不是“黑盒智能”，而是大量 GPU Kernel 的确定性组合**——这是 Agent 工程师做推理优化、成本估算、模型选型的第一性原理。

## 背景与动机

在 6 个月 AI Agent 工程师路线的第四个月，你已经用过 LangChain、调过 API、可能还微调过模型。但有一个问题始终悬着：**当你调用一次 LLM 推理时，GPU 里到底发生了什么？**

这个问题的实用价值远超“满足好奇心”：

1. **成本直觉**：为什么推理成本与 token 数量呈非线性关系？为什么 Prefill 和 Decode 是两种完全不同的计算模式？不理解前向传播，你只能背结论。
2. **性能调优**：当 Agent 系统延迟过高时，你能判断瓶颈在 Attention、MLP 还是通信吗？
3. **技术判断力**：vLLM 的 PagedAttention、Flash Attention、Speculative Decoding——这些推理优化技术的因果链全部锚定在前向传播的计算结构上。

今天是 M4 第 2 周的第 2 天。目标不是再背一遍“多头注意力公式”，而是**用 40 行 PyTorch 代码，把数学、代码、GPU Kernel 三层打通**。

## 核心内容

### 1. 极简 Transformer Block 的实现

先把代码放出来——去掉了所有工程装饰，只留计算骨架：

```python
import torch
import torch.nn as nn
import torch.nn.functional as F

class MiniTransformerBlock(nn.Module):
    def __init__(self, d_model=512, n_heads=8, d_ff=2048):
        super().__init__()
        self.n_heads = n_heads
        self.d_head = d_model // n_heads

        # 三个投影矩阵 + 输出投影，全部是 nn.Linear（本质是权重矩阵）
        self.wq = nn.Linear(d_model, d_model, bias=False)
        self.wk = nn.Linear(d_model, d_model, bias=False)
        self.wv = nn.Linear(d_model, d_model, bias=False)
        self.wo = nn.Linear(d_model, d_model, bias=False)

        # MLP：升维 4x → 非线性 → 降维
        self.w1 = nn.Linear(d_model, d_ff, bias=False)
        self.w2 = nn.Linear(d_ff, d_model, bias=False)

        self.norm1 = nn.LayerNorm(d_model)
        self.norm2 = nn.LayerNorm(d_model)

    def forward(self, x):
        # x: [batch, seq_len, d_model]
        h = self.norm1(x)
        q, k, v = self.wq(h), self.wk(h), self.wv(h)

        # 拆多头
        def split(t):  # [b, s, d] -> [b, h, s, d_head]
            return t.view(t.shape[0], -1, self.n_heads, self.d_head).transpose(1, 2)
        q, k, v = split(q), split(k), split(v)

        # Attention: QK^T / sqrt(d_head) -> softmax -> 乘 V
        scores = q @ k.transpose(-2, -1) / (self.d_head ** 0.5)
        attn = F.softmax(scores, dim=-1)
        out = attn @ v                                # [b, h, s, d_head]

        out = out.transpose(1, 2).reshape(x.shape[0], -1, self.n_heads * self.d_head)
        x = x + self.wo(out)                          # 残差 1

        # MLP
        h = self.norm2(x)
        x = x + self.w2(F.silu(self.w1(h)))           # 残差 2 (SwiGLU 简化版)
        return x
```

注意几个因果细节：

- **Q/K/V 来自同一个输入** `h`——这是“自”注意力的含义：序列自己看自己。
- **残差流**：`x = x + ...` 这个模式出现了两次。信息像河流一样流过所有层，每个子层只往河里“注入增量”。这就是为什么深层网络能训练——梯度可以沿残差流直达底层。
- **LayerNorm 在子层之前**（Pre-Norm 结构，`h = norm(x)` 然后才投影）。现代 LLM（Llama、GPT 系列）几乎全部采用 Pre-Norm，因为它训练更稳定。

### 2. QKV Projection → Attention → Output Projection → MLP 的计算流

现在逐段拆解每个操作的数学含义与数据形状变化。设 `seq=128, d_model=512, n_heads=8, d_head=64`：

**第一段：QKV Projection（三个 GEMM）**

```
输入 h: [128, 512]
Q = h @ Wq^T → [128, 512]   # 每个位置生成一个查询向量
K = h @ Wk^T → [128, 512]   # 每个位置生成一个键向量
V = h @ Wv^T → [128, 512]   # 每个位置生成一个值向量
```

直觉：每个 token 的 512 维向量，被投影成三种“身份”。**Q 是问题（我想找什么），K 是索引（我是什么），V 是内容（我携带的信息）**。

**第二段：Attention（缩放点积）**

```
scores = Q @ K^T / 8        # [128, 128] 相似度矩阵
attn   = softmax(scores)    # 每行归一化成概率分布
out    = attn @ V           # [128, 512] 加权混合信息
```

因果链：`Q·K` 点积衡量两个 token 的相关性 → softmax 把相关性变成权重 → 加权求和 V，即“每个 token 按相关性吸取其他 token 的信息”。除以 `sqrt(d_head)=8` 是防止点积随维度增大而方差爆炸，导致 softmax 饱和、梯度消失。

**多头**：8 个头各自在 64 维子空间独立做上述计算，最后拼接。类比：8 个专家从不同角度审视同一段文本——一个头关注语法、一个关注语义距离等。数学上，多头等价于一次低秩注意力。

**第三段：Output Projection**

```
out @ Wo^T → [128, 512]     # 把多头拼接结果融合回残差流
```

**第四段：MLP（两个 GEMM + 逐元素激活）**

```
W1: 512 → 2048   # 升维 4 倍
silu(x) = x * sigmoid(x)   # 逐元素非线性
W2: 2048 → 512   # 降回原维
```

MLP 占模型参数量的约 2/3，是“知识存储”的主要载体（研究显示大量事实知识存储在 MLP 权重中）。Attention 负责“路由信息”，MLP 负责“加工信息”——分工明确。

### 3. 每个操作映射到 GPU Kernel 类型

这是本文最核心的工程洞察。PyTorch 的每个算子，最终都会在 GPU 上启动一个或多个 CUDA Kernel：

| 代码操作 | 数据形状 | GPU Kernel 类型 | 计算特征 |
|---|---|---|---|
| `wq/wk/wv/w1/w2/wo` 投影 | [128,512]×[512,512] 等 | **GEMM**（通用矩阵乘，cuBLAS） | 计算密集，arithmetic intensity 高 |
| `Q @ K^T`、`attn @ V` | [128,64]×[64,128] | **Batched GEMM**（或 FlashAttention fused kernel） | Decode 阶段退化为 GEMV，访存受限 |
| `softmax` | [128,128] 每行 | **归约 Kernel**（行内 max 求和） | 访存密集，带宽受限 |
| `silu`、`scale (÷8)` | 逐元素 | **Elementwise Kernel** | 纯带宽受限，最廉价 |
| `LayerNorm` | [128,512] 每行 | 归约 + Elementwise 融合 Kernel | 带宽受限 |
| `reshape/transpose` | 形状变换 | 可能为零成本（仅改 stride）或拷贝 Kernel | 元数据操作 |

关键工程直觉：

- **FLOPs 的大头是 GEMM**。LLM 推理中 GEMM 贡献 95%+ 的浮点运算量。这就是为什么推理优化的主战场是矩阵乘。
- **GEMM 是 compute-bound，Softmax/Elementwise 是 memory-bound**。一个“算得快”，一个“搬得快”。混合执行时，memory-bound 算子浪费了 GPU 的算力——这正是 FlashAttention 存在的原因：它把 QK^T、softmax、×V 融合进单个 Kernel，数据留在 SRAM/寄存器中，避免了写回 HBM 再读出的往返。
- **访存量 ≈ 参数量 × 精度字节数**（Decode 阶段每 token 都要把全部权重从显存搬一遍）。这直接推出了带宽公式：Decode 速度 ≈ 显存带宽 ÷ 模型字节数。7B 模型 FP16 约 14GB，A100 带宽 2TB/s，理论上限约 140 token/s——这就是 Decode 是 memory-bound 的数学根源。

### 4. Transformer = 大量 GPU Kernel 的组合

把视野拉高：一个 70 层、7B 参数的模型，前向传播一次意味着什么？

```
每一层: QKV GEMM ×3 + Attention 融合 Kernel + Output GEMM 
        + LayerNorm ×2 + MLP GEMM ×2(或3) + Silu + Residual Add ×2
        ≈ 12~15 个 Kernel

70 层 × ~14 = ~1000 个 Kernel 串行启动，为一个 token 的生成
```

这带来了三个推论：

1. **Kernel 启动开销不可忽略**。Decode 阶段每个 Kernel 计算量很小（batch=1 时 GEMM 退化为 GEMV），launch overhead 占比上升——这就是 CUDA Graph、连续批处理优化的对象。
2. **算子融合是低垂果实**。Elementwise + Norm + Residual 这类 memory-bound 算子融合成一个 Kernel，可以把访存次数从 3 次降为 1 次，理论上限 3 倍加速。
3. **推理引擎 = Kernel 编排器**。vLLM、TensorRT-LLM、SGLang 的本质工作，就是把这 1000 个 Kernel 调度得更高效：更好的 Kernel 实现、批处理合并、内存复用。理解了这一点，推理引擎的文档对你来说就是透明的。

### 5. 从数学到代码的理解

检验你是否真正理解的试金石：**能否解释每一个数学符号“为什么在那里”**？

- 为什么 `÷ sqrt(d_head)`？—— 随机向量的点积方差为 d_head，不缩放会导致 softmax 进入饱和区。
- 为什么需要残差 `x = x + f(x)``？—— 让梯度有恒等通路，深层网络可训。
- 为什么 Pre-Norm？—— Post-Norm 在深层时梯度方差累积，训练不稳。
- 为什么 MLP 先升维 4 倍？—— 高维非线性空间表达能力更强，实践中 4× 是效果/成本的平衡点。
- 为什么 `transpose` 拆多头？—— 只是视图变换，注意力计算按头并行，物理数据并未移动。

从数学到代码的映射链：**论文公式 → PyTorch 算子 → CUDA Kernel → 硬件（Tensor Core / HBM 带宽）**。每一层的“翻译”都有信息损失和工程取舍，理解这些取舍，就是工程直觉本身。

## 实践练习与思考题

**练习**（今天的核心任务）：

1. 从零实现上面的 `MiniTransformerBlock`，不用复制粘贴，对着数据形状推导写出来。
2. 用 `torch.cuda` 的 profiler（`torch.profiler.profile`）跑一次前向，把每个算子记录下来，标注它属于哪类 Kernel（GEMM / 归约 / Elementwise）。
3. 实验对比：把 `seq_len` 从 128 改到 2048，观察哪些算子耗时占比变化最大，并解释原因。

**思考题**：

1. batch=1 生成第 100 个 token 时，Attention 需要对前 99 个 token 计算权重。为什么实践中用 KV Cache 避免重复计算 K/V？它省的是哪类开销（计算还是访存）？
2. 为什么 FlashAttention 能做到“精确计算但不省 FLOPs 也大幅加速”？提示：从 arithmetic intensity 角度回答。
3. 模型从 FP16 量化到 INT4，为什么 Decode 吞吐能提升数倍，但 Prefill 提升有限？

## 与 Agent Engineering 的关联

Agent 系统的性能与成本，直接由前向传播的两个阶段决定：

- **Prefill（首 token 延迟 TTFT）**：Agent 的长 prompt（系统提示 + 工具历史 + 上下文）在 Prefill 阶段以 GEMM 形式并行计算——compute-bound。这就是为什么长上下文 Agent 的“第一响应”慢：几十 K token 的 Prefill 要吃掉大量算力。
- **Decode（后续 token）**：memory-bound，速度受限于显存带宽。Agent 生成 500 token 的工具调用 JSON，时间 ≈ 500 × 单 token Decode 延迟。

工程决策直接依赖这个模型：prompt 压缩降低 TTFT；输出精简（JSON schema 约束、结构化输出）降低 Decode 成本；批处理多个 Agent 请求摊薄每 token 的权重加载成本。**不理解前向传播的 Agent 工程师，做成本优化只能靠试；理解的，可以算出来。**

## FAQ

**Q1: Attention 和 MLP，哪个占的参数和计算更多？**

MLP。以标准配置（d_ff=4×d_model）为例，每层 MLP 参数 ≈ 8·d_model²，Attention 参数 ≈ 4·d_model²，MLP 占 2/3。计算量同理。这也是 MoE（混合专家）技术聚焦于替换 MLP 的原因。

**Q2: 推理时 Dropout、训练相关代码需要吗？**

不需要。推理时模型处于 eval 模式，Dropout 关闭，DropPath 关闭。推理前向传播是纯确定性的（贪婪解码下），这也是为什么同一输入能复现同一输出。

**Q3: KV Cache 到底缓存了什么？为什么它这么占显存？**

缓存历史每层每头的 K 和 V 向量。大小 = 2 × 层数 × 头数 × d_head × seq_len × batch × 精度字节。7B 模型 8K 上下文 FP16 约 1.6GB/batch——长上下文 Agent 中 KV Cache 常常超过模型权重本身，这正是 PagedAttention 要解决的问题。

**Q4: 为什么 GEMM 在 GPU 上这么快？**

GEMM 的 arithmetic intensity（FLOPs/字节）极高，每个数据元素被复用多次，能榨干 Tensor Core 的算力。而 memory-bound 算子每个字节只做一次运算。GPU 的设计哲学（数千核心 + 高带宽显存）天生为矩阵乘优化。

**Q5: 学这个对我用 API 调用 LLM 有什么实际帮助？**

三个直接场景：① 估算 Agent 推理成本（参数量 × token 数 × 单价校验）；② 定位延迟瓶颈（TTFT 慢是 Prefill 问题，Decode 慢是带宽问题，解法不同）；③ 评估推理引擎选型（vLLM vs TGI vs TensorRT-LLM 的取舍逻辑全部建立在前向传播的计算特性上）。

## 参考资料

- The Illustrated Transformer — Jay Alammar: <https://jalammar.github.io/illustrated-transformer/>
- Attention Is All You Need（原始论文）: <https://arxiv.org/abs/1706.03762>
- FlashAttention: Fast and Memory-Efficient Exact Attention: <https://arxiv.org/abs/2205.14135>
- The NanoGPT Repository — Karpathy: <https://github.com/karpathy/nanoGPT>
- Let's build GPT from scratch — Karpathy 视频教程: <https://www.youtube.com/watch?v=kCc8FmEb1nY>
- vLLM: PagedAttention 论文: <https://arxiv.org/abs/2309.06180>
- PyTorch Transformer 源码参考： `torch.nn.TransformerEncoderLayer`

---

## 📋 本日知识点清单

- [ ] 极简 Transformer Block 的实现
- [ ] QKV Projection → Attention → Output Projection → MLP 的计算流
- [ ] 每个操作映射到 GPU Kernel 类型
- [ ] Transformer = 大量 GPU Kernel 的组合
- [ ] 从数学到代码的理解

## 📝 实践练习

重新实现一个极简 Transformer Block，映射到 GPU Kernel 类型。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
