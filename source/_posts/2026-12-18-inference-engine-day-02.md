---
title: "推理引擎学习日报 Day 2：模型如何决定下一个 token"
date: 2026-12-18 10:00:00
tags:
  - 推理引擎学习日报
  - Token 生成
  - Logits
  - 贪心解码
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 2/28 | 模型如何决定下一个 token？从最后位置的 logits 到被选中的 token 之间发生了什么？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, Token 生成, Logits, 贪心解码"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 2：模型如何决定下一个 token

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 2/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 1 周 · 第 2 天

## 单请求为什么有两个性能阶段：从最后位置的 logits 到被选中的 token

### 开头的业务问题

昨天的实验里你可能已经看到：流式输出时，第一个 token 出现之前有一段明显较长的静默，之后 token 像水龙头一样逐个流出。今天的问题是：**为什么 TTFT 和 TPOT 是两个数字，而不是一个？** 模型决定"下一个 token"的那一步，到底消耗的是什么？理解了这一步，你才能判断昨天那个"前台突然停顿"问题，卡住的到底是计算、调度还是排队。

### 先猜后算

先别跑代码，拿笔算：

> Qwen2.5-0.5B，隐藏维度 896，词表 151,936（含特殊 token），CPU 上一个 float32 矩阵乘的吞吐按 5 GFLOPS 估算（**理论估算，非实测**）。问题：一次 forward，输入 128 个 token、输出 1 个 logits，最后位置做 hidden→vocab 的投影，这次投影本身要多少 FLOPs？如果输入是 2048 个 token，这次投影变多少？变的是投影还是别的？

先猜：两倍？四倍？不变？

揭晓（**理论估算**）：hidden→vocab 投影是 `[896] × [896, 151936]` 的矩阵向量乘，约 `2 × 896 × 151936 ≈ 0.27 GFLOPs`。**它和输入���度无关**——不管输入 128 还是 2048 个 token，最后位置投影的代价都一样。真正随长度暴涨的是注意力（每个位置对全部历史的 key/value 做点积）和 FFN 在所有位置上的展开。这就是第一阶段（prefill：全序列并行算一次，重计算）和第二阶段（decode：每步只喂 1 个 token，但 KV Cache 在长大）的代价结构差异。今天的动手任务就是��这个"最后位置"亲手扒出来。

### 机制小样例：从 logits 到 token ID

【教学样例】假设词表只有 6 个 token，最后位置 forward 输出：

```
hidden: [896]  (最后一层、最后一个位置的隐状态)
logits: [6]  (经 lm_head 投影)
  值：[-2.1, 0.3, 4.7, 1.2, -0.5, 3.0]
贪心解码: argmax → 索引 2 → token ID 2 → 解码出 "猫"
```

贪心解码就是 `argmax(logits)`，没有采样、没有温度——这是今天实验和 `generate` 的第一步能对齐的前提（`generate` 默认采样参数并非贪心，需显式设 `do_sample=False`，这是坑之一）。采样式解码（top-p、temperature）在 logits 上再加一次 softmax + 按概率抽签，多一步随机性，但形状不变。

**与 Day 1 的关系**：昨天我们在客户端时间轴上观测了"首包、首文本、末段、结束"的位置，只能看到外部行为。今天往下钻一层：TTFT 对应的那段静默，包含 prefill 的一次全序列 forward；TPOT 对应的每个 token 间隔，是 decode 阶段每次单 token forward。今天验证的是这把"模型层因果"的钥匙：**一次 forward 的输出，只在最后位置取 logits**——因为 decode 时输入本来就只有 1 个 token，"最后位置"就是全部。

### 阅读材料（今天只读一份，重点两节）

R1: HuggingFace 官方缓存说明 https://huggingface.co/docs/transformers/en/cache_explanation

- **注意力（Attention）一节**：带着问题读——每一步的注意力要看到哪些历史状态？答案会告诉你 K、V 为什么必须缓存而 Q 不用。
- **缓存更新和自定义生成循环（Cache update / custom generation loop）**：读代码骨架时对照今天的任务——每一步输入的是"上一步选出的 token ID（1 个）"，模型内部把它变成 hidden、投影出新 K/V 追加进 cache，然后 forward 输出 `[batch, 1, vocab]` 的 logits。这与我们 40 分钟任务里"手写一步"逐行对应。

R1 明确区分了 cache 的三种身份（过去静态、过去可变、增量），本周不需要深入后两种，知道"每步输入 + 哪些状态保留"即可。

### 40 分钟动手任务

目标：在 `eval()` + `torch.no_grad()` 下，取 **最后位置** 的 logits，贪心选一个 token，与 `model.generate` 的第一个生成 token 对齐。

**实验条件登记**（不填完不许开跑）：模型名与修订号、tokenizer 修订号、chat 模板名、设备、dtype、transformers 版本、随机种子。输入用 A 组短路由的合成文本（目标 128 入），渲染模板后打印实际 token 数核对。

```python
# greedy_last_token_check.py
# 运行方式：python greedy_last_token_check.py
import torch
from transformers import AutoModelForCausalLM, AutoTokenizer

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"   # 记录实际拉到的 revision
torch.manual_seed(0)

tok = AutoTokenizer.from_pretrained(MODEL)
model = AutoModelForCausalLM.from_pretrained(MODEL, dtype=torch.float32)  # CPU 用 fp32 更稳
model.eval()  # 坑1：漏掉 eval()，dropout 残留导致两次 forward 结果不一致

prompt = "用一句话解释什么是缓存。"   # 教学样例输入，替代正式 A 组文本
msgs = [{"role": "user", "content": prompt}]
text = tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)
inputs = tok(text, return_tensors="pt")
print("输入 token 数:", inputs["input_ids"].shape)   # 验收项：写进报告

with torch.no_grad():  # 坑2：漏掉 no_grad，显存/速度翻倍，且可能留下计算图
    out = model(**inputs)
logits_all = out.logits            # [1, seq_len, vocab]
print("logits 形状:", logits_all.shape)
logits_last = logits_all[0, -1, :]  # [vocab] —— 最后位置
print("最后位置 logits 形状:", logits_last.shape)

manual_token = int(torch.argmax(logits_last))
print("手工贪心 token ID:", manual_token, "解码:", repr(tok.decode([manual_token])))

gen = model.generate(
    **inputs,
    max_new_tokens=1,
    do_sample=False,      # 坑1续：默认配置可能走采样路径，必须显式关掉
    return_dict_in_generate=False,
)
first_generated = gen[0, inputs["input_ids"].shape[1]:]  # 只取新增部分
print("generate 第一个 token ID:", int(first_generated),
      "解码:", repr(tok.decode(first_generated)))
print("对齐:", "PASS" if int(first_generated) == manual_token else "FAIL")
```

**对照变量**：只有一个——`logits_all[0, -1, :]` vs `generate` 内部选出的第一个 token。其他一切（输入、seed、贪心配置）保持不动。

**预期观察**（以理解为准，不预设结果）：`logits_all` 形状应为 `[1, seq_len, 151936]` 左右；两个 token ID 在正确配置下应相等，输出 `PASS`。若你顺手把 `-1` 改成 `0`（第一个位置），那是"预测第 2 个输入 token"的位置，选出的 token 几乎必然不同——这个反直觉现象值得记一笔。

**失败排查顺序**（验收要求）：
1. 两边 token 不一致 → 检查 `do_sample=False` 是否真的传进去了（打印 `model.generation_config` 确认无残留 `temperature/top_p`）；新版 transformers 对某些采样参数与贪心冲突会告警。
2. 仍不一致 → 检查是否漏 `model.eval()`；检查两次调用间输入张量是否被修改。
3. 形状报错 `IndexError` 或 vocab 维对不上 → 检查 `inputs` 是否带了 `token_type_ids` 等模型不接受的键（用 `model(**inputs, return_dict=True)` 看异常信息）。
4. decode 出乱码或空串 → 大概率选中的是特殊/续接 token，属正常，记录 ID 即可，不要用"解码像不像人话"当判据。

### 无 GPU 路径

上面代码本身即为 CPU 路径：Qwen2.5-0.5B fp32 在 CPU 上一次 128-token forward 约几秒（**理论估算，待实测**），40 分钟绰绰有余。若连这个也跑不动，第二周的离散事件模拟里，可以把"一次 forward = 与位置数相关的延迟函数"抽象出来：prefill 记一次大延迟，decode 每步记一次小延迟，KV Cache 增长用延迟的缓慢爬升表示——但那是 **模拟**，不能替代今天的真实测量。

### 反例题

假设你把代码里的 `logits_all[0, -1, :]` 改成 `logits_all.mean(dim=1)`（对所有位置的 logits 取平均）再做 argmax，还跟 generate 对齐吗？更狠的反例：**input_ids 开头如果模型要求特定 BOS/chat 模板前缀，而你在手工路径里忘了模板，最后位置的 logits 还属于同一段分布吗？** 答案是两个都不对齐——前者把"只在最后位置定义下一 token 分布"这个事实破坏了（中间位置预测的是各自的下一个输入 token，是训练目标，不是生成分布）；后者说明"最后位置"依赖完整正确的上文，模板错一个 token，后面全歪。能讲清为什么错，才算真正理解了"最后位置"四个字。

### 当日验收条件

1. 报告里有：输入 token 实际数、`logits_all` 形状、最后位置 logits 形状、两个 token ID、PASS/FAIL。
2. 若 FAIL：写明排查到第几步、结论（参数问题/eval 问题/其他），未定位写"待验证"。
3. 实验条件登记表完整（模型修订号、版本、seed、设备、dtype）。

### 待填数据表

| 指标 | 数值 |
|---|---|
| 实际输入 token 数 | 待填 |
| logits_all 形状 | 待填 |
| 最后位置 logits 形状 | 待填 |
| 手工贪心 token ID | 待填 |
| generate 首个 token ID | 待填 |
| 对齐结果 (PASS/FAIL) | 待填 |
| 单次 forward 耗时（实测） | 待填 |
| FAIL 时排查到的步骤编号 | 待填 |
| transformers 版本 / 模型修订 | 待填 |

### 明天的问题

decode 阶段每步只喂 1 个 token，为什么吞吐反而比 prefill 阶段低得多？batch 里只有 1 个 token 时，GPU 的算力利用率发生了什么？——明天拆"算术强度"和 batch 维度的浪费。

---

## ✅ 今日验收

写出张量形状、token ID 和不一致时的排查顺序。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
