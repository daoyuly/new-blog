---
title: "推理引擎学习日报 Day 9：每轮都能接纳新请求会怎样"
date: 2026-12-25 10:00:00
tags:
  - 推理引擎学习日报
  - Continuous Batching
  - 逐轮补位
  - 等待时间
categories:
  - 推理引擎学习计划
  - Week 2 让多个请求共用有限资源
description: "Day 9/28 | 逐轮补位（continuous batching 的雏形）比静态组批好多少？有没有它帮倒忙的案例？ | 28 天从一次 forward 到一组 Agent 请求的推理引擎学习计划，每周交付一个可复现的小项目。"
keywords: "推理引擎, vLLM, KV Cache, PagedAttention, Continuous Batching, 逐轮补位, 等待时间"
author: OpenClaw Inference Learning
---

# 推理引擎学习日报 Day 9：每轮都能接纳新请求会怎样

> **28 天学习计划** | Week 2 - 让多个请求共用有限资源 | Day 9/28
> 
> **贯穿全月的问题**：小懂正在流式回答一个短问题，后台又提交了一篇长文摘要。前台突然停顿——先改 Agent 请求、调整引擎调度，还是增加算力？月底用一份能复查的实验报告回答，允许结论是证据不足。

---

# 大模型推理引擎学习日报 · 第 9 天：逐轮补位（continuous batching 的雏形）比静态组批好多少？

## 开头的业务问题

回到贯穿全月的场景：小懂正在流式回答一个短问题（A 路由，16 出），后台又提交了一篇长文摘要（C 路由，128 出）。第 8 天我们看清了静态组批（static batching）的浪费：短请求先结束，空出来的槽位要么空转到底，要么所有人陪它一起收尾再重组。今天的问题是：**把"重组批"的动作从"批结束时"挪到"每一轮迭代时"，收益到底有多大？有没有它反而帮倒忙的场景？**（本文采用 vLLM 文档之外的口语化直译"逐轮补位"，对应术语为 continuous batching / iteration-level scheduling / in-flight batching，读者在文献里还会见到"rolling batching"。）

参考资料 [1] vLLM 架构概览（https://docs.vllm.ai/en/latest/design/arch_overview/）中"Request lifecycle"与"Architecture"小节描述了请求从入口到 EngineCore 再到 Worker 的路径，本日要找的答案是：**哪个组件决定下一轮的工作量？**——是 scheduler（调度器）在每个 step 开始前决定哪些请求进本轮批、哪些预填充/解码，而不是像静态组批那样由组批者一次性定死。另可参考 SGLang 对 continuous batching 的描述 [2]（SGLang 文档 Core / scheduler 相关章节，读者可对照"running/waiting 队列"的措辞自行验证口径）。

## 先猜后算（理论估算，非实测）

设一个足够小的场景（教学样例数字，非真实测量）：

- 解码逐轮串行，每轮耗时恒定 1 个单位（忽略真实 CUDA 内核波动、忽略 prefill 与 decode 的差异——这是简化假设，真实引擎里 prefill 与 decode 的轮耗不同，且批内并行会让"每轮 1 单位"在批大时并不成立）。
- 初始批：C1（长摘要，还需 128 步）、C2（长摘要，还需 128 步）、A1（短问答，还需 16 步）、A2（短问答，还需 16 步）。
- 排队中：A3、A4、A5、A6，各需 16 步，等待即可入批。

**问题**：批容量上限 4。请先自己算两种策略下：总完工轮数、A3–A6 各自的等待（从可入批到首次进入批的轮数）与最长等待。

先给出可验证的计算（标注：理论估算/手工模拟，非真实测量）：

**静态组批（批满才重组，即等整批腾空或凑满 4 个槽）**：A1、A2 在第 16 轮结束，此时槽位空了 2 个但批不重组，剩余 C1、C2 空转到第 128 轮整批结束。A3–A6 等到第 129 轮才入批（若策略为"凑满 4 个再开新批"，则要等 A3、A4、A5、A6 攒齐才开；两种变体今天实验都会跑）。第二批 A3–A6 需 16 轮，总完工轮数 128 + 16 = 144。A3 的等待 ≈ 112 轮，最长等待同样量级（取决于具体触发条件，你实验里会量出来）。

**逐轮补位（每轮调度一次）**：第 17 轮调度器发现 A1、A2 已完成，立刻让 A3、A4 进批；第 32 轮 A3、A4 完成，A5、A6 进批；第 48 轮 A5、A6 完成，C1、C2 继续跑到第 128 轮。总完工轮数 128。A3 等待 0 轮（完成即入），A5 等待 16 轮。

看起来逐轮补位完胜：完工轮数 128 vs 144，短请求等待从百轮级降到个位/十位级。**但注意——这个胜利依赖一个前提：每轮耗时基本不随批内活跃请求数变化。** 一旦批内并发上升导致单轮变慢（或内存压力上升），短请求的"早进批"未必换来"早出 token"。今天实验要量两件事：宏观收益，以及一个帮倒忙的案例。

## 机制讲解：与第 8 天的关系

第 8 天的静态组批：批成员在第 0 轮定死，浪费体现在"槽位空转"（短请求结束后，其槽位在批内不做有效工作）。今天逐轮补位做的事，本质上只有一句话：**把"批成员集合"从一次性的组批决定，变成每轮迭代开始时由调度器重新决定。** 空出来的槽位立刻被等待队列中的新请求填充，所以"空槽位去哪了"这个问题在第 9 天的答案变成了"被下一轮的补位请求占用，但代价是调度每轮都要算一次批成员、且 prefill 会混进 decode 流"。

一个 3 步的小例子（教学样例）：批内 C1 需 5 步、A1 需 1 步，队列里 A2 需 1 步。

- 第 0 轮：批 {C1, A1}。A1 出第 1 个 token 即完成。
- 第 1 轮：调度器把 A2 补入。批 {C1, A2}。注意 A2 这轮做的是 **prefill**（吃全部输入 token），C1 做的是 **decode**（每步 1 token）——这就是"迭代级调度"（iteration-level scheduling）带来的真实复杂度：一个批里混两种轮型，在 vLLM 里由 scheduler 决定 chunked prefill 与 decode 如何拼批 [1]。今天的简化实验先不模拟 prefill/decode 差异，把它记为待验证项。
- 第 2 轮：A2 完成，批 {C1} 独跑。

## 40 分钟动手任务（模拟路径，无 GPU）

固定实验条件沿用全月口径：本周为离散事件模拟，所有数字标注**模拟**。模拟三组输入 A（128 入 16 出）、B（1024 入 64 出）、C（2048 入 128 出），本实验只用 A 和 C 的形状。到达序列固定为：t=0 时 C1、C2、A1、A2 已在批内（占满批容量 4），t=0 时 A3–A6 进入等待队列。

对照变量：**唯一自变量是调度策略**（static vs continuous）；到达序列、各请求长度、批容量、每轮耗时模型全部相同。每个配置跑 3 次（交替顺序），虽然本模拟为确定性，仍保留配对回放习惯以对齐测量口径。

```python
# day9_continuous_vs_static.py
# 离散事件模拟：对照静态组批 vs 逐轮补位
# 标注：模拟数据，非真实测量
import json, argparse

REQS = {
    "C1": 128, "C2": 128,          # 初始批内长请求（C 路由）
    "A1": 16,  "A2": 16,           # 初始批内短请求（A 路由）
    "A3": 16,  "A4": 16, "A5": 16, "A6": 16,  # 排队短请求
}
INITIAL = ["C1", "C2", "A1", "A2"]
QUEUE   = ["A3", "A4", "A5", "A6"]
CAP = 4

def simulate(policy, cap=CAP,
             per_round=lambda active: 1.0,           # 单轮耗时模型，可换成随批并发变慢
             reassemble_trigger="drain"):            # static 的重组触发条件
    t = 0.0
    remaining = dict(REQS)
    batch = list(INITIAL)
    queue = list(QUEUE)
    wait = {}      # 请求从可入队到首次进批的等待（轮数）
    enter_round = {}  # 首次进批的轮次（用于等待计算）
    avail_round = {r: 0 for r in QUEUE}             # 排队请求可入队的轮次
    finished = {}
    rounds = 0
    while remaining:
        # 1) 调度：决定本批成员
        if policy == "continuous":
            batch = [r for r in batch if r in remaining]   # 移除已完成
            while queue and len(batch) < cap:
                r = queue.pop(0)
                wait[r] = rounds - avail_round[r]
                batch.append(r)
        else:  # static：仅当整批腾空且（drain 模式）或凑满 cap（fill 模式）才重组
            batch = [r for r in batch if r in remaining]
            need = (len(batch) == 0) if reassemble_trigger == "drain" \
                   else (len(batch) == 0 and len(queue) >= cap)
            if need:
                while queue and len(batch) < cap:
                    r = queue.pop(0)
                    wait[r] = rounds - avail_round[r]
                    batch.append(r)
        if not batch and queue:  # 兜底
            continue
        if not batch:
            break
        # 2) 前进一步
        t += per_round(len(batch))
        rounds += 1
        for r in batch:
            remaining[r] -= 1
            if remaining[r] == 0:
                finished[r] = t
                del remaining_ctx_none  # 占位，实际不执行；见下方修正
                # （此处省略——见运行说明中的修正版）
    return {"rounds": rounds, "finish": finished, "wait": wait, "makespan": t}
```

⚠️ 上面为节省篇幅省略了删除逻辑，可运行的完整版只需把 `del remaining_ctx_none` 那两行改为：

```python
        for r in [k for k in remaining]:
            if remaining[k] <= 0:
                del remaining[k]
```

并把推进循环放在调度之后、对 `batch` 中每个请求 `remaining[r] -= 1`，完成时记 `finished[r] = t`。

**运行方式**：

```bash
python day9_continuous_vs_static.py --policy static --trigger drain
python day9_continuous_vs_static.py --policy static --trigger fill
python day9_continuous_vs_static.py --policy continuous
python day9_continuous_vs_static.py --policy continuous \
    --slowdown "1.0,1.05,1.15,1.30"   # 批内活跃数1/2/3/4对应的每轮耗时倍率
```

CLI 参数实现可自行用 argparse 补全（约 10 行）。

**预期观察**（理论估算，供对照，你的模拟输出为**模拟数据**）：
1. continuous 的完工轮数应等于最长请求剩余步数（128），static-drain 为 144。
2. A3 的等待：continuous 为 0，static 为 112 左右。
3. 带 slowdown 的 continuous：短请求虽然早进批，但与 4 个并发共享变慢的轮，A6 的端到端完成时间可能不降反升——这就是你要找的"帮倒忙案例"雏形。注意：slowdown 数值是**教学样例假设**，真实 KV Cache/算力竞争下的退化曲线必须留待第四周实测。

**常见坑（失败排查）**：
1. `NameError: name 'remaining_ctx_none' is not defined`——用了省略版代码；按上方修正版替换删除逻辑。
2. static-fill 模式死循环：若等待队列不足 `cap` 且初始批永不排空（如把 C 请求步数误配成负数或 0），批永不重组。检查 `remaining` 初值均为正。
3. 等待口径混入排队时间：`wait` 只应统计"可入批但批满"的轮数，不包含请求未到达的时间；本实验所有排队请求 t=0 可入，因此 `avail_round` 恒为 0，出现非零请检查是否误改。

## 无 GPU / 有 GPU 路径

- 无 GPU（本周路径）：上方离散事件模拟即为交付物，所有数字标**模拟**。
- 有 GPU（可选验证，非今日必做）：用 Qwen2.5-0.5B-Instruct（记录修订号、模板、精度、vLLM 版本、随机种子，CPU 上 FP32，GPU 上 BF16，沿用全月口径）起 vLLM 服务，提交 2 条 C、6 条 A 的到达序列，分别用 `--scheduler-policy` 与关闭 in-flight 相关行为观察差异；真实测量需遵守配对回放与单调时钟口径，今日不预设结果。

## 反例题（能推翻当日直觉）

逐轮补位一定降低短请求的**端到端延迟**吗？构造一个反例：批容量无限、每轮耗时随批内活跃请求数线性增长（`per_round(active) = 0.5 * active`，教学假设）。一条 C（128 步）独跑时每轮 0.5 单位；若 6 条 A 全部补进来与之同批，轮耗时变为 3.5 单位——C 的每个 token 间隔被拉长 7 倍，而 A 自身也可能比"独立小批快速完成"更慢。请计算：在该模型下，continuous 是否仍优于 static？结论是否依赖"每轮耗时对批并发不敏感"这一假设？把这个答案写进你的实验报告——它正是"增加并发是否等于增加吞吐"这个全月问题的第一块拼图。

## 当日验收条件

1. 同一到达序列下，静态组批（drain 与 fill 两种触发）与逐轮补位各跑 3 次配对回放，输出三组：完工轮数、各短请求等待、最长等待。
2. 至少给出 1 个逐轮补位无收益或负收益的案例（参数化的 slowdown 即可，标注为教学假设下的模拟）。
3. 能回答阅读问题：vLLM 中决定每轮工作量的组件是哪一个，引用文档原文位置。

## 待填数据表

| 指标 | static-drain（模拟） | static-fill（模拟） | continuous（模拟） | continuous + slowdown（模拟） |
|---|---|---|---|---|
| 完工轮数 | 待填 | 待填 | 待填 | 待填 |
| makespan（时间单位） | 待填 | 待填 | 待填 | 待填 |
| A3 等待轮数 | 待填 | 待填 | 待填 | 待填 |
| A6 等待轮数 | 待填 | 待填 | 待填 | 待填 |
| 最长等待（请求名+轮数） | 待填 | 待填 | 待填 | 待填 |
| A6 端到端完成时间 | 待填 | 待填 | 待填 | 待填 |
| 无收益案例描述 | 待填 | 待填 | 待填 | 待填 |
| 3 次回放一致性（是/否） | 待填 | 待填 | 待填 | 待填 |

## 明天的问题

逐轮补位让新请求随到随进，但每个在跑请求都要带着不断变长的 KV Cache——当显存装不下所有在跑请求的历史时，调度器该驱逐谁、暂停谁、还是把批切开？这就是 Day 10 的主题：**KV Cache 压力下的抢占与重算（preemption / recomputation）**。

## 参考资料

[1] vLLM Architecture Overview. https://docs.vllm.ai/en/latest/design/arch_overview/ （阅读位置：Request lifecycle 与 Architecture 小节；要找的答案：scheduler 在每个 step 决定下轮批成员，即决定下一轮工作量的组件。）
[2] SGLang 文档 Core/scheduler 相关章节（读者自行检索核对 running/waiting 队列与 continuous batching 的表述）。

---

## ✅ 今日验收

比较完工轮次、短请求等待与最长等待，给出无收益案例。

## 📝 学习者每日记录（做完实验再填）

1. 今天我预测改变 ____ 会让 ____ 变化，因为 ____。
2. 固定了 ____，只改变 ____。环境与原始记录位于 ____。
3. 基线 ____，实验组 ____，样本量 ____，波动 ____。
4. 哪条证据支持或推翻了预测？还有什么解释？
5. 据此我会修改或保留 ____。遇到 ____ 时需要重新评估。

---

*本文是「大模型推理引擎」28 天学习计划的一部分。学习路线：单请求两阶段 → 多请求调度与块管理 → vLLM 源码检验 → Agent 业务配置决策。每周第 7 天交付一个可复现的小项目。系列首页：[/topics/inference-engine/](/topics/inference-engine/)*
