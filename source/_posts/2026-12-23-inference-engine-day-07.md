---
title: "推理引擎学习日报 Day 7：周项目一：最小生成器"
date: 2026-12-23 10:00:00
tags:
  - 推理引擎学习日报
  - 项目
  - 最小生成器
  - 缓存开关
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 7/28 | 能否把第 2–6 天的观测整合成一条命令可重跑的最小生成器？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, 项目, 最小生成器, 缓存开关"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 7：周项目一：最小生成器

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 7/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 7 天：周项目验收日——一条命令重跑的最小生成器

## 开头的业务问题

经过 Day 2 到 Day 6 的逐项观测，我们手里散落着五组碎片：缓存开关的耗时对比（Day 3）、KV Cache 字节数随 token 数的增长（Day 4）、批内请求的干扰（Day 5）、预填充与解码的耗时拆分（Day 6）。今天的问题只有一个：**能否把这些观测整合成一个任何人拿到代码后，运行一条命令就能全部重跑、并得到可复查证据的最小生成器？**

这是工程上最重要的一步。推理服务优化的日常工作不是发现新机制，而是把机制观测固化成可回归验证的基准。本月贯穿问题的最终形态——前台停顿时该改 Agent、改调度还是加算力——月底要用一份能复查的报告回答，而报告的第一块砖就是今天交付的这个骨架。

## 先猜后算

在跑任何代码前，先算一笔账（**理论估算**）：

设 Qwen2.5-0.5B-Instruct 在 CPU 上，贪心解码，输入 128 token、输出 16 token。Day 2 你已实测过单步耗时。现在的问题是：

**带 KV Cache 与不带 KV Cache，端到端生成时间大致差几倍？**

先自己算。提示：不带缓存时，第 k 步解码需要重新对前 k+1 个 token 做前向；带缓存时每步只前向 1 个 token。CPU 上小模型对长度的依赖近似线性（Day 6 的观测依据）。粗略模型：

- 不带缓存总计算量 ≈ Σ(128+k) for k=0..15 ≈ 128×16 + 120 ≈ 2168 token·前向
- 带缓存总计算量 ≈ 128 + 16 ≈ 144 token·前向

比值 ≈ 15。也就是说，你猜"快 2 倍"还是"快 15 倍"？很多工程师第一次猜 2–3 倍，因为直觉来自"缓存省一点"。**真实测量**待你今天跑出来填——注意 CPU 上可能有固定开销摊薄这个比值，实际可能低于 15，这正是需要实测的原因。

## 今日机制：整合，而非新知

验收日不引入新机制。今天交付的生成器结构如下（**教学样例**，逻辑与 Day 2–6 的实验代码一致）：

```
generate.py
  ├── 输入三组固定测试文本（A/B/C/B0，合成，写死在 repo 中）
  ├── 开关 1：use_cache = True / False（对应 Day 3）
  ├── 开关 2：step_log = True（逐步打印 token id、每步耗时、当前 KV 长度）
  ├── 输出：正确性（生成 token 序列 hash）、耗时（TTFT/TPOT/端到端）、内存（进程 RSS 峰值）
  └── 一条命令：python generate.py --preset all --rounds 3
```

与 Day 6 的关系：Day 6 拆的是"长输入拖慢预填充还是解码"，方法是逐计时。今天的生成器把那个逐计时的插桩直接内置为 `step_log` 开关，不再是一次性脚本，而是可回归的资产。

## 原始资料

R1 HuggingFace Transformers 缓存说明：https://huggingface.co/docs/transformers/en/cache_explanation

阅读位置：**"Cache usage with `generate`" 与 "Custom generation loop" 两节**（页内目录直达）。读的时候要找的答案有两个：

1. 自定义生成循环每一步实际输入什么？（答案：上一步生成的 token id 附加到缓存，`model(input_ids=last_token, past_key_values=cache)` 只前向 1 个 token；今天代码的逐步循环即此写法的最小化）
2. 哪些状态必须跨步保留？（答案：`past_key_values` 中的每层 K/V 张量；这直接对应 Day 4 的字节数公式，也是"为什么关掉缓存会慢"的机制根源）

读官方文档时对照自己 Day 2 手写的循环，能快速发现遗漏（最常见遗漏是 `attention_mask` 也要随长度递增，见下方坑 1）。

## 40 分钟动手任务：最小可重跑生成器

**教学样例**，约 80 行，可直接运行。

```python
# generate.py — 周验收最小生成器（CPU，Qwen2.5-0.5B-Instruct）
import argparse, hashlib, time, resource
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
SEED = 7

PRESETS = {  # 合成文本，Day 1 定义的三组 + B0
    "A":  ("route", "请用一句话概括：服务超时应当先检查哪一层？", 16),
    "B":  ("tool",  "工具调用演示：" + "系统状态正常。"*60, 64),
    "C":  ("summ",  "摘要任务：" + "客户反馈段落。"*90, 128),
    "B0": ("tool", "另一个开头。" + "系统状态正常。"*60, 64),
}

@torch.no_grad()
def run_once(name, text, max_new, use_cache, step_log):
    torch.manual_seed(SEED)
    tok = run_once.tok
    enc = tok.apply_chat_template(
        [{"role": "user", "content": text}], return_tensors="pt", add_generation_prompt=True)
    n_in = enc.shape[1]
    ts = []  # 每步耗时（单调时钟，Day 1 口径）
    out_ids = []
    past = None
    inputs = enc
    attn = torch.ones_like(enc)
    t_start = time.monotonic()
    for step in range(max_new):
        t0 = time.monotonic()
        logits = run_once.model(input_ids=inputs, attention_mask=attn, past_key_values=past).logits
        nxt = int(logits[0, -1].argmax())          # 贪心解码
        out_ids.append(nxt)
        t1 = time.monotonic()
        ts.append(t1 - t0)
        if step_log:
            kv_len = (attn.shape[1] if use_cache else n_in + step + 1)
            print(f"[{name}] step={step} t={t1-t0:.3f}s kv_len={kv_len}")
        past = past if use_cache else None          # 关键开关
        inputs = torch.tensor([[nxt]])
        attn = torch.cat([attn, torch.ones(1, 1, dtype=attn.dtype)], dim=1)
        if not use_cache:
            inputs = torch.cat([enc, torch.tensor([out_ids])], dim=1)
            attn = torch.ones_like(inputs)
    t_end = time.monotonic()
    n_out = len(out_ids)
    ttft = ts[0]
    tpot = (ts[-1] - ts[0]) / (n_out - 1) if n_out >= 2 else float("nan")
    digest = hashlib.sha256(bytes(out_ids)).hexdigest()[:12]
    return dict(preset=name, n_in=n_in, n_out_actual=n_out,
                ttft_s=round(ttft, 3), tpot_s=round(tpot, 3),
                e2e_s=round(t_end - t_start, 3), out_hash=digest,
                rss_mb=resource.getrusage(resource.RUSAGE_SELF).ru_maxrss // 1024)

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--preset", default="all")
    p.add_argument("--rounds", type=int, default=3)
    p.add_argument("--no-cache", action="store_true")
    p.add_argument("--step-log", action="store_true")
    a = p.parse_args()
    run_once.tok = AutoTokenizer.from_pretrained(MODEL)
    run_once.model = AutoModelForCausalLM.from_pretrained(MODEL, torch_dtype=torch.float32)
    names = list(PRESETS) if a.preset == "all" else [a.preset]
    print("preset,in_tokens,out_actual,ttft_s,tpot_s,e2e_s,out_hash,rss_mb")
    for r in range(a.rounds):          # 交替顺序对抗漂移（Day 1 口径）
        for name in (names if r % 2 == 0 else names[::-1]):
            tag, text, mx = PRESETS[name]
            res = run_once(name, text, mx, not a.no_cache, a.step_log)
            print(",".join(f"{res[k]}" for k in
                ["preset","n_in","n_out_actual","ttft_s","tpot_s","e2e_s","out_hash","rss_mb"]))
    print("# use_cache=", not a.no_cache, "model=", MODEL, "seed=", SEED,
          "torch=", torch.__version__, "device=cpu dtype=fp32")

if __name__ == "__main__":
    main()
```

运行方式：

```bash
pip install "transformers>=4.46" torch --index-url https://download.pytorch.org/whl/cpu
# 1) 基线（带缓存）
python generate.py --preset all --rounds 3
# 2) 对照（关缓存）
python generate.py --preset all --rounds 3 --no-cache
# 3) 逐步日志（只用 A，看 TTFT/TPOT）
python generate.py --preset A --rounds 1 --step-log
```

**对照变量**只有三个：`use_cache`、preset、运行顺序交替。其余（模型版本、精度 fp32、种子 7、贪心解码）全部固定。

**预期观察**（**理论估算**，需你实测核对）：
- 同一 preset、同开关、三轮之间 `out_hash` 应完全一致（贪心 + 固定种子，fp32 CPU 上应可复现）；带缓存与关缓存两组之间，A 的 hash 大概率一致（数值误差小），但 C 不保证——这是一个待验证项，也是下面"例外"的候选。
- 关缓存组 A 的 `e2e_s` 应显著高于带缓存组，量级接近先猜后算的比值。
- `rss_mb` 关缓存组不应显著高于带缓存组——关缓存慢但不更占显存/内存，这是常见反直觉点。

**失败排查（常见坑）**：

1. **`attention_mask` 未随长度更新** → 生成重复 token 或很快 `<eos>`。表现：`out_hash` 每轮变化或输出为乱码。检查逐步日志里 `kv_len` 是否每步 +1。R1 文档的自定义循环一节明确要求 mask 与缓存同步增长。
2. **`out_hash` 每轮不一致** → 忘了 `torch.manual_seed(SEED)` 或用了 CPU 上的非确定性算子之外的 bf16。先统一 fp32；若仍不一致，在报告中记为"复现性例外"而不是隐藏它。
3. **CPU 上 B/C 组太慢跑不完 3 轮** → 把 `--rounds` 降到 1 并记录，验收表标注"轮次缩减"，不要默默删数据。

## 无 GPU 替代路径

同前六天：���上代码全部 CPU 可跑（fp32 小模型，A/B/B0 各一轮约数分钟量级，**估算**）。若下载受限，路径不变，改用本地缓存的模型快照并记录 revision；下周的离散事件模拟会把今天的耗时数据作为模拟输入参数。

## 反例题

带 KV Cache 的生成器，`use_cache=True`，但每步后你把 `past_key_values` 传错为 `past` 的一个旧引用（例如重新进入一个封装函数后 past 没有更新）。输出 token 仍然逐个产生、表面正常。**问题：你能否只用今天的输出 CSV 三列（`out_hash`、`kv_len` 日志、`tpot_s`）判断缓存其实失效了？** 提示：失效缓存的 TPOT 会随步数增长（每步长度线性变长），而正常缓存 TPOT 近似平稳——这正是 Day 6 长输入结论的镜像：如果解码越走越慢，先怀疑缓存没接上，而不是模型变慢。

## 当日验收条件

1. 一条命令 `python generate.py --preset all --rounds 3` 在干净环境下成功运行并输出 CSV。
2. 三组证据齐全：正确性（`out_hash` 三轮一致性）、耗时（带/关缓存 `e2e_s` 配对对比）、内存（`rss_mb` 对比）。
3. 至少一个已记录的例外（见下方表，如实填写）。
4. 所有数字标注"真实测量"，含模型 revision、transformers/torch 版本、运行时间戳。

## 待填数据表

| 指标 | A 带缓存 | A 关缓存 | B 带缓存 | B 关缓存 | C 带缓存 | C 关缓存 |
|---|---|---|---|---|---|---|
| n_in（模板渲染后实测） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| n_out_actual | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| e2e_s（三轮中位） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| TTFT_s（首步耗时） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| TPOT_s | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| out_hash（3 轮） | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| rss_mb 峰值 | 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| 带缓存 vs 关缓存 e2e 比值 | 待填 | — | 待填 | — | 待填 | — |

例外记录表：

| 例外描述 | 涉及 preset | 影响 | 状态 |
|---|---|---|---|
| （例：C 组关缓存 hash 与带缓存不同 / 三轮 hash 不一致 / B0 与 B 无干扰） | 待填 | 待填 | 待填 |

## 明天的问题

第二周开始进入离散事件模拟：真实引擎（vLLM/SGLang）里多个请求共享 GPU，前台短请求与后台长请求混跑时，连续批调度（continuous batching）如何决定打断谁的预填充、让谁的解码先走？明天的问题是：**用今天测到的 A/C 两组耗时数据，模拟"先来先服务"调度下，前台短请求会被后台长摘要拖慢多少？** 今天的 `e2e_s` 和 TTFT 数字，将成为模拟参数的直接来源。

---

## ✅ 今日验收

一条命令重跑。给出正确性、耗时、内存三组证据和一个例外。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
