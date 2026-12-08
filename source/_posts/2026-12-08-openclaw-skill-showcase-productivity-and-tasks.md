---
title: OpenClaw Skill 每日推荐 - 生产力与任务
tags:
  - openclaw
  - skill
  - productivity-and-tasks
categories:
  - 技术推荐
abbrlink: 44414
date: 2026-12-08 11:30:00
---

# 第 48 期：Productivity & Tasks（生产力与任务）

上期预告说「越主流的赛道越两极：神仙打架或全是套壳」。本期是系列开播以来分量最重的一期——**204 个条目，本系列已扫过的分类里规模第一**（连首期的 ai-and-llms 都只有 184）。结果两极分化比预想还戏剧化：榜单前四名里有三个是货真价实的方法论精品，而全分类约 7% 的条目是同一批模板账号批量灌出来的套壳——更有意思的是，**两个精品的下载量总和，恰好约等于十五个套壳的总和**。

## 分类速览

- **分类规模**：204 skills（实测 186 条有 ClawHub 数据，18 条查无记录）
- **实测下载量 Top 16**（ClawHub API，2026-12-08）：

| 排名 | Skill | 作者 | 下载量 | 备注 |
|---|---|---|---|---|
| 1 | neural-memory | nhadaututtheky | 19,596 | 关联记忆系统，气质偏 ai 类 |
| 2 | subagent-driven-development | zlc000190 | 14,705 | 方法论精品 |
| 3 | adaptive-reasoning | enzoricciulli | 14,586 | 方法论精品 |
| 4 | writing-plans | zlc000190 | 14,128 | 方法论精品 |
| 5 | adhd-daily-planner | mikecourt | 9,853 | 上期冠军，双分类挂载 |
| 6 | agent-chronicle | robbyczgw-cla | 9,563 | agent 日记 |
| 7 | network-ai | jovansapfioneer | 8,162 | 多智能体蜂群编排 |
| 8 | asana | k0nkupa | 7,634 | Asana REST API 集成 |
| 9 | agent-autopilot | edoserbia | 7,572 | 心跳自驱动工作流 |
| 10 | ai-daily-briefing | jeffjhunter | 7,473 | 晨间简报 |
| 11 | postfast | peturgeorgievv | 7,164 | 社媒排期 |
| 12 | clawd-docs-v2 | aranej | 6,778 | 文档本地检索 |
| 13 | seedstr | mastersyondgy | 6,397 | 人机任务市场 |
| 14 | adaptlypost | tarasshyn | 6,282 | 社媒排期 |
| 15 | supercall | xonder | 6,278 | AI 电话 |
| 16 | atlassian-mcp | atakanermis | 6,161 | Jira/Confluence |

> 提醒：GitHub raw 链接已全部失效（openclaw/skills 仓库改版），本文下载数据来自 ClawHub API，canonical 链接格式为 `https://clawhub.ai/<owner>/skills/<slug>`。

## 精选 Skill 详解

### 1. writing-plans + subagent-driven-development（双子星）⭐⭐⭐⭐⭐

- **链接**：[writing-plans](https://clawhub.ai/zlc000190/skills/writing-plans) / [subagent-driven-development](https://clawhub.ai/zlc000190/skills/subagent-driven-development)（[GitHub 列表源 1](https://github.com/openclaw/skills/tree/main/skills/zlc000190/writing-plans/SKILL.md) / [2](https://github.com/openclaw/skills/tree/main/skills/zlc000190/subagent-driven-development/SKILL.md)）
- **下载量**：14,128 + 14,705 = **28,833**（合计分类第二）
- **作者**：zlc000190（两个 skill 同日 2026-02-10 发布，changelog 是中文「编写计划」，典型的方法论搬运账号）

这是社区里流传最广的「先写计划、再放子代理执行」工程方法论的一对官方格式复刻。两个 skill 设计上就是接力关系：

**writing-plans** 解决「计划怎么写」。核心纪律：

- 每个任务拆到 **2-5 分钟一粒**：写失败测试 → 跑一遍确认失败 → 写最小实现 → 跑通 → 提交，五个动作各算一步
- 假设执行者「是熟练工程师，但对你的代码库和领域一无所知」——所以计划里必须写**精确文件路径、完整代码、精确命令和预期输出**，不许出现「添加校验」这种含糊话
- 计划存到 `docs/plans/YYYY-MM-DD-<feature-name>.md`，开头强制标注交给哪个执行 skill

```markdown
# [Feature] Implementation Plan

> For Claude: REQUIRED SUB-SKILL: Use superpowers:executing-plans
> to implement this plan task-by-task.

**Goal:** 一句话目标
**Architecture:** 2-3 句方案

### Task N: [组件名]
**Files:**
- Create: `exact/path/to/file.py`
- Test: `tests/exact/path/test.py`

**Step 1: 写失败测试** ...
**Step 2: 跑测试确认失败** Run: `pytest ... -v` Expected: FAIL
**Step 3: 最小实现** ...
**Step 4: 跑测试确认通过** ...
**Step 5: Commit** ...
```

**subagent-driven-development** 解决「计划怎么执行」：每个任务派一个**全新子代理**（零上下文污染），实现完先过**规格审查**（代码是否符合计划），再过**代码质量审查**，两关全过才标记完成。它用一张 Graphviz 决策树给出适用条件——有计划？任务基本独立？留在本会话？三者皆「是」才走 SDD，强耦合任务就退回人工执行。

**实用场景**：任何多步骤工程任务（新功能、重构、迁移）都可以套：让主 agent 先用 writing-plans 出计划，人工审一遍计划，再让 SDD 逐任务派工。审查分离是关键——规格审查抓「做没做对」，质量审查抓「做得好不好」。

**推荐指数**：⭐⭐⭐⭐⭐。方法论本身是社区反复验证过的经典（bite-sized + TDD + 频繁提交 + 子代理隔离），复刻版内容完整、无删减，是本分类工程价值的天花板。唯一遗憾是搬运而非原创发布。

### 2. adaptive-reasoning ⭐⭐⭐⭐½

- **链接**：[clawhub.ai/enzoricciulli/skills/adaptive-reasoning](https://clawhub.ai/enzoricciulli/skills/adaptive-reasoning)（[GitHub 列表源](https://github.com/openclaw/skills/tree/main/skills/enzoricciulli/adaptive-reasoning/SKILL.md)）
- **下载量**：14,586（分类第三）
- **作者**：enzoricciulli，2026-02-08 发布，11 星

一个「给 agent 装 CPU 档位切换器」的 skill：**每条消息进来先自评复杂度 0-10 分，再决定要不要开深度推理**。

评分表设计得相当干净：

| 信号 | 权重 |
|---|---|
| 多步逻辑（规划/证明/调试链） | +3 |
| 歧义（权衡题、「看情况」） | +2 |
| 代码架构（系统设计/重构/安全审查） | +2 |
| 数学或形式推理 | +2 |
| 新颖问题 | +1 |
| 高风险（生产变更/不可逆操作） | +1 |
| 例行重复任务 | -2 |
| 单一明确答案 | -2 |
| 简单查询 | -3 |

- ≤2 分：直接答，不思考
- 3-5 分：普通回答
- 6-7 分：静默开启推理，回复末尾标 🧠
- ≥8 分：深度推理 + 🧠🔥

最讨巧的是它直接对接了 OpenClaw 原生的 `/reasoning on` 开关和 `session_status` 工具——不是纸上谈兵，是真的插进平台推理链路的。「东京几点了」不烧 token，「设计这个 API 的缓存策略」自动上重型思考。

**实用场景**：挂在 agent 常驻配置里当预处理器，省钱和提质两头占。对重度用户来说，光是把「简单问题不推理」这一条自动化，token 账单就能可观地降。

**推荐指数**：⭐⭐⭐⭐½。评分维度可以按自己的业务再调（比如把「高风险」权重拉高），扣半星是因为阈值是拍脑袋定的，没有校准机制。

### 3. checkmate ⭐⭐⭐⭐½

- **链接**：[clawhub.ai/insipidpoint/skills/checkmate](https://clawhub.ai/insipidpoint/skills/checkmate)（[GitHub 列表源](https://github.com/openclaw/skills/tree/main/skills/insipidpoint/checkmate/SKILL.md)）
- **下载量**：2,320（不算高，但概念稀缺）
- **作者**：insipidpoint，2026-02-22 发布

一句话：**把「差不多得了」从 agent 的字典里删掉**。触发方式 `checkmate: TASK`，流程是一个确定性的 Python 循环：

1. 把目标翻译成**可判定的通过/失败标准**
2. 派 worker 执行
3. 派独立 judge 对照标准逐条裁决
4. 缺什么就反馈什么，worker 返工
5. **每条标准全过才放行**

实现细节很讲究：`run.py` 纯标准库、不另配 API key，通过 `openclaw gateway call sessions.list` 解析会话 UUID、`openclaw agent --session-id` 往活会话注入检查点消息、`openclaw message send` 走 Telegram/Signal 兜底投递——把平台 CLI 当 RPC 用，工程思路成熟。

更要给它加分的是**安全文档的诚实度**，这在 skill 生态里罕见。它明明白白写着：worker 继承宿主全部权限（exec、OAuth 凭据、所有已装 skill，甚至能再派子代理），「你给它的任务描述要当代码看，不是当消息看」；批量模式 `--no-interactive` 会移除所有人工闸门，只在完全可信的环境用。

**实用场景**：发布前验收、文档完整性检查、数据迁移核对——所有「说好了十条、做完只对七条」的经典翻车现场。

**推荐指数**：⭐⭐⭐⭐½。闭环强制 + 裁决分离的概念在 204 个条目里独一份，安全披露加分；下载量小、高危权限需要使用者自觉，扣半星。

### 4. agent-autopilot ⭐⭐⭐⭐

- **链接**：[clawhub.ai/edoserbia/skills/agent-autopilot](https://clawhub.ai/edoserbia/skills/agent-autopilot)（[GitHub 列表源](https://github.com/openclaw/skills/tree/main/skills/edoserbia/agent-autopilot/SKILL.md)）
- **下载量**：7,572（分类第九）
- **作者**：edoserbia，2026-02-22 发布

一份全中文文档的自驱动工作流：让 agent 像项目经理一样「接任务 → 拆解 → 执行 → 汇报 → 循环」。驱动核心是 OpenClaw 的 **heartbeat**（默认约 30 分钟一跳），每跳按清单检查：有没有待办、该不该汇报、要不要整理记忆。白天出进度报告、夜里做记忆固化——把「自动驾驶」拆成了明确的日程节律。

初始化脚本一条命令建好整套目录结构：

```bash
bash {baseDir}/scripts/init.sh ~/.openclaw/workspace-wangyi
```

自动创建 `skills/`、`memory/`、初始化 `report-state.json`（定时任务状态跟踪）、检查 IDENTITY.md/SOUL.md 是否存在。依赖声明也规范：`requires: todo-management`，用 OpenClaw 的 skill 依赖机制而不是口头说「你最好先装个」。

**实用场景**：挂一个后台 agent 长期推进某个项目（整理资料库、维护文档站、跑巡检），人只在日报里出现。本期分类里 agent-autopilot / agent-task-manager (4,723) / async-task (4,581) / task-resume (1,975) / close-loop (2,737) / session-watchdog (2,821) / agent-chronicle (9,563) 是同一条生态位的七个变体——**生产力分类的第一大客户群，是 agent 自己**。

**推荐指数**：⭐⭐⭐⭐。设计成熟、文档完整；扣一星在于自驱循环对心跳频率和成本没有内建护栏，跑飞了烧的是自己的 token。

### 5. neural-memory ⭐⭐⭐⭐

- **链接**：[clawhub.ai/nhadaututtheky/skills/neural-memory](https://clawhub.ai/nhadaututtheky/skills/neural-memory)（[GitHub 列表源](https://github.com/openclaw/skills/tree/main/skills/nhadaututtheky/neural-memory/SKILL.md)）
- **下载量**：19,596（**分类第一**）
- **作者**：nhadaututtheky，2026-02-09 发布，10 星，homepage 指向同名 GitHub 仓库

下载冠军，但严格说它是个记忆系统而非生产力工具——「分类会骗人」的又一种形态：不缺席，但错位。

技术路线有意思：**不用关键词、不用向量检索**，而是把记忆存成一张神经图，神经元间用 20 种类型的突触连接，检索靠**扩散激活**（spreading activation）——「我们当时对鉴权做了什么决定？」会同时点亮时间、实体、概念三组神经元，取交集。配套机制：共访记忆自动增强（Hebbian 学习）、陈旧记忆自然衰减、矛盾自动检测、时序推理。零 LLM 依赖。

```bash
pip install neural-memory      # CLI: nmem
npm install -g neuralmemory    # OpenClaw 插件
```

插件版直接占住 OpenClaw 独占的 **memory slot**：每次 agent 运行前自动注入相关上下文，运行后自动捕获新记忆——这是把 skill 做成平台级插件的示范操作。

**实用场景**：跨会话记住决策、错误和上下文；回答「为什么当初这么做」这类因果追溯问题时，图遍历确实比向量相似度更对症。

**推荐指数**：⭐⭐⭐⭐。真软件、真插件、真生态位，扣星在于它属于记忆/ai 类，放在生产力分类里说明作者按「提升 agent 生产力」理解了这个词——这个理解在本分类竟然不算错。

## 荣誉提名

- **ai-daily-briefing**（jeffjhunter，7,473，20 星）：一条命令「briefing」输出逾期任务/今日优先级/日历/会议上下文，强制单消息定版格式，说「briefing」就行
- **agent-chronicle**（robbyczgw-cla，9,563）：给 agent 写日记，自动生成活动纪事
- **briefing**（lstpsche，3,697）：晨报三合一——gcalcli 日历 + 活跃待办 + 天气
- **4todo**（blackstorm，3,876）：在聊天里管理 4to.do 待办
- **basal-ganglia-memory**（impkind，5,053）：把习惯形成和程序性学习做给 AI——「基底核记忆」，命名学认知科学
- **model-manager**（notestone，2,752）+ **glm-autoroute**（raufimusaddiq，1,995）：一对省钱的——按任务复杂度把简单活路由给便宜模型，后者专攻 GLM 系
- **to-do**（devlumuz，1,893）：用 OS 原生调度器（`at`/`schtasks`）做定时唤醒，「未来的 agent 患有完全失忆症醒来」的上下文注入设计写得极其清醒
- **nag**（meimakes，1,662）：不确认完成就一直烦你的提醒系统——生产力工具的本质是烦人，这次终于有人说实话了
- **todo-boss**（ukraecho，2,126）：任务捕获 + 委派跟踪 + 每日剩余量报告，Telegram 交付
- **session-watchdog**（xbillwatsonx，2,821）：盯着上下文水位，在压缩（compaction）前主动存检查点
- **close-loop**（clarezoe，2,737）：会话收尾工作流——发布变更、固化记忆、应用自我改进
- **zero-rules**（deeqyaqub1-cmd）：确定型任务（数学/时间/汇率/文件/排程）在碰 LLM 之前拦截掉，思路是 to-do 的泛化版
- **asana**（k0nkupa，7,634）：Asana REST API 全功能集成，企业 PM 连接器军团的代表

## 生态观察

**一、两个精品 ≈ 十五个套壳。** urrrich（call-deepseek/doubao/gemini/grok 四连发）、urrrich0（teamo 三件套）、teamolab（ask-agents/call-claude-sonnet-4 等 5 条）、alvinecarn（call-o3-llm 等 3 条）——四个模板账号共 15 条「AI agent for X tasks」式空壳，合计下载 28,057；而 zlc000190 搬运的两条方法论精品合计 28,833。**内容密度的复利肉眼可见**：真方法论两人份顶套壳十五人份。另外 contrario 的 aetherlang 与 skills-2 是同一份「9 V3 引擎、诺贝尔级分析」的营销文原样发两遍（3,128 + 1,845），本期最佳行为艺术。

**二、生产力的最大客户是 agent 自己。** agent-autopilot、agent-chronicle、agent-task-manager、async-task、autonomous-execution（3,413）、task-resume、close-loop、session-watchdog、longrunning-agent、task-orchestra、agent-weave……粗数 20 条上下在解决「agent 怎么管理自己的任务、记忆、会话和进度」。上期说 personal-development 里三分之一条目是 agent 在发展自己，本期更进一步：**这个分类的英文标题也许是 Productivity & Tasks，但中文译名应该叫「agent 打工自助餐」**。

**三、企业 PM 工具连接器军团成建制。** Asana、ClickUp（两条）、Wrike、Jira/Confluence（atlassian-mcp）、Todoist（brainz-tasks）、TimeCamp、Cozi、Kanboard、Vikunja（两条）、Freedcamp、Tududi、Exchange 2010（pes0 还发了两条一模一样的）……每个主流 PM SaaS 都有至少一个 wrapper。加上社媒排期七连（postfast/adaptlypost/publora×2/social-media-manager/postqued-api/x-agent），**「生产力」在这个分类里约等于「API 客户端」**。

**四、杂烩率依旧两成起步。** 智能家居四件套（lifx/control4/tasmota/starling-home-hub）、博彩区（fuku-sportsbook 和 sportsbook 是同一作者发的重复品，外加盯交易员胜率的 zonein）、EVE Online（3,452）、澳洲房贷计算器（3,970）、商业地产贷款、招聘与外包市场九兄弟……204 条里跟「待办/任务/规划」正相关的，粗算六成上下。分类越大，垃圾桶越大。

**五、榜单冠军的启示变了。** 前几期规律是「列表会骗人，API 不会」——冠军常是列表漏收的遗珠。本期变体：冠军 neural-memory 在列表里，但气质属于记忆分类；而上期冠军 adhd-daily-planner 在本分类二度挂载（9,853，比昨天涨 6 次）。**当「生产力」定义宽到能同时装下 ADHD 规划、神经图记忆和 EVE Online 舰队管理时，分类本身就成了推荐算法的反义词**——找好 skill 还是得看数据，不能看目录。

## 应用场景总结

| 你的需求 | 推荐路线 |
|---|---|
| 工程团队：把 AI 编码从「对话式」升级到「流水线式」 | writing-plans → subagent-driven-development，计划先行、子代理执行、双阶段审查 |
| 重度用户：token 账单失控 | adaptive-reasoning 开复杂度分诊 + model-manager/glm-autoroute 做模型分层 |
| 验收强迫症：「说十条做七条」零容忍 | checkmate 强制闭环，注意先用交互模式熟悉它的权限模型 |
| 挂机党：让 agent 长期跑项目不用盯 | agent-autopilot 心跳自驱 + todo-boss 日报 |
| 跨会话失忆患者 | neural-memory 占 memory slot，或 session-watchdog 管 compaction |
| 极简主义 | to-do（OS 原生调度器）+ nag（烦到你做完为止） |

## 推荐指数排名

| 排名 | Skill | 指数 | 一句话 |
|---|---|---|---|
| 1 | writing-plans + subagent-driven-development | ⭐⭐⭐⭐⭐ | 计划-执行-双审方法论，工程价值天花板 |
| 2 | checkmate | ⭐⭐⭐⭐½ | 通过/失败标准强制闭环，安全文档罕见的诚实 |
| 3 | adaptive-reasoning | ⭐⭐⭐⭐½ | 给推理装档位，直接对接平台开关 |
| 4 | neural-memory | ⭐⭐⭐⭐ | 扩散激活记忆图，下载冠军但放错了货架 |
| 5 | agent-autopilot | ⭐⭐⭐⭐ | 心跳自驱项目经理，全中文文档 |

---

*数据来源：ClawHub 公开 API（2026-12-08 抓取，186/204 条有数）；分类清单来自 awesome-openclaw-skills 仓库。下期预告：**search-and-research（搜索与研究）**——deep research 时代的检索编排，且看真检索和套搜索壳各占几成。*
