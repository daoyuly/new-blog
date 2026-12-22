---
title: "AI Agent 工程师 Day 94：MHA / MQA / GQA：Attention 的演进"
date: 2026-12-22 10:30:00
tags:
  - AI Agent 工程师
  - MHA
  - MQA
  - GQA
  - KV Cache
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 94/168 | M4 Attention 变体 | MHA / MQA / GQA：Attention 的演进。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, Attention 变体, MHA, MQA, GQA, KV Cache"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 94：MHA / MQA / GQA：Attention 的演进

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 94/168
> 
> **今日主题**: Attention 变体

---

# MHA / MQA / GQA：Attention 的演进

## 开篇结论

Transformer 推理的真正瓶颈往往不是计算，而是**内存带宽**——而 KV Cache（KV 缓存）正是吃带宽的大户。MHA（Multi-Head Attention，多头注意力）为每个头维护独立的 Key/Value，导致 KV Cache 随头数线性膨胀，长上下文推理时显存和带宽双双告急。MQA（Multi-Query Attention，多查询注意力）把所有 Query 头共享一组 KV，KV Cache 直接缩小 `num_heads` 倍，但质量掉得明显。GQA（Grouped-Query Attention，分组查询注意力）在两者之间取折中：若干 Query 头共享一组 KV，KV Cache 缩小 `num_heads / num_kv_heads` 倍，质量几乎不掉。**GQA 因此成为现代 LLM（LLaMA 2/3、Mistral、Qwen 等）的主流选择**。理解这条演进线的核心不是记名字，而是理解一个工程因果链：推理瓶颈 → KV Cache 成本 → 共享 KV → 质量与效率的权衡。

## 背景与动机

在 6 个月 AI Agent 工程师学习路线中，这一主题位于 M4 的推理优化阶段。前面你已经掌握了 Transformer 基础和 Attention 机制，现在要回答的问题是：**为什么同一个模型，部署成本可以差好几倍？**

Agent 系统有一个典型特征：**长上下文、多轮对话、持续解码**。一个 Agent 的 system prompt + 工具描述 + 历史对话，很容易累积到数万 token。每生成一个新 token，模型都要读取整个 KV Cache。这意味着：

1. KV Cache 必须装进显存——装不下就要做 PagedAttention 或量化
2. 每步解码都要把 KV Cache 从显存搬到计算单元——带宽成为延迟下限

所以 Agent 工程师必须理解 KV Cache 的结构，而 MHA → MQA → GQA 的演进，正是围绕“如何让 KV Cache 更小”展开的。这不是学术游戏，是实打实的成本与延迟优化。

## 核心内容

### 1. Multi-Head Attention (MHA) 的标准形式

MHA 是 2017 年原始 Transformer 的设计。设隐藏维度 `d_model = 1024`，头数 `h = 16`，则每个头的维度 `d_head = 64`。

关键点在于：**每个头都有自己独立的 Q、K、V 投影矩阵**。输入序列经过 16 组不同的线性变换，产生 16 份 Query、16 份 Key、16 份 Value。每个头独立做注意力计算，最后拼接输出。

为什么多头？因为单个注意力分布是“一个视角”——一个头可能关注句法依赖，另一个头关注指代消解。多头让模型在不同子空间中并行建模不同的关系模式。这是表达能力的来源，也是后面麻烦的来源。

注意：**Q 和 K/V 的角色不对称**。Q 是“我在找什么”，K/V 是“我有什么信息”。解码时每生成一个 token，只产生 1 个新 Q，但要和历史所有 K/V 做注意力。这直接引出 KV Cache 的概念——历史 K/V 不变，可以缓存复用。

### 2. MQA 的 KV Cache 优化

2021 年，Shazeer 提出了一个敏锐的观察：**多头的重要性主要体现在 Query 侧**。既然 Q 表达“查询意图”，那 K/V 侧的多头冗余可能很大——不同头的 K/V 本质上都在编码“序列中每个位��的信息”，只是视角略不同。

MQA 的做法激进而简单：**16 个 Q 头保留，但只保留 1 组 K/V**。所有 Q 头都对同一组 K/V 做注意力，只是各自的投影不同，所以注意力分布仍然不同。

效果立竿见影：

- KV Cache 缩小 16 倍（以 16 头为例）
- 解码时读取 KV Cache 的带宽需求同步降低
- 多卡推理时 KV 头可以直接分片到不同卡，避免原本 per-head 的通信

代价：质量下降。共享 KV 强迫所有头从同一份“记忆”中提取信息，表达能力受损。实验中 MQA 在翻译等任务上损失可接受，但在更大规模、更复杂的任务上质量退化明显。所以 MQA 更多出现在早期推理优化方案和部分 TTS/多模态模型中（如 Whisper encoder），主流 LLM 不敢全押。

### 3. GQA 的折中

GQA（Ainslie et al., 2023）的逻辑是：**MQA 证明了 KV 头可以减少，但减到 1 太狠了；那减到一个中间值呢？**

GQA 把 16 个 Q 头分成若干组，比如 4 组，每组 4 个 Q 头共享 1 组 K/V。即 `num_kv_heads = 4`，KV Cache 缩小 `16 / 4 = 4` 倍。

关键实验结论：GQA 在 `num_kv_heads = 8`（对应 32 头模型分 4 组）时，质量与 MHA 几乎不可区分，而速度接近 MQA。这就是所谓的 "GQA: Training Generalized Multi-query Transformer Models from Multi-head Checkpoints" 论文的核心贡献——甚至可以从已训练的 MHA 模型通过分组均值初始化，少量 uptraining 转成 GQA。

一个极端理解：**GQA 是 MHA 和 MQA 的连续谱**。`num_kv_heads = num_heads` 时退化为 MHA，`num_kv_heads = 1` 时退化为 MQA。它不是一个新机制，只是参数化的共享策略。

LLaMA 2 70B 用的 GQA（`num_kv_heads = 8`, `num_heads = 64`，缩小 8 倍）；LLaMA 3、Mistral、Qwen 系列全线采用 GQA。

### 4. KV Cache 大小的对比

先建立公式直觉。KV Cache 大小为：

```
KV Cache = 2 × batch × seq_len × num_kv_heads × d_head × dtype_size
```

（2 是 K 和 V 两份；`num_kv_heads × d_head` 可合并记为 kv_dim）

以一个典型模型（`d_model = 4096`，`h = 32`，`d_head = 128`，FP16）为例，batch = 1，seq = 8192：

| 方案 | num_kv_heads | 每 token KV 大小 | 8K 上下文总量 |
|------|-------------|-----------------|--------------|
| MHA | 32 | 2 × 32 × 128 × 2B = 16 KB | 128 MB |
| GQA (8 组) | 8 | 4 KB | 32 MB |
| MQA | 1 | 0.5 KB | 4 MB |

再考虑一个 Agent 场景：batch = 8 个并发会话，上下文 32K token：

| 方案 | 8 × 32K 的 KV Cache |
|------|--------------------|
| MHA | 8 × 32 × 128MB/8K ≈ **4 GB** |
| GQA-8 | **1 GB** |
| MQA | **128 MB** |

这就是工程差异：MHA 在长上下文 Agent 服务中，KV Cache 会超过模型权重本身的显存占用（A100 才 80GB，MHA 下能同时服务的并发数被严重压缩）。GQA 直接把可服务并发 × 8。

除了显存，还有带宽：每解码一个 token，注意力要读取全部 KV Cache。MHA 下读 4GB，GQA 下读 1GB——在 HBM 带宽 2TB/s 的卡上，这一步的延迟从 ~2ms 降到 ~0.5ms。解码是逐 token 的，这个差异乘上输出长度就是用户可感知的延迟差距。

### 5. 为什么 GQA 成为现代 LLM 的主流选择

把前面的因果链串起来：

1. **质量维度**：实验证明 GQA（分组适中）与 MHA 质量基本持平，MQA 有可测量的退化
2. **效率维度**：GQA 的 KV Cache 缩小 4–8 倍，速度接近 MQA
3. **训练维度**：GQA 可以从 MHA checkpoint 转换而来（均值初始化 + 少量微调），预训练成本可控
4. **生态维度**：FlashAttention、vLLM、TensorRT-LLM 等推理框架全面支持 GQA；硬件友好
5. **长上下文趋势**：上下文从 2K 涨到 128K+，KV Cache 问题的权重急剧上升，共享 KV 的收益被放大

判断标准很简单：**在一个帕累托前沿上，GQA 占据了质量损失≈0、效率收益接近 MQA 的甜点位**。工程上的选择从来不是“最优解”，而是“代价最小的够用解”——GQA 正是这个逻辑的教科书案例。

## 图示与代码

### 三种结构对比（ASCII）

```
MHA（16 头，16 组 KV）
Q:  q1  q2  q3  q4 ... q16      ← 16 个独立 Q 头
KV: k1  k2  k3  k4 ... k16      ← 16 组独立 KV 头（缓存大）

GQA（16 头 Q，4 组 KV，组大小 4）
Q:  q1  q2  q3  q4 | q5  q6  q7  q8 | ... | q13 q14 q15 q16
KV: k1           | k2           | ... | k4
    └── 组内共享 ──┘   └── 组内共享 ──┘         └── 组内共享 ──┘

MQA（16 头 Q，1 组 KV）
Q:  q1  q2  q3  q4 ... q16
KV: k1                          ← 全部共享（缓存最小）
```

### PyTorch 风格伪代码

```python
import torch
import torch.nn.functional as F

def grouped_attention(x_q, x_kv, W_q, W_k, W_v, W_o,
                       num_heads=16, num_kv_heads=4):
    B, T, D = x_q.shape
    d_head = D // num_heads
    group_size = num_heads // num_kv_heads  # 4

    q = W_q(x_q)  # (B, T, D)
    k = W_k(x_kv) # (B, T, num_kv_heads * d_head)
    v = W_v(x_kv)

    # reshape
    q = q.view(B, T, num_heads, d_head).transpose(1, 2)        # (B, 16, T, 64)
    k = k.view(B, T, num_kv_heads, d_head).transpose(1, 2)     # (B, 4,  T, 64)
    v = v.view(B, T, num_kv_heads, d_head).transpose(1, 2)

    # 核心：把 KV 头"扩展"回 Q 头的分组——组内 Q 头共享同一份 KV
    k = k.repeat_interleave(group_size, dim=1)  # (B, 16, T, 64)
    v = v.repeat_interleave(group_size, dim=1)

    attn = F.scaled_dot_product_attention(q, k, v)  # 用 FlashAttention 后端
    out = attn.transpose(1, 2).reshape(B, T, D)
    return W_o(out)
```

### KV Cache 估算工具

```python
def kv_cache_bytes(seq_len, num_kv_heads, d_head, dtype_bytes=2, batch=1):
    return 2 * batch * seq_len * num_kv_heads * d_head * dtype_bytes

# LLaMA 3 8B: num_heads=32, num_kv_heads=8, d_head=128
for name, nkv in [("MHA", 32), ("GQA-8", 8), ("MQA", 1)]:
    gb = kv_cache_bytes(32768, nkv, 128, batch=8) / 1e9
    print(f"{name:6s}: 8并发×32K上下文 → {gb:.2f} GB")
# MHA  : 4.29 GB
# GQA-8: 1.07 GB
# MQA  : 0.13 GB
```

注意：实际推理框架中不会用 `repeat_interleave` 物理复制（那会失去省显存的意义），而是在 attention kernel 内部做索引映射，K/V 只存 `num_kv_heads` 份。上面代码为了展示逻辑等价性。

## 实践练习与思考题

**练习 1：量化估算**
打开 Hugging Face，查 LLaMA 3 70B 的 `num_attention_heads` 和 `num_key_value_heads`，计算 4 并发 × 16K 上下文的 KV Cache（FP16）。如果换成 INT8 KV 量化，能省多少？

**练习 2：读 config 辨识架构**
不查资料，仅凭以下 config 判断是 MHA、GQA 还是 MQA，并算出 KV Cache 缩放比：
```json
{"num_attention_heads": 40, "num_key_value_heads": 40}
{"num_attention_heads": 32, "num_key_value_heads": 8}
{"num_attention_heads": 32, "num_key_value_heads": 1}
```

**思考题**
1. 为什么共享 KV 损害的是表达能力，而不是“知识容量”？从 K/V 的功能角色出发解释。
2. 假如你服务的 Agent 场景上下文固定只有 512 token，GQA 的收益还重要吗？什么场景下收益最大？
3. MLA（DeepSeek 的 Multi-head Latent Attention，把 KV 压到隐空间）与 GQA 的思路有什么本质区别？（延伸思考）

## 与 Agent Engineering 的关联

1. **并发容量规划**：Agent 服务的成本公式里，显存 = 权重 + KV Cache × 并发。GQA 决定了同样一张卡能承载多少个长会话。设计系统前先算这笔账。

2. **上下文策略的底层依据**：为什么 Agent 框架要做上下文压缩、记忆外置？因为即使有 GQA，几十万 token 的 KV Cache 依然不可承受。注意力架构是“内存层级设计”的物理约束。

3. **模型选型**：给 Agent 选底座时，`num_key_value_heads` 是和上下文长度同等重要的参数。自建/微调模型时，GQA 应该是默认选择而非可选项。

4. **推理框架配置**：vLLM 的 `gpu_memory_utilization`、tensor parallel 的 KV 头分布，都建立在理解 GQA 结构之上。不理解这一点，调参就是盲调。

## FAQ

**Q1: GQA 和 MQA 是什么关系？**
GQA 是 MQA 的推广。`num_kv_heads = 1` 时 GQA 退化为 MQA；`num_kv_heads = num_heads` 时退化为 MHA。GQA 论文标题中的 "Generalized" 正是指此。

**Q2: GQA 会降低模型质量吗？**
分组适中（如 32 头分 8 组 KV）时，基准测试中与 MHA 差异在噪声范围内。分组越极端越接近 MQA 的质量损失。主流模型的选择（缩放 4–8 倍）是质量无损的经验甜点位。

**Q3: 除了减小 KV Cache，GQA 还有什么推理优势？**
多卡张量并行时，MHA 需要在所有卡之间同步 KV（all-reduce 通信大），GQA/MQA 可以把 KV 头直接分片到不同卡，显著减少通信。这对大规模部署很关键。

**Q4: Qwen / LLaMA / Mistral 都用 GQA 吗？**
LLaMA 2 70B、LLaMA 3 全系、Mistral 7B/8x7B、Qwen2/Qwen2.5 均使用 GQA。DeepSeek 系列走 MLA 路线，是另一个更激进的 KV 压缩方向。

**Q5: KV Cache 还能进一步压缩吗？**
可以。三个主要方向：量化（KV INT8/INT4，如 KIVI）、分页管理（PagedAttention，vLLM 的核心）、隐空间压缩（MLA，把 KV 投到低秩 latent）。GQA 与这些方案正交，可叠加使用。

## 参考资料

- Shazeer, "Fast Transformer Decoding: One Write-Head is All You Need" (MQA 原始论文， 2019)
- Ainslie et al., "GQA: Training Generalized Multi-query Transformer Models from Multi-head Checkpoints" (2023)
- Vaswani et al., "Attention Is All You Need" (2017, MHA 原始定义)
- Hugging Face Transformers 文档：`num_key_value_heads` 参数说明
- vLLM 文档：PagedAttention 与 KV Cache 管理
- The Katschettery Blog: "MHA vs MQA vs GQA" 图示讲解

---

**一句话带走**：MHA 买��达力、MQA 卖血换速度、GQA 在帕累托前沿上找到了甜点位——而驱动这一切的，是 KV Cache 这笔内存账。Agent 工程师的每一次部署决策，都应该先把这笔账算清楚。

---

## 📋 本日知识点清单

- [ ] Multi-Head Attention (MHA) 的标准形式
- [ ] Multi-Query Attention (MQA) 的 KV Cache 优化
- [ ] Grouped-Query Attention (GQA) 的折中
- [ ] KV Cache 大小的对比
- [ ] 为什么 GQA 成为现代 LLM 的主流选择

## 📝 实践练习

对比 MHA/MQA/GQA 的 KV Cache 大小和性能。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
