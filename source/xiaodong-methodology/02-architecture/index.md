---
title: "第二章 — 整体架构"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第一章 — 六大设计哲学](/xiaodong-methodology/01-philosophy/) · 下一章：[第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/)

# 第二章 — 整体架构

> 把第一章的六条哲学落到代码里之后，小懂的目录长什么样？请求是怎么进来的？进程是怎么起来的？

![组合根、Runtime 与业务模块](/xiaodong-methodology/figures/02-architecture.svg)


---

## 目录布局：四层 + 插件 + 组合根

```
app/
├── kernel/        Agent 内核（业务无关）
│   ├── agent/         Orchestrator / Planner / Executor / SkillRouter / OutputProtocol
│   ├── api/           内核暴露给业务的 API
│   ├── cache/         缓存骨架（keys / redis / inproc / singleflight）；W2B-1/W2B-2 已下线
│   ├── context/       上下文构建 / 历史 / 压缩 / token 计数
│   ├── forum/         多 Agent 跨 Agent 讨论与投票
│   ├── llm/           Provider 路由 / pricing / fallback / usage
│   ├── observability/ OTel / trace / metrics 抽象
│   ├── plugin_adapter/ Plugin 注册 + MCPClientManager + 断路器
│   ├── runtime/       Runtime 单例 / UserContextStore / UserGroup
│   ├── schema/        通用 schema
│   ├── security/      policy_engine / PII / idempotency / audit
│   └── state/         Agent 内部状态
├── modules/       业务与支撑目录（2026-10-12 共 40 个）
│   ├── schedule/
│   ├── scheduled_task/
│   ├── note/
│   ├── meeting/
│   ├── outfit/
│   ├── health_consulting/
│   ├── news/
│   ├── conversation_message/
│   ├── proactive_service_exec/
│   ├── proactive_service_im_event/
│   ├── rocketmq_usage_habit/
│   ├── casual_chat/
│   ├── floating_ball/
│   └── ...（每个模块结构相同：nodes / prompts / handler / service / plugin）
├── shared/        跨模块工具（time_service / embedding / di / json_repair）
├── infra/         基础设施（DB / Redis / OTel / Langfuse / RocketMQ / Nacos / 日志）
├── plugins/       可插拔扩展（memoryos 单引擎 / notification_channel）
└── composition.py 组合根（唯一知道所有 modules 的地方）
main.py            FastAPI 入口 + lifespan
```

这四层的依赖方向是**严格单向**的：

```
modules ──► kernel ──► infra
modules ──► shared ──► infra
plugins ──► kernel
composition.py ──► modules（唯一例外）
```

依赖方向的目标是单向的：`kernel` 不 `import app.modules.*`，`shared` 不 `import app.kernel.*`。组合根是唯一被允许认识全部模块的位置。这条约束**没有**做到零破坏：2026-10-12 非测试代码里 kernel 反向 import modules 仍有 60 行，见第一章哲学一的落地度说明。新代码继续按单向依赖写；不要把「目标」读成「已经干净」。

## 业务模块的统一结构

每一个 `app/modules/<name>/` 都遵循同一套目录约定：

```
<name>/
├── nodes/      LangGraph 节点
├── prompts/    提示词模板
├── handler.py  FastAPI 路由（在 main.py 显式 include_router）
├── service.py  业务逻辑
├── plugin.py   向 CapabilityRegistry 注册能力
└── utils.py    模块工具函数
```

新增一个业务能力只需要三步（详见 [第十七章](/xiaodong-methodology/17-plugins/)）：
1. 在 `app/modules/<new>/` 创建上面的目录结构
2. 在 `composition.py` 的 `_CAPABILITY_META` 加一条元数据
3. 在 `main.py` 注册路由

**Planner 路由只读 `_CAPABILITY_META`，元数据缺失等同于能力不存在。** 这是上一章「能力清单不入 prompt」哲学的最直接落点。

## 组合根：composition.py

`app/composition.py` 是整个项目里**唯一**知道所有业务模块的文件，扮演 dependency injection 的「组合根」（composition root）。它做三件事：

1. **声明能力元数据**（`_CAPABILITY_META`）—— description / tags / actions / `disambiguation_hints` / priority。2026-10-12 有 11 个键：`schedule`、`general`、`outfit`、`open_page`、`user_feedback`、`page_perception`、`message_notification`、`conversation_recall`、`product_guide`、`time`、`im_chat`。`page_perception` 只有元数据，启动时没有同名 plugin
2. **显式登记 plugin** —— 不是扫目录。日程 / 闲聊 / 穿搭走 LangGraph Subagent；检索、知识库、时间、消息代发等走 Plugin。没有元数据的 plugin 走兼容注册，Planner 能力清单里看不到它们
3. **跨模块依赖装配** —— `MCPClientManager`、memoryos 引擎、SkillHub、关怀事件服务通过构造参数注入。cognitive 的 `MemoryManager` 已不在这条链上

> **为什么不用更"魔法"的自动发现？**
>
> 我们试过用 `pkgutil.walk_packages` 自动扫 modules 目录，每个 plugin.py 自注册。问题在于：
> - 新人很难知道一个能力是从哪里被加进去的
> - 测试时无法选择性禁用某些能力
> - 启动顺序变得不可预测
>
> 一个集中、可读、不带魔法的 composition.py 比一个分散的、隐式注册的元数据系统好维护得多 —— 这是经过权衡之后的主动选择。

## Runtime：进程内的 Agent 单例

`app/kernel/runtime/bootstrap.py` 暴露了 `get_or_create_runtime(injector)`：

```python
runtime = await get_or_create_runtime(injector)
```

它是整个 Agent 系统的入口单例，承载：
- `runtime.shared.registry` — CapabilityRegistry
- `runtime.user_context_store` — per-user 上下文容器
- `runtime.user_group` — 多用户隔离
- `runtime.handle_message(...)` — Agent Loop 入口

请求处理时，路由通过 `request.app.state.runtime` 拿到这个单例，再调 `handle_message`。这样设计的好处是：
- 同一个进程里只有一个 Runtime
- Worker（RocketMQ、定时任务、ProactiveExec）和 HTTP 请求共享同一个 Agent 入口
- 单测可以 mock 整个 Runtime 而不污染业务层

## 应用生命周期：lifespan

整个进程的启动顺序被严格控制在 `main.py` 的 `lifespan` async context manager 里，自上而下依次为：

观测层失败不阻断 Pod ready（best-effort）。2026-10-12 的启动顺序是：

```
1. OTel / SQLAlchemy / Requests / Redis instrument / Langfuse   任一失败只 warning
2. 合规 HTTP client 预创建
3. DailyOverviewPrewarmScheduler.start     当日概览预热
4. TagWeightScheduler                      只创建，不 start
5. start_scheduled_tasks_worker            用户定时任务
6. 主动服务三条 Worker                     仅当 PROACTIVE_SERVICE_ENABLED=true
   （IM Event、Usage Habit 在 runtime 之前；proactive_exec 在 runtime 之后）
   该 flag 代码默认 false，生产是否打开以 Nacos / 环境变量为准
7. bootstrap_mcp + setup_mcp_watcher
   ── get_or_create_runtime，挂到 app.state.runtime
   记忆只注入 memoryos，不再注入 cognitive
8. 用户画像 Worker + 日刷新                 FAST_ENV 为 dev/fat/prod 才启
9. 小懂关怀 Host + 每日晚间回顾定时器
10. 媒体异步生成 Worker
11. 小懂口袋 Host / 加工 Worker
12. notify_channel("dingtalk", ...)         启动成功通知，只在 lifespan 里发一次
13. schedule_bootstrap()                    知识库空时延迟向量化
14. 资源水位采样
─── yield ───
反向停机：画像 / 晚间回顾 / 口袋 / 主动服务 / 媒体 / MCP watcher / Langfuse / OTel
```

`ConversationSummaryScheduler` 与 `NewsCrawlerScheduler` 已不在这条链上，类也不在代码里。摘要调度另有 `SUMMARY_SCHEDULER_ENABLED`，默认 `false`。

几个被踩过的坑：

- **proactive_exec 必须在 Runtime 创建之后**。它会调用 `runtime.handle_message`。三条主动服务 Worker 共用 `PROACTIVE_SERVICE_ENABLED`，lifespan 期间不要热改这个 flag 再指望对称停机。
- **notify_channel 不能放在模块顶层**。`python main.py` 会把 main import 两次，模块顶层调用会发两次钉钉。
- **TagWeightScheduler 创建和 start 拆开**。实例化了，但 lifespan 不调用 `start()`。
- **MCPClientManager 在 composition 阶段已注入**。lifespan 的 MCP bootstrap 只做工具发现和热更新，不要再写 `attach_memory_manager`。

## 一次请求的物理流向

把上面的层 / 模块 / Runtime / lifespan 串起来，一次普通的对话请求大概是这么走的：

```
[Web 前端]
  │  POST /v2/conversation/...
  ▼
[FastAPI Router (modules/conversation_message/handler.py)]
  │  从 request.app.state.runtime 拿到 Runtime
  ▼
[Runtime.handle_message]
  │
  ├──► OrchestratorAgent
  │       │
  │       ├──► PlannerAgent
  │       │       │  记忆先于规划注入（有超时预算）
  │       │       │  _recognize_intent：肌肉记忆默认关 → 四路赛跑 → 必要时 slow
  │       │       │  Registry.list_for_planner() → Plan
  │       │       ▼
  │       │     execution_contract 校验
  │       │
  │       └──► Executor
  │               │  SkillRouter.resolve_capability(intent)
  │               │  ├─ exact match
  │               │  ├─ intent_parse
  │               │  └─ fallback（无 tag_match；缺 general 不取首个能力）
  │               ▼
  │             Plugin.invoke(...) → 业务 service / MCP 工具 / LLM
  │
  ├──► OutputProtocol      （组装最终输出结构）
  │
  └──► SSE Sink（进程内 Forum → asyncio.Queue → SSE handler）→ 前端流式接收
```

异步触发链路（RocketMQ / 定时任务 / 主动服务）的入口不同，但**进 Runtime 之后的路径完全一样** —— 这是「内核与业务分离 + 状态外置」共同实现的：内核不关心调用方是谁，只关心传进来的 message 和 user_context。

## 这一章想留下的一句话

> **小懂的架构不是「LangGraph + FastAPI + 一堆模块」，而是「一个组合根 + 一个 Runtime + 一组遵循统一约定的业务模块」**。前者是技术栈，后者才是工程范式。

接下来我们进入「二、核心机制」，从 [第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/) 开始看 Runtime 内部到底是怎么跑的。

---

[目录](/xiaodong-methodology/) · 上一章：[第一章 — 六大设计哲学](/xiaodong-methodology/01-philosophy/) · 下一章：[第三章 — Agent Loop](/xiaodong-methodology/03-agent-loop/)
