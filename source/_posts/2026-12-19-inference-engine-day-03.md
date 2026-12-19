---
title: "推理引擎学习日报 Day 3：为什么生成 8 个 token 只需一次预填充加 7 次增量前向"
date: 2026-12-19 10:00:00
tags:
  - 推理引擎学习日报
  - Prefill
  - Decode
  - 自回归
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 3/28 | 为什么生成 8 个 token 只需一次预填充加 7 次增量前向？两个阶段各算什么？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, Prefill, Decode, 自回归"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 3：为什么生成 8 个 token 只需一次预填充加 7 次增量前向

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 3/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 3 天：单请求为什么有两个性能阶段

> **本日类型声明**：本文正文属于**教学样例**与**机制分析**；代码任务由读者自行运行后产生**真实测量**；文中如涉及数字推演会单独标注为**理论估算**或**模拟**。没有你运行的数据，所有表都保持"待填"。

## 一、开头的业务问题

沿用全月场景：小懂正在流式回答短问题（A 路线：128 入、16 出），后台提交了一篇长摘要（C 路线：2048 入、128 出）。前台卡住了。在 Day 30 你要给出可复查的证据链，但链条的**第一环**是今天这个看似幼稚的问题：

**生成 16 个 token，模型到底前向计算了几次？其中第一次和后面几次在"输入长度"上有什么本质区别？**

如果你答不出"第一次输入 128+1，后面每次输入 1"，那后续任何关于 TTFT、TPOT、continuous batching 的讨论都是空中楼阁——因为这两个阶段的耗时分布、并行度、显存占用模式完全不同，调度器做的一切决策都围绕这个二分展开。

## 二、先猜后算

先别往下看，拿计算器算这道题（**理论估算**，不含权重加载与通信开销）：

> 假设一个 decoder-only 模型单次前向的耗时与输入序列长度的**平方**近似成正比（注意力部分主导时），比例系数记为 k。A 路线：输入 128，输出 16。
>
> **方案一（朴素重算）**：每生成一个新 token，把"原始输入 + 已生成的所有 token"整体重新跑一遍前向。第 t 步（t = 1..16）输入长度是多少？总输入 token 处理量是多少？
>
> **方案二（增量解码 + KV Cache）**：第一次前向吃 128 个 token（预填充），之后每步只吃 1 个 token。总处理量是多少？

**先猜**：两方案的处理量差几倍？

**揭晓**：

- 方案一第 t 步输入长度为 `128 + t`（首次生成要吃完整 prompt 才能算第 1 个 token；生成第 16 个时前缀已经长了 15 个 token）。总处理量 = Σ(128+t), t=1..16 = 16×128 + (1+2+…+16) = 2048 + 136 = **2184 token**。
- 方案二：第一次 128，之后 16 次各 1（含最后一步为停止条件做的前向，后面细说）。总处理量 = 128 + 16 ≈ **144 token**。

约 **15 倍**的差距，且差距随 prompt 变长急剧扩大——C 路线（2048 入）下方案一要处理 2048×128 + 8256 ≈ 26 万 token，方案二只要约 2176。这就是为什么"预填充一次 + 增量解码 N-1 次"是唯一现实的结构，也是两个性能阶段（prefill / decode）的来源。

注意这个 15 倍是**理论估算**：它假设耗时正比于 token 数平方，忽略了 KV Cache 读写带宽、kernel 启动开销、CPU 推理下的内存瓶颈等。真实差距待你今天实测。

## 三、当日机制：8 个 token = 1 次预填充 + 7 次增量

**概念中英文对照**：
- 预填充 / **prefill**（一次性处理完整 prompt 的那次前向）
- 增量解码 / **incremental decoding / decode**（每步只前向 1 个新 token）
- KV 缓存 / **KV Cache**（逐层保存的历史 K、V 矩阵）
- 自回归 / **autoregressive**（每个 token 依赖之前全部 token）

### 小例子（教学样例）

prompt = "1 2 3 4"，要生成 8 个 token。记号：`Lᵢ` 为第 i 次前向的输入长度。

| 前向次数 | 阶段 | 输入 token | 输入长度 L | 产出的新 token |
|---|---|---|---|---|
| 1 | prefill | "1 2 3 4" | 4 | t₁（**首 token 来源**：prefill 最后位置的 logits） |
| 2 | decode | t₁ | 1 | t₂ |
| 3 | decode | t₂ | 1 | t₃ |
| 4 | decode | t₃ | 1 | t₄ |
| 5 | decode | t₄ | 1 | t₅ |
| 6 | decode | t₅ | 1 | t₆ |
| 7 | decode | t₆ | 1 | t₇ |
| 8 | decode | t₇ | 1 | t₈（或 EOS） |

所以是 **8 个 token = 1 次 prefill + 7 次 decode**，即 N 个 token = 1 + (N−1) 次前向。第 8 次前向前向是"为验证是否停止"所需——生成 t₇ 之后模型还不知道序列是否结束，必须再前向一次拿到第 8 个位置的 logits，若是 EOS 则丢弃不输出。这就是"生成上限 16 出"实际可能只产出 12 个的原因之一（另一常见原因是别的停止条件，如 `\n\n` 或长度截断）。

**提前停止条件**（你验收时要标明的）：EOS token 命中、停止字符串命中、达到 max_new_tokens。第 8 个 token 是 EOS 时，"实际输出 token 数"记 7 而不是 8。

### 关键点：为什么 decode 可以只喂 1 个 token？

因为注意力需要的历史 K、V 已经缓存在每层的 KV Cache 里，不必随输入重新携带。这直接回答了"哪些状态必须保留"：**每一层的 K 矩阵历史列、V 矩阵历史列**，外加位置索引（当前 token 的绝对位置，供 RoPE 等位置编码使用）。而 Q 只需要当前 1 个位置——它算完注意力就没用了。

### 与昨天（Day 2）的关系

昨天我们追的是**单次前向内部**：最后位置的 logits → 采样 → 选中 token。今天把镜头拉远一格：那"单次前向"的输入是什么？答案是长度可变——prefill 时是整个 prompt，decode 时只有 1 个 token。**昨天讲的一次前向 = 今天表格里的一行**。今天不关心 logits 之后发生什么，只关心每次前向"吃进去多长"。

## 四、原始资料（R1）与阅读任务

**R1: HuggingFace Transformers 缓存说明**
https://huggingface.co/docs/transformers/en/cache_explanation
**阅读位置**：先读 "Attention" 小节（看 `past_key_values` 在公式里替换了什么），再读 "Cache update" 与 "Custom generation loop"（含手写循环里 `past_key_values` 的传入与回传方式）。

**读的时候要找的答案**：手写生成循环的每一步 `model(input_ids, past_key_values=...)` 到底传入什么、返回什么？哪些张量在步骤之间被引擎保留？（你应当能回答：传入上一步返回的 KV 历史和当前 1 个 token；保留每层的 K/V 历史；被截断的 Q 不保留。）

这段文档正好与我们 40 分钟任务的手写循环互为印证，代码里的 `use_cache=True` 就是文档中"Cache update"小节描述的机制开关。

## 五、40 分钟动手任务：两种循环、两列长度表

**对照变量**：`RECOMPUTE`（True = 每步全序列重算；False = KV Cache 增量）。其余全部不变：模型、输入、随机种子、采样方式（贪心，保证两版本输出 token 序列应当一致——这是正确性的自检）。

设备：CPU 即可（0.5B 模型，128 token prompt，压力很小）。按系列口径记录模型与 tokenizer 修订号、软件版本、精度、随机种子。

```python
# day03_two_loops.py
# 运行方式: python day03_two_loops.py
# 依赖: pip install "transformers>=4.40" torch --index-url https://download.pytorch.org/whl/cpu
import torch, time
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"   # 记录 revision！
SEED = 20240903
MAX_NEW = 8

torch.manual_seed(SEED)
tok = AutoTokenizer.from_pretrained(MODEL)
model = AutoModelForCausalLM.from_pretrained(MODEL, torch_dtype=torch.float32)
model.eval()

prompt = "数数：1 2 3 4 5 6 7 8 9 10，接着往下数："
ids = tok(prompt, return_tensors="pt").input_ids
prompt_len = ids.shape[1]
print(f"prompt tokens = {prompt_len}")   # 核对：这是实际 token 数，不是字符数

def greedy_step(logits):
    return torch.argmax(logits[:, -1, :], dim=-1, keepdim=True)

def loop_recompute():
    """方案一：每步全序列重算。L_t = prompt_len + (t-1)。"""
    rows, seq = [], ids.clone()
    t0 = time.perf_counter()
    for step in range(MAX_NEW):
        with torch.no_grad():
            out = model(seq)                       # 每次都喂整个序列，无缓存
        nxt = greedy_step(out.logits)
        seq = torch.cat([seq, nxt], dim=1)
        rows.append((step + 1, seq.shape[1] - 1))  # (step, 实际输入长度 L)
        if nxt.item() == tok.eos_token_id: break
    return rows, seq, time.perf_counter() - t0

def loop_incremental():
    """方案二：KV Cache 增量。L_1 = prompt_len, L_{t>1} = 1。"""
    rows, past = [], None
    cur = ids
    t0 = time.perf_counter()
    for step in range(MAX_NEW):
        with torch.no_grad():
            out = model(cur, past_key_values=past, use_cache=True)
        past = out.past_key_values
        nxt = greedy_step(out.logits)
        cur = nxt                                   # 下一步只喂 1 个 token
        rows.append((step + 1, cur.shape[1] if step == 0 else 1))
        if nxt.item() == tok.eos_token_id: break
    return rows, time.perf_counter() - t0

rows_r, seq_r, t_r = loop_recompute()
print("重算版 输入长度轨迹:", rows_r, f"总耗时 {t_r:.2f}s")

rows_i, t_i = loop_incremental()
print("增量版 输入长度轨迹:", rows_i, f"总耗时 {t_i:.2f}s")

# 关键自检：两版生成的 token 是否一致（贪心 + 相同种子应一致）
gen_r = seq_r[0, prompt_len:]
print("重算版输出:", tok.decode(gen_r))
print("长度表（验收材料）:")
for (s1, l1), (s2, l2) in zip(rows_r, rows_i + [None] * (len(rows_r) - len(rows_i))):
    print(f"step {s1:>2} | 重算 L={l1:>4} | 增量 L={l2 if l2 else '-'}")
```

**预期观察**（待你实测填写，以下是**预期**而非结果）：
1. 重算版 L 列近似 `prompt_len, prompt_len+1, ...` 递增；增量版第一行 = prompt_len，其余 = 1。
2. 两版生成的文本**应当逐 token 相同**（贪心、同种子、同精度）。若不同，见坑 2。
3. 耗时上，增量版总时间通常更短，但**每步耗时未必随 L 线性下降**——CPU 上 kernel 启动与 Python 开销占比很大，8 个 token 的差异可能不显著。这正是需要你记录而不是猜测的原因。

**常见坑（失败排查）**：

1. **`past_key_values` 回传错误 / shape mismatch 报错**：增量版最常见的错是每次把 `cur` 设成了拼接后的全序列（`torch.cat`），导致 cache 与输入位置重复、维度报错或输出错乱。记住：带 cache 时输入**只能**是上一步刚产出的那 1 个 token。
2. **两版输出不一致**：通常是精度不一致（一版 float32 一版 float16/bfloat16），或某版漏了 `torch.no_grad()`/`model.eval()` 导致 dropout 生效。排查：统一 `torch_dtype`、加 `model.eval()`、固定种子。
3. **prompt_len 与预期差很多**：中文文本的 token 数 ≠ 字符数；必须用 `tokenizer` 实测（代码里那行 `print` 就是为核对准备的）。这呼应系列口径"模板渲染后按实际 token 数核对"。

## 六、无 GPU 替代路径

CPU 即为本周主路径（上文代码就是 CPU 版）。若连 CPU 模型加载都受限：改用 `torch.randn` 造一个只有 1 层、d_model=16 的迷你 attention 模型（自己拼 `nn.MultiheadAttention` + cache 逻辑），跑同样的双循环，得到**模拟级**的长度轨迹表——长度表本身（L 列）不依赖模型权重，任何实现都成立；耗时对比则必须标注为"迷你模型模拟，不可外推"。

## 七、收尾

**反例题**（推翻直觉）：

> 直觉说："既然 KV Cache 省了 15 倍计算，那 prefill 一定永远是瓶颈、decode 一定便宜。" 请考虑：prompt 只有 5 个 token、要生成 500 个 token 的场景（多轮 Agent 补全很常见）。此时两个阶段各自的 token 处理量是多少？据此，"prefill 重、decode 轻"在什么条件下**不成立**？（提示：算 5 vs 500，再想想 C 路线 2048 入 128 出时谁主导。）

**验收条件**（今天的产出）：
1. 两列长度表：重算版 L_t 与增量版 L_t，逐 step 对齐。
2. 表中标明首 token 的来源（第 1 次前向 = prefill，输出首 token）。
3. 标明提前停止条件：本次运行实际命中的是哪一种（EOS / 停止串 / 长度上限），实际输出几个 token。
4. 附两版耗时与生成文本一致性自检结果；全部数值标注实测。

**待填数据表（真实测量，运行后填写）**：

| 项目 | 重算版 | 增量版 |
|---|---|---|
| 模型 + tokenizer revision | 待填 | 待填 |
| 精度 / 设备 / 软件版本 / 种子 | 待填 | 待填 |
| prompt 实际 token 数 | 待填 | 待填 |
| 实际生成 token 数 | 待填 | 待填 |
| 命中的停止条件 | 待填 | 待填 |
| 首 token 时间（相对循环开始） | 待填 | 待填 |
| 总耗时 | 待填 | 待填 |
| 两版输出文本是否一致 | 待填（合并单元格） | — |
| token 处理总量 | 待填 | 待填 |

**明天的问题（Day 4）**：多个请求同时到达时，为什么引擎不让 prefill 和 decode 随机穿插，而要刻意分组成"整批 prefill / 整批 decode"？混批到底伤在哪里？

---

## ✅ 今日验收

交两列长度表，标明首 token 来源及提前停止条件。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
