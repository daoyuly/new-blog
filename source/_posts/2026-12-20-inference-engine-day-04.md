---
title: "推理引擎学习日报 Day 4：KV Cache 省掉了什么"
date: 2026-12-20 10:00:00
tags:
  - 推理引擎学习日报
  - KV Cache
  - past_key_values
  - 数值一致性
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 4/28 | KV Cache 到底省掉了哪些计算？引入缓存后数值还一致吗？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, KV Cache, past_key_values, 数值一致性"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 4：KV Cache 省掉了什么

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 4/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 4 天：KV Cache 到底省掉了什么，数值还对不对

## 0. 开头的业务问题

回到贯穿全月的场景：小懂正在流式回答短问题，后台又提交了长文摘要。昨天（Day 3）我们弄清了「生成 8 个 token = 1 次预填充 + 7 次增量前向」。今天往下挖一层：增量前向时，前面 token 的 K、V 是**重算**的，还是**复用**的？如果复用，省掉的量有多大？以及一个工程师必须问的问题——**引入缓存后，前 8 步 logits 还和逐步重算一致吗？**

这直接关系到月底报告里的一个判断：如果引擎的 KV Cache 管理有 bug（mask 或位置错位），前台表现为「偶发的胡言乱语」，这类问题用「输出文本看起来正常」是查不出来的，必须用数值核对。今天就是练习这个核对。

**先猜后算（先别往下翻）：**

条件：Qwen2.5-0.5B 类小模型，简化口径——24 层、4 个注意力头、每头 head_dim = 64，Float16 存储。**理论估算**题：

> 问题 A：生成第 100 个 token 时，若**不**用 KV Cache，注意力层里需要重算多少个历史 token 的 K 和 V 投影？用了 KV Cache 后重算多少个？省掉的比例？
>
> 问题 B：这 100 步累计下来，序列的 KV Cache 占多少字节？（只算 KV，不算权重）

拿计算器按 30 秒，把两个数字写下来。

——揭晓：

- 问题 A：不用缓存时，第 100 步要把前 99 个 token（连同当前共 100 个）重新做 K/V 投影；用缓存只算当前 1 个。重算量从 100 降到 1，省掉 99%。这还只是投影部分——softmax 注意力分数那部分涉及 Q·Kᵀ，不缓存时计算量同样随序列长度平方级膨胀。
- 问题 B：每 token 每层 KV = 2（K 和 V）× 4 头 × 64 维 × 2 字节 = 1024 字节；24 层即 24,576 字节/token。100 token ≈ 2.4 MB。（**理论估算**，你的实测值会因精度和模型配置不同而不同，今天验收表里留了位置让你填。）

注意一个不对称：省的是**计算**，花的是**显存/内存**。这个交换在 Day 20+ 讲 PagedAttention 时会成为核心矛盾，今天先把账算对。

## 1. 当日机制：最小例子

**（教学样例，非实测）**

设 4 个 token 序列 `t1 t2 t3 t4`，生成到 `t4` 时：

- 第 3 步前向（处理 t3）后，模型在每层注意力里保存了 `K1..K3`、`V1..V3`，这就是 KV Cache。
- 第 4 步前向输入只有 `[t4]` 一个 token。它算出自己的 `Q4, K4, V4`，把 `K4, V4` **追加**进缓存，然后注意力是 `Q4` 对 `K1..K4` 打分、加权 `V1..V4`——历史 token 的 K、V **不重算**。
- 两个容易错、且一错就数值不一致的点：
  1. **attention mask**：增量步的 mask 形状必须能覆盖缓存长度 + 1（3 缓存 + 1 新 token = 4 列），只给当前 token 一个 4 列的行 mask。如果 mask 还是 1×1，某些实现会广播出错或静默丢历史。
  2. **position_ids**：当前 token 的位置是 3（从 0 计），不是 0。RoPE 类位置编码全靠它，错了就等于把 t4 放到了序列开头。

与 Day 3 的关系：Day 3 讲的是**调度视角**（1 次预填充 + 7 次增量），今天是**计算视角**（增量步里到底算了什么、什么被复用）。预填充产出初始 KV Cache，增量步消费并追加它——这也是 Day 20 讲引擎里「prefill worker / decode worker」分工、Day 25 讲前缀复用（请求 B 与 B0 尾部差异）的基础。

## 2. 原始资料（今日必读其一）

- **R1** HuggingFace Transformers 缓存说明：https://huggingface.co/docs/transformers/en/cache_explanation
  - **阅读位置**：三节——「What is a cache / attention 机制如何随缓存变化」「cache is updated（生成循环里 cache 如何传递）」「custom generation loop / writing your own generation loop（手写循环传 past_key_values、给 attention_mask 和 position_ids 的示例）」。
  - **读的时候要找的答案**：每一步模型的输入是什么（一个新 token？还是全序列？）；哪些状态必须跨步保留（各层 K、V，以及 mask 累计长度）；官方示例里 `token_type_ids` / `position_ids` 是怎么随缓存长度拼出来的。

回答这三问，你就知道今天代码里每一行为什么存在。约 15 分钟读完。

## 3. 40 分钟动手任务

**目标**：写两版生成循环，同输入对比前 8 步 logits，报告最大绝对误差与首处分歧步。

**对照变量**：

- 循环 A（无缓存）：每步把**全序列**重新喂给模型；
- 循环 B（带缓存）：每步只喂新 token，传递 `past_key_values`，手工维护 mask 与 position。
- 其余一切固定：同一模型、同一 tokenizer、同一种子、同一输入文本、`torch.no_grad`、eval 模式。

预期：两者 logits 最大绝对误差应在 Float32 下 < 1e-4 量级、Float16 下略大但仍属浮点噪声级别（**待你实测**）；若出现 >0.01 的分歧或某步起整体跑偏，几乎必是 mask/position bug。

### 代码（CPU 可跑，约 25 分钟）

```python
# kv_check.py  — Day 4: KV Cache 数值一致性核对
# 运行: pip install "transformers>=4.43" torch; python kv_check.py
import torch, torch.nn.functional as F
from transformers import AutoTokenizer, AutoModelForCausalLM

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
torch.manual_seed(0)

tok = AutoTokenizer.from_pretrained(MODEL)
model = AutoModelForCausalLM.from_pretrained(
    MODEL, torch_dtype=torch.float32)  # CPU 上用 fp32 看得更清楚
model.eval()

# 固定合成输入（对应实验组 A 的短路由风格，长度可自由改）
text = "The quick brown fox jumps over the lazy dog. " * 3
ids = tok(text, return_tensors="pt").input_ids
print(f"input tokens: {ids.shape[1]}")

STEPS = 8

@torch.no_grad()
def loop_nocache(ids, steps):
    """每步全序列重算（ground truth，慢但无缓存状态）。"""
    logits_trace = []
    cur = ids.clone()
    for _ in range(steps):
        out = model(input_ids=cur)
        logits_trace.append(out.logits[0, -1].clone())   # 取末位 logits
        nxt = out.logits[0, -1].argmax()
        cur = torch.cat([cur, nxt.view(1, 1)], dim=1)
    return logits_trace

@torch.no_grad()
def loop_cache(ids, steps):
    """每步只喂新 token，传 past_key_values，手工维护 mask/位置。"""
    logits_trace = []
    out = model(input_ids=ids, use_cache=True)
    logits_trace.append(out.logits[0, -1].clone())       # 预填充步
    past = out.past_key_values
    nxt = out.logits[0, -1].argmax().view(1, 1)
    n_past = ids.shape[1]                                # 缓存中的 token 数
    for step in range(1, steps):
        out = model(
            input_ids=nxt,
            past_key_values=past,
            use_cache=True,
            # 坑点1: mask 覆盖 缓存长度+1 列，不是 1 列
            attention_mask=torch.ones(1, n_past + 1, dtype=torch.long),
            # 坑点2: 位置 id = 缓存长度（从 0 计数）
            position_ids=torch.tensor([[n_past]], dtype=torch.long),
        )
        logits_trace.append(out.logits[0, -1].clone())
        past = out.past_key_values
        nxt = out.logits[0, -1].argmax().view(1, 1)
        n_past += 1
    return logits_trace

la = loop_nocache(ids, STEPS)
lb = loop_cache(ids, STEPS)

print(f"{'step':>4} {'max_abs_err':>12} {'argmax一致':>10}")
first_div = None
for i, (x, y) in enumerate(zip(la, lb)):
    err = (x - y).abs().max().item()
    same = (x.argmax() == y.argmax()).item()
    if first_div is None and not same:
        first_div = i
    print(f"{i:>4} {err:>12.3e} {str(same):>10}")
print(f"首处 argmax 分歧步: {first_div if first_div is not None else '无（前8步一致）'}")

# 附加: 估算并实测 cache 体积
n_layers = model.config.num_hidden_layers
kv_bytes = 2 * model.config.num_key_value_heads * model.config.hidden_size \
           * 2 * n_layers  # 2=K和V, 2=fp16字节
print(f"每 token KV (fp16, 教学估算): {kv_bytes} bytes; "
      f"{ids.shape[1]} 入 + {STEPS} 出 ≈ {kv_bytes*(ids.shape[1]+STEPS)/1e6:.2f} MB")
```

**运行方式**：`python kv_check.py`（CPU 约 1–3 分钟，0.5B 模型 fp32 约 2 GB 内存）。

**预期观察（假设，需你实测确认）**：逐步 max_abs_err 在 1e-5～1e-4；argmax 前 8 步一致或至多个别步在概率接近的 token 上翻转。**输出 argmax 一致 ≠ logits 一致**——所以验收要求报误差，这正是本日重点：相同文本不足以证明数值一致。

**失败排查（两个高频坑）**：

1. **报错 `The attention mask and the past key values ... not aligned` / 维度不匹配**：mask 列数没跟着缓存长度长。上面代码里 `n_past + 1` 就是解法；如果你把 mask 写死成 1 列，不同模型实现要么报错、要么静默算错。
2. **argmax 从第 1 步就分歧、误差 > 0.1**：先查 `position_ids`。忘传时部分模型会按 input 长度 0 推断位置，RoPE 直接错位。第二嫌疑是某步把 `past_key_values` 没接住（比如忘了接收新的 out 对象，缓存停在第 0 步）。
3. （附赠）**fp16 下误差天然偏大**：先用 fp32 调通，再切 fp16 看噪声量级，别把浮点噪声当 bug。

### 无 GPU 替代路径

本任务本来就是 CPU 设计：0.5B + 130 token 输入，fp32 CPU 可跑。若内存吃紧，改 `torch_dtype=torch.float16`（部分 CPU 后端对 fp16 支持差，可回退 bfloat16）或把输入砍成 40 token——**注意**：砍输入后「前 8 步」语义不变，但所有数字属于新配置，报告里要注明。

## 4. 反例题

**（推翻直觉题）**：某同事说：「我把带缓存的循环输出和官方 `model.generate()` 的输出 diff 了一下，字符串完全相同，所以我的缓存实现是对的，可以合入。」

请找出这个验证的两个漏洞。（提示：其一，argmax/top-k 采样在概率接近时可能同路不同值——文本相同只说明离散选择相同，logits 可以差很多；其二，贪婪解码下两条路径只要 argmax 恰好一致就产出相同字符串，这是弱得多的命题，且只在你测试的那一个输入上成立。）

反过来的反例也存在：**文本不同不一定是你错**——fp16 噪声也可能翻转 argmax。所以正确姿势是：数值误差（连续量）作主证据，文本一致只作旁证，且多组输入复测。

## 5. 当日验收条件

- [ ] 循环 A、B 在同一输入上各跑完 8 步，输出逐步误差表；
- [ ] 报告**最大绝对误差**与**首处 argmax 分歧步**（若无分歧写「无」）；
- [ ] 记录模型 revision、transformers/torch 版本、dtype、随机种子；
- [ ] 注明该结果属于**真实测量**，且仅覆盖该单一输入（诚实声明范围）。

## 6. 待填数据表（真实测量，跑完填）

| 项目 | 数值 |
|---|---|
| 模型 / revision | 待填 |
| transformers / torch 版本 | 待填 |
| dtype / 设备 | 待填 |
| 输入 token 数（实测） | 待填 |
| 逐步 max_abs_err 范围（1–8 步） | 待填 |
| 首处 argmax 分歧步 | 待填 |
| 循环 A 总耗时（秒，8 步） | 待填 |
| 循环 B 总耗时（秒，8 步） | 待填 |
| 每 token KV 实测/估算字节数 | 待填 |
| 全序列 KV 总量 | 待填 |

（另留一个**待验证项**：fp16 下误差量级如何，改 dtype 再跑一轮填入。）

## 7. 明天的问题

单请求的两阶段搞清了。但两个请求同时进来——短问答和长文摘要——引擎是把它们的 batch 拼起来算，还是排队逐个处理？**「连续批处理/continuous batching」省的是谁的算力，又把谁的时延变差了？**（Day 5：从单请求到多请求调度。）

---

## ✅ 今日验收

报告最大绝对误差及首处分歧。相同文本不足以证明数值一致。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
