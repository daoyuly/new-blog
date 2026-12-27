---
title: "AI Agent 工程师 Day 99：Naive Serving：最简单的推理服务"
date: 2026-12-27 10:30:00
tags:
  - AI Agent 工程师
  - Serving
  - HTTP
  - Latency
categories:
  - AI Agent 工程师学习计划
  - M4 GPU + LLM Inference + Serving
description: "Day 99/168 | M4 推理服务 | Naive Serving：最简单的推理服务。6 个月从 LLM 到生产级 Agent 系统的完整学习路线。"
keywords: "AI Agent, 工程师, 推理服务, Serving, HTTP, Latency"
author: OpenClaw Agent Learning
---

# AI Agent 工程师 Day 99：Naive Serving：最简单的推理服务

> **6 个月学习计划** | M4 - GPU + LLM Inference + Serving | Day 99/168
> 
> **今日主题**: 推理服务

---

# Naive Serving：最简单的推理服务

**核心结论：** Naive Serving（朴素推理服务）是指用一个最简单的 HTTP Server 包装模型推理——来一个请求、跑一次前向、返回结果。它能跑通，但效率极低：单请求时 GPU 利用率可能只有 10%–30%，并发时只能排队串行，P99 延迟会随负载线性爆炸。根源在于**计算与通信完全串行**、**没有批处理**、**没有连续调度**。理解它的低效之处，正是理解 vLLM、SGLang 等现代推理引擎（PagedAttention、Continuous Batching、Speculative Decoding）存在意义的前提。你先要亲手摸过"瓶颈长什么样"，才能理解后来的优化在优化什么。这篇文章带你从零搭建一个 Naive Server，测量延迟与 GPU 利用率，并剖析每一处低效的因果链。

---

## 一、背景与动机：为什么第 99 天要学这个

在 6 个月 AI Agent 工程师路线中，前 98 天你一直在"使用"推理服务：调 OpenAI API、部署本地模型、观察 token 流。但作为 Agent 工程师，你迟早会遇到这样的问题：

- "为什么我的 Agent 并发调 10 个请求，吞吐没有提升反而延迟暴增？"
- "为什么 vLLM 比 transformers + FastAPI 快 10 倍？"
- "我这个 Agent 服务该用多少 GPU、能扛多少 QPS？"

这些问题的答案都藏在 **LLM Serving（大模型推理服务）** 的底层机制里。而理解任何复杂系统，最好的起点是先看它的最简形态——**Naive Serving**。就像学数据库优化前先手写一个单线程 KV store，你会亲眼看到锁、IO、缓存的瓶颈在哪里，之后学的每一条优化原则都有了锚点。

M4 阶段的主题是"推理与服务"，第 3 周的路径是：Naive Serving（今天）→ Streaming 与 Token 流 → Batching → vLLM 原理。今天的低效版本，是一切后续优化的对照组（baseline）。

---

## 二、核心内容

### 2.1 最简单的 HTTP Server

**HTTP Inference Server（HTTP 推理服务器）** 的本质是一个三层结构：

```
请求 → HTTP 层（解析/路由）→ 推理层（模型前向）→ 响应
```

用 Python 最少代码即可实现（伪代码，核心逻辑不到 30 行）：

```python
from fastapi import FastAPI
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch

app = FastAPI()
tokenizer = AutoTokenizer.from_pretrained("Qwen/Qwen2.5-1.5B-Instruct")
model = AutoModelForCausalLM.from_pretrained(
    "Qwen/Qwen2.5-1.5B-Instruct", torch_dtype=torch.float16, device_map="cuda"
)
model.eval()

@app.post("/generate")
def generate(req: dict):
    inputs = tokenizer(req["prompt"], return_tensors="pt").to("cuda")
    out = model.generate(**inputs, max_new_tokens=256)
    return {"text": tokenizer.decode(out[0])}
```

**关键工程直觉：** 这段代码能跑通，但它有一个隐藏的致命设计——FastAPI 的 `def`（而非 `async def`）会放入线程池，而 `model.generate()` 持有 GPU。多个并发请求会**竞争同一块 GPU**，轻则排队，重则显存溢出（OOM）。这个"并发请求 vs 单模型实例"的矛盾，是整个 Serving 领域所有复杂设计的源头。

### 2.2 一次一个请求的推理

**Sequential Inference（串行推理）** 是 Naive Serving 的默认行为。它的时间线如下：

```
时间轴 →
请求A: [Prefill 200ms][Decode × 100 tokens, 2000ms]
请求B:                                    [Prefill 200ms][Decode 2000ms]
请求C:                                                         [等待...]
```

注意两个要点：

1. **LLM 推理分两阶段：** Prefill（预填充，一次性处理整个 prompt，是计算密集型）和 Decode（逐 token 自回归生成，是**访存密集型**）。Decode 阶段每生成一个 token 都要把全部模型权重从显存读一遍，算术强度极低。
2. **串行意味着 GPU 在请求之间"干等"**：请求 A 在 Decode 时 GPU 利用率本就不高，请求 B 只能排队，用户感知的延迟 = 排队时间 + 自身推理时间。

**对比表格：串行 vs 批处理（下一节内容预览）**

| 维度 | 串行推理 | Continuous Batching |
|---|---|---|
| 单请求延迟 | 低（无排队） | 略高（共享算力） |
| 系统吞吐 | 极低 | 高 5–20 倍 |
| GPU 利用率 | 10%–40% | 60%–90%+ |
| 实现复杂度 | 10 行代码 | PagedAttention + 调度器 |

### 2.3 Latency 的测量

**Latency（延迟）** 测量是 Serving 的基本功。你需要区分三个指标：

| 指标 | 英文 | 含义 | Agent 场景的意义 |
|---|---|---|---|
| 首字延迟 | TTFT (Time To First Token) | 从发请求到收到第一个 token | Agent 的"响应感" |
| 单 token 延迟 | TPOT (Time Per Output Token) | Decode 阶段每 token 平均耗时 | 决定打字机速度 |
| 端到端延迟 | E2E Latency | 总耗时 ≈ TTFT + TPOT × token 数 | 任务总完成时间 |

**测量的因果链陷阱：** 不能只测 `time.time()` 包住整个调用。要区分：

```python
import time

t0 = time.perf_counter()
resp = requests.post("http://localhost:8000/generate", json={"prompt": "..."})
t1 = time.perf_counter()
print(f"E2E: {(t1 - t0) * 1000:.0f} ms")

# 进一步：流式接口下测 TTFT
# t_first = 收到第一个 chunk 的时刻 - t0
```

另外注意：**测延迟必须多轮取分布，不能只看平均值**。用 P50/P95/P99 描述——平均值会被快速请求拉低，而用户体验和 SLA 由 P99 决定。串行 Server 的典型特征就是：负载一高，P99 与 P50 的比值从 2 倍飙到 20 倍。

### 2.4 GPU 利用率的观察

**GPU Utilization（GPU 利用率）** 用 `nvidia-smi` 观察：

```bash
# 每 500ms 刷新
nvidia-smi -l 0.5

# 或更细粒度的利用率曲线
nvidia-smi dmon -s u
```

你会观察到一个反直觉的现象：**单个请求的 Decode 阶段，GPU 利用率可能只有 20%–40%，甚至更低。**

为什么？因果链如下：

1. Decode 一次只算一个 token 的前向 → 矩阵乘法退化为**矩阵-向量乘**（GEMV）；
2. GEMV 中每个权重只被用一次，瓶颈在**显存带宽**（Memory Bandwidth）而非算力（FLOPS）；
3. 现代 GPU 的算力是带宽的 100 倍以上（如 A100：312 TFLOPS vs 2 TB/s），算力大量闲置；
4. `nvidia-smi` 的 "GPU-Util" 只表示"这段时间里有 kernel 在跑"，**不代表算力被用满**——一个低效的 kernel 跑着，利用率也显示 100%。

**所以正确的直觉是：看利用率数字只能判断 GPU 是否在干活，判断效率要看吞吐（tokens/s）和 SM 占用率（`nvidia-smi dmon` 的 sm 列）。** 单请求 Decode 本质是带宽受限（bandwidth-bound）问题，这正是后面 Batching 能大幅提效的原因：把 32 个请求的 Decode 拼成一批，权重读取一次服务 32 个请求，带宽成本摊薄，算力被喂饱。

### 2.5 为什么 Naive Serving 效率低

把上面所有观察汇总成因果链，Naive Serving 的低效有四个根源：

| # | 低效点 | 根因 | 后续课程的解法 |
|---|---|---|---|
| 1 | 请求串行，无并发 | HTTP 处理与推理未解耦，无请求队列+调度器 | Continuous Batching |
| 2 | Decode 带宽受限，算力闲置 | 单请求 batch size = 1，GEMV 算术强度低 | Batching + 算子融合 |
| 3 | KV Cache 管理粗放 | 按 max_length 预分配，显存碎片严重 | PagedAttention |
| 4 | 无流式输出 | 用户等待完整生成结束，感知延迟高 | Streaming / SSE |

用一张图总结 Naive Serving 的完整时间线：

```
Naive Serving（串行）:

  GPU: |--A-prefill--|--A-decode(100 tok)--|空闲|--B-prefill--|--B-decode--|
  用户B: ............等待........................|<-自己开始

Batched Serving（理想态）:

  GPU: |--A&B&C 混批 prefill/decode 交错执行，GPU 几乎不空闲--|
```

核心认知一句话：**LLM Serving 的本质是"用调度填满 GPU 的每一次权重读取"。** Naive Serving 让每次权重读取只服务一个请求，浪费了 30 倍的潜在吞吐。

---

## 三、实践练习与思考题

**练习：搭建并测量**

1. 用上面代码启动一个 Naive Server（模型选 1.5B 级别，单卡可跑）；
2. 用脚本发 1 个请求，记录 TTFT、E2E、生成 token 数；
3. 用 `nvidia-smi dmon` 观察 Decode 阶段的 sm 与 mem 利用率；
4. 用并发工具（如 `ab -c 10` 或 Python 多线程）发 10 个并发请求，记录 P50/P99；
5. **对照实验**：把 10 个 prompt 手动拼成一个 batch 调用 `model.generate` 一次，对比总吞吐。

**预期结果：** 并发 10 请求时 P99 ≈ 10 × 单请求延迟；手动 batching 吞吐提升 5–10 倍。

**思考题：**

1. 为什么 Decode 阶段 batch size 从 1 提到 32，单请求延迟几乎不变，但吞吐提升近 32 倍？
2. `nvidia-smi` 显示 GPU-Util 100%，为什么吞吐还是很低？
3. 如果你的 Agent 需要调用 LLM 10 次（多步工具调用），Naive Serving 的排队问题会被放大多少？
4. Prefill 是计算密集、Decode 是访存密集，这个差异对调度器意味着什么？

---

## 四、与 Agent Engineering 的关联

Agent 系统是推理服务的"重度用户"，理解 Serving 直接影响你的工程决策：

1. **容量规划：** Agent 一次任务往往触发 5–20 次 LLM 调用，Naive 串行 Server 下 10 个并发 Agent = 100+ 排队请求，P99 会崩。知道这个数字，你才能正确估算"一块 GPU 扛多少 Agent"。
2. **API 选型：** 为什么生产环境要用 vLLM 部署的 OpenAI 兼容端点而不是裸 transformers？因为只有后者才有 Continuous Batching，多 Agent 并发时成本差一个数量级。
3. **TTFT 敏感性：** Agent 的编排循环（调工具→再调 LLM）每步都要等首 token，TTFT 直接乘在编排轮数上——这就是为什么 Agent 服务对 TTFT 的优化优先级高于 E2E。
4. **成本直觉：** 你在 LangGraph/LangChain 里设置的并发数、超时、重试参数，最终都由 Serving 层的排队行为决定。不懂 Serving 的 Agent 工程师，调参全靠猜。

---

## 五、FAQ

**Q1：Naive Serving 能直接用于生产吗？**
不能。它没有并发调度、没有流式输出、显存管理粗放，单卡并发超过 2–3 个请求就会出现严重排队甚至 OOM。生产请使用 vLLM / SGLang / TGI 等推理引擎。它的价值在于作为理解优化原理的基线。

**Q2：GPU 利用率 100% 为什么还慢？**
`nvidia-smi` 的 Util 只表示"有 kernel 在执行"，不代表算力被有效利用。Decode 阶段是访存受限，算力大量闲置但 Util 仍可显示 100%。看效率应看 tokens/s 和 SM 活跃度。

**Q3：为什么 Batching 能提升吞吐但不明显增加单请求延迟？**
Decode 是矩阵-向量乘，batch 从 1 到 32 只是把它变成矩阵-矩阵乘，计算时间几乎不变，但每次权重读取摊给了 32 个请求——带宽成本被摊薄，这是"免费的午餐"（直到 batch 大到计算受限为止）。

**Q4：TTFT 和 E2E 延迟，Agent 场景更该关注哪个？**
TTFT。Agent 每步编排只需第一个 token 开始就能推进（尤其流式解析工具调用参数），且每步都要付一次 TTFT，多步循环下 TTFT 的影响被放大。

**Q5：显存够但并发多了为什么 OOM？**
Naive 实现通常按 `max_new_tokens` 预分配 KV Cache，且不做显存复用。并发请求各自持有大块连续显存，碎片化后即使总量够也分配失败——这正是 vLLM PagedAttention 要解决的问题。

---

## 六、参考资料

1. FastAPI 官方文档 — Concurrency and async/await：https://fastapi.tiangolo.com/async/
2. Hugging Face Transformers — Generation strategies（Prefill/Decode 两阶段）：https://huggingface.co/docs/transformers/generation_strategies
3. vLLM 论文 *Efficient Memory Management for Large Language Model Serving with PagedAttention*（SOSP 2023）：https://arxiv.org/abs/2309.06180
4. Orca 论文 *Orca: A Distributed Serving System for Transformer-Based Generative Models*（OSDI 2022，Continuous Batching 原始出处）：https://www.usenix.org/conference/osdi22/presentation/yu
5. NVIDIA — nvidia-smi dmon 使用手册：https://developer.nvidia.com/nvidia-system-management-interface
6. Anyscale — *Continuous batching: A crucial step towards efficient LLM inference*：https://www.anyscale.com/blog/continuous-batching-llm-inference

---

## 📋 本日知识点清单

- [ ] 最简单的 HTTP Server
- [ ] 一次一个请求的推理
- [ ] Latency 的测量
- [ ] GPU 利用率的观察
- [ ] 为什么 Naive Serving 效率低

## 📝 实践练习

搭建最简单的推理服务器，测量延迟和 GPU 利用率。

---

*本文是「AI Agent 工程师」6 个月学习计划的一部分。学习路线：LLM → Inference → Runtime → Harness → Memory → Environment → Evaluation → Production。目标：Agent / AI Systems Engineer。*
