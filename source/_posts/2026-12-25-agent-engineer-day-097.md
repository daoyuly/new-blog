---
title: "AI Agent 工程师 Day 97：Inference Memory：模型到底吃多少显存"
date: 2026-12-25 10:30:00
tags:
  - AI Agent 工程师
  - Memory
  - Weights
  - KV Cache
  - GPU
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 97/168 | M4 显存计算 | Inference Memory：模型到底吃多少显存。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, 显存计算, Memory, Weights, KV Cache, GPU"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 97：Inference Memory：模型到底吃多少显存

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 97/168
> 
> **今日主题**: 显存计算

---

# Inference Memory：模型到底吃多少显存

> **一句话结论**：推理显存 = 模型权重+ KV Cache（随 batch × context 线性增长）+ 激活值+ CUDA 运行时与碎片开销。7B 模型 FP16 权重约 14 GB，70B 约 140 GB——KV Cache 在长上下文、大 batch 下可以超过权重本身，成为显存第一杀手。不要背别人的数字，学会自己算，一次乘法就够。

## 一、背景与动机：为什么在 Agent 工程师路线的第 97 天学这个

进入 M4（部署与推理优化）阶段，你已经懂了模型、懂了 RAG、懂了 Agent 编排。接下来要回答一个部署层面逃不掉的问题：**这个模型放到这张卡上，能不能跑起来？能跑几个并发？能撑多长的上下文？**

这三个问题的答案全部由显存决定。工程上最常见的翻车场景不是“模型跑得慢”，而是：

- OOM（Out of Memory）：加了长上下文或并发一上来就崩；
- 误判容量：以为 70B 能塞进 4×A100，结果 KV Cache 一算根本不够；
- 过度采购：不了解 INT4 量化，多花了数倍的硬件预算。

在 6 个月路线中，这是从“会用模型”到“会部署模型”的分水岭。核心不在于记住任何具体数字，而在于掌握一个**可复用的显存估算公式**——学会了它，任何模型、任何精度、任何 batch 规模你都能在 30 秒内心算出结果。

## 二、核心内容

### 2.1 显存的六大组成：推理时谁在吃显存

推理显存不是一整块，而是六个独立部分的加和。理解每一部分的**增长规律**，比记住具体数值重要得多。

**1. Model Weights（模型权重）**

Transformer 参数量的字节开销���`显存 = 参数量 × 每参数字节数`。FP16/BF16 每参数 2 字节，INT8 是 1 字节，INT4 是 0.5 字节。这是**固定成本**，只要模型加载就存在，与 batch 和序列长度无关。

**2. KV Cache（键值缓存）**

自回归解码时，每生成一个 token，注意力机制需要读取之前所有 token 的 Key 和 Value。为避免重复计算，把它们缓存下来。这是**线性增长成本**：随 batch、上下文长度、层数、隐藏维度线性增长。权重是静态的，KV Cache 是动态的——这是两者最本质的区别。

**3. Activations（激活值）**

前向计算中每一层的中间结果。推理时（batch=1，无训练梯度）激活值通常较小，但在大 batch prefill 阶段会显著膨胀。粗略估算时可先忽略或给个 10-20% 余量。

**4. CUDA Runtime（运行时开销）**

CUDA context、cuBLAS/cuDNN kernel、NCCL 缓冲区等。约 **0.5–1.5 GB**，与模型无关，进程启动就有。

**5. Workspace（工作空间）**

推理引擎（vLLM、TensorRT-LLM）的临时缓冲区、采样 buffer、CUDA graph 池等。引擎差异大，vLLM 默认预留约 0.9 GB。

**6. Fragmentation（碎片）**

显存分配器反复申请/释放不同大小的块，留下的不可用空洞。容器化部署里通常额外预留 10–20% 缓冲。

工程直觉：**固定部分**（权重 + runtime）决定“能不能跑”，**动态部分**（KV Cache + 激活）决定“能跑多远、跑多少并发”。

### 2.2 7B / 14B / 32B / 70B 的显存计算：手把手算一遍

以 Llama 系列结构为例（Llama-2-70B：80 层，隐藏维度 8192，GQA）。

**权重部分**（FP16）：

| 模型 | 参数量 | FP16 权重 | INT8 | INT4 |
|---|---|---|---|---|
| 7B | 7 × 10⁹ | 14 GB | 7 GB | 3.5 GB |
| 14B | 14 × 10⁹ | 28 GB | 14 GB | 7 GB |
| 32B | 32 × 10⁹ | 64 GB | 32 GB | 16 GB |
| 70B | 70 × 10⁹ | 140 GB | 70 GB | 35 GB |

**KV Cache 部分**，公式：

```
KV Cache = 2 (K和V) × num_layers × kv_heads × head_dim × 2 bytes(FP16) × batch × seq_len
```

以 7B（Llama-2-7B：32 层，32 头，head_dim=128，MHA）为例，batch=1，seq=4096：

```
2 × 32 × 32 × 128 × 2B × 1 × 4096 = 2.0 GB
```

以 70B（80 层，8 个 KV 头，GQA）为例，batch=1，seq=4096：

```
2 × 80 × 8 × 128 × 2B × 1 × 4096 = 0.67 GB
```

注意这里的关键洞察：**70B 的 KV Cache 反而比 7B 小**，因为 GQA 把 KV 头从 32 压到了 8，缩小 4 倍。这就是 GQA 的工程价值——它省的不是权重，是 KV Cache。这也是为什么 Llama-3 系列和 Mistral 全线采用 GQA 或 MQA。

**总计**（batch=1, seq=4096, FP16）：

| 模型 | ��重 | KV Cache | 运行时+工作区+碎片 | 总计 | 单卡 24GB 能跑？ |
|---|---|---|---|---|---|
| 7B | 14 GB | 2.0 GB | ~2 GB | ~18 GB | ✅ 勉强 |
| 14B | 28 GB | ~4 GB | ~2 GB | ~34 GB | ❌ 需 INT8/INT4 |
| 32B | 64 GB | ~4 GB | ~3 GB | ~71 GB | ❌ 多卡或 INT4 |
| 70B | 140 GB | 0.67 GB | ~4 GB | ~145 GB | ❌ 4×A100-80G |

这张表也解释了业界格局：14B INT4（约 7 GB 权重）是单张消费级卡（24GB）跑中档模型的黄金位置；70B FP16 必须上多卡，且此时瓶颈是通信而非显存。

### 2.3 不同精度下的显存变化

精度影响的显存部分主要是权重和 KV Cache，换算关系非常线性：

| 精度 | 每参数字节 | 7B 权重 | 70B 权重 | 质量 |
|---|---|---|---|---|
| FP32 | 4 | 28 GB | 280 GB | 推理基本不用 |
| FP16/BF16 | 2 | 14 GB | 140 GB | 基准 |
| INT8 (W8) | 1 | 7 GB | 70 GB | 几乎无损 |
| INT4 (W4/A16) | 0.5 | 3.5 GB | 35 GB | 轻微退化，长上下文更明显 |

注意三个工程细节：

1. **KV Cache 通常不跟着量化**。多数框架里权重是 INT4 但 KV Cache 仍是 FP16（W4A16 模式）。PagedAttention + KV Cache 量化（如 vLLM 的 `kv_cache_dtype="fp8"`）是后期优化项，不是默认行为。
2. **量化后的额外开销**。INT4 权重通常按分组量化（如 group size=128），每组要存 scale/zero-point，实际占用比理论值高 10–15%。7B INT4 实际约 4.0–4.5 GB 而非 3.5 GB。
3. **激活精度通常跟计算精度走**，AWQ/GPTQ 是 W4A16：权重 4bit，激活和计算仍是 FP16。所以“INT4 模型显存 = 权重 ÷ 4”只在权重那一项成立。

因果链总结：精度 ↓ → 权重显存 ↓（线性）→ 能塞进更小的卡 → 但 KV Cache 不变 → 长上下文场景下量化省的钱没有想象中多。

### 2.4 KV Cache 占比：随 batch 和 context 怎么变

这是本篇最重要的动态规律。KV Cache 公式中只有两个变量：**batch 和 seq_len**，都是线性因子，但乘起来的效果容易被低估。

以 7B FP16 为例（单 token KV = 0.5 MB），看 KV Cache 怎么吃掉权重：

| 场景 | batch | seq_len | KV Cache | 权重占比 |
|---|---|---|---|---|
| 单用户短对话 | 1 | 512 | 0.25 GB | 1.8% |
| 单用户长文档 | 1 | 8192 | 4 GB | 29% |
| 8 并发长上下文 | 8 | 8192 | **32 GB** | **229%** |
| 32 并发 4K | 32 | 4096 | **64 GB** | 457% |

结论非常直白：**并发 × 上下文一旦上量，KV Cache 轻松超过权重数倍**。这时系统瓶颈从“模型放不放得下”变成了“缓存放不放得下”——这正是 vLLM 的 PagedAttention（分页式 KV 管理，借鉴操作系统虚拟内存）解决的问题：把传统预留式分配 60-80% 的浪费压到 4% 以内，等效显存翻倍以上。

工程直觉三条：

1. **吞吐优化 ≈ KV Cache 优化**。同样的显存，能容纳的 KV 越多，并发越高，每 token 成本越低。
2. **GQA/MQA 是最便宜的长上下文技术**——从结构上把 KV 缩小数倍，比任何运行时技巧都有效。
3. **估算容量时用“可用 KV 空间”反推并发**：`(总显存 − 权重 − 预留) ÷ (batch × seq × 单 token KV)` = 最大 token 容量，再按用户平均上下文分配。

### 2.5 自己计算而非依赖别人的数字

为什么这条要单独强调？因为网上的数字经常互相矛盾，且不注明假设。同一句“70B 需要 4 张 A100”，可能指 FP16 权重、可能含 KV Cache、可能是 INT8——**没有假设条件的显存数字都是无效信息**。

正确的做法是建立自己的计算流程：

```
输入: 参数量 N, 精度 p, 层数 L, kv头数 H_kv, head_dim D, batch B, seq S

1. 权重 = N × p
2. KV = 2 × L × H_kv × D × p × B × S
3. 激活 ≈ 忽略或按 (B × S × hidden × p × 10~20层峰值) 估
4. 预留 = (1+2) × 10% + 1~2 GB runtime
5. 总计 = 1 + 2 + 3 + 4

验证: 与真实部署对比，误差控制在 ±15% 内即合格
```

验证工具：`nvidia-smi`（总量）、`torch.cuda.memory_allocated()`（精确分配量）、vLLM 启动日志会直接打印 weights/KV cache 分配明细，是最好的校准样本。自己算一遍、跑一遍、对一遍——这个校准闭环建立后，你对任何新模型的容量判断都会又快又准。

## 三、显存计算表（实践练习成果）

7B 级（Llama-2-7B 结构，MHA，单 token KV = 0.5 MB）：

| 精度 | batch=1/4K | batch=4/4K | batch=1/32K | batch=8/8K |
|---|---|---|---|---|
| FP16 | 16+2 GB | 14+8 GB | 14+16 GB | 14+32 GB |
| INT8 | 7+2 GB | 7+8 GB | 7+16 GB | 7+32 GB |
| INT4 | 4+2 GB | 4+8 GB | 4+16 GB | 4+32 GB |

（格式：权重 + KV Cache；INT4 含量化元数据取 4 GB；另加 ~2 GB 运行时/预留）

这张表暴露一个反直觉事实：**INT4 省了 10 GB 权重，但 batch=8/8K 场景下 KV Cache 32 GB纹丝不动**。量化 + KV Cache 量化 + PagedAttention 三者组合，才是高并发长上下文的完整答案。

## 四、实践练习与思考题

**练习**：自己完成 14B 和 32B 的显存计算表（注意查清楚目标模型的 GQA 结构，别套用 7B 的头数）。

**思考题**：

1. 一张 A100-80G 跑 Llama-2-70B FP16，权重就占 140 GB，为什么实际生产能跑？（提示：Tensor Parallel，权重按卡切分，但 KV Cache 也要跟着切）
2. 把上下文从 4K 扩到 128K，除了 KV Cache 显存问题，还会遇到什么瓶颈？���提示：注意力的计算复杂度是 O(n²)，显存只是第一关）
3. 为什么说“GQA 省的是 KV Cache 而不是权重”？用一个 7B vs 70B 的反例验证。
4. 如果 vLLM 报 `KV cache size too small`，你的排查顺序是什么？

## 五、与 Agent Engineering 的关联

Agent 系统是 KV Cache 的重度用户，理解显存直接决定架构选型：

1. **上下文预算**：Agent 的系统提示 + 工具描述 + 历史轨迹 + 检索结果全部堆在 context 里。一个多轮 ReAct Agent 跑 20 轮，上下文轻松过 10K token——每增加一个工具，都在给 KV Cache 加码。显存计算让你能定量回答“这个 Agent 最多挂几个工具”。
2. **并发容量规划**：10 个 Agent 并发 × 32K 上下文 × 8B 模型，意味着约 80 GB 纯 KV Cache——这就是为什么 Agent 平台必须做上下文压缩（summarization、sliding window）而不是无限堆历史。
3. **模型选型**：14B vs 70B 的选择不再是“越大越好”，而是“在目标硬件 + 目标并发 + 目标上下文长度约束下哪个可行”。显存公式把这个决策从拍脑袋变成解方程。
4. **成本核算**：token 单价背后是显存 ÷ 吞吐。会算显存的人，才能算清楚一个 Agent 会话的真实基础设施成本。

一句话：**Agent 工程的三个资源维度——上下文长度、并发数、模型规模——共享同一个预算池，这个池子就是显存。**

## 六、FAQ

**Q1: 为什么我加载 7B FP16 模型，显存占用比 14 GB 多好几 GB？**
多出来的部分是：CUDA runtime（~1 GB）、引擎 workspace（vLLM 预留 ~0.9 GB）、KV Cache 预分配（vLLM 启动时会把剩余显存全部划给 KV 池）、以及碎片。用 `nvidia-smi` 看到的是进程总占用，不是纯权重。判断权重本身，用 `torch.cuda.memory_allocated()` 在加载后立即采样。

**Q2: INT4 量化后模型质量掉多少，值得吗？**
W4A16（AWQ/GPTQ）在通用 benchmark 上退化通常 <2%，日常对话几乎无感。但注意两个风险点：长上下文的指令遵循能力退化更明显；对量化敏感的任务（精确数学、代码边缘 case）需要实测。经验法则：7B INT4 ≈ 6B FP16 的质量，但显存省 75%——对吞吐型场景几乎总是值得。

**Q3: PagedAttention 到底省了什么？**
它省的是碎片和预留浪费，不是 KV Cache 本身的字节数。传统实现为每个请求按最大可能长度预留连续显存，实际利用率常低于 40%；PagedAttention 把 KV 切成 16 token 的 block 按需分配，利用率 >95%。等效于同显存下并发翻倍。KV Cache 的“理论字节”一个没少。

**Q4: KV Cache 能量化吗？**
能。vLLM 支持 `kv_cache_dtype="fp8"`（8bit KV），显存再省一半，质量退化通常可接受。更新的还有 KV 压缩/淘汰策略（如 H2O 注意力稀疏化）。这是长上下文高并发场景仅次于 PagedAttention 的第二杠杆。

**Q5: 训练显存和推理显存差在哪？**
训练多三大块：梯度（约等于权重一份）、优化器状态（Adam 是权重的 2-4 份）、以及反向传播的完整激活链（远大于推理激活）。所以 7B 全参训练需要 100+ GB 而推理只要 14 GB。本文公式只适用于推理；训练估算要换一套公式（这也是 ZeRO、LoRA 存在的原因）。

## 参考资料

- vLLM: Efficient Memory Management for LLM Serving with PagedAttention
- The KV Cache: Memory Footprint Formula
- Transformer Inference Arithmetic
- How continuous batching & GQA enable efficient LLM serving
- vLLM GitHub: Memory pool & KV cache allocation 相关 issue 与文档
- NVIDIA TensorRT-LLM Memory Planning 文档

---

## 📋 本日知识点清单

- [ ] Model Weights + KV Cache + Activations + CUDA Runtime + Workspace + Fragmentation
- [ ] 7B/14B/32B/70B 的显存计算
- [ ] 不同精度下的显存变化
- [ ] KV Cache 占比随 batch 和 context 变化
- [ ] 自己计算而非依赖别人的数字

## 📝 实践练习

制作显存计算表：7B/14B/32B/70B × FP16/INT8/INT4 × 不同 batch。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
