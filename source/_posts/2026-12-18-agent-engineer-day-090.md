---
title: "AI Agent 工程师 Day 90：Tensor Core 与 Mixed Precision"
date: 2026-12-18 10:30:00
tags:
  - AI Agent 工程师
  - Tensor Core
  - Mixed Precision
  - FP8
  - BF16
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 90/168 | M4 Tensor Core | Tensor Core 与 Mixed Precision。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, Tensor Core, Tensor Core, Mixed Precision, FP8, BF16"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 90：Tensor Core 与 Mixed Precision

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 90/168
> 
> **今日主题**: Tensor Core

---

# Tensor Core 与 Mixed Precision：现代 GPU 算力的第一性原理

## 开篇结论

Tensor Core（张量核心）是 NVIDIA GPU 中专门为矩阵乘加设计的硬件单元，它一次指令能完成一个 4×4（或更大）矩阵的混合精度乘法与累加。**核心认知有两条因果链**：

1. **算力瓶颈的因果链**：深度学习 90% 以上的计算是矩阵乘法，传统 CUDA Core 一次只能算一个标量乘加，而 Tensor Core 的 MMA 指令一次吞吐整个小矩阵块 → 由此带来对 FP32 数十倍的算力差距。
2. **精度的因果链**：数值位宽越低，单位时间能搬运和计算的位数越多 → FP16/BF16/FP8 的显存占用和带宽消耗呈比例下降 → 但低精度会引入数值误差，需要 Mixed Precision（混合精度）在“速度”与“稳定”之间做 trade-off。

一句话：**Tensor Core 决定你的模型能跑多快，数据类型决定你的模型能塞进多大的显存，Mixed Precision 是二者的工程平衡术。** 在 6 个月 AI Agent 工程师路线的 M4 阶段，这是你从“会调 API”走向“理解推理成本结构”的关键一课。

---

## 背景与动机：为什么这个时间点学它

到第 90 天，你已经具备了 Transformer 架构、注意力机制、训练基础的知识。接下来无论是做推理优化还是 Agent 系统的成本核算，你都绕不开三个现实问题：

- 为什么 GPT 级别的模型必须用 A100/H100 这类带 Tensor Core 的卡？
- 为什么推理服务普遍宣称“FP16 推理”、“INT8 量化”，这背后省了多少钱？
- 为什么你的 Agent 一次调用 LLM 要花那么多 token 费用——算力成本在硬件层面是怎么产生的���

这些问题都指向同一块硬件：Tensor Core。不理解它，你对“推理成本”的理解就停留在黑盒层面；理解了它，你能精确回答“我的 Agent 该用什么精度部署、换什么卡、省多少预算”。**这是从模型使用者到系统工程师的分水岭。**

---

## 核心内容

### 1. Tensor Core 的 MMA 指令

Tensor Core 的本质是一个**硬件级别的矩阵乘加流水线**。它执行的指令族叫 MMA（Matrix Multiply-Accumulate，矩阵乘加），最早随 Volta 架构（V100）以 `HMMA` 形式引入，后续演进为 `HMMA`（FP16/BF16）、`IMMA`（INT8）、以及 Hopper 上基于 `wgmma`（Warp Group MMA）的异步版本。

一条典型的 MMA 指令逻辑上等价于：

```
D = A × B + C
```

其中 A、B 是输入矩阵分块，C 是累加器，D 是输出。关键在于：**这不是软件循环，而是一条硬件指令**。GPU 硬件在一次（或少数几次）时钟周期内，通过大量并行乘法器树和共享加法结构，直接完成整个矩阵块的计算。

以 Volta 第一代 Tensor Core 为例，每条 HMMA 指令处理：

```
A: 4×4 FP16 矩阵    B: 4×4 FP16 矩阵    C/D: 4×4 FP32 矩阵

         [a11 a12 a13 a14]   [b11 b12 b13 b14]
   A  =  [a21 a22 a23 a24]   B = [b21 ...     ]    C = 累加器
         [ ...           ]   [ ...           ]        (FP32)
         [ ...           ]   [ ...           ]

   D = A·B + C   ← 一条指令，硬件并行完成 4×4×4 = 64 次乘加
```

传统 CUDA Core 执行同样计算需要 64 条独立的 FMA 指令，还要处理寄存器分配、指令调度开销。这就是数量级差距的来源。

建立工程直觉的一个关键细节：**乘法用低精度，累加用高精度**。A×B 用 FP16 计算占用的乘法器面积小、速度快；而 C 用 FP32 累加，防止长序列求和时误差累积溢出。这个“输入低精度 + 累加高精度”的设计，正是 Mixed Precision 在硬件层面的原型——硬件本身就是混合精度的。

演进脉络值得记住：Volta（4×4 块，FP16）→ Ampere（支持 BF16/TF32，块更大，支持稀疏加速）→ Hopper（`wgmma` 异步 MMA，FP8）→ Blackwell（FP4）。**块越大、精度越低、指令越异步，这是三代硬件的一致方向。**

### 2. FP32/FP16/BF16/TF32/FP8/INT8 数据类型

理解这些格式的关键是浮点数的结构：`符号位 | 指数位 | 尾数位`。

- **指数位**决定动态范围（能表示多大/多小的数）
- **尾数位**决定精度（有效数字位数）

| 数据类型 | 总位数 | 指数位 | 尾数位 | 动态范围 | 相对精度 | 典型用途 |
|---------|--------|--------|--------|---------|---------|---------|
| FP32 | 32 | 8 | 23 | ~10³⁸ | 高 | 传统训练基准 |
| TF32 | 19 (存储32) | 8 | 10 | ~10³⁸ | 中 | Ampere 起默认替代 FP32 |
| FP16 | 16 | 5 | 10 | ~6×10⁴ (±65504) | 中 | 训练/推理主力 |
| BF16 | 16 | 8 | 7 | ~10³⁸ | 低 | 大模型训练首选 |
| FP8 (E4M3) | 8 | 4 | 3 | ~±448 | 很低 | Hopper 推理/训练 |
| FP8 (E5M2) | 8 | 5 | 2 | ~±57344 | 极低 | 范围优先场景 |
| INT8 | 8 | — | — | -128~127 | 定点 | 量化推理 |

三条重要的因果解读：

**FP16 vs BF16——这是最重要的对比**。两者都是 16 位，但分配策略完全不同：FP16 尾数多、指数少，精度高但范围窄（最大约 65504），大模型训练中激活值很容易溢出成 inf，需要 Loss Scaling 技巧补救；BF16 砍掉尾数、保留 FP32 同款指数位，牺牲精度换取与 FP32 相同的动态范围，**对梯度这种量级跨度极大的量更友好**——这就是为什么 Google TPU 和几乎所有大模型训练选 BF16。

**TF32 是一个“伪装的 32 位”**。它存储仍是 FP32 格式，但 Ampere 及之后的 GPU 在执行 FP32 矩阵乘时，硬件自动把输入截断为 19 位（8 指数 + 10 尾数）送入 Tensor Core，累加仍是 FP32。对用户透明，免费拿到约 8 倍于纯 FP32 的 Tensor Core 吞吐。代价是精度略降——这就是为什么很多人在不知情的情况下“已经在用混合精度”。

**INT8 和 FP8 是不同的哲学**。INT8 是定点数（均匀分布），需要量化/反量化（Quantization/Dequantization）把浮点映射到整数区间；FP8 保留浮点结构（非均匀分布），对天然符合指数分布的神经网络数值更贴合，且省去缩放换算的精度损失。

### 3. 数据类型对算力和显存的影响

数据类型的影响来自**两个独立的物理瓶颈**：计算吞吐和内存带宽。这是最容易被混淆的一块，分开看。

**计算侧**：Tensor Core 的乘法器数量和位宽是固定的硬件资源。数值位宽减半 → 同样的硅片面积可以放双倍乘法器（或让每个乘法器双倍频率吞吐） → 理论 FLOPS 翻倍。以 A100 为例：

```
A100 理论 Tensor Core 算力（稠密）：

  FP32      :  19.5 TFLOPS   (纯 CUDA Core，无 Tensor Core)
  TF32      : 156   TFLOPS   (8× FP32)
  BF16/FP16 : 312   TFLOPS   (2× TF32)
  INT8      : 624   TOPS     (再 2×)
  ── 稀疏模式（结构化剪枝后）数值再翻倍 ──
```

H100 更夸张：FP16 约 990 TFLOPS，FP8 约 1979 TFLOPS，而纯 FP32 只有 67 TFLOPS——**差距近 30 倍**。

**内存侧**：模型显存占用 ≈ 参数量 × 每参数字节数 + 激活值 + KV Cache。

| 精度 | 每参数字节 | 70B 模型仅权重占用 |
|------|-----------|-------------------|
| FP32 | 4 B | ~280 GB |
| FP16/BF16 | 2 B | ~140 GB |
| INT8 | 1 B | ~70 GB |
| INT4 | 0.5 B | ~35 GB |

显存占用减半还有一层间接收益：**读取权重所需的带宽也减半**。推理的 decode 阶段是典型的 memory-bound（访存受限），每生成一个 token 都要读一遍全部权重，此时带宽往往比算力更卡脖子——所以量化对推理延迟的提升，很大程度上来自“要搬的数据少了”，而不只是“算得快了”。

### 4. Mixed Precision 的 trade-off

Mixed Precision（混合精度）不是“全部用低精度”，而是**在不同计算路径上用不同精度**，核心策略：

```
                ┌────────────────────────────────────┐
                │      混合精度训练流程               │
                └────────────────────────────────────┘

   权重: FP32 (master copy 主副本，用于更新)
     │
     ▼ cast to FP16/BF16
   前向传播: FP16 计算 ──► 激活值 FP16 ──► 中间结果存 FP16 (省显存)
     │
     ▼
   反向传播: FP16 计算 ──► 梯度 FP16
     │
     ▼ cast back
   梯度累积 + 权重更新: FP32   ← 小梯度 × 小学习率，需要高精度
     │
     └─(FP16 训练时还需 Loss Scaling: 放大 loss 防止小梯度下溢)
```

**为什么要这样拆？** 因果链是：权重更新 `w = w - lr × g` 中，`lr × g` 往往比 `w` 小几个数量级。如果 w 和乘积都用 FP16，这个微小的增量会被舍入掉（FP16 的相对精度约 10⁻³），导致训练“看起来在跑，实际不收敛”。用 FP32 主副本保留权重，就能保住每次更新的增量。

**Trade-off 全景表**：

| 维度 | 收益 | 代价 |
|------|------|------|
| 训练速度 | 2-3× 吞吐提升 | BF16/FP16 下梯度噪声，需调超参 |
| 训练显存 | 激活值减半 | 需保留 FP32 主副本，权重显存反而增加 |
| 数值稳定性 | — | FP16 需 Loss Scaling；BF16 精度低可能影响小模型收敛 |
| 推理成本 | 量化后显存/带宽降 2-8× | 精度损失，可能需校准（calibration） |
| 工程复杂度 | — | 多精度代码路径、调试困难 |

实用的经验判断（直接给结论）：

- **大模型（>1B）训练**：BF16 混合精度，无脑选，几乎无副作用。
- **小模型训练**：先试 FP32 或带 Loss Scaling 的 FP16，BF16 可能因精度不足收敛变慢。
- **推理部署**：FP16 是安全底线；INT8/FP8 量化在延迟敏感场景收益最大；极端显存受限再考虑 INT4。
- **永远不要**对 LayerNorm、Softmax 这类对精度敏感的逐元素计算用极低精度——量化通常只作用于矩阵乘的输入。

### 5. Tensor Core 为什么适合矩阵乘法

这是一个“硬件设计哲学”问题。答案可以从三个角度建立。

**角度一：计算密度。** 矩阵乘 `C[m,n] = Σ A[m,k]·B[k,n]` 的算术强度是 O(mnk) 次计算对 O(mk+kn+mn) 次访存——计算量随规模三次方增长，而数据只平方级增长。块越大，**计算/访存比越高**，数据复用越充分。传统 CUDA Core 逐标量计算时，每个乘法都要从寄存器取操作数；而 MMA 把一个 16×16 块加载到寄存器后，里面的每个元素被复用 16 次。**Tensor Core 本质上是把“数据复用”做进硬件。**

```
标量 FMA (CUDA Core):          块状 MMA (Tensor Core):

   a ──┐                          A 块 (16×16, 已在寄存器)
       ×  →  1 次乘加             每个 a_ij 参与 16 次乘法
   b ──┘                          ──► 4096 次乘加 / 1 次加载
   每次乘加取 2 个操作数          
```

**角度二：规则性。** 矩阵乘是完美规则的计算——无分支、无依赖（各输出元素独立）、访存模式确定。这意味着硬件可以做成深度流水线 + 静态调度，不需要乱序执行等复杂控制逻辑，晶体管全砸在乘法器阵列上。GPU 的 SIMT 模式已经部分利用了规则性，但 Warp 级别的调度仍有开销；MMA 把规则性下沉到指令级。

**角度三：领域专用（DSA 思想）。** Hennessy 和 Patterson 在《计算机体系结构：量化方法》第六版中提出的领域专用架构思想是：当通用处理器的边际收益递减，就为特定计算域定制硬件。深度学习的计算域恰好极度单一——就是矩阵乘加。Tensor Core 是 DSA 思想最成功的落地：砍掉通用性，换来数量级的能效比（TFLOPS/Watt）。同理可理解 TPU 的 Systolic Array、Apple 的 AMX——殊途同归，都是矩阵专用硬件。

---

## 图示：一次推理请求在硬件层的成本分解

```
用户 prompt ──► Tokenize ──► Prefill (compute-bound, Tensor Core 火力全开)
                                 │
                                 │  大矩阵乘: seq_len × d_model
                                 │  FP16/BF16 MMA 吞吐决定首 token 延迟
                                 ▼
                          自回归 Decode (memory-bound)
                                 │
                                 │  每个新 token: 读全部权重 + KV Cache
                                 │  带宽 ÷ 精度字节数 = 关键指标
                                 ▼
                          输出 token ──► Agent 逻辑 ──► 下一次调用
```

Agent 场景的要点：**LLM Agent 的循环式调用（ReAct、多轮工具调用）几乎全是 decode 阶段**，长上下文 + 多轮迭代使 KV Cache 显存和带宽消耗指数式放大——这正是数据类型选择的实际主战场。

---

## 实践练习与思考题

**练习：对比不同数据类型下 Tensor Core 的算力**

```python
import torch

def bench(dtype, iters=200):
    a = torch.randn(4096, 4096, device="cuda", dtype=dtype)
    b = torch.randn(4096, 4096, device="cuda", dtype=dtype)
    torch.cuda.synchronize()
    import time
    t0 = time.time()
    for _ in range(iters):
        c = a @ b
    torch.cuda.synchronize()
    dt = time.time() - t0
    flops = 2 * 4096**3 * iters / dt
    print(f"{str(dtype):20s} {flops/1e12:8.1f} TFLOPS")

bench(torch.float32)   # TF32 路径（默认开启）
bench(torch.float16)
bench(torch.bfloat16)

# 对照实验 1：关闭 TF32，观察 FP32 真实算力
torch.backends.cuda.matmul.allow_tf32 = False
bench(torch.float32)

# 对照实验 2：只测带宽（elementwise），观察低精度是否还有加速
```

**思考题**：

1. 为什么关闭 TF32 后 FP16 的优势从 2× 变成约 8-16×？这说明了什么？
2. 把矩阵从 4096 改成 512，FP16 和 FP32 的差距为什么会缩小？（提示：小矩阵喂不饱 Tensor Core 的流水线）
3. 你的 Agent 用 70B 模型、平均每次任务 10 轮调用、每轮 4K 上下文。在单卡 A100 80GB 上，FP16 和 INT8 分别能否跑得动？瓶颈是显存还是 KV Cache？

---

## 与 Agent Engineering 的关联

这个知识点在真实 Agent 系统中落在四个决策点：

1. **成本核算**：Agent 的每次 LLM 调用，成本 = 计算量 × 单位算力价格。理解 Tensor Core 后你能算清楚：同一模型在 FP16 的 H100 上和在 FP32 的 V100 上，单 token 成本差 10 倍以上。设计 Agent 的“每任务预算”时这是底层账本。
2. **并发容量规划**：部署推理服务时，批大小（batch size）要大到喂满 Tensor Core 的吞吐，但受限于显存——量化（INT8/FP8）直接决定同一张卡能同时服务多少 Agent 会话。
3. **模型选型**：Agent 的循环调用模式放大了推理成本，小模型 + 量化 + 长上下文管理，往往优于大模型 + 高精度。这不是玄学，是 memory-bound 下的带宽算术。
4. **边界判断**：什么时候该把某个子任务（如 embedding 计算、rerank）下沉到本地 GPU？算一下该任务的 FLOPS 和所选精度的 Tensor Core 吞吐，答案自然浮现。

---

## FAQ

**Q1: FP16 和 BF16 到底选哪个训练大模型？**
A: 无条件选 BF16。BF16 与 FP32 共享指数位，动态范围一致，不需要 Loss Scaling，梯度不会溢出。FP16 只在硬件不支持 BF16（V100 及更早）时才是选项。

**Q2: Tensor Core 和 CUDA Core 是什么关系？会取代 CUDA Core 吗？**
A: 共存关系。CUDA Core 负责标量/逐元素计算（激活函数、LayerNorm、数据搬运），Tensor Core 只做矩阵乘加。二者在同一 SM 内协同：CUDA Core 做“胶水逻辑”，Tensor Core 做“重活”。不会互相取代。

**Q3: 量化推理（INT8/FP8）真的无损吗？**
A: 不是严格无损，但感知损失通常可忽略。权重分布集中，量化误差经过 softmax 等归一化后影响有限；敏感度高的层（如首末层）常保留高精度（混合量化）。生产上应做困惑度（perplexity）回归测试验证。

**Q4: 为什么我在消费级显卡（如 RTX 4090）上测 FP16 加速不明显？**
A: 三个常见原因：矩阵太小（<1024 维）导致 Tensor Core 流水线未填满；任务实际是 memory-bound；或 PyTorch 算子没有走到 Tensor Core 路径（检查 `torch.backends.cuda.matmul.allow_tf32` 与输入 dtype/contiguity）。

**Q5: KV Cache 的显存也能用低精度压缩吗？**
A: 可以。KV Cache 量化到 FP8/INT8 是当前推理引擎（vLLM、TensorRT-LLM）的热门优化，能把长上下文 Agent 的显存占用减半以上，代价是极小的精度损失。这是 Agent 长会话场景收益最大的单项优化之一。

---

## 参考资料

- NVIDIA 官方文档：A100/H100 Tensor Core 架构白皮书
- NVIDIA Deep Learning Performance Documentation: Tensor Core 指令与精度支持矩阵
- NVIDIA Developer Blog: Mixed Precision Training with Tensor Cores（FP16 + Loss Scaling 原始介绍）
- NVIDIA Hopper 架构 wgmma 指令与 FP8 Transformer Engine 技术说明
- NVIDIA Blog: 推理量化实践（INT8/FP8 TensorRT 部署指南）
- Hennessy & Patterson, *Computer Architecture: A Quantitative Approach* (6th ed.), Ch.1 领域专用架构（DSA）
- Micikevicius et al., *FP8 Formats for Deep Learning* (NVIDIA, 2022)

---

## 📋 本日知识点清单

- [ ] Tensor Core 的 MMA 指令
- [ ] FP32/FP16/BF16/TF32/FP8/INT8 数据类型
- [ ] 数据类型对算力和显存的影响
- [ ] Mixed Precision 的 trade-off
- [ ] Tensor Core 为什么适合矩阵乘法

## 📝 实践练习

对比不同数据类型下 Tensor Core 的算力。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
