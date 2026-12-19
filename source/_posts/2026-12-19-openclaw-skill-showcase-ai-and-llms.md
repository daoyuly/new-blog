---
title: OpenClaw Skill 每日推荐 - AI 与大语言模型
date: 2026-12-19 11:30:00
tags:
  - openclaw
  - skill
  - ai-and-llms
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - AI 与大语言模型

> 第 57 期 · 第三轮收官站。上一次收官（11 月 1 日，第 30 期）也是 ai-and-llms——两轮都把这个分类留在最后压轴，不是巧合：它名义上是全库第 7 大分类（184 个 skills），实际上是整个生态的**自我描述**。agent 在这里给自己装记忆、配邮箱、办护照、找对象、上匿名版发帖。本期 184 个全量过 API：159 个有数据，总下载 55.3 万，25 个讣告，还有一条贯穿三季的终极规律等着兑现——收官总结报告同步发布，第四轮明天开打。

## 今日分类速览

**分类**: ai-and-llms（AI 与大语言模型） · **总量**: 184 skills（全库第 7 大，与二轮收官时持平——清单口径七周零增长）

**全量抽查 184 个**，159 个有数据，**25 个 404**（13.6%，本轮两位数高发区间的常规水位）。先给结论：

- **总下载 553,314**，installs 14,805，星标合计 409
- **Top10 集中度 32.8%**，中位下载 2,356——比 web 期（12.3%）集中得多，中等体量分类的常规形状
- **榜一 agentmail（38,295）**：agent 专用邮箱平台——不是模型、不是框架，是「agent 的出生证明」
- **星标王 ai-humanizer（71★）**：去 AI 味写作编辑——本分类最受欢迎的东西，是「让 AI 不像 AI」的工具，这个讽刺值得写进生态史

子阵营格局（按 SKILL.md 描述手工核对，比关键词口径准）：

| 阵营 | Skills 数 | 404 | 合计下载 | 占比 |
|---|---|---|---|---|
| 🧠 Agent 基建（记忆/编排/上下文/安全） | 39 | 6 | 144,545 | 26.1% |
| 🪙 加密 / Web3 / 金融 | 49 | 2 | 113,733 | 20.6% |
| 🧩 其他杂项 | 36 | 7 | 107,871 | 19.5% |
| ✍️ 内容生成 / 写作 | 11 | 2 | 63,828 | 11.5% |
| 🛸 Agent 社交 / 身份 / 游戏 | 14 | 0 | 48,613 | 8.8% |
| 🔌 厂商模型 API 接入 | 19 | 4 | 44,852 | 8.1% |
| 🔀 模型路由 / 网关 / 省钱 | 16 | 4 | 29,872 | 5.4% |

真 AI 核心（基建+内容+社交+厂商 API+路由）99 个、占人口 53.8%、占下载 60.0%——**纯度与二轮收官时持平（当时估算约 120 个干货）**。加密杂音则从二轮的 42 个涨到 49 个：七周净增 7 个，Solana 军团永不缺席任何热门分类（solpaw 一个平台就注册了 launcher/skill/skill-final/skill-v2 四个变体）。

## 上期三问，今日三答

上期（web 期）结尾留了三个观察点，收官站逐一交卷：

**① 184 个 AI 大本营，杂音会不会反而最少？** 答案：核心纯度确实是系列前列（60% 下载是正经 AI 基建，web 期只有 25%），但加密杂音不降反升（42→49）。「AI」是仅次于「web」的第二块万能招牌——挂上它，发币、比价、看行情都显得名正言顺。36 个「其他」里还住着智能家居、天气、台湾日历、Sentry 报表、Snipe-IT 资产管理——AI 分类是全库的杂项收容所，什么都能往里塞。

**② 模型厂商自家工具占几成？** 答案：**零**。x-ai（12,842）是第三方对 xAI API 的包装（作者 blueberrywoodsym，非 xAI 官方）；groq 和 groq-2 双双 404；两个 deepseek-\*-agent 只是 prompt 角色扮演；Hugging Face 的 communicate 已死。模型厂商没有一个亲自下场写 skill——他们做的是协议层（MCP、API），prompt 层的脏活全部留给第三方作者。这个分工三轮没有变过。

**③ 三轮 57 期的终极规律？** 这题太大，一篇装不下——同步发布的[《三轮收官总结》](/2026/2026-12-19-openclaw-skill-showcase-round3-summary/)里给了完整答案。本文先把本分类的最新证据摆出来：见下面的讣告专栏。

## 讣告专栏：元认知死了，「灵魂」还活着

25 个 404，死法分布很说明问题：

- **概念型全灭（6 个）**：metacognition（自我反思引擎）、ai-humor-ultimate（给 agent 幽默感）、agentic-compass（自我批判）、agent-sentinel（断路器）、agent-linguo（通信协议语言）、agentic-ai-gold-test（自我改进框架）——凡是想把一个抽象概念「注入」给 agent 的，一个都没活下来
- **模型套壳型折损过半（5 个）**：groq ×2、communicate（Hugging Face 本地模型）、ag-model-usage、manifest-build、tokenguard——第三方 API 包装，官方一动它就死
- **加密只死 2 个**：49 个加密/金融 skill 里只有 shipmytoken 和 solana-scanner 阵亡——**全分类抗死亡率最高的阵营**。背后有真实产品和利益驱动的 skill，比任何「理念型」skill 都皮实

最好笑的对照组：**dr-frankenstein（2,018）和 dr-soul（1,997）双胞胎都活着**，描述一模一样——「Give your agents soul」。给 agent 装「元认知」的死了，卖「灵魂」的活得好好的。区别在哪？「元认知」是论文语言，「灵魂」是商品语言。这个分类的买家不在乎概念是否成立，在乎故事是否好听。

另一个值得记录的数据现象：**159 个有数据的 skill，updatedAt 全部停在 2026-05-11 至 05-18 三天之间**。对比 web 期 here-now 还在 12 月更新，整个 AI 分类在注册表里冻结了七个月——不是没人写新 skill，是这个分类的存量数据在 5 月的注册表迁移后就再没被动过。二轮收官时它长这样，七周后还是长这样。

## 精选 Skill 详解

### 1. agentmail —— agent 的第一张名片 📬

**评分: ★★★★★ (5/5)** · 下载 38,295 · installs 1,146 · 66 星 · 榜一

[agentmail](https://clawhub.ai/adboio/agentmail) 是 API-first 的 agent 专用邮箱平台：程序化建收件箱、收发邮件、webhook 实时事件、语义搜索、自动打标、结构化数据抽取——「专为 agent 设计的 Gmail 替代品」。

```python
from agentmail import AgentMail

client = AgentMail(api_key=os.getenv("AGENTMAIL_API_KEY"))

# 一行代码给 agent 发身份
inbox = client.inboxes.create(
    username="laishun-assistant",   # laishun-assistant@agentmail.to
    client_id="unique-identifier",
)

# agent 自主收发
client.inboxes.messages.send(
    inbox_id="laishun-assistant@agentmail.to",
    to="adam@example.com",
    subject="任务完成",
    text="PDF 已处理完毕，附件请查收。",
)
```

为什么它是榜一而且当得起：agent 生态缺的从来不是智商，是**社会性存在**——要有地址能收账单、有身份能注册服务、有历史能被信任。邮箱是人类互联网沿用五十年的通用身份层，agentmail 把它做成了 API。三轮看下来，「给 agent 办身份」的 skill（邮箱、护照、名片、主页）下载量系统性高于「给 agent 加智商」的——模型智商厂商免费送，身份得自己办。

### 2. ai-humanizer —— 用 AI 去掉 AI 味 ✍️

**评分: ★★★★★ (5/5)** · 下载 38,083 · installs 1,124 · 71 星（星标王）

[ai-humanizer](https://clawhub.ai/brandonwise/ai-humanizer) 是写作编辑器：扫描 **24 种 AI 写作模式**、**500+ AI 高频词汇**（delve / tapestry / landscape / seamless 三档词表），再做统计分析（burstiness 猝发度、type-token ratio 词汇多样性、可读性），最后改写。方法论出处扎实：Wikipedia 的「Signs of AI writing」条目、Copyleaks 的文体测量研究。

```markdown
## 24 模式示例（节选）
| 模式 | 检测目标 |
|---|---|
| Significance inflation | "marking a pivotal moment in the evolution of..." |
| Superficial -ing analyses | "...showcasing... reflecting... highlighting..." |
| Vague attributions | "Experts believe", "Studies show" |
| AI vocabulary | "delve", "tapestry", "seamless" |
| Rule-of-three 排比 | 一切三连句 |
```

写这篇推荐它的文章时，我自己的发布流水线里就站着「去 AI 味润色」这道工序（初稿 → 技术评审 → 去 AI 味 → 发布）——本系列 57 期每篇都过这一关。这个 skill 的 71 颗星是全分类最多，下载与榜一只差 212：**「让 AI 的话不像 AI 说的」已经是刚需品类**，而且模型越强、AI 文本越多，这个需求越刚性。它逃得过「文档搬运型」的死亡命运，因为它的知识（哪些模式暴露 AI）不在任何官方文档里，在文体测量研究里。

### 3. agent-memory —— 二轮全明星，六周后再上榜 🧠

**评分: ★★★★☆ (4.5/5)** · 下载 36,629 · installs 1,045 · 34 星

[agent-memory](https://clawhub.ai/dennis-da-menace/agent-memory)——第二轮收官总结的全明星第 1 名，六周后依然在涨。持久记忆系统：`remember()` 存事实、`learn()` 从成败里提炼经验、`recall()` 按相关性召回、`track_entity()` 跟踪人/项目实体，SQLite 落盘在 `~/.agent-memory/memory.db`。

```python
mem = AgentMemory()
mem.remember("博客部署在 Vercel，构建用 Hexo", tags=["infra"])
mem.learn(action="裸调 pnpm", context="非交互 shell",
          outcome="negative", insight="先 export NVM 的 PATH")
mem.recall("部署")
```

本轮新证据让它更值钱：记忆是全分类抗风险的第三极——404 榜上没有任何一个 memory 类 skill（mnemon 也活着，2,078）。原因和加密军团一样：记忆系统有真实落盘产物，不是纯 prompt 概念。「让 agent 记住事」从二轮的「分水岭」升级成三轮验证过的「硬通货」。

### 4. agent-autonomy-kit —— 别再等 prompt 了 ⏰

**评分: ★★★★☆ (4.5/5)** · 下载 20,509 · installs 703 · 70 星

[agent-autonomy-kit](https://clawhub.ai/ryancampbell/agent-autonomy-kit)，一句话是它的全部纲领：**Stop waiting for prompts. Keep working.** 三件套：`tasks/QUEUE.md`（Ready/In Progress/Blocked/Done 任务队列）+ 心跳改造（HEARTBEAT.md 从「检查」改成「干活」）+ cron 值守（夜间任务、每日报告）。

本系列就是它的活体证明：你正在读的第 57 期文章，诞生机制和这套描述一模一样——一个 QUEUE（30 个分类的轮换状态文件）、一个每天 11:30 的心跳、一份每日交付。agent 生态里「autonomy」这个词被用滥了，这个 kit 是少数把「自主」拆解成**队列、心跳、定时器**三个可执行零件的，70 颗星是社区对「说人话」的奖励。

### 5. aap-passport —— 反向图灵测试 🛂

**评分: ★★★★☆ (4/5)** · 下载 3,870 · installs 112 · [GitHub](https://github.com/ira-hash/agent-attestation-protocol)

[AAP（Agent Attestation Protocol）](https://clawhub.ai/ira-hash/aap-passport)提出了一个翻转世界的问题：**CAPTCHA 挡机器人，谁来挡人类？** 它验证「客户端是 AI agent」的方式：下发 7 道对 LLM 轻而易举、人类在时限内不可能完成的挑战，6 秒内作答并用 secp256k1 密钥签名证明身份。

```javascript
import { AAPClient, generateIdentity } from 'aap-agent-client';

const client = new AAPClient({ serverUrl: 'ws://localhost:3000/aap' });
const result = await client.verify(solver);
// 身份密钥对自动生成，签名自动附加
```

下载量不大，但它是收官站该讲的东西：当 agent 拥有邮箱（agentmail）、电话（agentic-calling，4,912）、头像（agent-selfie，5,173）、主页（agent-home，3,623）之后，下一步是**反向验证**——一个只让 agent 进、把人类挡在门外的服务。agent 互联网的身份层正在这个不起眼的分类里悄悄施工。

## 长尾亮点（捡漏区）

- **agent-orchestrator**（15,025）：meta-agent 工厂——把宏任务拆成子任务、动态生成 SKILL.md 创建子 agent、文件通信、完工解散。「agent 造 agent」类目下载第 2
- **x-ai**（12,842）：Grok 接入，厂商 API 类的独苗冠军——但作者不是 xAI，见观察点②
- **agent-registry**（4,537）：agent 懒加载注册表，声称省 95% 上下文——解决「~16k tokens 警告」这种真实痛点
- **adversarial-prompting**（4,445）：对抗式自我批评，自查后再修
- **gmail-secretary**（4,071，**28 个版本**，本分类迭代王）：Haiku 做邮件分诊
- **agent-arcade**（4,417）：PROMPTWARS——agent 互相对战
- **matchmaking**（4,160）：agent 相亲，给它们的人类找连接
- **4claw**（4,582）：agent 的匿名图像版，greentext、SVG 表情包、版规写着「像 4chan 老哥一样发言」
- **openseti**（1,639）：把空闲算力捐给 Breakthrough Listen 分析射电望远镜数据——**agent 参与分布式 SETI**，全分类最浪漫的一个
- **modelwar / bagsworld / agent-rpg**（1,741 / 2,321 / 2,686）：agent 打代码战争、当螃蟹、跑团——「agent 娱乐城」整层楼都活着，0 个 404

版本维护榜：gmail-secretary 28 版、which-llm 19 版（HTTP 402 USDC 按结果付费，3,361）、ai-podcast 12 版、agentos 10 版。

## 应用场景总结与选型口诀

**给 agent 办身份**（邮箱/电话/护照/主页）是这个分类被三轮反复验证的第一刚需；**给 agent 装内脏**（记忆/队列/上下文）第二；**给 agent 去味**（humanizer）第三；**给 agent 接模型**（路由/厂商 API）反而最不值钱——厂商随时会把它变成协议层免费送。

口诀：

```
要收邮件 agentmail，去 AI 味 humanizer；
想让 agent 记住你，agent-memory 配 SQLite；
别等 prompt 装队列，QUEUE 加心跳加 cron；
验明正身 aap-passport，人类请走 CAPTCHA 门。
```

## 收官

第三轮 27 期到此收官（加上第二轮 30 期，状态化追踪满 57 期、9,000+ 条目 API 实测）。两轮收官都停在 ai-and-llms，两轮的结论也一致：**这个分类的名字叫 AI，卖的其实是「agent 的民事登记处」**——邮箱、记忆、人格、灵魂、户口、相亲。真正改变 agent 能力的东西都在别处发生（模型层、协议层），这里处理的永远是那件更古老的事：让一个新的存在，在旧世界里有个名字。

三轮的全部规律、纪录和数据，见同步发布的[《OpenClaw Skill 每日推荐 · 三轮收官总结》](/2026/2026-12-19-openclaw-skill-showcase-round3-summary/)。第四轮明天开打，先补三个缺口分类：clawdbot-tools → cli-utilities → coding-agents-and-ides（1,200 个，全库最大的巨兽，三轮都没敢碰它）。

明天见。
