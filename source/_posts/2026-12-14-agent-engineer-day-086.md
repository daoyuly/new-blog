---
title: "AI Agent 工程师 Day 86：GPU 硬件模型：SM / CUDA Core / Tensor Core"
date: 2026-12-14 10:30:00
tags:
  - AI Agent 工程师
  - GPU
  - SM
  - CUDA Core
  - Tensor Core
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 86/168 | M4 GPU 硬件结构 | GPU 硬件模型：SM / CUDA Core / Tensor Core。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, GPU 硬件结构, GPU, SM, CUDA Core, Tensor Core"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 86：GPU 硬件模型：SM / CUDA Core / Tensor Core

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 86/168
> 
> **今日主题**: GPU 硬件结构

---

# GPU 硬件模型：SM / CUDA Core / Tensor Core

> 100 天 AI Agent 工程师学习计划 · 第 86 天 · M4 第 1 周

## 开篇结论（TL;DR）

**GPU 的本质是“一大群可编程的简单计算单元 + 一套精心设计的内存层次”**。A100 有 6912 个 CUDA Core 和 432 个 Tensor Core，但它们不是孤立存在，而是按 **GPC（Graphics Processing Cluster，图形处理集群）→ SM（Streaming Multiprocessor，流式多处理器）→ Core（计算核心）** 的层次组织。理解这条因果链你就掌握了 GPU 性能优化的钥匙：**算力瓶颈几乎总落在三个地方之一——计算单元利用率（occupancy）、内存带宽（HBM）、数据搬运路径（L2 → SMEM → Register）**。而 LLM 时代的核心事实是：**LLM 推理的绝大多数 FLOPs 发生在 Tensor Core 上，CUDA Core 只负责胶水逻辑**。读懂规格表，你就能预判一个模型在这块卡上能不能跑、能跑多快。

---

## 背景与动机：为什么 Agent 工程师要懂 GPU

在 6 个月 AI Agent 工程师路线中，M4 阶段的主题是**推理服务与性能优化**。前面你已经会用 LangChain/vLLM 调 API、会写 Agent 逻辑，但当你需要回答以下问题时，就必须深入硬件层：

- “7B 模型 fp16 推理为什么需要 14GB 显存？”
- “为什么 batch size 增大，吞吐量先升后平？”
- “Tensor Parallel 为什么按 SM 数量切分？”
- “我的 Agent 系统瓶颈到底在 GPU 计算还是内存带宽？”

这些问题的答案都在硬件结构里。**软件抽象（PyTorch、vLLM、Triton）是硬件的影子**——不理解硬件，你对性能的理解就停留在“玄学调参”层面。GPU 硬件���型是后面学习 KV Cache 管理、量化、Tensor Parallelism、Continuous Batching 的地基。

---

## 核心内容

### 1. SM：GPU 的“CPU 化”基本单元

SM（Streaming Multiprocessor，流式多处理器）是 GPU 中**独立调度和执行线程的基本单位**。你可以把一块 GPU 理解为“几十个小 CPU 拼在一起”，每个 SM 就是一个这样的小 CPU。

以 A100 为例，一个 SM 包含：

- **4 个处理分区**，每个分区含：
  - 16 个 FP32 CUDA Core
  - 8 个 FP64 Core（A100 的 FP64 算力强是科学计算需求）
  - 8 个 LD/ST 单元（Load/Store，访存单元）
  - 8 个 SFU（Special Function Unit，特殊函数单元，处理 sin/cos/exp 等）
- **1 个共享的 Tensor Core 阵列**（A100 中每 SM 含 4 个 Tensor Core，每分区 1 个）
- **Warp Scheduler**（线程束调度器）：A100 每个 SM 有 4 个 warp scheduler，每周期可各发射 1 条指令
- **Register File**：每 SM 256KB 寄存器堆
- **Shared Memory / L1 Cache**：每 SM 192KB（可配置 SMEM/L1 划分）

**因果链**：CUDA 编程模型中的 Thread → Warp（32 线程）→ Block → Grid，映射到硬件就是：Warp 是 SM 调度器的基本调度单位，一个 Block 整体驻留在**一个** SM 上（不能跨 SM），Block 内线程通过 Shared Memory 通信。所以——

> **���什么 Block 不能太大？** 因为 SM 的寄存器和 Shared Memory 是有限的，Block 太大就放不下；**为什么 Block 不能只有一个？** 因为一个 SM 需要多个 Block 驻留来隐藏内存延迟（延迟隐藏，Latency Hiding）。

这就是 GPU 与 CPU 的根本设计哲学差异：CPU 用大缓存、乱序执行、分支预测来**减少**延迟；GPU 用海量线程切换来**容忍**延迟。一个 warp 等数据时，调度器立刻切换到另一个就绪的 warp——延迟没消失，只是被并行淹没了。

### 2. CUDA Core vs Tensor Core：通用 vs 专用

这是理解 LLM 推理性能最重要的一组对比。

**CUDA Core** 是通用标量计算单元，每个每周期执行一次 FMA（Fused Multiply-Add，乘加）。FP32 峰值算力公式：`CUDA Core 数 × 2 FLOPs × 频率`。A100：6912 × 2 × 1.41GHz ≈ 19.5 TFLOPS。

**Tensor Core** 是矩阵乘专用单元。一个 Tensor Core 每周期可完成一次矩阵乘累加，如 A100 上的 `m16n8k16` 混合精度 MMA。A100 的 Tensor Core 峰值是 312 TFLOPS（TF32/FP16）——是 CUDA Core FP32 的 **16 倍**。H100 SXM 的 FP16 Tensor Core 达 990 TFLOPS（无稀疏），FP8 达 1979 TFLOPS。

| 维度 | CUDA Core（通用核心） | Tensor Core（张量核心） |
|---|---|---|
| 擅长操作 | 标量/逐元素运算 | 矩阵乘累加（MMA） |
| 典型指令 | FMA | `mma.sync` |
| 每周期产出 | 1 次 FMA | 一次小矩阵块乘累加 |
| A100 FP16 峰值 | ~78 TFLOPS | 312 TFLOPS |
| LLM 中的角色 | Softmax、LayerNorm、激活函数 | 注意力 QK^T/PV、FFN 的 GEMM |
| 触发方式 | 普通 CUDA kernel | cuBLAS / CUTLASS / cuDNN |

**为什么矩阵乘能快这么多？** 数据复用。一个 `m×n×k` 的矩阵乘，从内存读入的数据量是 O(mk + kn + mn)，但计算量是 O(2mnk)。k 越大，每字节数据分摊的计算越多——这天然适合“少量输入、海量计算”的专用电路，同时缓解内存带宽压力。这就是**算术强度决定该用哪种单元**的工程直觉。

**对 LLM 的直接推论**：GEMM 占推理 FLOPs 的 95% 以上，所以推理引擎（vLLM、TensorRT-LLM）的一切优化——PagedAttention 之外，本质都是在**把计算喂给 Tensor Core、并保证 Tensor Core 不饿着**（保持高 GEMM 效率需要大的有效 batch 和合并的 KV 读取）。

### 3. GPC → SM → Core：三层组织结构

| 层级 | 全称 | 数量（A100） | 职责 |
|---|---|---|---|
| GPC | Graphics Processing Cluster | 7 | 物理分组，含 ROP、专用纹理硬件等 |
| SM | Streaming Multiprocessor | 108 | 独立调度执行线程，含调度器与本地内存 |
| Core | CUDA/Tensor Core | 6912 CUDA / 432 Tensor | 最底层计算单元 |

```text
GPU (A100: 7 GPCs, 108 SMs, 40MB L2, 5 HBM stacks)
│
├── GPC 0 (~16 SMs)
│     ├── SM 0
│     │     ├── 分区 0: 16×FP32 CUDA Core, 8×FP64, 8×LD/ST, 8×SFU, 1×Tensor Core
│     │     ├── 分区 1 ~ 3: 同上
│     │     ├── 4× Warp Scheduler + Dispatch Unit
│     │     ├── Register File (256KB/SM)
│     │     └── Shared Memory / L1 (最多 164KB SMEM)
│     ├── SM 1 ... SM 15
│     └── ROP (Raster Engine), Texture Cache 等
├── GPC 1 ... GPC 6
├── L2 Cache (40MB, 全 GPU 共享)
└── HBM2e (80GB, ~2TB/s, 5 个 stack)
```

**为什么要有 GPC 这一层？** 源于图形学历史（光栅化流水线分区），在计算场景下的现代意义主要是：**物理布局与资源隔离的中间层**——NVLink 的 Tensor Parallel 切分、Copy Engine 与 NVDEC/NVJPG 等专用单元都挂在这一层。对写 kernel 的人来说，GPC 基本透明；但理解它有助于解读硬件框图。

**与软件模型的映射**：Grid → GPU，Block → SM（Block 数通常远多于 SM 数，通过排队轮转执行），Warp → SM 的调度槽位，Thread → CUDA Core 上的一个执行上下文。A100 上一个 SM 同时可驻留 2048 个线程（64 个 warp），全卡 108 SM 即可同时跑 22 万个线程——这就是“海量并行”的实体。

### 4. 内存层次：Register → SMEM → L1 → L2 → HBM

这是性能优化真正的主战场。**LLM 推理在 decode 阶段（自回归逐 token 生成）几乎总是 memory-bound**——算力大量闲置，时间花在搬数据上。理解每一层的容量、带宽、延迟和作用域，你就知道数据从哪来、卡在哪。

| 层级 | 作用域 | 容量/SM | 延迟 | 带宽 | 管理者 |
|---|---|---|---|---|---|
| Register（寄存器） | 单线程 | 64K × 32bit | ~1 周期 | 极高 | 编译器分配 |
| Shared Memory（共享内存） | 单 Block | ≤164KB | ~20-30 周期 | 高 | 程序员显式 |
| L1 Cache | 单 SM（与 SMEM 共享 192KB） | ~128KB | ~30 周期 | 高 | 硬件自动 |
| L2 Cache | 全 GPU 共享 | 40MB (A100) | ~200 周期 | ~5TB/s | 硬件自动 |
| HBM（High Bandwidth Memory） | 全卡 | 80GB | ~400-600 周期 | 2.0TB/s | 显式分配 |

**因果链式理解：**

1. **为什么寄存器决定了 occupancy？** 每个 SM 的寄存器堆总量固定（256KB）。如果 kernel 每线程用 255 个寄存器，一个 SM 只能驻留少量 warp，延迟隐藏能力下降——这就是 Triton/手写 kernel 里“寄存器压力”这个词的含义。经典的 register spilling（寄存器溢出到本地内存）是性能杀手。

2. **为什么需要 Shared Memory？** HBM 带宽虽高但延迟大。GEMM 的标准套路是**分块**：把大矩阵切成 tile，协作线程先把 tile 从 HBM 搬到 SMEM，然后在 SMEM 上高速复用。FlashAttention 的核心正是把 QKV 分块装进 SMEM，在寄存器/SMEM 层面完成注意力计算，**绕过 HBM 反复读写中间结果**——这就是它 O(N²) 计算、O(N) 显存流量的本质。

3. **为什么 L2 对推理重要？** 40MB 的 L2 意味着：小 batch 下权重可能与 KV Cache 部分命中 L2；多 SM 间的数据（如 TP 时的 AllReduce 归约数据）经由 L2 交换。L2 命中率是推理 kernel 调优的重要观测指标。

4. **HBM 是最终的天花板**。decode 阶段每个 token 都要完整读一遍权重（batch 不大时），吞吐 ≈ HBM 带宽 ÷ 模型字节数。这就是为什么 **量化（W8A8/AWQ int4）对 decode 吞吐是近乎线性收益**——它直接削减了 HBM 流量。也解释了为什么 H100 把 HBM 带宽提到 3.35TB/s 对 LLM 推理意义重大。

**roofline 直觉**：一个 kernel 的性能 = min(峰值算力, 带宽 × 算术强度)。算术强度 = FLOPs / 字节数。Tensor Core 把分子拉高 16 倍，量化把分母压小，FlashAttention 同时优化分子分母——所有你听过的优化，都能落到这个模型上。

### 5. 硬件规格表解读：以 A100/H100 为例

拿到一张规格表，按这个顺序读，就能形成对卡的能力画像：

```text
A100 80GB SXM:
  SM 数 108, CUDA Core 6912, Tensor Core 432
  FP16 Tensor Core: 312 TFLOPS          ← LLM 推理的算力上限
  FP32 (CUDA Core): 19.5 TFLOPS         ← 胶水逻辑算力
  HBM2e: 80GB @ 2039 GB/s               ← decode 吞吐的上限
  L2: 40MB
  NVLink: 600 GB/s                      ← TP 通信成本基准
  TDP: 400W

H100 SXM:
  SM 132, FP16 TC 990 TFLOPS, FP8 TC 1979
  HBM3: 80GB @ 3350 GB/s
  NVLink: 900 GB/s, TDP 700W
```

**关键比值比绝对值更重要：**

| 比值 | 含义 | A100 | H100 |
|---|---|---|---|
| TC 算力 / HBM 带宽 | “肥瘦比”（arithmetic intensity 门槛） | 312/2.0 ≈ 153 FLOP/B | 990/3.35 ≈ 296 FLOP/B |
| NVLink / PCIe | TP 可扩展性 | 600/64 ≈ 9× | 900/64 ≈ 14× |

H100 的肥瘦比翻倍意味着：**计算相对更快了，但内存没跟上**——所以 H100 时代 LLM 推理更偏 memory-bound，推动了 FP8、投机解码（Speculative Decoding）、更大的 batch 合并。硬件演进直接塑造了软件优化方向，这就是“因果链”而非孤立参数。

**规格换算练习**：7B 模型 fp16 权重 = 14GB。A100 80GB 可容纳，剩余 66GB 给 KV Cache 和激活。fp16 decode 单 batch 理论吞吐 = 2039 GB/s ÷ 14GB ≈ 145 token/s（上限，实际打折）。换成 int4 权重（3.5GB），吞吐理论上 ×4。你看，规格表会自己“说话”。

---

## 实践练习与思考题

**练习（对应本日计划）：**

1. 查阅 A100 与 H100 官方规格表，画出上面第 3 节的层次结构图，标注每层容量/数量。
2. 用 `nvidia-smi -q` 和 `deviceQuery`（CUDA samples）查看你手头 GPU 的 SM 数、寄存器/SM、SMEM/SM。
3. 推算：你的 GPU 上跑 13B fp16 模型，decode 理论吞吐上限是多少？与实测（如 vLLM benchmark）差多少倍？差异来自哪一层？

**思考题：**

1. 为什么 CUDA 编程模型规定 Block 内线程同步是廉价的（`__syncthreads()`），而跨 Block 同步昂贵（需 cooperative launch）？从硬件归属推导。
2. FlashAttention 为什么能显著加速？分别指出它优化了内存层次中的哪几层、哪条路径。
3. 如果 Tensor Core 比 CUDA Core 快 16 倍，为什么不全用 Tensor Core？Softmax 能否上 Tensor Core（提示：FA2 的 softmax）？

---

## 与 Agent Engineering 的关联

- **容量规划与成本**：Agent 系统的 GPU 预算 = 显存容量（权重 + KV Cache）× 并发数。懂内存层次才能算清“一个 Agent 会话吃多少显存”“多轮长上下文时 KV 增长何时打爆 HBM”。
- **推理引擎的选型直觉**：vLLM 的 PagedAttention 本质是在 SMEM/L2 层面让碎片化 KV Cache 的读取仍能喂饱 Tensor Core；Continuous Batching 是在维持“足够大的 GEMM”以接近 TC 峰值。不懂硬件，你只能照抄配置。
- **并行策略决策**：Tensor Parallel 切分维度与 NVLink/SM 结构强相关；TP 通信的 AllReduce 走 NVLink + L2，成本要对照算力评估。
- **量化与延迟预算**：Agent 的首 token 延迟（TTFT）和逐 token 延迟分别对应 prefill（compute-bound，看 TC 算力）和 decode（memory-bound，看 HBM 带宽）——同一块卡上这两个指标的优化手段完全不同，理解硬件才不会用错药。

---

## FAQ

**Q1：CUDA Core 数越多 GPU 越快吗？**
不一定。CUDA Core 数只决定 FP32 通用算力。LLM 推理性能主要由 Tensor Core 算力、HBM 带宽、SMEM 容量、NVLink 带宽共同决定。L4 卡（fp16 TC 366 TFLOPS 但 PCIe 供电）跑 LLM 可能不如算力数字更低但带宽更好的卡。

**Q2：Tensor Core 和 CUDA Core 是独立硬件还是软件复用？**
独立硬件单元。SM 的每个处理分区各含 1 个 Tensor Core，与该分区的 16 个 CUDA Core 并列存在。同一个 warp 的指令在运行时由调度器路由到对应单元，`mma.sync` 走 TC，普通 FMA 走 CUDA Core。

**Q3：为什么 GPU 内存不直接用普通 DDR，要搞 HBM？**
GDDR/HBM 提供的带宽是计算单元“吃饱”的前提。A100 的 6912 个核心若按 DDR4 带宽喂食，利用率会低于 1%。HBM 通过 2.5D 堆叠和超宽总线（A100 5120-bit）把带宽拉到 2TB/s 级，代价是容量和成本。GPU 计算越强，内存墙越明显——这正是当前 LLM 推理的核心矛盾。

**Q4：Shared Memory 和 L1 Cache 是两块独立内存吗？**
A100 上不是。它们共享同一块 192KB 物理 SRAM，可配置划分（SMEM 最多 164KB）。区别在管理方式：SMEM 由程序员显式分配与同步，L1 由硬件透明缓存。编译 PTX 中可见这种统一物理层的痕迹。

**Q5：Decode 阶段 GPU 利用率显示 30%，正常吗？**
正常，且这个指标有误导性。`nvidia-smi` 的 "GPU-Util" 是“有 kernel 在跑的时间比例”，不是计算单元利用率。Decode 是 memory-bound，TC 大量空转但 kernel 常驻运行——显示 100% 也可能实际 TC 利用率 20%。看瓶颈应对照 roofline（TFLOPS 与 HBM 带宽的实测值）。

---

## 参考资料

- NVIDIA A100 Architecture 白皮书（Ampere GA100：SM 结构、SMEM/L1 配置、HBM）：https://images.nvidia.com/aem-dam/Solutions/data-center/nvidia-ampere-architecture.pdf
- NVIDIA H100 Architecture 白皮书（Hopper，FP8 TC、HBM3）：https://resources.nvidia.com/en-us-tensor-core
- CUDA C++ Programming Guide（线程层级、内存层级、occupancy）：https://docs.nvidia.com/cuda/cuda-c-programming-guide/
- FlashAttention: Fast and Memory-Efficient Exact Attention（SMEM 分块绕过 HBM 的典范）：https://arxiv.org/abs/2205.14135
- NVIDIA Developer Blog：A100/H100 性能与深度学习推理分析：https://developer.nvidia.com/blog/

---

## 📋 本日知识点清单

- [ ] SM (Streaming Multiprocessor) 的组成
- [ ] CUDA Core vs Tensor Core 的区别
- [ ] GPC → SM → Core 的层次结构
- [ ] Register / Shared Memory / L1 / L2 / HBM 的内存层次
- [ ] GPU 硬件规格的解读

## 📝 实践练习

查阅 A100/H100 规格表，画出 GPU 硬件结构图。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
