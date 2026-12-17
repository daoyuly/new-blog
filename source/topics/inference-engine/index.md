---
title: 推理引擎学习日报
layout: topic
date: 2026-12-17
comments: false
noDate: true
topic_tag: 推理引擎学习日报
---

<p class="biz-lead">28 天从一次 forward 到一组 Agent 请求。四个阶段：单请求为什么有两个性能阶段 → 让多个请求共用有限资源 → 用 vLLM 源码检验自己的设计 → 为 Agent 业务选择配置。每周交付一个可复现的小项目：最小生成器、调度与块管理模拟器、真实引擎与模拟器差异表、Inference Benchmark V2。贯穿全月的问题：前台流式回答突然停顿，该先改 Agent 请求、调整引擎调度，还是增加算力？每篇都含先猜后算的题、40 分钟最小实验、待填数据表与验收条件——没有运行记录就留空，不编造结果。</p>
