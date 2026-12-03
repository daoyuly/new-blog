---
title: "第九章 — MCP 协议与动态发现"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/) · 下一章：[第十章 — Skill 系统](/xiaodong-methodology/10-skill/)

# 第九章 — MCP 协议与动态发现

> MCP 不是小懂的实现细节，是小懂的扩展哲学的具体化：让每一项能力都可以在不修改内核的前提下被插入、替换、撤销。

![MCP 扩展能力且不改内核](/xiaodong-methodology/figures/09-mcp.svg)


---

## 为什么需要 MCP

第一章讲过「内核与业务分离」——内核不感知业务，业务通过 `CapabilityRegistry` 向内核注册能力。但这个模型有一个隐含的前提：所有能力都在同一个进程里。

随着小懂对接的业务越来越多，这个前提开始松动。日程对接飞书日历、备忘录对接云端笔记本、健康咨询对接第三方医疗知识库——这些服务不可能都塞进同一个 Python 进程，它们有自己的生命周期、自己的技术栈、自己的团队。如果在内核里硬编码每一个远端调用，`app/kernel/` 就会慢慢腐烂成一个业务知识的垃圾场，这是哲学一明确禁止的。

MCP（Model Context Protocol）提供了正确的答案：用一套标准协议描述工具的输入输出 schema，让 Agent 通过 `tools/list` 发现能力、通过 `tools/call` 执行能力，无论能力跑在本地还是远端、Python 还是 Go、容器内还是容器外。这样，kernel 依然对业务无感——它只看到一个 `Capability`，不关心背后是本地 `BusinessAgent` 还是通过网络调的 MCP Server。

这就是 MCP 在小懂架构里的定位：**扩展能力边界，而不污染 kernel**。

---

## MCPClientManager：每个 Server 一把信号量

连接管理的核心实现在 `app/kernel/plugin_adapter/mcp_client_manager.py` 的 `MCPClientManager` 类。

`MCPClientManager` 作为 injector 单例存在，在 composition 阶段已经注入到所有需要调用 MCP 工具的 Agent（`ScheduleAgent` 等）里。它的核心设计思路是：**不维护长连接池，而是维护 per-server 的并发信号量**。

```python
class MCPClientManager:
    def __init__(self) -> None:
        self._configs: dict[str, dict] = {}
        self._semaphores: dict[str, asyncio.Semaphore] = {}
        self._health: dict[str, bool] = {}
```

`register_server()` 为每个 Server 创建一把 `asyncio.Semaphore`，上限由配置里的 `max_connections` 控制（默认 5）。每次 `session()` 调用都创建一个新的 transport 客户端和 `ClientSession`，在信号量约束下并发安全。

传输层支持两种协议：`streamable_http` 和 `sse`，由 Server 配置的 `transport` 字段决定，分别使用 MCP SDK 的 `streamable_http_client` 和 `sse_client`。这个映射逻辑也在 `mcp_bootstrap.py` 的协议解析段里有体现——Nacos 返回的 `"SSE"` / `"STREAMABLE_HTTP"` / `"streamable-http"` 等各种大小写形式，统一被规范化为小写下划线形式再匹配。

`MCPClientManager` 还维护了一张 `tool_name → server_name` 的工具索引，由 `update_tool_index()` 在 bootstrap 完成后写入，供后续的 `session(server)` 调用时快速定位目标 Server。

---

## Nacos 动态发现：服务自注册，Planner 透明

静态配置（环境变量 `MCP_SERVERS`）适合本地开发，但生产环境里 MCP Server 的上线、下线、地址变更不能靠改配置文件来驱动。小懂选择 Nacos 的 MCP Registry 作为动态发现的中枢。

`app/kernel/plugin_adapter/nacos_mcp_discovery.py` 里的 `NacosMCPDiscovery` 是一个轻量异步 HTTP 客户端，调用 Nacos 3.x 的 `/nacos/v3/console/ai/mcp/server/list` 和 `/nacos/v3/console/ai/mcp/server/detail` 接口，将结果解析为 `MCPServerInfo` dataclass，再通过 `to_config()` 转换成与 `load_mcp_servers()` 同构的 dict，两条来源在 `bootstrap_mcp()` 里合并——**同名 Server 以 Nacos Registry 为准**，因为服务自注册比手工配置更权威。

发现失败时静默降级：网络错误、Nacos 不可用都只打日志、返回空列表，不阻断启动。这符合第一章「系统局部故障不能拖垮整体」的思路。

发现完成后，`bootstrap_mcp()` 为每个 Server 调用 MCP SDK 的 `list_tools()`，把每一个工具包装成 `Capability`，注册进 `CapabilityRegistry`。注册由 `_safe_register_mcp_tool()` 完成，它会检查同名系统能力是否已存在——如果存在且 `source != "mcp"`，跳过并告警，**防止 MCP 工具覆盖本地业务能力**。

`Capability` 的 `source` 字段被设为 `"mcp"`，`priority` 设为 20（低于本地 Agent 的优先级），但这些对 Planner 是透明的。Planner 在收到用户意图后，通过 `CapabilityRegistry.list_for_planner()` 拿到能力清单，清单里看不到某个能力是本地实现还是远端 MCP 工具——**两者完全等价**，这正是第三章「能力清单不入 prompt」哲学的运行时体现。

---

## mcp_bootstrap：lifespan 里只做发现和监听

`app/kernel/plugin_adapter/mcp_bootstrap.py` 暴露三个公开函数：`load_mcp_servers()`、`bootstrap_mcp()`、`setup_mcp_watcher()`。它们的职责边界非常清晰。

在 `main.py` 的 `lifespan` 里，MCP bootstrap 段的代码如下：

```python
mcp_manager = injector.get(MCPClientManager)
runtime = await get_or_create_runtime(injector)
await bootstrap_mcp(runtime.shared.registry, mcp_manager)
await setup_mcp_watcher(runtime.shared.registry, mcp_manager)
```

`bootstrap_mcp()` 负责首次发现：合并 env 和 Nacos 两路 Server 配置，连接各 Server，`list_tools()` 抓取工具清单，注册到 `registry`，更新 `manager` 的工具索引。单个 Server 连接失败不阻断其他 Server，只标记该 Server 为 `unhealthy`。

`setup_mcp_watcher()` 负责热更新：通过 Nacos SDK 的 `subscribe_mcp_server` 订阅 Server 变更事件，变更触发 `_re_bootstrap()`——重新走一遍完整的发现和注册流程。`_re_bootstrap()` 有两道保护：一把 `asyncio.Lock` 防止多个协程并发重建，一个 `_RE_BOOTSTRAP_DEBOUNCE_SECONDS = 2.0` 的抖动窗口防止 Nacos 快速连续变更带来的 thundering herd。

值得一提的是 bootstrap 在 lifespan 里的位置：第 9 步，在 RocketMQ Worker 之后、`proactive_exec_worker` 之前。这个顺序不是随意的——`proactive_exec_worker` 调用 `runtime.handle_message()`，而 `handle_message` 依赖 MCP 工具已完成注册。过去曾经有一段 `attach_memory_manager` 后置 hack，在 bootstrap 之外向 Agent 注入 `mcp_manager`，这个做法已在架构 P1-12 中标记废弃。现在的规则很简单：**lifespan 里的 MCP 段只做发现和监听，注入发生在 composition 阶段**。

---

## MCPToolClient：Agent 节点内部的调用封装

Agent 图节点内部需要直接调 MCP 工具时，使用 `app/kernel/plugin_adapter/mcp_tool_client.py` 的 `MCPToolClient`，而不是绕过 `MCPSubagent` 自己拼 transport。

`MCPToolClient` 的设计理由写在文件 docstring 里：Schedule、Notepad、Meeting 等 Agent 都需要多次调 MCP 工具，统一走 `MCPToolClient` 避免重复实现 `_extract_text` / `_try_parse_json` 等序列化逻辑。调用结果统一为 `MCPCallResult` TypedDict：`{ok, tool, data, raw, error, biz_ok, biz_error}`，调用方只需判断 `ok` 和 `biz_ok`，不需要处理 MCP 协议层细节。

当 `mcp_manager` 为 `None` 时，所有调用返回 `{"ok": False, "error": "mcp_manager_not_configured"}`，Agent 图的调用方可以据此走兜底分支——保持图在没有 MCP 的本地开发环境里依然可运行。

调用链路：`MCPToolClient.call()` → 通过 `MCPClientManager.session(server)` 拿到一个新的 `ClientSession` → `session.call_tool(tool_name, args)` → 解析响应 → 执行业务层校验（`_check_biz_response`）→ 记录 Prometheus 指标（`record_mcp_call`）→ 返回 `MCPCallResult`。慢调用阈值 `_CALL_SLOW_WARN_MS` 以上的调用会触发 WARNING 日志，方便性能排查。

`MCPSubagent` 与 `MCPToolClient` 的区别值得区分清楚：`MCPSubagent` 是 Executor 调度层使用的 `SubagentAdapter` 实现，一个工具对应一个 Subagent，由 Executor 驱动；`MCPToolClient` 是 Agent 图节点的内部工具，同一个节点可以多次调用、跨工具组合结果。两者通过同一个 `MCPClientManager` 共享信号量和会话生命周期。

---

## circuit_breaker + retry：远端工具不可靠时的兜底

网络调用必然失败。`app/kernel/plugin_adapter/circuit_breaker.py` 实现了标准的三态熔断器：`CLOSED`（正常）→ `OPEN`（拒绝调用）→ `HALF_OPEN`（试探恢复）→ `CLOSED`。

`CircuitBreaker` 的构造参数三件套：`threshold`（连续失败多少次触发熔断，默认 3）、`recovery_timeout`（熔断后多少秒进入 HALF_OPEN，默认 30）、`capability`（用于日志标记，方便定位是哪个工具的熔断）。`call(fn)` 是核心方法，状态为 `OPEN` 时直接抛 `CircuitOpenError`，不穿透到下游。

`app/kernel/plugin_adapter/retry.py` 的 `RetryManager.execute_with_retry()` 在 `CircuitBreaker` 外面提供指数退避重试。重试策略有两类错误：`TRANSIENT`（网络抖动、超时）会重试，`PERMANENT`（参数错误、鉴权失败）立即 raise 不重试。分类逻辑由调用方通过 `error_type_fn` 回调注入，默认所有异常视为 `TRANSIENT`。退避公式是 `base_delay * (2^attempt)`，`base_delay` 默认 0.1 秒，`max_retries` 默认 2。

这两层组合给出了远端工具调用的完整容错模型：短暂抖动靠 retry 吸收，持续故障靠 circuit_breaker 快速失败，避免 Agent 图卡在一个永远不会成功的 MCP 调用上。

---

## 真实张力

这套机制在工程上是干净的，但在实际运行中有三个持续存在的张力，值得写出来。

**工具描述质量直接影响 LLM 调用准确率。** MCP Server 自己定义工具的 `description` 和 `inputSchema`，这些描述最终会流进 Planner 的 prompt。`_sanitize_for_prompt()` 会截断到 200 字、过滤控制字符、检测 prompt 注入模式，但它管不了描述本身的语义质量——一个描述含混的工具，Planner 就可能在参数上猜错、在选工具时选错。工具 owner 对描述质量负责，这是 MCP 模型的隐含契约。

**Nacos 抖动期间的能力可见性。** `_re_bootstrap_lock` 和 2 秒抖动窗口能防止并发重建，但从 Nacos 发出变更事件到 `_re_bootstrap()` 完成，这段时间里 `CapabilityRegistry` 处于不一致状态——旧工具还在注册、新工具还没进来。Planner 可能拿到已下线的工具调用失败，或者拿不到刚上线的工具。这是最终一致性的必然代价，当前架构没有尝试解决，只是通过熔断器让失败快速暴露。

**本地开发时如何 mock MCP 服务。** 生产的 MCP Server 跑在容器里，本地开发时通常拿不到。`mcp_manager` 为 `None` 时 `MCPToolClient` 返回 `{"ok": False, ...}` 的设计就是为这个场景留的兜底——Agent 图不会因为缺少 MCP 而崩溃，只是走降级路径。更完整的本地联调可以通过 `main.py` 末尾的 `schedule_debug_mcp_handler`（仅 `dev/排障` 可用）直连单个 MCP Server 做验证。

---

## 这一章想留下的一句话

MCP 让「能力可以来自任何地方」变得工程上可行，但它的价值不在于协议本身，而在于 Planner 对此一无所知——无知，正是边界干净的标志。

---

下一章：[第十章 — Skill 系统](/xiaodong-methodology/10-skill/)

---

[目录](/xiaodong-methodology/) · 上一章：[第八章 — 权限与安全策略](/xiaodong-methodology/08-policy/) · 下一章：[第十章 — Skill 系统](/xiaodong-methodology/10-skill/)
