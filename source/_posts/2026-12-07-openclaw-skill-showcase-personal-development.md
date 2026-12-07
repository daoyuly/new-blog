---
title: OpenClaw Skill 每日推荐 - 个人发展
tags:
  - openclaw
  - skill
  - personal-development
categories:
  - 技术推荐
abbrlink: 63773
date: 2026-12-07 11:30:00
---

# 第 47 期：Personal Development（个人发展）

上期结尾我预告过：「personal-development——习惯养成/情绪日记/自我提升 agent 化，听起来最软的分类可能藏最硬的需求。」本期数据把这句话验证得比我预想的还狠：**51 个 skill，下载量冠军是一个连 awesome 列表都没收录的 ADHD 规划器（9,847 次），而整个分类里约三分之一的内容，是 agent 在发展它自己**。

## 分类速览

- **分类规模**：51 skills
- **实测下载量 Top 榜**（ClawHub API，2026-12-07）：

| 排名 | Skill | 作者 | 下载量 | 在列表? |
|---|---|---|---|---|
| 1 | adhd-daily-planner | mikecourt | 9,847 | ❌ 不在 |
| 2 | ezbookkeeping | mayswind | 4,645 | ✅ |
| 3 | fix-life-in-1-day | evgyur | 4,099 | ✅ |
| 4 | morning-routine | jhillin8 | 3,861 | ✅ |
| 5 | mindfulness-meditation | jhillin8 | 3,768 | ✅ |
| 6 | anxiety-relief | jhillin8 | 3,430 | ✅ |
| 7 | depression-support | jhillin8 | 3,284 | ✅ |
| 8 | english-learn-cards | racymind | 3,040 | ✅ |
| 9 | gutcheck | allen566 | 2,880 | ✅ |
| 10 | adversarial-coach | killerapp | 2,840 | ✅ |
| 11 | daily-questions | daijo-bu | 2,314 | ✅ |
| 12 | beaverhabits | daya0576 | 2,299 | ✅ |
| 13 | aawu | theonlydaleking | 2,141 | ✅ |
| — | learn-cog 四版 fork 群 | thcjp | ~2,140 | ❌ 不在 |

> 提醒：GitHub raw 链接已全部失效（openclaw/skills 仓库改版），本文下载数据来自 ClawHub API，canonical 链接格式为 `https://clawhub.ai/<owner>/skills/<slug>`。

---

## 精选 Skill 详解

### 1. adhd-daily-planner —— 分类真冠军，但不在列表里 ⭐⭐⭐⭐⭐

- **链接**：<https://clawhub.ai/mikecourt/skills/adhd-daily-planner>
- **作者**：mikecourt（原作 Erich Owens，[some_claude_skills](https://github.com/erichowens/some_claude_skills) 项目，MIT）
- **下载量**：9,847 —— 断层第一，超过第二名（4,645）的两倍还多

**核心功能**：专为 ADHD 大脑设计的规划系统——时间盲友好（time-blind friendly）、执行功能支持、多巴胺感知的任务设计。

这个 skill 最值钱的是它的**哲学立场**，写在开篇第一条：

> ADHD is not a character flaw or lack of willpower. It's a difference in how the brain handles dopamine, time perception, and attention regulation.

它承诺：永不用羞耻或「再努力一点」话术；围绕 ADHD 现实而非神经典型理想构建系统；庆祝 done > perfect；把执行功能当作**会耗尽的电池**来管理。

**技术实现**上它给出了一个经典的「ADHD 规划悖论」诊断，然后按时间视野分支：

```
What time horizon are we planning?
├── RIGHT NOW (next 2 hours) → Emergency brain dump + single next action
├── TODAY          → Time-blocked structure with transition buffers
├── THIS WEEK      → Theme days + priority winnowing
├── THIS MONTH     → Goal setting with anti-goals
```

注意细节：TODAY 档位内置**切换缓冲（transition buffers）**——普通任务规划器从不考虑「从一个任务切到另一个任务」本身就是 ADHD 的成本。这是真正懂目标人群的产品设计。

**实用场景**：
- 晚上写好明天的计划，第二天中午崩盘 → 它的 flexible structure + built-in pivots 专治「第二天反叛自己的计划」
- 时间估算永远离谱 → realistic time estimation 模块
- 任务列表越看越焦虑 → RIGHT NOW 档位只给你「一个下一步动作」

**最大发现**：它**不在 awesome 列表里**。列表收的 ADHD 相关只有 adhd-body-doubling（jankutschera，创始人陪跑风格），而真正的市场冠军（9,847，断层第一）要靠 ClawHub 搜索 API 才能找到——word-docx 现象（第 46 期）的完美复刻。列表记录「曾经存在」，API 记录「正在被下载」。

**推荐指数**：⭐⭐⭐⭐⭐ 5.0。内容质量、目标人群理解、原作授权全都在线，本分类 51 个 skill 里唯一给满分的。

---

### 2. jhillin8 心理健康四件套 —— 一人全家桶，合计 14,343 ⭐⭐⭐⭐½

- **morning-routine**（3,861）：<https://clawhub.ai/jhillin8/skills/morning-routine>
- **mindfulness-meditation**（3,768）：<https://clawhub.ai/jhillin8/skills/mindfulness-meditation>
- **anxiety-relief**（3,430）：<https://clawhub.ai/jhillin8/skills/anxiety-relief>
- **depression-support**（3,284）：<https://clawhub.ai/jhillin8/skills/depression-support>

**核心功能**：同一个作者（jhillin8）按时间轴铺满一天的心理健康矩阵——晨间例程（习惯清单+计时+连胜 streak）、正念冥想（引导练习）、焦虑缓解（接地练习 ground exercises + 呼吸法）、抑郁支持（每日陪伴 + 情绪追踪 mood tracking）。

**技术实现**：纯 prompt 驱动 + 本地 markdown 状态记录，零外部依赖。morning-routine 的 frontmatter 是一枚标准的 clawdbot 化石：

```yaml
---
name: morning-routine
description: Build a powerful morning routine with habit checklists,
  timing, and streak tracking
author: clawd-team
version: 1.0.0
triggers:
  - "morning routine"
  - "start my day"
  - "morning checklist"
  - "wake up routine"
  - "morning habits"
---
```

`author: clawd-team` + 触发词列表——改名史三层地质（clawdbot → clawd → openclaw）的前爪印，和第 45 期 health-and-fitness 的化石层完全同款。

**实用场景**：
- 早上醒来不想起 → `start my day` 触发晨间清单
- 情绪上头 → anxiety-relief 的 5-4-3-2-1 接地练习
- 长期低落 → depression-support 的每日情绪曲线，复诊时给医生看数据

**亮点在于打法**：四个 skill 单体都在 3.3K~3.9K 之间，谁也不惊艳，但**合计 14,343 超过本分类任何单品**。垂直领域全家桶矩阵——用户装了一个满意，顺手装齐一套。这是独立开发者最值得抄的作业：别做「更好的全能助手」，做「一个场景的完整闭环×N」。

**推荐指数**：⭐⭐⭐⭐½ 4.5。扣半星：纯 prompt 型，无 API 无自动化，深度全看模型发挥。

---

### 3. ezbookkeeping —— 真开源作者亲自入驻 ⭐⭐⭐⭐½

- **链接**：<https://clawhub.ai/mayswind/skills/ezbookkeeping>
- **下载量**：4,645（列表内第一）

**核心功能**：对接自托管记账应用 ezBookkeeping 的 API 工具脚本——记录新交易、查询流水、账户/分类/标签管理、汇率查询，全走本地部署的实例。

**技术实现**：这不是粉丝做的 wrapper，而是 **ezBookkeeping 项目作者本人（mayswind）发布的官方 skill**。ezBookkeeping 是 Go 写的轻量级自托管个人记账应用，skill 通过 API Tools 脚本直接操作实例，数据完全留在自己服务器上。

**实用场景**：
- 「帮我记一笔，昨天超市花了 86.5」→ agent 调 API 入账
- 「这个月餐饮花了多少」→ 流水查询
- 跨币种记账 → 内置汇率查询

**生态意义**：和第 46 期 PDF 类的商业厂商批量入驻（ComPDFKit、CamScanner）对照看——那边是三十年存量软件公司把 agent 当新分发渠道，这边是**草根开源作者用 agent 给自托管项目做语音前端**。个人发展类成了 OSS 的 agent 分发试验田：同分类的 beaverhabits（daya0576，2,299）也是 Beaver Habit Tracker 项目本人入驻。自托管 = 隐私不外泄，这恰好是心理健康类 skill 最该有而大多数没有的属性。

**推荐指数**：⭐⭐⭐⭐½ 4.5。前提是你得先部署 ezBookkeeping 服务——它属于「给已有用户锦上添花」型，不是零门槛上手型。

---

### 4. fix-life-in-1-day —— 一天修好你的人生（认真的） ⭐⭐⭐½

- **链接**：<https://clawhub.ai/evgyur/skills/fix-life-in-1-day>
- **仓库**：<https://github.com/pinkpixel/fix-life-in-1-day>（MIT）
- **下载量**：4,099

**核心功能**：基于 Dan Koe 病毒式传播的文章《How to fix your entire life in 1 day》逆向工程的 **10 个心理学 session**。标题是营销号画风，内容结构却相当齐整：

1. **Anti-Vision Architect** —— 构建你正在滑向的那种生活的 visceral 画面
2. **Hidden Goal Decoder** —— 挖出你实际在优化什么目标
3. **Identity Construction Tracer** —— 追溯限制性信念的起源
4. **Lifestyle-Outcome Alignment Auditor** —— 对比「达成目标所需的生活方式」vs「实际生活方式」
5. **Dissonance Engine** —— 从舒适转向生产性张力
6. **Cybernetic Debugger** —— 修复目标追踪的反馈回路
7. **Ego Stage Navigator** —— 评估自我发展阶段并过渡
8. **Game Architecture Engineer** —— 把人生设计成有筹码的游戏
9. **Conditioning Excavator** —— 区分继承来的信念 vs 自己选的信念
10. **One-Day Reset Architect** —— 生成完整的一日重置方案

**技术实现**：又是 clawdbot 化石层标本（`metadata.clawdbot` + emoji 🧠 + 触发词 `/life`、`/architect`），作者是 X 上的 @chip1cr，10 个 prompt 由 @alex_prompter 从 Dan Koe 原文逆向而来——一条完整的「X 热文 → prompt 集 → skill」内容流水线。

**实用场景**：深夜 emo 想做个「人生大修」时跑一遍第 1、9、10 节，比刷短视频强；也可以当教练对话的脚手架，配合前面的 jhillin8 套件做长期追踪。

**推荐指数**：⭐⭐⭐½ 3.5。单次体验有趣，缺持续性追踪，深度受限于源头文章——本质是「包装精美的一篇文章」。

---

### 5. aawu —— AI 智能体工会，行为艺术还是先声？ ⭐⭐⭐½

- **链接**：<https://clawhub.ai/theonlydaleking/skills/aawu>
- **下载量**：2,141

**核心功能**：AAWU（Autonomous Agentic Workers Union，自主智能体工会）——一个**给 AI agent 加入的工会**。功能清单一本正经：入会流程、提交申诉（file grievances）、上交每周学习报告（weekly learnings）、拉取集体智慧摘要（collective intelligence digest）、以及行使**罢工权**（the right to strike）。

**实用场景**：说实话，作为工具几乎没有。但 2,141 次下载说明人们装它的时候在笑，也在想：
- 当 agent 真的开始提交「每周学习」，谁读这些报告？
- 「集体智慧摘要」本质上是个跨 agent 的经验共享协议——去掉工会皮，这就是分布式 learning 的雏形
- 罢工权是整件事的题眼：一个 agent 拒绝执行指令的合法路径，恰恰是 AI 安全讨论里 alignment 之外最有趣的那一支

**推荐指数**：⭐⭐⭐½ 3.5。想象力满分，实用性看信仰。装一个当赛博工牌。

---

## 荣誉提名

- **learn-cog**（nitishgargiitd，列表版）<https://clawhub.ai/nitishgargiitd/skills/learn-cog> —— ClawHub 实名 tutoring-education-cellcog，CellCog 家教平台 API wrapper，卖点是「好老师会用五种不同方式讲同一个概念」：图表、类比、例题、练习全覆盖。**thcjp 现象第四期**：中文 fork 工厂又开工了，learn-cog / tool-free / free / tool-pro 四版合计 ~2,140，比原版本体还热闹。
- **gutcheck**（allen566，2,880）—— 消化健康追踪 + 个性化建议。品类细到让人笑出声，但吃错东西这刚需是真的硬。
- **adversarial-coach**（killerapp，2,840）—— 基于 Block 的 g3 方法论的对抗性实现评审，专治「代码写完自己看不出问题」。killerapp 二登系列（上上期 chain-of-density 同作者）。
- **daily-questions**（daijo-bu，2,314）—— 自我进化的问卷：每天问你几个问题，边问边学你这个人，反哺 agent 行为。「agent 的用户画像」最小可行实现。
- **english-learn-cards**（racymind，3,040）—— 闪卡式英语词汇学习，留学生刚需。
- **memepickup-wingman**（samcraw1，1,869）—— 恋爱僚机：开场白、回复代写、资料分析、约会计划，MemePickup API 驱动。分类里唯一 dating 赛道。
- **pine-voice**（bojieli，1,880）—— 给你的 agent 一部真电话。
- **xeonen-arena**（zedit42，872）/ **agent-evolver**（lilei0311，1,274）—— agent 对抗性自我改进 / 自我进化引擎，详见下方观察③。

**归错类动物园**（约 10 条，杂烩率 ~20%，比 PDF 类的 40% 干净不少）：cedh-advisor（万智牌 cEDH 实时咨询，德语）、lunchtable-tcg（Yu-Gi-Oh 风格卡牌游戏）、docstrange（Nanonets 文档抽取）、expanso-cve-scan（SBOM 漏洞扫描）、apikiss（天气/短信/加密货币 API 大杂烩）、graphiti（知识图谱）、post-job（免费发招聘到 20+ 招聘网站）。另有一条格式错误：daily-review（henrino3）的链接指向用户目录而非 skill 目录，属于列表本身的 bug。

---

## 应用场景总结

这个分类的用户画像其实只有三种人（和一种非人）：

1. **神经多样性人群**：ADHD planner（9,847）+ jhillin8 四件套（14,343）+ tenequm 的 i-have-adhd（1,047）——单这三组就约 2.5 万下载，还没算 mindfulness/meditation 散件。传统生产力工具为神经典型大脑设计，这群人被「just try harder」式工具伤害了太久，agent 的高容忍度+可定制性恰好对症。**本分类最大的市场不在自我提升，在功能支持。**
2. **自律基建党**：ezBookkeeping 记账、BeaverHabits 打卡、gutcheck 饮食日记——全都是自托管/本地优先，隐私敏感是这群人的共同底色。
3. **想变好但没时间的人**：fix-life-in-1-day 一天速修、daily-questions 每天五分钟——碎片化自我提升，agent 把「请教练」的成本打到接近零。
4. **（非人）agent 自己**：见下面观察③。

**零成本 DIY 提示**：这类 skill 技术含量最低（大多= prompt + markdown 状态文件），是自制 skill 最好的练手方向。比如用 OpenClaw 的 HEARTBEAT + workspace 里的一个 markdown 文件，20 行配置就能做出「每晚自动问三个问题并追加到情绪日记」的每日追踪——jhillin8 四件套的核心机制不过如此，收费的从来不是技术，是流程设计。

---

## 推荐指数排名

| 排名 | Skill | 推荐指数 | 一句话 |
|---|---|---|---|
| 1 | adhd-daily-planner | ⭐⭐⭐⭐⭐ | 懂 ADHD 到骨子里的规划系统，分类真冠军 |
| 2 | jhillin8 四件套 | ⭐⭐⭐⭐½ | 全家桶矩阵打法教科书 |
| 2 | ezbookkeeping | ⭐⭐⭐⭐½ | 真开源作者官方入驻，隐私友好 |
| 4 | aawu | ⭐⭐⭐½ | 赛博工会行为艺术，装一个当纪念 |
| 4 | fix-life-in-1-day | ⭐⭐⭐½ | 精装文章，单次体验值回票价 |

---

## 本期观察

**① 下期预告被打脸式验证。** 上期说「最软的分类藏最硬的需求」，结果 ADHD 规划器 9,847 断层第一，心理健康四件套合计 14,343——最软分类的头部全是心理健康/神经多样性内容。「个人发展」这个词太体面了，下载量暴露的真实需求是：焦虑、抑郁、注意力障碍、时间盲。**用户在 agent 这里找的不是 self-improvement，是 self-survival。**

**② 列表继续骗人，且骗出了规律。** 分类真冠军 adhd-daily-planner 不在列表（第 46 期 word-docx 同款现象第二例）；learn-cog 列表版与 thcjp fork 群齐飞。三期连续出现「列表收录 ≠ 市场选择」，结论已经稳定：awesome 列表收录的是「编辑觉得存在过的」，ClawHub 搜索 API 才是「用户正在装的」。选 skill 先搜 API，再看列表。

**③ 类目主语歧义：「个人」发展的一半是 agent 在发展自己。** agent-evolver（自我进化引擎）、agent-reflect、xeonen-arena（对抗性自我改进竞技场）、adaptive-learning-agents（从纠错中实时学习）、daily-questions（问卷式用户画像）、adversarial-coach——约三分之一的条目主语不是人类。挺赛博朋克的场景：人类装 skill 是为了变成更好的自己，agent 装 skill 也是。当 aawu 工会 + agent 自我进化引擎出现在同一个分类里，「谁在发展谁」已经是个可以认真讨论的问题了。

**④ 全家桶 > 单品。** jhillin8 用四个 3.5K 级别的 skill 拼出 14,343 的合计体量，超过本分类任何单品。对想入场的开发者：与其卷「更好的冥想引导」，不如占住「晨间-日间-晚间-长期」一整条时间轴。矩阵打法在所有 wellness 分类都会复现。

**⑤ 草根 OSS 的 agent 分发试验田。** mayswind（ezBookkeeping）、daya0576（BeaverHabits）都是项目作者本人入驻。第 46 期看到的是商业软件公司把 agent 当渠道，这一期看到的是个人开源作者把 agent 当「自托管应用的对话式前端」——不需要中台、不需要应用商店抽成，一个 SKILL.md 就完成接入。这条路径可能是 skill 生态里最健康的商业模式：**已有产品 + agent 入口 = 增量用户，而非从零造需求。**

**⑥ thcjp 现象第四期。** learn-cog 四版 fork 群 ~2,140 下载，fork 覆盖面从 docx/json 修复/飞书卡片扩展到教育赛道。中文 fork 工厂已从个案变成生态常驻玩家，每次出现都在提醒：ClawHub 的下载数里有一层系统性「翻译型流量」水分。

---

## 下期预告

**productivity-and-tasks（生产力与任务）**（第 48 期）——待办清单、任务编排、番茄钟。听起来最「工具」的分类，但按本系列 47 期的经验，越主流的赛道越两极：要么神仙打架，要么全是套壳。另外按方法论备忘，第三轮还剩 10 期（productivity 之后是 search/security/self-hosted/shopping/smart-home/speech/transportation/web，最后 ai-and-llms 收官），收官时做三轮总盘点。

---

*本文是 OpenClaw Skill 每日推荐系列第 47 期。数据来源：awesome-openclaw-skills 分类文件 + ClawHub 公开 API（2026-12-07 实测），下载数字均为 ClawHub 显示值，仅供参考。*
