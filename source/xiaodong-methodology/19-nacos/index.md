---
title: "第十九章 — Nacos 动态服务发现"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/) · 下一章：[第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/)

# 第十九章 — Nacos 动态服务发现

> 本章讨论的是小懂如何把"配置从哪来、服务在哪里、工具有哪些"这三个问题，统一交给 Nacos 来回答。

![配置、服务和工具都从 Nacos 来](/xiaodong-methodology/figures/19-nacos.svg)


---

## Nacos 在小懂里承担几件事

绝大多数服务把 Nacos 当配置中心用，顶多加上服务注册发现。小懂在这个基础上多走了一步：Nacos 同时是 MCP 工具的注册中心。这让它在整个系统里扮演三个彼此独立但相互配合的角色。

**第一个角色：配置中心。** 数据库连接串、Redis 地址、各类模型的 API Key、连接池参数——这些东西都存在 Nacos 的 DataId 下，进程启动时统一拉取、解析成 `os.environ`，其他模块再从环境变量读取。`app/infra/config/config_loader.py` 里的 `NacosEnvLoader` 是这条路径的实现。它在 `__init__` 阶段做的事情只有两件：读 `settings.yaml` 构建连接参数，以及为 MCP 单独准备一套 `ClientConfig`。真正的网络调用发生在 `load_config()` 里，它用 `asyncio.run()` 桥接异步 SDK，让模块级的同步初始化也能跑通。解析逻辑非常朴素：把 Nacos 返回的 `key=value` 文本逐行写入 `os.environ`，注释行和不含等号的行直接跳过。`app/infra/config/config.py` 里有一段兜底逻辑：

```python
try:
    loader = NacosEnvLoader(env=ENV)
    loader.load_config()
except Exception as e:
    logger.warning("Config loading failed (Nacos unavailable?): %s", e)
```

`try/except` 不是懒惰，是有意为之——Nacos 不可用时进程继续启动，依赖 `.env` 或 `.env.local` 里的兜底值。这和"局部故障不能拖垮整体"的设计原则一致。

**第二个角色：服务发现（地址管理）。** 每个环境里的业务微服务——RocketMQ broker、Milvus、外部 API 代理——地址同样通过 Nacos 下发，避免把 IP 硬编码进镜像。这条路径通过同一套 `NacosConfigService` 客户端走，和配置中心共用连接，没有额外开销。

**第三个角色：MCP 工具注册中心。** 这是小懂对 Nacos 最有特色的使用方式，也是和第九章交叉最深的地方。`app/kernel/plugin_adapter/nacos_mcp_discovery.py` 里的 `NacosMCPDiscovery` 调用 Nacos 3.x 的 MCP Registry API（`/nacos/v3/console/ai/mcp/server/list` 和 `/nacos/v3/console/ai/mcp/server/detail`），把注册在 Nacos 上的 MCP Server 拉下来，合并进 `bootstrap_mcp()` 的发现流程。第九章已经详细讲过这条路径；本章的视角是：Nacos 在这里不只是个数据来源，它是 MCP Server 生命周期的事件总线——新工具上线、旧工具下线、地址变更，都先发生在 Nacos，再通过 watcher 传递给小懂运行时。

---

## FAST_ENV：一个变量切换五套环境

`FAST_ENV` 是小懂环境切换的总开关。`app/infra/config/config.py` 第一行有效代码就是：

```python
ENV = os.getenv("FAST_ENV", "local").lower()
```

五个合法取值 `local / dev / fat / uat / prod` 对应 `app/infra/config/settings.yaml` 里的五套配置块。每个配置块声明这个环境下 Nacos 的接入地址、namespace UUID、认证信息、DataId 以及 MCP 的独立 namespace。

以 `prod` 为例，Nacos 集群有三个节点（`192.168.3.11:8848,192.168.2.46:8848,192.168.0.187:8848`），namespace 是 `public`，DataId 是 `dong_assistant`，MCP 工具注册在独立的 `cjd-prod-mcp` namespace 里。`fat` 和 `dev` 环境的 MCP 各自用 `cjd-fat` 和 `cjd-dev`，与主配置 namespace 隔离，防止测试工具污染生产发现列表。

`NacosEnvLoader.__init__` 读取 `settings.yaml` 之后，会分别为"主配置"和"MCP 发现"构建两套 `ClientConfig`：

```python
self._client_config = (
    ClientConfigBuilder()
    .server_address(self.nacos_config.get("endpoint", ""))
    .namespace_id(self.nacos_config.get("namespace", ""))
    ...
    .build()
)

mcp_namespace = self._mcp_config.get("namespace") or self.nacos_config.get("namespace", "")
self._mcp_client_config = (
    ClientConfigBuilder()
    .server_address(self.nacos_config.get("endpoint", ""))
    .namespace_id(mcp_namespace)
    ...
    .build()
)
```

MCP namespace 可以独立于主 namespace，这是两套 namespace 共存的根本原因。`get_ai_service()` 是懒加载的：只有在运行时事件循环里第一次调用时才真正创建 `NacosAIService` 客户端，因为 SDK 的异步客户端不能在模块级同步上下文里构建。

---

## 配置热更新：watcher 监听，进程不重启

Nacos SDK 提供配置监听接口。小懂的 MCP 工具热更新走的是 `setup_mcp_watcher()`，通过 `subscribe_mcp_server` 订阅 Server 变更事件，变更触发 `_re_bootstrap()`，重走一遍完整的发现和注册流程。

`_re_bootstrap()` 有两道保护。第一道是 `asyncio.Lock`，防止多个变更事件并发触发重建时产生竞态。第二道是 `_RE_BOOTSTRAP_DEBOUNCE_SECONDS = 2.0` 的抖动窗口：Nacos 在服务拓扑变化时可能连续抛出多个变更通知，如果每一个都立刻触发重建，会产生 thundering herd；抖动窗口让 2 秒内的多次通知合并成一次重建，代价是最多 2 秒的工具注册延迟，可以接受。

值得注意的是热更新仅在 MCP 工具这一层实现。数据库连接串、Redis 密码这类基础设施配置并不在运行时热更——修改这类配置需要重启进程，这是有意的设计边界。改一个 MCP Server 的地址，线上不感知；改数据库的连接池大小，需要重启。两类配置的变更频率和风险等级都不同，不值得用同一套热更新机制强行统一。

---

## 与 MCP 工具发现的联动

第九章描述过，`bootstrap_mcp()` 合并两路 Server 来源：`MCP_SERVERS` 环境变量（静态手工配置）和 `discover_from_nacos_registry()` 的动态发现结果。同名 Server 以 Nacos Registry 为准，因为服务自注册比手工配置更权威。

这里补充两个实现细节。第一，`NacosMCPDiscovery._parse()` 负责把 Nacos 返回的原始 JSON 规范化：`address`/`serverAddress` 两个字段都可能携带 URL，`serverName`/`name` 都可能携带名称，协议字段 `protocol` 的值可能是 `SSE`、`STREAMABLE_HTTP`、`streamable-http` 等各种大小写形式，统一规范为小写下划线形式再写入 `MCPServerInfo.transport`。这段防御性解析让调用方无需关心 Nacos 的字段命名历史。

第二，`NACOS_MCP_SERVER_IDS` 环境变量提供精确拉取模式：设置后只按 id 调用 `get_by_id()` 接口，而不是拉取整个 namespace 下的列表。这在工具数量多但只需要订阅其中几个的场景下减少了不必要的发现开销。

---

## 为什么没有选 etcd 或 Consul

这是一个值得正面回答的问题，因为 etcd 和 Consul 在技术社区的知名度都高于 Nacos。

选择依据并不是技术优劣的横向对比，而是内部基建对齐。公司内部的微服务体系已经在用 Nacos，运维团队熟悉它的部署和监控，告警链路也已经接入。引入第二套发现组件意味着引入第二套运维成本，而小懂并没有那么强的理由承担这个成本。

其次是 Nacos 3.x 的 MCP Registry 支持。Nacos 在 3.x 版本里原生支持了 AI 工具的注册与发现，提供 `/nacos/v3/console/ai/mcp/server/list` 和 `/nacos/v3/console/ai/mcp/server/detail` 这两个专用接口，`NacosMCPDiscovery` 可以直接对接。如果换成 etcd，这部分需要自己设计 schema 和发现协议，反而增加了工作量。

最后是配置中心体验。Nacos 的 Web 控制台可以直接编辑 DataId，支持配置历史回滚，这在排查线上配置问题时比操作 etcd 键值对要直观得多。

---

## 真实约束

运行小懂，有三件事不能抱有幻想。

**Nacos 抖动期间的降级策略。** `NacosMCPDiscovery` 在网络错误或 Nacos 不可用时返回空列表并打日志，不抛异常，不阻断 `bootstrap_mcp()`。这意味着 Nacos 抖动期间，新上线的 MCP 工具暂时不可见，但已经注册过的工具仍然在 `CapabilityRegistry` 里，存量能力不受影响。等 Nacos 恢复、下一次 `_re_bootstrap()` 触发，工具列表自动补全。这是"降级不等于瘫痪"原则的一个具体体现。

**本地开发对 Nacos 的硬依赖。** 小懂不提供 Nacos 的本地 mock。`FAST_ENV=local` 时，`NacosEnvLoader` 会连接 `172.31.0.13:8848` 的开发 Nacos 实例，失败就进 `except` 分支走 `.env.local` 兜底。这意味着本地开发必须能访问 dev 环境的 Nacos，或者在 `.env.local` 里把所有必要变量都写齐。选择不做 mock 是有成本的——新同学上手需要配置 VPN 或跳板机——但它换来了和真实环境更高的配置一致性，防止 mock 和生产行为悄悄偏离。

**敏感配置的访问方式。** 模型 API Key 等敏感信息存在 Nacos 的 DataId 里，通过 `_parse_and_update_env()` 写入 `os.environ`。Nacos 本身支持配置加密，小懂当前依赖 Nacos 侧的访问控制（用户名密码 + namespace 隔离）来保护敏感配置，而不是在应用层再做一次解密。`settings.yaml` 里的 Nacos 密码以明文形式存在，该文件不应提交到公开仓库——这是一个目前仍存在的操作风险，靠约定而非技术手段控制。

---

## 这一章想留下的一句话

Nacos 在小懂里不是一个独立的基础设施决策，而是把"进程启动时从哪里取配置"、"运行时如何感知工具变化"这两件本来各自为战的事情，用同一套 SDK 和同一套运维路径统一了起来——代价是对 Nacos 可用性形成强依赖，收益是少维护一套发现协议。

---

下一章：[第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/)

---

[目录](/xiaodong-methodology/) · 上一章：[第十八章 — SSE 流式协议](/xiaodong-methodology/18-sse/) · 下一章：[第二十章 — RocketMQ 事件驱动](/xiaodong-methodology/20-rocketmq/)
