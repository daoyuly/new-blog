---
title: "第二十一章 — 长期记忆（memoryos）"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/) · 下一章：[第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/)

# 第二十一章 — 长期记忆（memoryos）

> 文件名仍是 `21-认知记忆引擎.md`，避免把全书链接打断。正文讲的是 2026-10-12 还在跑的长期记忆。cognitive / EverMemOS 适配已于 2026-07-17 下线，源码不在 `app/plugins/memory/cognitive/`（目录若还在，也是空壳）。归档说明见 `wiki/architecture/memoryos-v2-cognitive-完全下线方案.md`。

![memoryos 失败时变成空召回](/xiaodong-methodology/figures/21-memory.svg)


跨会话的「越用越懂你」现在只有一个引擎：外部 memoryos 服务，本仓库只保留客户端和门面。

---

## 和第五章的边界

第五章的 `app/kernel/context/` 回答「这一轮 prompt 里放什么」：历史、压缩、预算、改写、前缀稳定。窗口关了，这些层可以丢。

本章回答「几周前那句偏好还在不在」。读和写都走 `app/plugins/memory/`：

```
Orchestrator 先等记忆（MEMORY_CONTEXT_BOUND_MS，默认 1500ms）
    → recalled_memories / recalled_buckets / preferences 进入 plan_context
    → 超时或失败：规划照常走，只是没有长期记忆
写入：MemoryEngine.write → POST /v1/ingest
召回：MemoryEngine.recall → POST /v1/recall
```

没有 `MemoryManager.emit()`，没有 `rules.yaml`，也没有 `_fuse_to_memory()`。历史压缩不再顺手写进认知记忆。

---

## 契约刻意做薄

`facade.py` 的 `MemoryEngine` 只有 `write`、`recall`、`health`。注释写明：**不为第二个引擎预留接口**。真要再加一个，再改契约。

`engine_factory.py` 按 `MEMORYOS_ENABLED`（默认 `true`）构造。缺 `MEMORYOS_HOST` 就打 warning，引擎为 `None`。读侧用 `is not None` 判断，不把「未配置」当成「空记忆」。进程内通过 `set_current_memoryos_engine()` 发一个 singleton，给定时概览这类没有 DI 的调用方用。

`write` 的回执 `accepted` 只表示远端**受理了异步写入**，不是已经持久化。失败静默，不挡用户这句话。`recall` 失败返回 `gave_up=True` 和空 `context_text`，不把异常抛进对话。

memoryos 协议是 v3：写入 `POST /v1/ingest`，召回 `POST /v1/recall`。删除、批量、按 memory_type 分类写入不在本仓库契约里。

---

## 召回之后还要选

服务端返回的命中不是直接进 prompt 的文本。`recall_select.py` 在应用侧再做一轮：

- 拒掉失败话术、系统提示、注入片段
- 按本轮任务打分，而不是按「和 query 向量更像」
- 默认留下 `top_k=3`（`MEMORY_RECALL_SELECT_MODE` 默认 `on`）

层级沿用服务端：`0` 短期、`1` 长期、`2` 偏好、`3` 主题。问「我是谁」时，`IDENTITY_MEMORY_PARTITION`（默认 `on`）丢掉近因召回，只留已提交画像，避免把刚聊过的论文或日程编成身份。

`MemoryosEngine` 对 DNS / 连接类错误做熔断（阈值 3，恢复 30 秒）。超时和 5xx 不熔断：那更像瞬时负载，不该把记忆整段切断。熔断状态必须挂在进程级单例上；每个请求新造一个 engine，熔断会计数归零。

---

## 空转是怎么被写进门控的

cognitive 在生产 shadow 里跑过约三个月：写入看起来成功，下游 `context_keys` 却是空的，召回被用到的比率很低，没有告警。人工去 grep 才发现。这件事留下的工程结论不在记忆代码里，而在第十六章的门控三：影子系统必须有比率指标、下线阈值和 Sunset Date。memoryos 若再静默死亡，应该先被 `used_by_downstream` 一类比率看见，而不是等下一次有人改到附近文件。

主动服务执行仍不应把系统代发的话写进用户长期记忆。写的是用户说过的事实和偏好，不是助手自己发起的任务。

---

## 改之前先看的三件事

1. 入口只有门面的 `write` / `recall`。不要在业务模块里直接打 memoryos HTTP。
2. 引擎为 `None` 或 `gave_up` 时，主链路必须还能答。记忆是增强，不是前置条件。
3. `accepted` 不是落库成功。需要「已经记住」的产品承诺时，不要把受理回执说成事实。

---

## 这一章想留下的一句话

> **长期记忆是一个会失败的外部服务，加上一层「这轮用不用得上」的选取。** 契约保持两个方法；失败变成空召回；选取按任务而不是按相似度。上一版用事件、命令和 YAML 把「什么值得记住」做进进程内，耦合最高，也最容易在没人看的时候空转。

接下来请翻到 [第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/)。

---

[目录](/xiaodong-methodology/) · 上一章：[第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/) · 下一章：[第二十二章 — 调度器矩阵](/xiaodong-methodology/22-schedulers/)
