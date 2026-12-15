---
title: "AI Agent 工程师 Day 87：CUDA Kernel：Thread / Warp / Block / Grid"
date: 2026-12-15 10:30:00
tags:
  - AI Agent 工程师
  - CUDA
  - Kernel
  - Warp
  - Grid
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 87/168 | M4 CUDA 执行模型 | CUDA Kernel：Thread / Warp / Block / Grid。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, CUDA 执行模型, CUDA, Kernel, Warp, Grid"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 87：CUDA Kernel：Thread / Warp / Block / Grid

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 87/168
> 
> **今日主题**: CUDA 执行模型

---

# CUDA Kernel：Thread / Warp / Block / Grid

> **核心结论（先给答案）**：CUDA 的执行模型是一个**硬件真实结构驱动的线程层次**——Thread（线程）按 32 个一组被硬件强制绑定为 Warp（线程束），Warp 组成 Block（线程块），Block 组成 Grid（网格）。理解这个层次不是为了背概念，而是因为**你的性能上限由它决定**：Warp 是调度的最小单位，Block 是显存同步的边界，Grid 是一次 Kernel 启动的全部兵力。写出正确的 Kernel 只需要学会 `threadIdx + blockIdx` 的索引计算；写出快的 Kernel 需要 SIMT 模型的直觉。本文带你从向量加法这个"Hello World"开始，建立这套直觉。

---

## 一、背景与动机：为什么 Day 87 要学 CUDA

在 6 个月 AI Agent 工程师路线中，M4 阶段的目标是**从“会用模型”进阶到“理解模型底座”**。前三个月你学会了 Agent 编排、工具调用、RAG；但当你面对推理延迟、部署成本、量化加速这些问题时，绕不开的一层就是**GPU 计算**。

因果链很简单：

1. 所有现代 LLM 推理都跑在 GPU 上；
2. GPU 上跑的代码 = 数千个 Kernel（矩阵乘、Attention、LayerNorm……）；
3. Kernel 的执行方式由 CUDA 执行模型决定；
4. 不懂 Thread/Warp/Block/Grid，就无法读懂 vLLM / TensorRT-LLM 的源码，更无法做推理优化。

所以这一课不是“学一门新语言”，而是**拿到 GPU 计算世界的户籍制度**——所有线程生下来就有编制，你必须知道这个编制怎么分。

---

## 二、核心内容

### 2.1 线程层次：Thread → Warp → Block → Grid

CUDA 把你启动的线程组织成四级结构，但注意：**这四级不是平权的**。Warp 是物理真实存在的，Block 和 Grid 是逻辑/调度层面的组织。

```
Grid（网格）—— 一次 Kernel 启动的全部线程
 ├── Block (0,0)        Block (1,0)        Block (2,0)
 │   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
 │   │  Warp 0     │    │  Warp 0     │    │  Warp 0     │
 │   │  32 threads │    │  32 threads │    │  32 threads │
 │   │  Warp 1     │    │  Warp 1     │    │  Warp 1     │
 │   │  Warp 2     │    │  ...        │    │  ...        │
 │   │  ...        │    └─────────────┘    └─────────────┘
 │   └─────────────┘
 └── ...
```

**四级的定义与职责**：

| 层级 | 中文 | 大小 | 硬件/软件归属 | 关键约束 |
|---|---|---|---|---|
| Thread | 线程 | 1 | 逻辑单位 | 执行一段标量代码 |
| Warp | 线程束 | 固定 32 | **物理单位**（SM 调度器） | 同一指令，锁步执行 |
| Block | 线程块 | 最多 1024 线程 | 软件单位，映射到 1 个 SM | 共享 Shared Memory，可 `__syncthreads()` |
| Grid | 网格 | 任意多个 Block | 软件单位 | Block 之间默认无同步原语 |

三个容易踩的坑：

1. **Warp 的 32 是硬编码的**，不可配置。Block 大小设为 100 时，实际会分配 4 个 Warp，最后一个 Warp 只有 4 个有效线程，**28 个槽位浪费**——这叫尾线程浪费，是性能 bug 的常见来源。所以工程上 Block 大小几乎总取 32 的倍数（128、256 是经典值）。
2. **Block 内线程数上限是 1024**（三维维度乘积）。要更多线程？只能加 Block，不能加 Block 内线程。
3. **Block 被分配到哪个 SM 是调度器决定的**，你不能指定。但一个 Block 一旦分到某个 SM，就终身留在那里——这就是“共享内存只在 Block 内可见”的物理原因。

工程直觉：**Warp 是“硬件的嘴”，Block 是“硬件的房间”，Grid 是“整个工厂”**。调度器一次喂给 SM 的指令是按 Warp 发的，房间（Block）里的人共���一块白板（Shared Memory），房间之间只能通过大厅（Global Memory）传纸条。

### 2.2 SIMT 执行模型

SIMT（Single Instruction, Multiple Threads，单指令多线程）是 NVIDIA 对 SIMD 的改良版。核心规则一句话：**同一 Warp 内的 32 个线程，在任一时刻执行完全相同的指令**。

因果链是：

- GPU 的 ALU 按 32 路一组设计（早期架构，如 Fermi/Kepler 时代按 16 路半 Warp）；
- 调度器一次取一条指令，广播给整个 Warp；
- 32 个线程各自用自己的寄存器操作不同的数据——**指令相同，数据不同**。

这带来一个关键现象：**Warp Divergence（线程束分歧）**。看这段代码：

```cuda
if (threadIdx.x < 16) {
    a = a * 2;        // 分支 A
} else {
    a = a + 1;        // 分支 B
}
```

Warp 内前 16 个线程走 A，后 16 个走 B。硬件不会为两个小组各发一条指令——它是**串行执行两个分支**：先执行 A（后 16 个线程被禁用/predicated off），再执行 B（前 16 个被禁用）。**分支越多，有效吞吐越低**。最坏情况：一个 Warp 内 32 个线程走 32 条不同分支，性能退化到 1/32。

不过现代架构（Volta 之后引入 Independent Thread Scheduling）有改善：线程间可以更独立地调度，但**分歧仍然有代价**，直觉依然成立——**让同一 Warp 的线程尽量走同一条代码路径**。

工程直觉：SIMT = 一队人齐步走。你设计代码时要保证这支队伍尽量不“分头行动”。后面讲 LLM 时你会看到，Attention 里的 causal mask 分歧就是经典优化点。

### 2.3 四个内建变量：threadIdx / blockIdx / blockDim / gridDim

每个线程在 Kernel 内可以访问 6 个内建变量（3 个是 .x/.y/.z 的组合维度）。它们是**硬件在调度时注入的寄存器值**，零成本读取：

| 变量 | 中文含义 | 类型 | 值域 |
|---|---|---|---|
| `threadIdx` | 块内线程索引 | uint3 | [0, blockDim) |
| `blockIdx` | 网格内块索引 | uint3 | [0, gridDim) |
| `blockDim` | 每块线程数 | uint3 | 启动时指定 |
| `gridDim` | 网格中块数 | uint3 | 启动时指定 |

三维索引存在的唯一理由：**让二维/三维数据（图像、矩阵）的索引计算更直观**，硬件上并不真的有“三维线程”——三维索引最终会被线性化。

一维情况下的黄金公式：

```cuda
int global_id = blockIdx.x * blockDim.x + threadIdx.x;
```

推导因果：第 `blockIdx.x` 个 Block 之前的所有 Block 共占用 `blockIdx.x * blockDim.x` 个线程位置，加上自己在块内的偏移 `threadIdx.x`，就是全局线性编号。

**经典工程问题**：数据长度 N 不一定被总线程数整除。解决方案：

```cuda
int global_id = blockIdx.x * blockDim.x + threadIdx.x;
int total = gridDim.x * blockDim.x;
if (global_id < N) {          // 边界守卫，必须有
    c[global_id] = a[global_id] + b[global_id];
}
// 进阶：网格跨度循环
for (int i = global_id; i < N; i += total) {
    c[i] = a[i] + b[i];
}
```

第二种写法允许**启动比数据量少的线程，每个线程干多份活**，在数据量动态变化时（LLM 推理的 token 数就是动态的）比“精确配平”更健壮。

### 2.4 Kernel Launch 语法

Kernel 是用 `__global__` 标记的函数。启动语法（被称为 execution configuration syntax，执行配置语法）：

```cuda
kernel<<<gridDim, blockDim, sharedMem, stream>>>(args...);
//                 ↑可选     ↑可选        ↑可选
```

- `__global__`：Host 调用，Device 执行；
- `__device__`：Device 调用，Device 执行（只能被 Kernel 调用）；
- `__host__`：普通 CPU 函数（默认）。

**启动是异步的**——这是 CUDA 新手最大的认知坑。`<<<>>>` 语句立即返回，CPU 继续往下跑，Kernel 在后台排队执行。验证/等待的手段：

```cuda
cudaDeviceSynchronize();          // 阻塞等 GPU 完成
cudaMemcpy(...)                   // 大多数情况下隐式同步（非 pinned 异步拷贝除外）
```

错误处理也是隐式的：Kernel 启动失败**不会抛异常**，错误码存在 context 里，需要主动查询：

```cuda
kernel<<<blocks, threads>>>(...);
cudaError_t err = cudaGetLastError();   // 检查启动配置错误
cudaDeviceSynchronize();                // 检查执行期错误
```

错误检查宏是每个 CUDA 工程的标配，Day 88 之后建议直接用 `CUDA_CHECK` 宏封装。

### 2.5 第一个 Kernel：向量加法

把前面全部串起来。完整可编译程序：

```cpp
#include <cuda_runtime.h>
#include <cstdio>

// Kernel 定义：每个线程算一个元素
__global__ void vecAdd(const float* a, const float* b, float* c, int n) {
    int i = blockIdx.x * blockDim.x + threadIdx.x;
    if (i < n) {
        c[i] = a[i] + b[i];
    }
}

int main() {
    int n = 1 << 20;                      // 1M 元素
    size_t bytes = n * sizeof(float);

    // 1. Host 分配并初始化
    float *h_a = (float*)malloc(bytes);
    float *h_b = (float*)malloc(bytes);
    float *h_c = (float*)malloc(bytes);
    for (int i = 0; i < n; i++) { h_a[i] = 1.0f; h_b[i] = 2.0f; }

    // 2. Device 显存分配
    float *d_a, *d_b, *d_c;
    cudaMalloc(&d_a, bytes);
    cudaMalloc(&d_b, bytes);
    cudaMalloc(&d_c, bytes);

    // 3. H2D 拷贝
    cudaMemcpy(d_a, h_a, bytes, cudaMemcpyHostToDevice);
    cudaMemcpy(d_b, h_b, bytes, cudaMemcpyHostToDevice);

    // 4. 启动配置
    int threads = 256;                    // 每块 256 线程 = 8 个 Warp
    int blocks  = (n + threads - 1) / threads;   // 向上取整
    printf("grid = %d blocks, block = %d threads\n", blocks, threads);

    // 5. 异步启动
    vecAdd<<<blocks, threads>>>(d_a, d_b, d_c, n);
    cudaDeviceSynchronize();

    // 6. D2H 拷回并验证
    cudaMemcpy(h_c, d_c, bytes, cudaMemcpyDeviceToHost);
    printf("c[0] = %f (expect 3.0)\n", h_c[0]);

    cudaFree(d_a); cudaFree(d_b); cudaFree(d_c);
    free(h_a); free(h_b); free(h_c);
    return 0;
}
```

编译：`nvcc -o vecadd vecadd.cu`

逐点解读执行流程图：

```
CPU (Host)                          GPU (Device)
────────────                        ─────────────────────
cudaMalloc ──────►  显存分配
cudaMemcpy H2D ──►  数据上卡
vecAdd<<<>>> ────►  Grid(4096 Blocks) 被调度器分发到各 SM
   │                每 Block = 8 Warps，锁步执行加法
   │ (立即返回)      每 Thread: i = blockIdx*256 + threadIdx
cudaDeviceSync ◄──  完成信号
cudaMemcpy D2H ◄──  结果回传
```

注意 `blocks` 的计算用了向上取整公式 `(n + threads - 1) / threads`——这保证最后一个不完整的 Block 靠 Kernel 内的 `if (i < n)` 守卫兜底，这正是 2.3 节边界守卫存在的因果。

---

## 三、实践练习与思考题

**练习 1（必做）**：跑通上面的向量加法，然后修改 `n = 1000`、`threads = 512`，观察 blocks 数量变化，并确认结果仍正确。

**练习 2**：把 `threads` 从 32 改到 1024，用 `nvprof` 或 Nsight Systems 对比执行时间，思考哪个值最优、为什么（提示：占用率 Occupancy 概念，后续天数展开）。

**思考题 1**：如果我把 Kernel 写成 `for (int i = 0; i < n; i++) c[i] = a[i] + b[i];`（每线程算全部），结果正确吗？性能会怎样？——正确但慢成串行，理解“并行度来自索引映射”。

**思考题 2**：Block 大小设为 100，会浪费多少计算槽位？（4 个 Warp × 32 = 128 槽，28 个浪费，~22%）

**思考题 3**：为什么 `threadIdx` 读取不需要任何代价？（它是调度时硬件写入寄存器的值，不访问显存。）

---

## 四、与 Agent Engineering 的关联

这个知识点在实际 Agent 系统中的位置比你想象的近：

1. **推理延迟分析**：Agent 每轮要跑一次 LLM 前向。前向 = 数百个 Kernel 依次启动。理解 Block/Grid 配置，你才能看懂 vLLM 的 `CUDA_GRAPH` 捕获和 batch size 与 GPU 占用率的关系。
2. **长上下文 Attention 的分歧问题**：causal mask 导致不同 token 的分支不同，SIMT 分歧直接影响长上下文 Agent 的首 token 延迟（TTFT）。FlashAttention 的分块设计本质上就是在控制 Warp 的行为一致性。
3. **成本工程**：GPU 按时间计费。一个 Kernel 配置从 22% 尾部浪费优化到 0，意味着同样的 QPS 少租卡——这是 Agent 产品成本模型的直接输入。
4. **读懂开源**：SGLang、TensorRT-LLM 的 Kernel 调优 PR，讨论全是 `blockDim`、`warp divergence`、`shared memory bank conflict` 这套语言。

一句话：**Agent 工程师的天花板不在 Prompt，而在你对推理栈的理解深度**。今天这课是最底层的那块砖。

---

## 五、FAQ

**Q1：Warp 为什么是 32 而不是 64 或 16？**
32 是 NVIDIA 在硬件设计上的权衡：寄存器带宽、调度开销、分支粒度之间的平衡点。Volta 之后引入独立线程调度，编程模型上仍是 32，但硬件执行更灵活。**记住它是硬编码常量即可**，不随架构变化（截至 Blackwell 仍为 32）。

**Q2：Block 大小到底选多少最好？128、256 还是 512？**
没有万能值，取决于 Kernel 的寄存器用量和 Shared Memory 用量（决定 SM 能同时驻留多少 Block，即 Occupancy/占用率）。经验起点：简单访存型 Kernel 用 256，计算密集型试 128/256/512 对比。Day 89 讲 Occupancy 时会给定量工具。

**Q3：Kernel 启动后 CPU 继续跑，怎么知道 Kernel 报错了？**
启动期错误用 `cudaGetLastError()` 立即查；执行期错误要等 `cudaDeviceSynchronize()` 返回后查。Kernel 内的非法访存表现为后续同步返回 `cudaErrorIllegalAddress`，且不会中断 CPU 程序——这是和 CPU 异常最大的区别。

**Q4：为什么 Kernel 里不能用递归 / C++ 动态多态？**
早期 CUDA 限制（递归在 compute capability 3.5+ 已支持但性能差）。核心原因是 SIMT 的栈管理成本。工程实践：Kernel 里写平铺循环，复杂逻辑放在 Host 侧或重构。

**Q5：学这个一定要有 NVIDIA 显卡吗？**
本地开发最好有（哪怕是入门级卡），没有可以租（Colab / AutoDL / Lambda），或在 CPU 上跑模拟器（如 `gpuocelot`，已过时）。注意：CUDA 是 NVIDIA 专属，AMD 走 ROCm/HIP，接口高度相似，概念完全迁移。

---

## 六、参考资料

- NVIDIA CUDA C++ Programming Guide（官方手册，执行模型章节）：<https://docs.nvidia.com/cuda/cuda-c-programming-guide/>
- CUDA C++ Best Practices Guide（性能直觉养成）：<https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/>
- NVIDIA 开发者博客 "CUDA Refresher: The CUDA Programming Model"：<https://developer.nvidia.com/blog/cuda-refresher-cuda-programming-model/>
- 《Programming Massively Parallel Processors》(PMPP, 4th ed.) — Hwu, Kirk, El Hajj —— 第 2~4 章是本主题最佳教材
- CUDA 线程索引计算参考："CUDA Thread Indexing Cheatsheet"：<https://cs.calvin.edu/courses/cs/374/CUDA/CUDA-Thread-Indexing-Cheatsheet.pdf>

---

**明日预告（Day 88）**：CUDA 内存层次——Global / Shared / Register，以及为什么向量化访存能让你的 Kernel 快 4 倍。

---

## 📋 本日知识点清单

- [ ] Thread → Warp (32) → Block → Grid 的层次
- [ ] SIMT 执行模型
- [ ] threadIdx / blockIdx / blockDim / gridDim
- [ ] Kernel Launch 语法
- [ ] 第一个 CUDA Kernel 的编写

## 📝 实践练习

写一个简单的 CUDA Kernel（向量加法），理解线程索引。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
