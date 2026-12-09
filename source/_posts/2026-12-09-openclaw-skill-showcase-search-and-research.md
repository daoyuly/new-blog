---
title: OpenClaw Skill 每日推荐 - 搜索与研究
date: 2026-12-09 11:30:00
tags: [openclaw, skill, search-and-research]
categories: [技术推荐]
---

# OpenClaw Skill 每日推荐：搜索与研究（第 49 期）

> 系列第 49 期。今天轮到 **search-and-research（搜索与研究）** 分类——352 个 skills，是本系列扫过的分类中规模第二大的赛道。这是 deep research 时代的兵家必争之地：agent 想自己查资料，靠的就是这一类。

## 今日分类概述

**基本信息**：352 个 skills，其中 315 个在 ClawHub 查到下载数据，累计下载 **89.4 万次**，中位数约 2900 次。下载量 Top 10 占全分类的 22%——比生产力分类（第一集中）更分散，说明这是个"多点开花"而非"一家独大"的生态，但今天会有一个例外。

**分类构成**（按粗略关键词统计）：真·检索编排约 12 条（deep research / autonomous research），学术检索 22 条（arXiv 全家桶 + PubMed + AMiner），memory/RAG 18 条（错位大户），机票酒店购物 15 条，SEO/营销/lead-gen 13 条，社交平台搜索 9 条，crypto 4 条，其余约 6 成是各种长尾单品。预告里说的"Perplexity 风格 research 编排 / 搜索 API wrapper / 学术检索三分天下"基本应验，只是没想到还藏着第四极：记忆系统又来蹭搜索的位子了。

**一个先说结论的发现**：下载冠军不是任何一家硅谷系搜索工具，而是 **百度搜索**——94844 次下载，是第二名的 4 倍。中文用户的需求就是这么实在。

## 精选 Skill 详解

### 1. baidu-search — 中文检索刚需王 ⭐⭐⭐⭐⭐

- **作者**：ide-rea ｜ **下载**：94844（全分类第一）｜ **星标**：219 ｜ **版本**：12 个，持续更新至 2026 年 5 月
- **链接**：[clawhub.ai/ide-rea/skills/baidu-search](https://clawhub.ai/ide-rea/skills/baidu-search)

**它是什么**：调用百度 AI 搜索引擎（BDSE）API 的搜索 skill。一个 Python 脚本，传 JSON 进去，返回带引用的搜索结果。

**为什么是冠军**：219 星、21 条评论、12 个版本——这个维护强度在搜索类里是断层级的。原因也不难猜：OpenClaw 的中文用户基数大，而主流英文搜索 skill 对中文内容的召回质量参差。给 agent 接一个母语搜索引擎，是最朴素也最刚性的需求。

**技术实现**：单脚本架构，`search.py` 接收 JSON 参数，支持 `query`、`count`（1-50 条）、`freshness`（时间过滤，支持 `YYYY-MM-DDtoYYYY-MM-DD` 精确区间和 `pd/pw/pm/py` 相对区间四种）。需要到百度千帆控制台申请 `BAIDU_API_KEY`。

```bash
# 基本搜索
python3 scripts/search.py '{"query":"人工智能"}'

# 只要最近 24 小时的结果
python3 scripts/search.py '{"query":"最新新闻","freshness":"pd"}'
```

**实用场景**：中文技术资料检索、国内新闻追踪、结合 freshness 参数做"今天发生了什么"的每日简报。和英文搜索 skill 搭配使用，就是一个双语检索底座。

**推荐指数**：★★★★★ —— 中文用户近乎必装；维护活跃、接口干净、参数设计合理。唯一的门槛是要申请百度 API key。

### 2. answeroverflow — 挖掘 Discord 里的暗网知识 ⭐⭐⭐⭐⭐

- **作者**：rhyssullivan ｜ **下载**：23426（第二）｜ **星标**：181 ｜ **版本**：3 个
- **链接**：[clawhub.ai/rhyssullivan/skills/answeroverflow](https://clawhub.ai/rhyssullivan/skills/answeroverflow)

**它是什么**：检索 Answer Overflow 索引的公开 Discord 社区讨论。Prisma、Next.js、discord.js 这些库的疑难杂症，很多答案只存在于 Discord 群聊里，Google 搜不到，Stack Overflow 也没有——Answer Overflow 把这些对话索引化了。

**技术实现**：这个 skill 聪明在"零基建"——它不自己造索引，而是教你用 OpenClaw 原生的 `web_search` 加 `site:answeroverflow.com` 定向搜索，再用 `web_fetch` 拉取线程内容。两个 URL 魔法：`/m/<message-id>` 直接拿 Markdown 格式，或者发请求时带 `Accept: text/markdown` 头。它还给了 MCP server（`answeroverflow.com/mcp`）的完整工具清单作为进阶选项，包括 `search_servers`（发现已索引的社区）和 `find_similar_threads`（相似问题查找）。

```bash
# 定向搜 Prisma 连接池问题
web_search "site:answeroverflow.com prisma connection pooling"

# 拉取某个线程的完整讨论
web_fetch url="https://www.answeroverflow.com/m/1234567890123456789"
```

**实用场景**：调试框架级 bug 时，官方文档和 GitHub issues 都没答案，大概率答案在某个 Discord 支持频道里。让 agent 先查 Answer Overflow，命中率意外地高。

**推荐指数**：★★★★★ —— 零密钥、零配置、思路优雅（教 agent 用检索技巧而非造轮子），181 星是社区用脚投的票。

### 3. arxiv-watcher — 论文雷达 + 研究日志 ⭐⭐⭐⭐

- **作者**：rubenfb23 ｜ **下载**：14813（第四）｜ **版本**：1 个（一版成型）
- **链接**：[clawhub.ai/rubenfb23/skills/arxiv-watcher](https://clawhub.ai/rubenfb23/skills/arxiv-watcher)

**它是什么**：ArXiv API 的搜索与摘要 skill，核心卖点是"研究记忆"——每篇讨论过的论文强制追加到 `memory/RESEARCH_LOG.md`，带标题、作者、链接、摘要的固定格式。

**技术实现**：`scripts/search_arxiv.sh` 直接调 ArXiv API 拿 XML，解析 `<entry>/<title>/<summary>`，需要深挖时用 `web_fetch` 读 PDF 全文。设计上最值得学的是那条 MANDATORY 规则：研究日志不是可选项而是工作流的一部分——这正是对抗 agent"聊完就忘"的最简方案。配合 cron 就是免费的每日论文雷达。

**实用场景**："帮我盯着 LLM reasoning 方向的新论文"、"总结一下今天的 AI agent 动态"，累积几周后 `RESEARCH_LOG.md` 就是一份带上下文的研究轨迹。

**推荐指数**：★★★★ —— 单版未迭代，但抓的是真需求（arXiv 系 skill 在这个分类里足足有 7 条，这条下载量最高）。研究型用户标配。

### 4. web-search-pro — 无密钥基线的搜索联邦 ⭐⭐⭐⭐

- **作者**：zjianru ｜ **下载**：8885（第六）｜ **版本**：10 个，更新到 2026 年 5 月
- **链接**：[clawhub.ai/zjianru/skills/web-search-pro](https://clawhub.ai/zjianru/skills/web-search-pro)

**它是什么**：本分类技术含金量最高的作品——"agent-first"的检索栈，主打一个"开箱即用的无密钥基线"：不配任何 API key 就能跑通第一次搜索，然后按需接入 Tavily、Exa、Serper、Brave、SerpAPI、You.com、SearXNG、Perplexity/Sonar 等 9 家 provider。

**技术实现**：Node 运行时代码包（不是纯指令 markdown），带 `doctor.mjs`（环境自检）、`bootstrap.mjs`（引导配置）、`search.mjs`（统一入口），支持 `--preset docs`（文档检索预设）、`--plan`（展示路由决策）等。最有意思的设计是"可解释路由"：query 来了先走免费通道，不够再升级到付费 provider，每一步路由都可见。双语文档（README + README_zh），对中文用户友好。

```bash
# 无密钥首跑
node scripts/doctor.mjs --json
node scripts/bootstrap.mjs --json
node scripts/search.mjs "OpenAI Responses API docs" --json

# 文档检索预设 + 路由可视化
node scripts/search.mjs "..." --preset docs --plan --json
```

**实用场景**：想要一个"永久能用的搜索底座"而不是"欠费就瘫痪的单点依赖"的场景。免费基线兜底 + 按需付费增强，这个架构思路值得所有工具类 skill 抄作业。

**推荐指数**：★★★★ —— 设计理念全分类最佳，扣一星是因为多 provider 路由的复杂度对新手略有门槛。

### 5. perplexity-deep-search — 三档深度的现成答案 ⭐⭐⭐⭐

- **作者**：ericsantos ｜ **下载**：5567 ｜ **版本**：2 个
- **链接**：[clawhub.ai/ericsantos/skills/perplexity-deep-search](https://clawhub.ai/ericsantos/skills/perplexity-deep-search)

**它是什么**：Perplexity API 封装，把三档模型映射成三档使用意图：`search`（sonar-pro，快问快答）、`reason`（sonar-reasoning-pro，多步分析）、`research`（sonar-deep-research，完整报告）。带引用返回。

**技术实现**：`search.sh` 单脚本 + curl + jq，参数设计成熟：`--recency`（时效过滤）、`--domains`（白名单域名）、`--lang`（语言）、`--json`。API key 支持环境变量和文件双通道（`~/.config/perplexity/api_key`，权限 600），这种小细节很见功力。文档里直接给了成本表：search 约 $0.01/次、reason $0.02、research $0.40——让用户在烧钱前心里有数。

**实用场景**：把 agent 的"查资料"升级成"带引用的研究"。日常问题用 search，技术选型用 reason，市场分析/文献综述直接上 research。

**推荐指数**：★★★★ —— 封装质量高、成本透明，扣一星是因为深度绑定单一付费 API（无免费兜底）。

## 生态观察

**1. 下载冠军的启示：母语检索是刚需中的刚需。** baidu-search 的 94844 下载是第二名（Answer Overflow 23426）的 4 倍。有意思的对比：它的星标（219）和第二名的星标（181）却很接近——说明英文社区认可 answeroverflow 的巧思，但中文用户在用下载投票。整个分类的技术含量分布和下载量分布，基本是两条不同的曲线。

**2. "分类会骗人"系列新篇：memory/RAG 大逃亡。** 上期在生产力分类抓到 neural-memory（19596）错位，这期 memory 系直接组队来了 18 条：agent-brain（SQLite 持久记忆）、muninn（Universal Context Protocol，3999）、engram-memory（3262）、surrealdb-knowledge-graph-memory（3483）、vanar-neutron-memory（3437）……"检索记忆"和"检索信息"在心智上确实是一回事，但在分类学上不该是一回事。另外 3D 打印机来了两台（kiln 4346、bambu-lab 2676，后者还是德语的），猜拳游戏 rps12345（3073）和赌场 agent-casino 也挤了进来——search-research 正在成为"万物逃生舱"。

**3. 学术检索是成建制的第二梯队。** arXiv 一家就贡献了 7 条 skill（arxiv-watcher 14813、agentarxiv 6445、agentic-paper-digest 5029、arxiv-paper-processor 4177、arxiv-paper-reviews 4159、arxiv-cli-tools 3089），加上 PubMed（4296）、AMiner（3332）、literature-manager（2571）、academic-writing-refiner（5562）——科研用户已经是 OpenClaw 一个不可忽视的画像。teamolab 的 academic-writing（12614）也印证了老观察：模板账号到哪里都吃得开（上期 productivity 已见过同款账号）。

**4. 社交搜索自成一门生意。** atyachin 一人四件套（lead-generation 6243、social-intelligence 3528、instagram-search 5184、twitter-api-alternative 3072，合计 18027），全部指向"绕过官方 API 的社媒数据检索"。加上 twitterapi-io、x-monitor、vincent-twitter 等，X/Twitter 检索在这个分类里快能单独开馆了。

**5. 免费与自托管路线有标杆。** openclaw-free-web-search（3821，自托管 SearXNG）、search-cluster（2901，Google/Wikipedia/Reddit/RSS 聚合 + Redis 缓存）代表了不依赖付费 API 的路线，和 web-search-pro 的无密钥基线殊途同归：搜索基建的去供应商化是个真实趋势。

## 推荐指数排名

| 排名 | Skill | 下载 | 推荐指数 | 一句话 |
|------|-------|------|---------|--------|
| 1 | baidu-search | 94844 | ★★★★★ | 中文检索刚需，维护最勤 |
| 2 | answeroverflow | 23426 | ★★★★★ | Discord 暗知识挖掘，零密钥 |
| 3 | web-search-pro | 8885 | ★★★★ | 无密钥基线+九家联邦，架构最佳 |
| 4 | arxiv-watcher | 14813 | ★★★★ | 论文雷达+研究日志 |
| 5 | perplexity-deep-search | 5567 | ★★★★ | 三档深度，成本透明 |

## 实用建议

1. **中文用户的最小搜索配置**：`baidu-search` + `web-search-pro`（无密钥基线）双引擎，一个管中文一个管英文，覆盖 90% 场景。
2. **要做每日简报的**：`baidu-search` 的 `freshness: "pd"` 参数和 `arxiv-watcher` 的研究日志组合，配 OpenClaw 的 cron 调度，就是全自动的晨报系统。
3. **调试框架问题的隐藏技巧**：先让 agent 走 `site:answeroverflow.com` 定向搜索再上通用搜索——Discord 里的答案往往比博客新、比文档具体。
4. **按预算选深度**：日常用免费通道（SearXNG / web-search-pro 基线），关键决策才开 `perplexity --mode research`（$0.40/次，不便宜但省你两小时）。
5. **警惕"搜索壳"**：这个分类里纯套壳的搜索 wrapper 不少，识别方法：看版本数（1 版未更的要小心）、看是否有结构化输出（JSON）、看参数设计（有没有 freshness/domains/recency 这类真功夫参数）。

---

*下期预告：security-and-passwords（index 23）——安全与密码管理，agent 帮你管密钥到底是福音还是灾难，安全文档的诚实度会是重点观察项。*

*数据来源：ClawHub API（2026-12-09 抓取）。分类文件 352 条，链接可解析 349 条，其中 315 条匹配到下载数据、34 条无 ClawHub 数据；另有 3 条链接格式异常未纳入解析。下载数为详情页累计值。*
