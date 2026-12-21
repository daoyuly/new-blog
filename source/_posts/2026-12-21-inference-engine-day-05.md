---
title: "推理引擎学习日报 Day 5：上下文翻倍多占多少内存"
date: 2026-12-21 10:00:00
tags:
  - 推理引擎学习日报
  - KV Cache
  - 显存估算
  - GQA
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 5/28 | 上下文翻倍，KV Cache 多占多少内存？能提前用模型配置算出来吗？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, KV Cache, 显存估算, GQA"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 5：上下文翻倍多占多少内存

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 5/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 5 天：上下文翻倍，KV Cache 多占多少？

## 一、开局：一个可验证的业务问题

回到贯穿全月的问题：小懂正在流式回答短问题，后台提交了一篇长文摘要，前台停顿了。在决定“改请求、调调度还是加算力”之前，你需要先能回答一个更基础的问题：**这条 2048 token 的长文请求，到底会在显存里占用多少 KV Cache？** 如果连这一点都算不准，后面所有的容量规划、调度权衡都是在拍脑袋。

今天的核心问题：**上下文翻倍，KV Cache 多占多少内存？能提前用模型配置算出来吗？**

### 先猜后算（理论估算例题）

请先别往下看，拿笔算：

> 一个 decoder-only 模型，24 层，每层 2 个 KV 头，每个头维度 64，权重与缓存都用 FP16（每元素 2 字节）。当前序列已缓存 1024 个 token 的 KV。问：这个序列的 KV Cache 净字节数是多少？
>
> 再猜：如果上下文翻倍到 2048 token，净字数变成多少？如果 KV 头数翻倍呢？

花两分钟，写下你的数字，再往下看。

## 二、揭晓：一行公式

普通全注意力、统一精度、无跨请求共享时，单序列 KV 净字节数：

```
KV 净字节数 ≈ 2 × 层数 × 已缓存长度 × KV头数 × 头维度 × 元素字节
```

- 因子 **2**：K 和 V 各一份
- 注意是 **KV 头数**（GQA 之后的有效头数），不是 Q 头数——这是最常见的算错点
- 与 `hidden_size` 无关，与 FFN 维度无关

代回到例题：2 × 24 × 1024 × 2 × 64 × 2 字节 = 12,582,912 字节 = **12 MiB**（理论估算）。上下文翻倍 → 24 MiB（线性）；KV 头翻倍 → 24 MiB（同样线性）。两个因素都是线性放大，这也是第 2 周“并发数 × 序列长度决定显存上限”这一结论的第一块砖。

**为什么和 Day 4 是接力关系**：Day 4 我们确认了 KV Cache 把每步注意力输入 token 的历史 K/V 计算从重算变成查表，且数值与不缓存版本一致（在理论层面）。今天我们问的不再是“省了什么计算”，而是“这个缓存本身有多贵”——它是显存成本，后续所有调度话题（prefix 复用、抢占、并发上限）都以这个数字为地基。

## 三、一个小例子：把公式落到张量形状上

【教学样例】假设某模型第 `i` 层执行到已缓存 `L` 个 token、刚生成第 `L+1` 个 token：

- 这一步注意力层的输入只有 1 个新 token 的 hidden state
- 但计算注意力需要全部 `L+1` 个位置的 K 和 V
- 所以必须保留的状态是：**每层两个张量**，形状 `[L+1, num_kv_heads, head_dim]`（K 和 V 各一）

这就是 HuggingFace Transformers 缓存说明（R1）里"注意力"与"自定义生成循环"两节反复展示的结构：`DynamicCache` 每层持有一对张量，新 token 的 K/V 被 `torch.cat` 拼接到序列维度上，其余全部保留。读 R1 时你要找的答案是：**每一步输入什么（只有新 token 的 hidden state），哪些状态必须保留（每层历史 K/V 两个张量）**。公式里 `2 × 层数 × 长度 × KV头 × 头维 × 元素字节`，正好就是把这 2×层数个张量的净大小加起来。

而 vLLM 的 PagedAttention 论文（R2，§2–4）讨论的是下一层问题：这个连续大张量在真实服务里怎么**分配**（分页，避免按最大长度预留整块）、**映射**（block table 把逻辑块映射到物理块）、**共享**（copy-on-write 支持多个请求共享同一前缀的物理块）。今天我们只算“净字节数”，先不管分配开销——但你要知道，净字节数只是下限，块对齐和内部碎片会往上加。这是“净大小 vs 设备保留显存”差值的第一个来源。

注意两种注意力按层算：滑窗（sliding window）层的有效已缓存长度被截到窗口大小；混合注意力模型（部分层全注意力、部分层滑窗/局部）必须逐层代入各自的有效长度和各自的结构。8 层全注意力 + 16 层滑窗的模型，不能拿一个公式整体乘。

## 四、40 分钟动手任务：估算器 + 逐层求和核对

目标：写一个函数，从模型 config 读出层数、KV 头数、头维度、精度，预测 KV 字节数；然后用真实模型跑一个短前向，把 `DynamicCache` 里所有层的张量 `nbytes` 加起来，和估算比较。**对照变量**：用两个不同 token 长度的输入，验证线性关系。

【真实测量占位】以下代码是可运行的最小实验，但**本期没有我的运行记录，所有数值留待你填入第六节的表**——日报生成不等于学习完成。

```python
# kv_estimate_check.py
# 环境: pip install "transformers>=4.44" torch
# 运行: python kv_estimate_check.py
# 默认 CPU 路径，无 GPU 可直接跑

import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"   # 按系列固定条件记录修订号

def estimate_kv_bytes(cfg, seq_len: int, elem_bytes: int = 2) -> int:
    """理论估算: 2 x layers x seq_len x kv_heads x head_dim x elem_bytes"""
    num_layers = cfg.num_hidden_layers
    # Qwen2/GQA: num_key_value_heads; 无 GQA 的模型回退到 num_attention_heads
    kv_heads = getattr(cfg, "num_key_value_heads", cfg.num_attention_heads)
    head_dim = getattr(cfg, "head_dim", cfg.hidden_size // cfg.num_attention_heads)
    return 2 * num_layers * seq_len * kv_heads * head_dim * elem_bytes

def measured_kv_bytes(cache) -> int:
    """真实测量: 对 cache 每层每个张量求 nbytes 之和"""
    # transformers 的 Cache 对象均暴露 layer_entries / [key, value] 形状
    total = 0
    for layer in cache.layer_entries:
        for t in (layer.key, layer.value):
            total += t.nbytes
    return total

tok = AutoTokenizer.from_pretrained(MODEL)
model = AutoModelForCausalLM.from_pretrained(MODEL, torch_dtype=torch.float16)
model.eval()
cfg = model.config
print(f"config: layers={cfg.num_hidden_layers} "
      f"kv_heads={getattr(cfg,'num_key_value_heads',cfg.num_attention_heads)} "
      f"head_dim={getattr(cfg,'head_dim',cfg.hidden_size//cfg.num_attention_heads)}")

for n_tokens in (128, 256):   # 对照变量: 长度翻倍, 估算应翻倍
    text = " ".join(["token"] * n_tokens)   # 合成文本, 按实际 token 数核对
    ids = tok(text, return_tensors="pt").input_ids
    real_len = ids.shape[1]
    with torch.no_grad():
        out = model(ids, use_cache=True)
    est = estimate_kv_bytes(cfg, real_len)
    meas = measured_kv_bytes(out.past_key_values)
    print(f"len={real_len:4d}  估算={est/2**20:8.3f} MiB  "
          f"实测净={meas/2**20:8.3f} MiB  比值={meas/est:.4f}")
```

**预期观察**（理论预期，非实测）：
1. 两个长度下 `比值 ≈ 1.000`（若 config 读取正确、全注意力）；
2. 长度从 128 → 256，估算与实测净字节数都约翻倍；
3. `measured/est` 若稳定偏离 1（比如差一个 `kv_heads` 因子 2 或 4），说明你读的是 Q 头数或 config 的 head_dim 口径不对。

**常见坑与排查**：
- `AttributeError: 'DynamicCache' object has no attribute 'layer_entries'`（或访问 `key_cache` 报错）：不同 transformers 版本内部字段改名。排查：打印 `type(out.past_key_values)` 和 `[a for a in dir(...) if not a.startswith('_')]`，找每层的 key/value 张量容器；旧版本是 `cache.key_cache[i]` / `cache.value_cache[i]` 两个列表。
- 估算与实测差了整数因子：最常见是 `num_attention_heads` vs `num_key_value_heads` 混用（GQA），其次是某些模型 `head_dim ≠ hidden_size // num_heads`（如 Qwen2 部分型号显式给 `head_dim`）。排查：直接打印 `meas / est`，若恰好是 Q头/KV头 比值，改读 `num_key_value_heads`。
- `torch.float16` 在纯 CPU 上部分算子慢或不可用：可换 `torch.float32` 并把 `elem_bytes` 改为 4——估算和实测的口径必须同精度，否则比值会差 2 倍。

### 无 GPU 替代路径

本任务本来就是 CPU 可完成的：Qwen2.5-0.5B 在 CPU 上跑 128/256 token 前向通常在分钟级以内。若机器内存也吃紧，可退一步用 `AutoConfig.from_pretrained(MODEL)` 只读 config，不加载权重，做纯理论估算 + 手工构造一个 `[L, kv_heads, head_dim]` 的空张量核对 `nbytes` 公式——这样连模型都不用下载，代价是失去“实测净”一列。

## 五、解释差值：净张量大小 vs 设备保留显存

验收要求解释的差值，至少有四个来源（今天能核对的）：

| 来源 | 机理 | 今天的实验里可见吗 |
|---|---|---|
| 分配器块对齐/分页碎片 | vLLM 按 16-token 块分配，尾块浪费（PagedAttention 论文 §3） | 不可见（我们没用 vLLM） |
| PyTorch 缓存分配器预留 | allocator 以 block 为单位向 CUDA 预留，`torch.cuda.memory_reserved` ≥ 张量净和 | GPU 路径可见 |
| 上下文/中间激活峰值 | 前向本身的激活显存，与 KV 无关但同一设备 | GPU 路径需区分计时点 |
| GQA/滑窗口径错误 | 估算公式代错头数或层类型 | 可见，表现为比值≠1 |

所以验收时用两个口径分别记录：`nbytes` 净和（对应公式）与 `torch.cuda.memory_allocated()`/`memory_reserved()`（设备口径），并说明你解释不掉的残差是多少。

## 六、待填数据表

【真实测量·待填】运行后填入，另附模型/tokenizer 修订号、torch 与 transformers 版本：

| 序列长度（实际 token 数） | 估算 KV MiB | 实测净 KV MiB | 比值 | memory_allocated MiB（GPU 路径） | 残差解释 |
|---|---|---|---|---|---|
| ~128 | 待填 | 待填 | 待填 | 待填 | 待填 |
| ~256 | 待填 | 待填 | 待填 | 待填 | 待填 |

## 七、反例题、验收、明天

**反例题（推翻直觉）**：你的同事说：“Qwen2.5-0.5B 的 `hidden_size=896`，所以 KV Cache 每层字节数主要看 hidden_size，序列 1024、FP16 时每层约 2×1024×896×2 ≈ 3.5 MiB。” 这个说法错在哪？请用今天实验打印出的 config 三个字段指出至少两处错误。

（提示方向：GQA 下应看 `num_key_value_heads` 与 `head_dim` 的乘积，而不是 `hidden_size`；Q 头数是注意力头数，K/V 被共享后净大小与 Q 头数无关。）

**当日验收**：
1. 提交 `kv_estimate_check.py` 及运行输出（含两长度对照）；
2. 估算/实测比值落在 1.00±0.01，或明确解释偏离来源（精度口径、层类型）；
3. 用 2–3 句话解释净字节数与 `memory_allocated`/`memory_reserved` 的差值，说清哪些解释不了。

**明天的问题（第 6 天）**：既然 KV 净字节数随长度线性增长，请求 B 的前 768 token 与 B0 相同——两个请求能否共享这部分 KV？这正是 PagedAttention 论文里“共享”要解的问题，也是 prefix caching 的入口。

**今天要读的原始资料**：
- R1: https://huggingface.co/docs/transformers/en/cache_explanation —— 重点读"注意力"“自定义生成循环”两节，找的答案：每步输入什么、哪些状态必须保留
- R2: https://arxiv.org/abs/2309.06180 —— §2–4 与评测图，找的答案：分配、映射、共享分别解决什么

---

## ✅ 今日验收

交估算器，解释张量净大小与设备保留显存的差值。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
