---
title: "第十七章 — 业务模块插件化"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[决策与生成：从输出合同理解 Agent 设计范式](/xiaodong-methodology/decision-and-generation/) · 下一章：[第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/)

# 第十七章 — 业务模块插件化

---

![新增业务能力的登记顺序](/xiaodong-methodology/figures/17-plugins.svg)


`app/modules/` 现在有 40 个目录。每加一个新能力，最朴素的冲动是：把它的名字和描述追加到 Planner 的 prompt 里，再新写几个函数，让路由逻辑认识它。这条路在能力变多之后会封死：每加一个，都要回归它对其余能力的吸附。

现在系统走的是另一条路：**每个业务模块都是一个独立的 Plugin，它的认知元数据集中声明在 `app/composition.py` 的 `_CAPABILITY_META` 字典里，内核在运行时动态读取，Planner 从不手持一张写死的能力清单。**

---

## _CAPABILITY_META 是真理之源

`app/composition.py` 文件顶部定义了一个模块级常量：

```python
_CAPABILITY_META: dict[str, dict] = {
    "schedule": {
        "description": "...",
        "tags": ["schedule", "calendar", "remind", ...],
        "actions": ["create", "query", "update", "delete"],
        "input_hint": "...",
        "priority": 90,
    },
    "meeting": { ... },
    "general": { ... },
    # 2026-10-12：11 个键。page_perception 有元数据、无同名 plugin
}
```

这个字典是整个路由系统唯一的权威来源。`CapabilityRegistry.list_for_planner()` 从注册表里读出所有已注册能力，把每条 `Capability` 对象序列化成轻量的 `CapabilityDescriptor`（见 `app/kernel/agent/capability.py`），动态拼进 Planner 的 prompt 上下文。任何一个业务模块，只要它的键名在 `_CAPABILITY_META` 里缺席，Planner 就看不见它，路由就不会命中它，**元数据缺失等同于能力不存在**。

### 五个字段，各司其职

**description**：面向 Planner 的自然语言说明，一到两句话交代这个能力能做什么、不能做什么、与哪些相邻能力的边界在哪里。它是路由的第一道筛选器，也是歧义最多的地方。`schedule` 的 description 专门写明"活动推荐、聚餐建议等问询由主对话（general_chat）回答，不归本能力"，是因为这个边界在早期曾多次被误判。description 的质量直接决定路由准确率：写模糊，Planner 就猜；写精确，Planner 就认。

**tags**：供 `SkillRouter` 做倒排索引匹配的关键词列表。SkillRouter 在 Planner 给出的 `skill` 字段里做 tag 查找，命中率取决于 tags 的覆盖宽度。`scheduled_task` 的 tags 包含"提醒""改时间""到时候""的时候"，这几个词是用户输入的高频字面量，不是标准词汇——之所以加进来，是因为线上数据显示用户几乎不说"创建定时任务"，而是说"到点了帮我……"。

**actions**：能力支持的操作动词列表，通常是 `["create", "query", "update", "delete"]` 的子集。Planner 在生成执行计划时会把 `action` 字段写进 `step`，Plugin 的 `execute` 方法从 `step["action"]` 取值分发到对应的服务方法。actions 决定了计划的粒度：如果 actions 里没有 `"delete"`，Planner 就不会尝试生成删除步骤。

**input_hint**：比完整 JSON Schema 更省 token 的输入说明，帮助 Planner 知道调用这个能力时应该往 `params` 里塞什么。`scheduled_task` 的 `planner_hints` 字段还补充了一条约束提示："repeat_rule 仅支持 0/1/2/3/4，无法表达「每周一三五」等多星期几组合；此类需求应在 params 中标注 batch_weekdays=true 提示下游拆为多个任务"。这一行字在实现层没有任何代码对应，它存在的意义是让 Planner 在生成计划时就做对，而不是等到 Plugin 执行失败再回溯。

**priority**：同一个 tag 查询命中多个候选能力时的排序权重，数字越大越优先。`schedule` 的 priority 是 90，`general`（闲聊/知识问答）是 10。这个数字背后是一条工程判断：当一个请求同时可以被日程和闲聊接住时，优先交给日程处理，而不是让 LLM 去猜哪个更合适。

---

## 三步新增一个业务能力

### 第一步：建立标准目录

在 `app/modules/<new_name>/` 下创建以下文件：

```
<new_name>/
├── nodes/         LangGraph 节点（非必须，单步能力可省略）
├── prompts/       提示词模板
├── handler.py     FastAPI 路由定义
├── service.py     业务逻辑
├── plugin.py      Plugin 类，向 CapabilityRegistry 提供执行入口
└── utils.py       工具函数（非必须）
```

这个目录结构不是风格规约，是架构约束的物理投影。`handler.py` 和 `service.py` 分离，是因为路由层不应感知业务细节；`plugin.py` 独立存在，是因为 Plugin 接口是 kernel 与业务之间唯一合法的连接点。

### 第二步：在 composition.py 的 _CAPABILITY_META 加一条元数据

打开 `app/composition.py`，在 `_CAPABILITY_META` 字典里追加：

```python
"new_name": {
    "description": "...",
    "tags": [...],
    "actions": [...],
    "input_hint": "...",
    "priority": ...,
},
```

然后在同文件的 `plugins` 列表里实例化并加入新 Plugin：

```python
from app.modules.new_name.plugin import NewNamePlugin

plugins = [
    ...,
    NewNamePlugin(injector),
]
```

`composition.py` 的遍历逻辑会检查 `_CAPABILITY_META.get(p.name, {})`，若命中则构造完整的 `Capability` 对象（含认知元数据）注入注册表；若未命中则走兼容路径（仅注册执行适配器，无路由元数据）。两者都能运行，但只有前者能被 Planner 发现和调用。

### 第三步：在 main.py 注册路由

打开 `main.py`，在 `include_router` 区域追加：

```python
from app.modules.new_name.handler import router as new_name_router
app.include_router(new_name_router, prefix="/api/v1/new_name", tags=["new_name"])
```

三步完成。Planner 在下一次请求时就能看见这个新能力，SkillRouter 能用 tag 命中它，Plugin 的 `execute` 方法能接住来自 Executor 的调用。

---

## Plugin 协议：业务侧需要实现什么

Plugin 没有继承任何抽象基类。kernel 对业务模块的期望通过协议（structural typing）约定，而不是通过继承强制。一个合法的 Plugin 需要满足四个契约：

1. **`name: str`**：字符串属性，与 `_CAPABILITY_META` 的键名严格一致。

2. **`manifest: PluginManifest`**：声明版本、能力标识、side_effect_level（`"read"` 或 `"write"`）、timeout_sec。`app/modules/meeting/plugin.py` 的声明如下：
   ```python
   _MANIFEST = PluginManifest(
       name="meeting",
       version="1.0.0",
       capabilities=["meeting"],
       side_effect_level="read",
       timeout_sec=60.0,
   )
   ```
   `side_effect_level` 影响安全策略引擎的幂等校验强度；`timeout_sec` 决定 Executor 在放弃前等待多久。

3. **`async execute(step: dict, run_context: dict, *, on_stream: Optional[Callable]) -> SubagentResult`**：Plugin 的主入口。`step` 是 Planner 生成的执行步骤，包含 `action`、`params`、`skill` 等字段；`run_context` 承载 `user_id`、`session_id`、`trace_id` 等运行时上下文；`on_stream` 是可选的流式回调，支持 SSE 推送。方法内部从 `step["action"]` 取值，分发到对应的 service 方法，返回 `SubagentResult(status="success"|"failure", payload={...})`。Plugin 本身不感知 Planner、不感知 SkillRouter、不感知 Registry，它只做一件事：拿到 step，执行业务逻辑，返回结构化结果。

4. **`async health_check() -> bool`**：健康检查，供 Registry 周期性探活。绝大多数业务 Plugin 直接 `return True`，依赖外部服务的模块（如调用第三方 API 的 outfit）可以在这里做实质性的连通性检查。

---

## composition.py 的第二职责：跨模块依赖装配

`composition.py` 不只是元数据声明区。它是整个项目里**唯一**知道所有业务模块的文件，因此也是唯一有资格做跨模块依赖装配的地方。

需要外部依赖的 Plugin 通过构造参数接收。`SchedulePlugin` 接收 `injector`，在 `execute` 时用 `injector.get(ScheduleGatewayService)` 取到服务实例；`MeetingPlugin` 同样接收 `injector`，内部延迟解析 `MeetingSummaryService`；`ConversationRecallPlugin` 则直接在构造时接收 `memory_manager` 和 `msg_service` 两个单例：

```python
ConversationRecallPlugin(
    memory_manager=memory_manager,
    msg_service=_resolve_msg_service(injector),
)
```

这一模式的结果是：Plugin 的 `execute` 方法完全纯粹，它持有的依赖都是在组合阶段就注入好的，不存在运行时动态查找。kernel 不知道 `ScheduleGatewayService` 是什么，也不知道 `MemoryManager` 从哪里来，它只知道一个 `SubagentAdapter` 接口——而这个接口的背后是 `composition.py` 在启动时装配好的完整依赖图。

---

## 为什么不做"自动扫包"魔法

项目早期试验过用 `pkgutil.walk_packages` 自动遍历 `app/modules/` 目录，让每个 `plugin.py` 在 import 时自注册到全局注册表。逻辑上这很优雅，工程上它带来了三个问题：

第一，**可见性丧失**。新人读代码时，一个能力从哪里被加进来变成了隐式知识，只有知道"有自注册机制"的人才能找到路径。`composition.py` 里一个显式的列表，让任何人打开文件都能看到全部已注册能力。

第二，**测试无法选择性禁用**。集成测试有时需要屏蔽某个依赖外部服务的能力（比如 outfit 的多模态识别、knowledge 的向量检索）。自动扫包机制下，屏蔽需要 mock 模块级的 import，代价远高于在 `composition.py` 里注释掉一行。

第三，**启动顺序不可预测**。部分 Plugin 的构造函数依赖 `MCPClientManager` 或 `MemoryManager` 这类单例，这些单例本身有初始化顺序要求。显式列表让顺序可读可控；自动扫包让顺序依赖文件系统的字母排序，任何一次目录重组都可能引入隐性 bug。

这是第一章哲学一（内核与业务分离）和第二章组合根设计的直接落点：明确胜于隐式，集中胜于分散，显式的列表比魔法的自动发现更可维护。

---

## 真实张力

### 元数据质量是路由准确率的天花板

`_CAPABILITY_META` 里的 `description` 不是注释，是参与路由决策的活数据。一条写得含糊的 description，在流量规模小时看不出问题，在用户量上来之后会变成一批持续错误路由的请求。`outfit` 的 description 用了相当长的篇幅描述负面场景（"仅发型、配饰、睫毛照……均不得纳入穿搭推荐范畴"），不是描述冗余，是线上流量告诉我们哪些场景 Planner 曾经判断错了之后补进来的。元数据是活的配置，需要随线上路由日志迭代。

### priority 冲突的排序逻辑

当 SkillRouter 做 tag 匹配后得到多个候选时，priority 字段决定排序。这个字段的数值没有全局规范，约定是：核心业务能力（`schedule`、`meeting`）在 70-90 区间，通用兜底能力（`general`）在 10 以下。冲突本身无法被彻底消除——一条"帮我查一下明天的日程"既能命中 `schedule`，也能命中 `general`；priority 的作用是让高意图确定性的能力排在前面，减少 Planner 需要做额外消歧的次数。

### 测试场景下的能力隔离

集成测试时，完整的 `composition.py` 会拉起所有 Plugin，其中不少依赖 Redis、Milvus、外部 API。标准做法是在测试 fixture 里构造一个只注册必要能力的轻量 `CapabilityRegistry`，绕过 `composition.py` 的完整装配路径，只注入测试所需的 Plugin。这个模式能成立，正是因为 Plugin 协议是轻量的结构约定而不是重型基类——构造一个 `FakeSchedulePlugin` 只需要四个方法，不需要继承任何框架类。

---

## 这一章想留下的一句话

`_CAPABILITY_META` 里的一行元数据，比 Planner prompt 里的一段硬编码，承载的是同样的信息量，但多了版本控制、集中管理、动态注入三个属性——而这三个属性，是系统规模增长时唯一能让路由不失控的屏障。

---

下一章：[第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/)

---

[目录](/xiaodong-methodology/) · 上一章：[决策与生成：从输出合同理解 Agent 设计范式](/xiaodong-methodology/decision-and-generation/) · 下一章：[第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/)
