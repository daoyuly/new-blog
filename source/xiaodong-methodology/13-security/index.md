---
title: "第十三章 — 安全架构"
layout: page
date: 2026-12-02 14:00:00
comments: true
toc: true
noDate: true
---
[目录](/xiaodong-methodology/) · 上一章：[第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/) · 下一章：[第十四章 — 可观测性](/xiaodong-methodology/14-observability/)

# 第十三章 — 安全架构

> 安全不是一层护盾，而是多条独立的防线。每条防线只做一件事，只管一个阶段，可以独立开关，也可以独立复盘。

![安全防线分段负责](/xiaodong-methodology/figures/13-security.svg)


---

## 从一个真实的顾虑开始

Personal Agent 要面对的安全问题，和 ChatGPT 不一样。

用户在健康咨询里提到「血糖 12.3」，这句话应该进 LLM 做判断，但不应该被摘要固化进长期记忆；用户在记事本里写了「工商银行 6222 开头的卡」，这个信息应该被助手理解，但不应该出现在对话历史的 summary 里；会议纪要里有员工手机号，这串数字应该可以被引用，但不应该出现在落库的轨迹记录里。

这些「应该」之间的边界，不是一个规则可以描述清楚的。每一个阶段对 PII 的容忍度不同，每一个场景的 L3 扩展需求不同，每一个存储介质的暴露风险不同。

小懂的安全架构的核心想法只有一句话：**在每一个数据流动的关键节点，放一个只负责这个节点的守卫**。

---

## 四层 PII 清洗

PII 清洗分布在数据生命周期的四个位置，对应四个独立的模块，每个模块有自己的环境变量开关，互相解耦。

### 第一层：压缩前清洗（C-6）

位置：`app/kernel/security/compression_pii_cleaner.py`

职责是在 history summary 送进 LLM 之前，先把消息列表里的 L1 PII（手机号、身份证、银行卡）清洗掉。

原因很直接：LLM 做 history summary 时，会把它看到的所有信息提炼成摘要写进长期存储。如果输入侧带着手机号进去，摘要就可能把「用户手机 138XXXX0000」这样的描述固化进去，这条摘要此后会被反复召回、反复注入 prompt，完全无法撤回。

模块提供两个入口函数：`clean_for_compression` 处理单条文本，`clean_messages_batch` 处理 LangChain 风格的消息列表。`clean_messages_batch` 会先 deepcopy 消息列表，再逐条处理 str 类型的 content，多模态的 list 类型 content 跳过。

开关环境变量是 `COMPRESSION_PII_CLEANER_MODE`，支持五档：`off / shadow / canary / full / on`。`shadow` 档只检测不改写，用于灰度观测期；`on/full/canary` 三档等效，执行实际清洗。默认值是 `off`，零行为变化，这是所有层共同的保守默认策略。

底层复用 `PIIOutputRedactionRule.redact(force_mode="on")`，不自己再造正则。

### 第二层：入认知记忆前清洗（C-4）

位置：`app/kernel/security/memory_pii_guard.py`

职责是在文本写入认知记忆（EverMemOS / Milvus）之前，做 L1 PII 审查，并按策略决定写入脱敏版本、还是拒绝写入、还是仅记日志放行。

这一层和第一层的区别在于处置语义更丰富。压缩层只有「清洗」或「放行」两种选择，记忆层多了一个 `REJECT` 选项——如果一段记忆的敏感程度到了不适合写入任何版本的程度，可以直接丢弃，宁可损失这条记忆，也不留风险。

`MemoryPiiAction` 枚举定义了三种处置动作：`PASS`（审计日志 + 原文通过）、`MASK`（脱敏后写入，默认）、`REJECT`（拒绝写入）。`check_memory_for_pii` 返回 `MemoryPiiCheckResult` dataclass，包含 `has_pii / hit_types / sanitized_text / action_applied` 四个字段，调用方按 `action_applied` 决定下一步。

开关环境变量是 `MEMORY_PII_GUARD_MODE`，动作由 `MEMORY_PII_ACTION` 单独控制，两者解耦——可以在 `on` 模式下用 `PASS` 做全量审计而不改写，也可以在 `shadow` 模式下只观察命中率。

### 第三层：健康场景专用清洗（C-5）

位置：`app/kernel/security/health_pii_guard.py`

健康咨询场景有自己独特的需求：除了 L1 PII（手机、身份证、银行卡），还需要识别并处理 L3 医疗信息——诊断类（糖尿病、高血压、癌症、抑郁症等）、药品类（胰岛素、降压药、阿司匹林等）、检查类（血糖、血压、HIV 阳性、CT 等）、处置类（手术、化疗、透析等）。

这些词汇在别的模块里不构成隐私风险，但在健康场景下落库就是敏感信息。通用的 L1 清洗不够用，所以健康模块需要一个独立策略层。

`HEALTH_L3_KEYWORDS` 是一个 frozenset，覆盖 26 个医疗关键词。`detect_health_l3` 提供纯检测接口，不受开关控制，可以独立调用。`redact_for_health` 是联合脱敏入口，L1 走 `PIIOutputRedactionRule`，L3 关键词替换为 `[此处涉及健康信息]` 占位符，返回 `(sanitized, l3_hit, l1_l3_types)` 三元组，方便上层审计决策。

开关环境变量是 `HEALTH_PII_GUARD_MODE`，与其他层完全独立。

### 第四层：轨迹落库前清洗（C-3）

位置：`app/kernel/security/trajectory_redactor.py`

Agent 的执行轨迹（AgentRun / AgentRunStep）在落库时需要把自由文本字段里的 L1 PII 清洗掉。轨迹是可观测性的基础，不能不写，但也不能把原始 PII 写进去。

`redact_trajectory_dict` 接受 dict 形态的轨迹数据，遍历预定义的文本字段集合 `_TEXT_FIELDS`（`user_input / intent_memory / planning_memory / result_summary / error_summary / answer / feedback`），对 str 值执行脱敏，对嵌套 dict 递归处理，对 list 里的 str 和 dict 分别处理。调用方可以通过 `extra_fields` 参数扩展覆盖字段集。`shadow` 模式下只统计会被改写的字段数，不实际修改，是上线前灰度验证的标准方式。

开关环境变量是 `TRAJECTORY_REDACT_MODE`，和其他三层完全独立。

---

## PII 清洗的五档模式设计

四个模块共享同一套模式设计逻辑，这是有意为之的统一：

`off` — 零行为，直接放行，用于关闭该层或测试隔离。
`shadow` — 只检测、只记日志，不改写任何文本，是观测期的标准档位。
`canary` — 灰度档，等效于 `on`，用于阶段性放量。
`full / on` — 全量执行清洗或处置。

每次调用时 per-call 读取环境变量，不做进程级缓存，支持运行时热切换。这让 shadow → on 的切换不需要重启服务。

---

## 兜底校验：SafetyInterceptor

位置：`app/kernel/security/safety.py`

PII 清洗覆盖的是数据流动过程中的各个节点，`SafetyInterceptor` 覆盖的是输入输出的边界端点。它是所有防线里最后一道，也是面向 LLM 输入和用户输出的两个外立面的检查层。

`SafetyInterceptor` 维护一条 `SafetyRule` 链，按顺序逐规则检查，前一规则的 `sanitized` 结果传入下一规则。规则链包含：

- `InjectionDetectionRule`：检测 prompt 注入，覆盖英文和中文的常见注入模式、越狱句式、角色伪造、base64 编码绕过，NFKC 归一化后匹配以防同形字绕过
- `ParameterTamperRule`：检测用户试图篡改模型参数（temperature / top_p）或系统配置
- `InputLengthRule`：超过 2000 字符截断，返回截断后的 sanitized
- `PIIInputRedactionRule`：输入侧 PII 脱敏，开关 `PII_INPUT_REDACTION_MODE`，支持 NFKC 归一化 + 数字间分隔符剥离的防绕过策略，身份证 18 位跑 GB 11643 校验位确认后才脱敏，避免误杀订单号
- `PIIOutputRedactionRule`：输出侧 PII 脱敏，开关 `PII_OUTPUT_REDACTION_MODE`
- `SystemPromptLeakageRule`：检测 LLM 回复中是否泄露系统 prompt 的结构标记、角色设定语句、敏感配置
- `MemoryLeakageRule`：检测 LLM 是否将 MemoryInjector 注入的结构化记忆块原样回吐给用户，命中后剥离记忆块保留正文
- `TruthfulnessRule`：执行真实性规则，详见下节

`check_input` 和 `check_output` 是两个独立的检查入口，前者针对用户输入，后者针对 LLM 输出，规则链通过 `applies_to_input / applies_to_output` 标志自动过滤生效规则。

---

## 反幻觉：TruthfulnessRule

位置：`app/kernel/security/truthfulness_rule.py`

在 Personal 场景里，Agent 有一种特有的错误模式：工具调用实际上没有成功（`executed_truly=False`），但 LLM 生成的回复里用了「已帮你创建了...」「已完成...」这样的完成语气。用户读到这段话会以为事情办好了，实际上什么都没发生。

`TruthfulnessRule` 专门处理这类「幻觉执行」。它接收本轮的 `executed_actions`（`list[ExecutedAction]`），检测 `executed_truly=False` 且回复包含完成短语的场景，按 `EXECUTION_TRUTHFULNESS_MODE` 开关决定是否改写输出。改写策略是保守的：不擦除原文，而是在前面插入澄清话术。澄清话术优先级是 `user_action_required > unavailable_reason > 兜底文案`。

这条规则默认 `off`，需要 `executed_actions` 从上游透传才能激活，是专门为需要执行真实性保证的 Personal 业务场景设计的。

---

## 错误脱敏：ErrorPresenter 与 SystemErrorFilter

位置：`app/kernel/security/error_presenter.py`

一个经常被忽视的安全面：系统错误本身可能是信息泄露的渠道。`ValueError: invalid literal for int()`、`run_id=abc123`、`trace_id=xxx-yyy` 这些内容出现在用户可见的文本里，既暴露了内部实现细节，也可能带出 PII 片段。

`ErrorPresenter` 维护 10 类错误的中文模板（`SAFETY_BLOCKED / INPUT_TOO_LONG / INTENT_AMBIGUOUS / CAPABILITY_UNAVAILABLE / DOWNSTREAM_TIMEOUT / DOWNSTREAM_ERROR / DATA_MISSING / SCHEDULE_DUP / SCHEDULE_INVALID / INTERNAL_BUG`），每类有子分类，通过 `present(category, subcat, ctx)` 统一取模板。业务侧不再自行拼接错误文案，而是统一走这个出口。

`SystemErrorFilter` 是最后一道过滤网。它检测用户可见文本里是否含有英文异常类名（`TypeError / ValueError / RuntimeException`）、明确的 `Traceback` 标记、或内部 ID 模式（`run_id= / trace_id=`），命中即替换为 `INTERNAL_BUG` 的中文模板。命中时日志里只记录 50 字符以内的命中片段，不记录完整原文，避免日志本身成为 PII 泄露的渠道。

两者通过 `get_error_presenter()` 和 `get_system_error_filter()` 暴露进程级单例。

---

## notify_channel 与钉钉熔断

位置：`app/plugins/notification_channel/main.py`

未处理异常和 5xx 需要实时推送给运维群，这是可观测性的一部分，也是安全事件响应的起点。小懂通过 `notify_channel("dingtalk", title, body)` 把消息放进一个进程内的 `queue.Queue`，后台 daemon 线程消费队列再做实际的 HTTP 发送，不阻塞主请求路径。

钉钉推送有环境白名单：只在 `dev / fat / prod` 三个环境开启，`local / uat` 等开发调试环境默认不发，通过 `FAST_ENV` 环境变量判断。队列容量上限通过 `NOTIFY_CHANNEL_QUEUE_MAX` 控制（默认 2000），满时丢弃并记 debug 日志。

有一条使用规则被严格写进了 `CLAUDE.md` 和 lifespan 注释：**`notify_channel` 不能放在模块顶层**。`python main.py` 启动时会将 `main.py` import 两次（一次作为 `__main__`，一次作为 uvicorn 加载），模块顶层的 `notify_channel` 调用会发出两条钉钉通知。这个问题在某次发布事故里出现过，修复方案是把所有 `notify_channel` 调用严格限制在 `lifespan` 的 `async with` 阶段内，只走一次。

---

## 真实张力

安全机制不是免费的，这里把几个真实的张力列出来：

**PII 清洗对召回质量的损耗。** 认知记忆的检索依赖向量相似度，而向量是从文本编码来的。如果文本里的手机号被替换为 `1**********`，这条记忆在「用 phone number 检索」场景下的召回就失效了。`MASK` 策略保留了记忆结构但牺牲了语义完整性，`REJECT` 策略直接丢弃记忆。两种策略各有代价，小懂目前默认 `MASK`，接受召回损耗换取合规。

**脱敏后是否还能复现。** `shadow` 模式在观测期会把命中类型记进日志，但不记原文。这意味着如果要复盘「某次会话里 PII 是怎么走进来的」，日志里只有「hit_types=['phone']」，没有原始号码。这是设计决策，不是疏忽——日志本身也是 PII 可能流出的渠道，用 hit_types 代替原文是在可观测性和合规之间做的取舍。

**不同模块的策略差异如何收口。** 四层清洗各自有独立的环境变量，这让策略可以按场景独立调整，但也意味着需要在部署时保持全局视图：开了 `COMPRESSION_PII_CLEANER_MODE=on` 但没有开 `MEMORY_PII_GUARD_MODE=on`，某条路径的 PII 就依然可以进记忆库。未来可以考虑加一个启动时的策略一致性检查，把四层模式状态统一记录到启动日志里，方便运维核查。

---

## 这一章想留下的一句话

> **安全架构的成熟标志，不是「有多少规则」，而是「每条规则只负责哪一段」**。防线越独立，边界越清晰，出问题时才能快速定位是哪一层失守了，而不是在一个混合了所有逻辑的大过滤器里猜。

接下来请翻到 [第十四章 — 可观测性](/xiaodong-methodology/14-observability/)，看小懂如何在这些防线之外，让系统的每一个决策都可以被事后审查和复盘。

---

[目录](/xiaodong-methodology/) · 上一章：[第十二章 — 模型路由](/xiaodong-methodology/12-model-routing/) · 下一章：[第十四章 — 可观测性](/xiaodong-methodology/14-observability/)
