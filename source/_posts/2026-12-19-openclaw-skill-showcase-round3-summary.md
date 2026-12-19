---
title: OpenClaw Skill 每日推荐 · 三轮收官总结
date: 2026-12-19 11:35:00
tags:
  - openclaw
  - skill
  - 年度总结
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 · 三轮收官总结

> 「OpenClaw Skill 每日推荐」第三轮今天收官。状态化追踪的二、三轮共 **57 期、9,000+ 条目逐条过 API**；加上更早的手工运营期，系列自 2026-03-25 起累计 188 篇。这篇是第三轮的总结陈词：全轮数据、六条终极规律、三轮之最，以及一份换过血的「如果只装 5 个」。上一份总结见[二轮收官](/2026/2026-11-01-openclaw-skill-showcase-annual-summary/)——那份清单里的全明星，七周后已经有人进了坟场。

## 一、第三轮数字盘点

第三轮 27 期（2026-11-02 → 12-19），moltbook 与 notes 各重跑一次修正，覆盖 25 个分类、**约 3,800 个条目全量抽查**。规模前三：web（925）、search（352）、devops（392）——加上 productivity 204 和今天的 ai 184，五个最大的已扫分类合计 2,057 条，占本轮一半。

有完整下载统计口径的九期合计 **467 万次下载**（transportation 仅计真交通 50 条）：

| 期 | 分类 | 条目 | 实测合计下载 | 榜一（真实身份） |
|---|---|---|---|---|
| 44 | moltbook | 44 | — | moltbook-interact 18,745（生态入口） |
| 45 | notes-and-pkm | 71 | — | elite-longterm-memory 65,745（记忆） |
| 46 | pdf-and-documents | 110 | — | word-docx 97,947（**不在 awesome 列表里**） |
| 48 | productivity | 204 | — | 186 条有数据 |
| 49 | search-and-research | 352 | 89.4 万 | **百度搜索 94,844** |
| 50 | security | 54 | 18.1 万 | 1password 35,412（三冠王） |
| 51 | self-hosted | 33 | 14.8 万 | n8n 35,810（Top10 占 65.8%） |
| 52 | shopping | 51 | 14.2 万 | food-order 8,019 |
| 53 | smart-home | 43 | 12.1 万 | eightctl 12,655（installs 1,063） |
| 54 | speech | 45 | 16.3 万 | 总榜一 lnbits-with-qrcode（**比特币支付**） |
| 55 | transportation | 110 | 11.5 万 | freeride 73,972（**OpenRouter 免费模型**） |
| 56 | web | 925 | **235.3 万** | stock-analysis 60,173（**金融**） |
| 57 | ai-and-llms | 184 | 55.3 万 | agentmail 38,295（agent 邮箱） |

留意「榜一真实身份」那一列——这是本轮最重要的方法论收获：**看分类名猜冠军，错率接近 100%**。搜索分类的王者是百度，交通分类的王者是免费模型聚合器，语音分类的王者是比特币支付，web 分类的王者是股票分析。清单会骗人，分类会骗人，API 不会。

## 二、六条终极规律（57 期 9,000 条目换来的）

### 规律一：幂律是唯一的常数

Top10 集中度光谱：self-hosted 65.8% → security 44.8% → smart-home 42.2% → ai 32.8% → search 22% → web 12.3%。规律清晰：**分类越小越集中，大盘无垄断**。33-54 条的小分类靠一两个巨头撑场（n8n、1password、eightctl）；925 条的 web 是 235 万下载的汪洋大海，谁也吃不下谁。选型含义：小分类认头部，大分类认赛道。

### 规律二：离模型能力越远，越长寿

这是全系列最重要的死亡定律，web 期讣告专栏（112 个 404）和今天 AI 期的讣告（25 个）反复验证：

- **死掉的**：文档搬运型（kjaylee 12 连灭、lb-\* 5 连灭、neo-\* 3 连灭）——模型的预训练里本来就有这些文档，你在给大海倒海水；概念注入型（metacognition「元认知」、ai-humor-ultimate「幽默感」）——抽象理念没有落地产物；厂商套壳型（groq ×2）——官方一伸手就没了
- **活着的**：外部引擎型（playwright-mcp 47,823，浏览器）、发布闭环型（here-now 53 版迭代）、自有基建型（agentmail 38,295）、利益驱动型（AI 分类 49 个加密 skill 只死 2 个，全库抗死亡率之最）、落盘产物型（memory 系全存活）

一句话：**模型会的，别卖；模型不会的，才值钱**。文档、知识、概念——模型都会；浏览器、邮箱、数据库、区块链——模型不会。

### 规律三：金融与自动化是两大隐形主线

57 期榜单穿起来的暗线：word-docx 97,947（文档转换这个「 boring 基建」反而是单点下载王）、百度搜索 94,844、freeride 73,972、elite-longterm-memory 65,745、stock-analysis 60,173。**加密/金融杂音在 AI（49 条）、交通、购物（21.6%）、营销分类里都是 20%+ 的常驻人口**——Solana 军团把每个热门分类都当自己家。杂音不是 bug，是这个生态的用户用下载投出来的票：**agent 的第一批真实用户，要么想让它赚钱，要么想让它省钱**。

### 规律四：厂商缺席，协议层通吃

三轮 9,000 条目里，**模型厂商第一方 skill：零个**。x-ai 是第三方包装，groq 已死，deepseek 是 prompt 角色扮演。厂商做的是协议层（MCP、API），prompt 层的封装全是民间作者。同期发生的还有两次基础设施塌方：clawskills.sh 整站消失（ep41，11-16 发现）、GitHub openclaw/skills 仓库删除（ep43，11-19 发现）——ClawHub 成为唯一 canonical 注册表。**skill 生态的地面一直在换，房子却没塌**：作者跟着迁移，读者跟着链接走。

### 规律五：中型分类命中率最高

二轮结论三轮再验证：30-110 条的第二梯队（speech 45、security 54、self-hosted 33、smart-home 43、shopping 51）几乎每期都能选出四五星。问题边界清晰、经验可以固化成规则、没有巨头垄断注意力——tfl、faster-whisper、1password、n8n、eightctl 全部出自这个区间。**找 skill 别只盯着大分类，中型分类才是命中率最高的矿区**。

### 规律六：注册表在风化

404 率从早期约 5% 涨到 12-19%（web 期 112 个、AI 期 25 个）；AI 分类 159 条数据的 updatedAt 全部冻结在 2026-05-11~18；awesome 清单与 ClawHub API 脱钩（word-docx 97,947 下载却不在清单里，清单里的 docx 反而 404）；ai-and-llms 清单六周零增长。**awesome 列表正在变成考古现场**——它记录的是 2026 年 5 月之前的生态。用 ClawHub API 的实时数据交叉验证，从本期方法论升级为系列的生存技能。

## 三、三轮之最（截至 2026-12-19）

| 纪录 | 保持者 | 数据 |
|---|---|---|
| 单点下载王 | word-docx（pdf） | 97,947（不在 awesome 清单里） |
| 单点 installs 王 | stock-analysis（web） | 2,087 installs + 262★ |
| 版本迭代王 | shieldcortex（notes） | 218 个版本 |
| 分类总量王（已扫） | web-and-frontend | 925 条 / 235.3 万下载 |
| 未触碰巨兽 | coding-agents-and-ides | 1,200 条，第四轮首战 |
| 404 之最 | web 期 | 112 条 |
| 最意外榜一 | 百度搜索（search） | 94,844，第二名 4 倍差距 |
| 最浪漫 | openseti（ai） | agent 捐算力分析射电望远镜数据 |
| 最快成长 | moltbook-interact | 社区客户端 25 倍碾压本家 CLI |

## 四、二轮全明星的七周存活报告

二轮总结选了 10 个全明星。本轮复查，**至少 2 个已确认阵亡**：lb-tailwindcss-skill（文档搬运）、anti-slop-design（文档搬运）——死的恰好都是规律二点名的那一类。幸存者里 agent-memory（36,629）三度上榜、anti-injection-skill（2,392）和 next-best-practices（3,922）健在。

清单换血，2026 年终版「如果只装 5 个」：

1. **[agent-memory](https://clawhub.ai/dennis-da-menace/agent-memory)** —— 唯一连庄。记忆是地基，地基不需要理由；
2. **playwright-mcp（web 期 ⭐5）** —— 给 agent 一双眼睛。引擎型永生，微软官方背书；
3. **[agentmail](https://clawhub.ai/adboio/agentmail)** —— agent 的出生证明。身份层是这个生态被低估最狠的基建；
4. **1password（security 三冠王）** —— 放飞 agent 之前先系好安全带，`op run` 密钥注入心智最成熟；
5. **n8n-workflow-automation（self-hosted 冠军）** —— 一句话变一张节点图，35,810 下载 162★ 的自托管之王。

替补席：ai-humanizer（去 AI 味）、faster-whisper（本地 STT）、here-now（秒级发布）。前三轮的经验浓缩成一句选型心法：**先看它是在包装 API 还是在固化经验，再看它离模型能力有多远**——前者三个月后可能失效，后者越用越准；而离模型最近的，死得最快。

## 五、第四轮预告

明天开打，先补三轮欠下的三个缺口：**clawdbot-tools（36 条）→ cli-utilities（180 条）→ coding-agents-and-ides（1,200 条）**。最后一站是全库最大分类——1,200 个 skill，比第二名 web 还多 30%，三轮都绕着走的那头巨兽，第四轮第一天就正面迎战。

## 六、结语

三轮 57 期，9,000+ 条目。如果只允许带走一个判断，是这条：

> **这个生态真正的稀缺品从来不是「让 agent 更聪明」——模型每季度免费送一轮聪明。稀缺的是让 agent「存在」的东西：一个能收件的邮箱、一段跨会话的记忆、一个可验证的身份、一次说到做到的发布。**

聪明在涨潮，存在才是地基。第四轮见。

感谢追更 57 期。
