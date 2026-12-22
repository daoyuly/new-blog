---
title: "推理引擎学习日报 Day 6：长输入主要拖慢哪一步"
date: 2026-12-22 10:00:00
tags:
  - 推理引擎学习日报
  - Prefill 计时
  - 输入长度
  - 异步计时
categories:
  - 推理引擎学习计划
  - Week 1 单请求为什么有两个性能阶段
description: "Day 6/28 | 长输入主要拖慢预填充还是解码？拖慢的量级怎么随输入长度变化？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, Prefill 计时, 输入长度, 异步计时"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 6：长输入主要拖慢哪一步

> **28 天学习计划** | Week 1 - 单请求为什么有两个性能阶段 | Day 6/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · Day 6：单请求为什么有两个性能阶段

## 0. 开头的业务问题

小懂的前台回答突然停顿，你怀疑是后台那篇 2048 token 的长摘要把引擎拖住了。要判断该改调度还是加算力，第一步得搞清楚：**长输入到底拖慢的是“读题”（预填充）还是“写答案”（解码）？拖慢的量级随输入长度怎么变？** 如果长输入只让 TTFT 变长、TPOT 几乎不动，那么解法偏向预填充调度；反之则是逐 token 成本被拉高，问题出在注意力计算本身。

今天是“单请求两阶段”的最后一块拼图：Day 2 拆了 TTFT 与 TPOT 的客户端口径，Day 3 用小模型摸了首次输出慢，Day 5 算了 KV Cache 随上下文翻倍的内存账，今天把**输入长度**作为自变量，对预填充和解码分别计时。

### 先猜后算（今天的一道题）

用 Qwen2.5-0.5B 级别的小模型、batch=1、CPU 或单 GPU（标注你的环境），粗略算一笔（**理论估算**）：

- 预填充一次前向处理 N 个 token，解码一次前向处理 1 个 token，计算量大约是 N 倍关系。
- 假设你实测得到：输入 128、生成 16 时，TTFT（近似预填充+首次采样）约 300 ms，TPOT 约 40 ms/token。
- 请先在纸上算：输入换成 1024（生成上限不变，仍 16），TTFT 会变成多少？TPOT 会变成多少？

先猜三个数再往下读。一个常见直觉是“TTFT 大概线性涨到 2 秒左右，TPOT 也会明显变慢”。另一派直觉是“TTFT 涨，TPOT 不动”。你自己站哪边？答案在第 3 节揭晓——今天实验的目标就是验证你算的两个数哪个更接近**你的真实测量**。

## 1. 今日机制：一次生成 = 一个大前向 + 一串小前向

用一个最小例子（**教学样例**）说明。输入 8 个 token，生成 3 个 token，decoder-only 模型做的事是：

```
预填充（prefill）： [t1 t2 t3 t4 t5 t6 t7 t8] → 一次前向，产出 8 份 K/V 进 cache，用最后一个位置的 logits 采出第 1 个新 token
解码（decode）：    [t9]  → 一次前向，K/V 只有 9 条，采出 t10
解码（decode）：    [t10] → 一次前向，K/V 10 条，采出 t11
```

关键点有三个：

1. **预填充��计算密集的一次大前向**：N 个 token 并行进网络，注意力和 MLP 的 FLOPs 大约与 N 成正比（在序列长度不极端、注意力矩阵不是主导项时，近似线性）。
2. **解码是访存密集的一串小前向**：每步只算 1 个 token 的 QKV 投影，但注意力要读取全部已有 KV Cache——这个 cache 正是 Day 5 里你算过的那笔内存。
3. **两阶段的瓶颈不同**，所以输入长度对它们的拖慢方式不同：预填充时间大致随 N 增长；解码每步的注意力读量随 cache 变长缓慢增长，对短输出影响可能小到测不出来。

**与前一天的关系**：Day 5 你算的是“上下文翻倍 → KV Cache 内存翻倍”（内存视角）；今天问的是“输入长度翻倍 → 预填充/解码各慢多少”（时间视角）。两者的连接点正是：解码每步要扫的 cache 大小 = 已生成的 KV 内存，这就是为什么长上下文的 TPOT 会缓慢上升而不是完全无关。

要精确理解“每一步输入什么、哪些状态必须保留”，HuggingFace 的缓存说明文档写得很直白：

> R1：Transformers generate/缓存说明，"Attention and caching" 到 "Customizing the generation loop" 两节。https://huggingface.co/docs/transformers/en/cache_explanation
> 读的时候要找的答案：生成循环每一步喂进模型的到底是什么（是全序列还是单 token + cache）？哪些张量跨步保留、什么时机被更新？

读 R1 时给自己一个检验：看完能否回答“如果我在循环里每步都传完整历史、不用 cache，结果会一样但慢多少量级？”（答案方向：数学上等价，预填充式全量重算，每步都是 O(t) 的大前向。）

## 2. 测量工具：GPU 计时必须处理异步执行

在 CPU 上 `time.time()` 夹住一段前向就能计时。但在 GPU 上（**教学样例 + 经验法则**）：

- PyTorch 的 CUDA kernel 是异步提交的，Python 侧计时器记录的是“提交时间”而不是“执行时间”，不 `synchronize` 会得到严重偏小甚至为 0 的数。
- 正确做法：计时区间内调用 `torch.cuda.synchronize()`，或直接用 `torch.cuda.Event` 事件对（`record()` + `elapsed_time()`），后者开销更小。
- 单请求小模型的预填充可能只有几十毫秒，GPU 计时噪声占比不小：预热（跑 2–3 轮丢弃）、每档至少 3 次取中位数、记录最小值/最大值。

计时层次对照：

| 层次 | 计时对象 | 是否含分词 | 是否含采样 | 是否含网络 |
|---|---|---|---|---|
| 引擎前向级（今天用） | 模型 forward 耗时 | 否 | 取决于是否包含采样（今天排除，只算 logits） | 否 |
| 服务级（R7 压测） | 客户端发请求到收到响应 | 是（服务端 tokenize） | 是 | 是 |
| 客户端流式口径（Day 2 口径） | 首非空文本 / 末 token | 部分 | 是 | 是 |

今天用前向级计时，是为了把“预填充 vs 解码”干净地分开；明天之后回到服务级时，要记得把这张表的差异补回去（分词、采样、网络叠加在两阶段之上）。想理解服务级压测的完整口径，读：

> R7：vLLM 在线压测文档，"Request rate / concurrency / Quantiles / Output" 相关小节。https://docs.vllm.ai/en/latest/cli/bench/serve/
> 读的时候要找的答案：客户端测到的延迟里除了模型前向还包含什么？分位数结果是怎么统计的？这些数字和你今天的前向级数字为什么不可直接比较？

## 3. 先猜后算揭晓

（**理论估算**，不是测量结论，你的实测以第 5 节表格为准）

设小模型单 token 前向计算时间近似为 c（CPU/GPU 不同量级）：

- 预填充 TTFT（不含采样与调度）≈ N·c + 固定开销。N 从 128 → 1024（8 倍），若严格线性，TTFT 增加的部分 ≈ 7×(128·c)。按假设 128 输入 TTFT 300 ms（含固定开销 o），1024 输入约 o + 8×(300−o)。若 o≈50 ms，粗算约 1750 ms——**线性增长，量级是数倍**。
- 解码 TPOT：每步前向的计算部分不变，注意力读 cache 从 ~136 条涨到 ~1032 条（128+8 到 1024+8，含已生成 token）。对 0.5B 级模型、短输出，读 cache 的增量通常远小于权重读取和逐层固定开销，**TPOT 变化预期在个位数百分比到几十毫秒量级，而非翻倍**——但这正是你要用测量验证的部分，0.5B 模型层数浅、维度小，注意力占比较小模型里反而可能更低。

直觉校验点：如果你的实测 TPOT 随输入显著增长（比如翻倍），说明你的环境里访存或 cache 读取已经成了可见瓶颈——这本身就是有价值的观察，写进报告。

## 4. 40 分钟动手任务

固定生成上限 16，输入扫 128 / 512 / 1024（A/B/C 三个合成输入，模板渲染后核对实际 token 数，沿用系列固定条件）。分开计时预填充与每步解码，GPU 环境用 Event 计时并同步。

对照变量：**只有输入长度变**。模型、tokenizer、精度、生成上限、随机种子、温度（建议 greedy，temperature=0，排除采样随机性）全部固定。数据结构与 C 输入见系列背景，本地最小实验可直接用重复合成文本。

### 最小代码

```python
# day06_prefill_decode.py
# 用法: python day06_prefill_decode.py --model Qwen/Qwen2.5-0.5B-Instruct
import argparse, time, statistics, torch
from transformers import AutoModelForCausalLM, AutoTokenizer

ap = argparse.ArgumentParser()
ap.add_argument("--model", default="Qwen/Qwen2.5-0.5B-Instruct")
ap.add_argument("--device", default="cpu")  # cpu 或 cuda
args = ap.parse_args()

torch.manual_seed(42)
tok = AutoTokenizer.from_pretrained(args.model)
model = AutoModelForCausalLM.from_pretrained(
    args.model, torch_dtype=torch.float32 if args.device=="cpu" else torch.float16
).to(args.device).eval()

def make_prompt(n_target):
    word = "推理 引擎 调度 缓存 "          # 合成文本，教学样例
    p = ""
    while len(tok(p)["input_ids"]) < n_target - 8:
        p += word
    return p[-2000:]

USE_CUDA = args.device == "cuda"
class Clock:                                # GPU 计时：事件对 + 同步
    def __enter__(self):
        if USE_CUDA:
            self.s, self.e = torch.cuda.Event(True), torch.cuda.Event(True)
            torch.cuda.synchronize(); self.s.record()
        else:
            torch.cuda.synchronize() if USE_CUDA else None
            self.t0 = time.perf_counter()
        return self
    def __exit__(self, *a):
        if USE_CUDA:
            self.e.record(); torch.cuda.synchronize(); self.ms = self.s.elapsed_time(self.e)
        else:
            self.ms = (time.perf_counter() - self.t0) * 1000

@torch.no_grad()
def run_once(prompt, gen=16):
    ids = tok(prompt, return_tensors="pt").input_ids.to(args.device)
    n_in = ids.shape[1]
    with Clock() as c:                      # 预填充：一次大前向
        out = model(input_ids=ids, use_cache=True)
    prefill_ms = c.ms
    next_tok = torch.argmax(out.logits[:, -1, :], dim=-1, keepdim=True)
    step_ms, past = [], out.past_key_values
    for _ in range(gen - 1):                # 解码：每步 1 token + cache
        with Clock() as c:
            out = model(input_ids=next_tok, past_key_values=past, use_cache=True)
            next_tok = torch.argmax(out.logits[:, -1, :], dim=-1, keepdim=True)
            past = out.past_key_values
        step_ms.append(c.ms)
    return n_in, prefill_ms, step_ms

TARGETS = [128, 512, 1024]
for target in TARGETS:
    prompt = make_prompt(target)
    # 预热 2 轮，正式 3 轮取中位数
    for r in range(5):
        if r == 1: prompt = make_prompt(target)  # 重建避免 cache 干扰（教学简化）
        n_in, pf, steps = run_once(prompt)
        if r >= 2:
            print(f"in={n_in:5d} run={r} prefill={pf:8.1f}ms "
                  f"tpot_med={statistics.median(steps):6.2f}ms "
                  f"step_max={max(steps):6.2f}ms")
```

运行方式：`python day06_prefill_decode.py --model Qwen/Qwen2.5-0.5B-Instruct --device cuda`（无 GPU 用 `--device cpu`，Qwen2.5-0.5B 在 float32 CPU 上预填充 1024 token 约秒级，实验仍可在 40 分钟内完成）。

**预期观察（假设，非结果）**：预填充随输入长度近似线性上升（1024 档大约是 128 档的数倍）；TPOT 中位数随输入只有轻微上升；CPU 上固定开销占比更大，两阶段的差异会比 GPU 上更钝。**解码总时间（TPOT×步数）与预填充时间之比**是你的关键交付数字。

**失败排查**：

1. **`TypeError: forward() got an unexpected keyword 'past_key_values'`**：不同模型/transformers 版本参数名不同（`past_key_values` vs `cache_position`/`use_cache` 组合），升级 transformers 或查模型 forward 签名。
2. **GPU 计时出现 0.x ms 的荒谬小值**：忘了在 `Clock` 里 synchronize，或事件 `enable_timing=True` 没开（`torch.cuda.Event(True)`）。
3. **OOM**：CPU→GPU 时 dtype 忘改 float16，或 context 长度超限；确认 `model.config.max_position_embeddings` ≥ 输入+生成。
4. **输入长度对不上**：`make_prompt` 是粗略逼近，务必打印 `n_in` 并记录实际值，不要用目标值填表。

## 5. 无 GPU 替代路径

沿用今天的 CPU 脚本（`--device cpu`），同一模型、同一合成输入、同一计时逻辑，仅把 GPU Event 换成 `time.perf_counter`。CPU 上异步执行问题基本不存在，但注意：单线程 CPU 上解码每步开销中 Python/调度占比更高，两阶段比值与 GPU 结论可能定性一致、定量不同——报告中标注“CPU 实测，与 GPU 结论的外推关系待验证”。

## 6. 反例题

> 有人拿到数据后宣称：“我把输入砍到 1/4，整个请求延迟就砍到 1/4，因为延迟和输入长度成正比。”

找茬：设输入 1024、生成 16，你的预填充 2 s、解码 16 步 × 40 ms ≈ 0.64 s，端到端 ≈ 2.64 s。输入砍到 256：预填充约 0.5 s（若线性），解码≈0.64 s **几乎不变**（或仅因 cache 变短略降），端到端 ≈ 1.14 s——只降了约 57%，不是 75%。反例成立条件：**输出长度占端到端比例不可忽略时，延迟不与输入长度成正比**。进一步想：如果生成上限是 512 而非 16，这个比例关系会偏向哪边？（提示：解码总时长随输出长度线性累积，且与输入无关。）

## 7. 今日验收条件

- 两条曲线：横轴输入长度（128/512/1024，标实际 token 数），纵轴分别为预填充时间和 TPOT 中位数，各含 3 轮散点与中位数线，标注环境（模型修订号、设备、精度、版本、种子）。
- 明确声明测量边界：本次数字**不含**分词（tokenize 在计时区间外）、**不含**采样（只到 logits/argmax，argmax 在解码计时内需注明）、**不含**网络与 HTTP。
- 每个 target 记录实际输入 token 数与实际生成 token 数（输出上限 16，若因 EOS 提前停止记录实际值）。
- 环境元信息完整，数据表可由他人复跑。

## 8. 待填数据表

| 档位 | 实际输入 token | 预填充 ms（3 轮） | 预填充中位数 | TPOT 中位数 ms | 相邻 token 间隔 P95/最大 ms | 实际生成 token | 环境 |
|---|---|---|---|---|---|---|---|
| 128 | 待填 | 待填 / 待填 / 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| 512 | 待填 | 待填 / 待填 / 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |
| 1024 | 待填 | 待填 / 待填 / 待填 | 待填 | 待填 | 待填 | 待填 | 待填 |

（本轮无任何真实测量数字，全部待填；本文中的 300 ms / 40 ms 等数字均为第 0 节假设性估算，不得写入数据表。）

## 9. 明天的问题

Day 7：把今天的单请求放到并发下——**两个请求同时到达，引擎是排队、还是逐字交错输出？TTFT 和 TPOT 在并发下各自怎么变？**这将是区分“请求级问题”和“引擎调度问题”的第一步，也是月底回答小懂停顿问题的关键证据链起点。

---

## ✅ 今日验收

交两条曲线。指出测量是否包含分词、采样和网络。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
