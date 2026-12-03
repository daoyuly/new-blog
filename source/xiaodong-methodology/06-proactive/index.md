---
title: "第六章 — 主动服务循环"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/) · 下一章：[第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/)

# 第六章 — 主动服务循环

> 序章那句产品使命「越用越懂你，主动为你服务」里的"主动"，不是一句口号 —— 它是一条由六个阶段串起来的闭环：信息感知 → 分析洞察 → 制定服务任务 → 执行任务 → 用户反馈 → 改进服务。任何一段断掉，"主动"都会立刻变成"骚扰"。

> **2026-10-12**：三条执行 Worker（IM Event、Usage Habit、proactive exec）受 `PROACTIVE_SERVICE_ENABLED` 门控，代码默认 `false`。下面的循环是开关打开时的设计；默认档位下 lifespan 会跳过它们。洞察用的长期记忆是 memoryos 和用户画像，不是已下线的认知记忆引擎。产指令的机会层在独立的 proactive-service，本服务消费指令并执行。

![主动循环在默认开关下停在执行之前](/xiaodong-methodology/figures/06-proactive.svg)

---

## 为什么主动需要一条独立的循环

被动 Agent 的工作模型很简单：用户发一句话，系统回一句话，结束。第三章讲的 Agent Loop 就承担了这整段。

主动 Agent 要做的事多了一档：**在用户没说话的时候，自行判断是否该开口**。这一档不是"被动 Loop 的扩展"，而是一条**独立的、长程的循环**。它最终产生的"主动指令"会反过来进入同一个 Agent Loop（第三章末尾的设计取舍：异步触发统一收口到 `runtime.handle_message`），但**前置的判定环节**是被动 Loop 完全不需要的。

小懂把这条循环切成六个阶段。每一段都有明确的代码落点，可以单独观测、单独熔断、单独迭代：

```
┌──────────────────┐
│ 1. 信息感知      │ ← RocketMQ / 调度器 / 悬浮球 / 用户行为
└──────┬───────────┘
       ▼
┌──────────────────┐
│ 2. 分析洞察      │ ← 认知记忆 / 使用习惯分析 / intent 预测
└──────┬───────────┘
       ▼
┌──────────────────┐
│ 3. 制定服务任务  │ ← proactive_service_exec/service.py
└──────┬───────────┘
       ▼
┌──────────────────┐
│ 4. 执行任务      │ ← worker → runtime.handle_message → Agent Loop
└──────┬───────────┘
       ▼
┌──────────────────┐
│ 5. 用户反馈      │ ← feedback_strategy / reply_classifier / silent FAILED
└──────┬───────────┘
       ▼
┌──────────────────┐
│ 6. 改进服务      │ ← correction_memory / bandit_routing
└──────┬───────────┘
       └─── 回到 1. 信息感知，下一轮
```

下面按段落顺序拆开。

---

## 阶段 1：信息感知 —— 多通道并列采集

主动循环的入口不止一个。小懂同时在四个独立通道上做信息采集：

- **RocketMQ IM 事件**（`app/modules/proactive_service_im_event/consumer.py`）：用户在 IM 系统里发生的转发、回复、群消息等业务事件
- **RocketMQ 使用习惯**（`app/modules/rocketmq_usage_habit/consumer.py`，俗称 Active Touch）：用户与小懂的交互频次、时段、偏好等行为信号
- **调度器**（第二十二章）：到点触发、跨日重置、新闻/标签权重等周期性时序信号
- **悬浮球感知**（`floating_ball`）：用户在 Web 页面上的 DOM 上下文与停留时长

这四条通道**互不依赖**：任一条挂掉都不影响其他三条继续工作。它们最终汇聚到同一个 Runtime 入口（呼应第二章「内核与业务分离」—— 内核不关心信号是谁送来的），但分析与判定阶段会区别处理。

> **设计取舍**：曾经讨论过把多通道合并成一个 unified event stream，最终放弃。因为不同通道的延迟预算、可靠性需求、PII 等级、数据保留期都不同 —— 统一抽象的代价高于收益。第二十章对每条通道的消费链路有进一步展开。

---

## 阶段 2：分析洞察 —— 把信号翻成"用户当前可能需要什么"

原始信号本身不是"主动服务的理由"。需要再走一层把信号翻译成意图：

- **认知记忆引擎**（第二十一章）：把当前事件归类，关联到用户已有的记忆与画像。比如同样一条"凌晨 3 点收到 IM 消息"，对于熬夜程序员和对于晚归差旅用户，含义不同
- **使用习惯分析**：识别频次模式（"用户每天 7:30 看简报"）与偏离（"已经三天没打开过定时任务管理"）
- **意图预测**（`app/kernel/agent/intent_speculative.py`）：在用户尚未明确发问前，**预热**可能的下游 capability，减少触发时的首 token 延迟
- **触发审计**（`app/kernel/agent/trigger_audit.py`）：每一次"我决定主动开口"都要留下完整审计记录，事后可回放

这一阶段产出的不是回答，而是一组**候选的服务理由**：「明天有会议，要不要提前查天气」「这周还没看体检报告，要不要提醒」「3 天没有交互，要不要主动问候」。这些候选下一步要被打分、筛选、串成可执行的 plan。

---

## 阶段 3：制定服务任务 —— 候选到指令的收敛

候选服务理由进入 `app/modules/proactive_service_exec/service.py` 这一层，被打包成可执行的 **主动指令（instruction）**。这一层做三件事：

1. **优先级排序**：基于用户画像 + 当前上下文（如是否工作时段）筛掉不合时宜的候选
2. **指令打包**：附加 `instruction_len`、`static_override`、关键词扩集（已开启 / 关闭 / 完成 / 成功 / 发送 / 提交 六个执行锚点）等元数据
3. **Plan timeout 估算**：用线性公式按 instruction_len 动态决定本轮 Plan 阶段的超时预算：

   ```python
   plan_timeout = clamp(base + instruction_len * 0.05, 30, 180)
   ```

   主动指令通常比用户即时 query 长，需要更宽的 Plan 时间预算；但又必须有上限保护，防止个别极端 case 卡死队列。

打包好的指令被推入 Redis 队列 `proactive:exec:queue`，等待第 4 段执行。

> **跳过写记忆**：主动指令的产生**不写入认知记忆 / 闲聊向量库 / 用户画像**。原因是：主动指令是系统自发的判断，不是用户的真实表达，写进去会污染下一轮的用户建模。这条原则由 `proactive_service_exec` 显式实现，是踩过坑之后沉淀的硬约束。

---

## 阶段 4：执行任务 —— 复用同一条 Agent Loop

主动指令的执行**不另起炉灶**。`app/modules/proactive_service_exec/worker.py` 启动的 Worker 从 `proactive:exec:queue` 拉取指令，直调 `runtime.handle_message(...)` —— 与 HTTP 请求、SSE 触发的会话**走完全一致的 Agent Loop**。

这条复用带来两个直接好处：

- 所有围绕 Agent Loop 的能力（SkillRouter 降级、execution_contract 校验、上下文构建、可观测性）**自动对主动服务生效**，不必再为它写一套
- 执行结果通过方案 A 落库 `message_v2`，让主动服务的回复出现在用户的主对话历史里，与用户主动发起的对话视觉上**完全打通**

Worker 的生命周期由 `main.py` 的 lifespan 管理，**必须在 MCP bootstrap 完成之后启动** —— 因为 `handle_message` 依赖 MCP 工具发现就绪。这条启动顺序约束已被序章「lifespan 启动序列」固化（详见第二章）。

---

## 阶段 5 和 6：只开主动服务开关时，拒绝不会立刻减同类提醒

`PROACTIVE_SERVICE_ENABLED=true` 只决定三条 Worker 启不启。它不打开纠错记忆，也不打开动态路由。用户拒绝一条提醒之后，下一轮不会因为这个开关就少推同类内容。

各条反馈路径的生效条件：

| 路径 | 代码 | 默认 | 只开主动服务开关时 |
|---|---|---|---|
| 执行 Worker | `main.py` lifespan | `PROACTIVE_SERVICE_ENABLED=false` | 打开后才会消费指令并执行 |
| 纠错记忆 | `correction_memory_mode()`，默认读 `CORRECTION_MEMORY_MODE` | `off` | 仍是 off。`user_feedback` 插件只在 mode 不是 off 时写纠错，而且写的是用户反馈意图，不是主动提醒的拒绝 |
| Bandit 路由 | `bandit_routing.bandit_mode()` | 固定返回 `off`，注释写明未挂进路由主路径 | 拒绝次数不会改下一轮选臂 |
| `feedback_strategy` / `reply_classifier` | Agent Loop 里的反馈与回复分类 | 跟主动开关无关 | 不负责给主动提醒降权 |
| 机会层疲劳、冷却 | 独立的 proactive-service | 不由本服务这个开关控制 | 本仓库的拒绝处理不会回写那边的 `last_acted_at` / `care_cooldown` |

所以「改进服务」这两段是设计意图，不是默认配置下已经接通的闭环。要让拒绝影响下一轮，至少还得单独打开 `CORRECTION_MEMORY_MODE`，并且那条写入得真的接上主动提醒的拒绝事件。Bandit 即使改环境变量，当前函数也直接返回 `off`。机会层的降频在另一个服务里，用自己的疲劳和冷却，不随本服务的主动开关一起打开。

```mermaid
flowchart TD
    A["用户拒绝一条提醒"] --> B["本服务只打开了主动服务开关"]
    B --> C["纠错记忆保持 off，不写这条拒绝"]
    B --> D["bandit_mode 仍返回 off，不改选臂"]
    B --> E["feedback_strategy 不给提醒降权"]
    B --> F["机会层疲劳在另一个服务，本开关不回写"]
    C --> G["下一轮同类提醒不因此减少"]
    D --> G
    E --> G
    F --> G
```

---

## 把六个阶段串起来

这六个阶段单独看都是"普通的事件处理"，但**串起来才是主动服务**：

- 缺**信息感知**：主动无从触发
- 缺**分析洞察**：信号变成噪音
- 缺**制定服务任务**：候选无法收敛成可执行指令
- 缺**执行任务**：指令永远停留在"待执行"
- 缺**用户反馈**：系统永远不知道自己做得好不好
- 缺**改进服务**：循环退化成"无脑骚扰"

最容易被低估的是阶段 5 和 6。新工程师常把"主动服务"等同于"加几条定时推送"，但真正决定主动是"服务"还是"骚扰"的，是后两段。**没有闭环的主动服务，半年内一定会被用户屏蔽。**

---

这一章想留下的一句话：**主动不是"在对话之外推送"，而是"用一条独立的、闭环的循环把推送时机、推送内容、推送质量持续保持在用户能接受的边界内"。**

---

下一章：[第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/)

---

[目录](/xiaodong-methodology/) · 上一章：[第五章 — 上下文与记忆](/xiaodong-methodology/05-context-memory/) · 下一章：[第七章 — 多 Agent 协作](/xiaodong-methodology/07-multi-agent/)
