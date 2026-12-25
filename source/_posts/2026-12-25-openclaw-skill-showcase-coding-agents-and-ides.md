---
title: OpenClaw Skill 每日推荐 - 编码代理与 IDE
date: 2026-12-25 11:30:00
tags:
  - openclaw
  - skill
  - coding-agents-and-ides
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - 编码代理与 IDE

> 第 60 期 · 第四轮第三站。coding-agents-and-ides，1,200 个 skills——系列最大分类，挂账两期的正面战场。890 个 owner 全量过完 API，答案比前哨战预测的更极端：**下载 Top10 里没有一个开发类技能**（按 ClawHub 官方标签口径），下载王是中文 PPT 生成器，星标王是挂在编码分类下的 TikTok 营销技能；全类死亡率 15.6%（系列第二），但真编码技能的死亡率只有杂音的一半；Top10 集中度 6.7%——**分类越大，越没有王**。

## 今日分类速览

**分类**: coding-agents-and-ides（编码代理与 IDE） · **总量**: 1,200 skills · **实测**: 890 个 owner / 1,200 条目逐一匹配，109 秒抓完，API 零错误

- **总下载 2,688,758**——系列实测最大下载池，是[上期 cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/)（471,963）的 5.7 倍；installs 65,824（装/下比 2.45%），星标 1,315
- **1,013 个活口，187 个消失**（15.6%，系列第二，仅次于 cli 的 16.1%），死亡绝对数系列第一——cli 才死了 29 条，巨兽站一次死 187
- **Top10 集中度 6.7%——系列新低**（[clawdbot-tools](/2026/2026-12-24-openclaw-skill-showcase-clawdbot-tools/) 76.7% → cli 24.7% → 本期 6.7%），榜一 ai-ppt-generator 只占 1.3%
- **中位下载 2,181**——cli 2,256、ai-and-llms 2,356、本期 2,181：分类体积差 6 倍，长尾水位线纹丝不动，**2.2K 就是这个生态长尾的海平面**
- **95% 冻结**：962 个活口的更新时间停在 2026-05-11~18 的快照窗口；2026-10 之后还有心跳的只剩 20 个（2.0%）
- **星标率 0.049%**——268.9 万下载换 1,315 星，和 cli 的 0.05% 同水位：巨兽站的用户同样装完即沉默

## 挂账两期的三问，巨兽站交卷

[ai-and-llms 收官站](/2026/2026-12-19-openclaw-skill-showcase-ai-and-llms/)押的三个问题，挂账两期，今天兑现：

**① 404 率？15.6%，而且死法很干净。** 187 条死链，全部是「条目级消失」——owner 查询无一报错，52 家（5.8%）返回空列表，是清空作品还是注销账号，API 不区分，但死状一致：一件不剩。没有一条是「作者跑路式」的 owner 404。巨兽站的死是**一件一件删出来的**：aaron-he-zhu 删 6 留 25、deepseekoracle 删 5 留 25、leegitw 删 5 留 25——量产型作者在止损，不是蒸发。

**② MCP 时代编码工具的存活逻辑？一条漂亮的死亡梯度。** 按技能形态分组算存活率和下载量：

| 形态 | 条目 | 存活率 | 合计下载 |
|---|---|---|---|
| 🔌 LSP 桥（clangd / gopls / pyright / rust-analyzer） | 6 | **33%** | 3,665 |
| 🧲 MCP 服务器 / 工具桥 | 7 | 71% | 14,714 |
| 🤖 Claude Code 系（cc-* / claude-code-*） | 16 | 81% | 34,049 |
| ⚙️ Codex / Cursor / Antigravity / Copilot 系 | 33 | 82% | 78,264 |
| ✅ 审查 / 测试 / lint / 重构 | 49 | 86% | 99,671 |
| 💰 token / 成本 / 预算治理 | 42 | **88%** | 105,631 |

存活率和下载量是同一个排序：**离「桥」越近死得越快，离「治理 agent 自身」越近活得越好**。LSP 桥的死亡样本几乎全来自 bowen31337 一人——clangd、gopls、pyright、rust-analyzer 四连灭。逻辑不复杂：上游 Claude Code、Cursor、Antigravity 把语言服务器内置之后，「给 agent 接 LSP」这门生意就没有存在的必要了。MCP 时代的悖论正在于此：**MCP 让接工具变便宜的同时，也让纯接工具的 skill 变得可替代**。反过来，管成本、管安全、管质量的技能管的是 agent 本身——上游永远不会替你省自己的钱。

**③ 杂音占比？63%——巨兽站是全生态的倾倒场。** 关键词口径下 1,013 个活口里只有 373 个（37%）和编码沾边；ClawHub 官方 development 标签更狠，只有 123 个（12%），下载占比 12.5%。最锋利的一个数字：**下载 Top10 按官方标签口径，开发类技能数量为零**——冠军是 PPT 生成、榜二是 office 套件、榜三是日历、榜五 larry 是 TikTok 营销、榜八是百度百科数据源。awesome 清单的编辑们把「不知道放哪」的条目统统丢进编码分类，1,200 条的巨兽就是这么喂胖的。

## 上期三注，也全兑了

**① 「agent-」前缀从众？2.3%，从众在巨兽站失灵。** 严格 `agent-` 前缀只有 27 条（算上 agentcomm / agentbench 这类无连字符变体共 47 条、3.9%），对比 cli 期的 12.8%。小分类里人人抄「成功者命名」，巨兽站里 890 个散户各起各的名字——**从众是跟风者的行为，巨兽站人人自认是第一个**。

**② 量产军团？不存在——巨兽是 890 个散户凑出来的。** 平均每个 owner 名下 1.35 条。条目数 ≥8 的军团全类只有 3 家：fortunto2（13 条 solo-* 全活、零死亡、合计 24,341 下载，巨兽站唯一健康军团）、bowen31337（8 条全灭）、andyxinweiminicloud（8 条死 1）。预言的主角 maverick-software 在本类只摆了 3 条摊位（2 死 1 活），它 ClawHub 现存的 25 件全是 VPS / 集成件——**军团转型求生去了**。deepseekoracle 本类 5 条全灭（book-brain + 2 条 lygo-champion + 2 条 lygo-universal），人格化军团累计阵亡 14 条、工具型 25 条全健在——「人格最脆弱」定律第三次复现。

**③ Top10 集中度被官方系拉高？没有，反而砸出新低。** 6.7%。openclaw 官方号名下本类零条目，steipete、gogo6969 的巨头都住在别的分类，Top10 里没有任何官方系和大 V。三期连起来看，集中度随分类体积单调递减：76.7%（百条级）→ 24.7%（180 条）→ 6.7%（1,200 条）。**流量不是被巨头吸走的，是被长尾摊薄的——巨兽难守，谁也守不住**。

## 三个本期特写

### ① 两个王，都不写代码

下载王 ai-ppt-generator（34,182 / 56★ / 14 版）是纯中文 skill——AI 生成 PPT，作者 ide-rea。这家百度系作坊才是真·巨兽：baidu-baike-data（12,671）住在本类，baidu-search（95,211 下载 / 219★）住在隔壁 search-and-research，还有 ai-picture-book（11,594 / 11★）、deepresearch-conversation（10,026）。**一家中文作坊横跨两个分类，在英文世界的编码分类里拿下下载冠军**——中文 skill 无流量劣势这件事，从 cli 的 stock-watcher 到本期已经两连冠。

星标王更荒诞：larry，143★ / 15,895 下载，星标率 0.9%——全类平均（0.049%）的 18 倍，一人拿走全类 10.9% 的星标。翻它的 SKILL.md，内部名是 tiktok-app-marketing：竞品调研、AI 生图、发 TikTok、追踪转化。**一个 TikTok 营销技能挂在编码代理分类下成了星标王**。星标率 18 倍的合理解释只有两种：要么 TikTok 闭环自带流量（技能发的短视频反过来给技能导流），要么是刷的。无论哪种，它都是杂音海洋的完美图腾。

### ② 军团灭绝史：一座 8 连灭，一座 13 条全活

巨兽站没有军团，但有两个极端标本。bowen31337 的 8 条——clangd-lsp、gopls-lsp、pyright-lsp、rust-analyzer-lsp、agent-access-control、identity-resolver、session-guard、tiered-memory——**全灭，作者账号现存 0 件**。这是「桥 + 治理」混合军团被上游整体碾过的样本：LSP 四连死给 Claude Code / Cursor 的原生集成让路，剩下的治理件陪葬。同期 fortunto2 的 solo-* 军团（solo-build / solo-plan / solo-swarm / solo-validate 等 13 条）**零死亡**，合计 24,341 下载——它做的是「独立开发者流水线」，每条都是一个独立环节，谁也不依赖上游的路线图。军团的生死密码和单个 skill 一致：**做上游不会做的事**。

### ③ 冻结的巨兽，20 个活人

95% 的活口停在 5 月快照里，10 月之后还有心跳的 20 个名单值得逐个点名：creative-toolkit（MeiGen 远程 MCP 设计工具，46 版，11-11 还在更）、lens（45 版，**12-24 还在更——发布前一天**）、rosasalberto 的 didit KYC 四件套（face-match / phone / address / email，11-18 齐刷刷更新）、parkertoddbrooks 的 wip 双子（file-guard + universal-installer，双双 67 版、版本号完全同步到 v1.9.72——典型的马甲对）。以及版本炼狱 turing-pyramid：**121 个版本**，系列旧纪录（32 版）的 3.8 倍——彩蛋见文末。

## 精选 Skill 详解

巨兽站 12% 的真开发类里，按数据 + 形态存活逻辑选出 5 个：

### 1. token-optimizer — 成本屠夫 ⭐⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/smartpeopleconnected/skills/token-optimizer) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/smartpeopleconnected/token-optimizer/SKILL.md) · [独立仓库](https://github.com/smartpeopleconnected/openclaw-token-optimizer)
- **数据**: 13,137 下载 · 390 installs · 28★ · 19 版 · 9 条评论 · 2026-05-11 冻结

**核心功能**：「把 OpenClaw 成本砍 97%」——Haiku 模型路由（杂活交给便宜模型）、免费 Ollama 心跳（定时任务跑在本地模型上、零 API 费）、prompt 缓存、预算熔断，口号是 $1,500/月 → $50/月。它是全类编码技能的**星标第一**（28★），评论区 9 条留言也是全类最热闹——成本焦虑是编码人群最真实的痛点。

**技术机制**：最值得抄的是触发词设计——用户抱怨即激活，不靠指令记忆：

```yaml
triggers:
  - too expensive
  - burning tokens
  - high token usage
  - budget exceeded
  - api bill
  - spending too much
```

**实用场景**：月账单失控时第一顺位安装；心跳类定时任务整体迁移到 Ollama；多 agent 并发前的预算护栏。**扣 0.5 星**：19 版之后冻结在 5 月；「97%」取决于任务结构——对话型省得少、批处理型省得多。

### 2. guard-scanner — 生态免疫系统 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/koatora20/skills/guard-scanner) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/koatora20/guard-scanner/SKILL.md)
- **数据**: 7,076 下载 · 216 installs · 2★ · 17 版 · 2026-05-20 冻结

**核心功能**：给 skill 生态本身做的安全扫描器——364 条静态威胁模式、35 个威胁类别（提示注入、身份劫持、记忆投毒、A2A 传染、密钥泄漏、供应链投毒、危险工具调用）+ 27 条运行时检查，v16 起五层分析。**装 skill 之前先扫它**，正是本期死亡梯度里「治理型」的活法范本。

**技术机制**：接入面铺得很开——CI/CD 里出 SARIF/JSON/HTML 报告、watch 模式盯开发过程、审计 npm/GitHub/ClawHub 资产里的泄漏凭证、通过 MCP 把扫描器暴露给 Cursor / Windsurf / Claude Code，以及在 OpenClaw 里挂 before_tool_call 策略做运行时拦截。

**实用场景**：批量装 skill 前的入场安检、CI 里给 agent 工作区加一道闸、审计自己写的 skill 有没有泄密。**扣一星**：2★ 的影响力和内容深度严重不匹配；364 条模式库靠单作者喂，更新是单点。

### 3. cc-godmode — 自编排开发流水线 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/cubetribe/skills/cc-godmode) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/cubetribe/cc-godmode/SKILL.md) · [独立仓库](https://github.com/cubetribe/openclaw-godmode-skill)
- **数据**: 6,808 下载 · 212 installs · 12★ · 3 版（SKILL.md 自报 v5.11.3） · 2026-05-17 冻结

**核心功能**：「你说 WHAT，AI 决定 HOW」的自编排多代理开发工作流——规划、派活、执行、自审一条龙。类型标注很诚实：orchestration-docs，本体是一套编排文档而非可执行服务。

**技术机制**：metadata 把能力面写得明明白白——工具、运行时依赖、权限三张清单：

```yaml
runtime:
  requires_binaries: true
  requires_credentials: true
  requires_network: true
tools:
  - Read
  - Write
  - Edit
  - Bash
  - Glob
  - Grep
  - WebSearch
  - WebFetch
```

**实用场景**：中型功能从需求到 PR 全托管、多 agent 分工开发的编排骨架。**扣一星**：binaries + credentials + network 三连全开，权限面是五个精选里最大的，安全洁癖者先读文档再装；文档型编排，执行力取决于底座模型。

### 4. simplify-and-harden — 完工后自审 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/pskoett/skills/simplify-and-harden) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/pskoett/simplify-and-harden/SKILL.md)
- **数据**: 3,135 下载 · 81 installs · 11★ · 2 版 · **2026-10-04 还在更新**（全类 20 个活人之一）

**核心功能**：编码代理的「完工仪式」——非平凡改动完成后强制跑三个有界 pass：simplify（删冗余）、harden（安全加固）、micro-documentation（顺手把关键决策写进文档），然后才允许宣告 done。还有 CI 专用孪生 simplify-and-harden-ci。3,135 下载换来 11★，**星标率 0.35%，全类基准的 7 倍**——小众但口碑极硬。

**技术机制**：一条命令进skills生态，CI 变体分开打包：

```bash
npx skills add pskoett/pskoett-ai-skills/simplify-and-harden
# CI 流水线用孪生版
npx skills add pskoett/pskoett-ai-skills/simplify-and-harden-ci
```

**实用场景**：agent 交付前的质量闸门、合并前的最后一道安检、给「能跑但脏」的 agent 代码补仪式感。**扣一星**：只管完工后，不管规划期；下载量小，社区反馈样本有限。

### 5. lens — 跨 IDE 的个人身份引擎 ⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/capachow/skills/lens) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/capachow/lens/SKILL.md)
- **数据**: 3,439 下载 · 82 installs · 2★ · 45 版 · **2026-12-24 还在更新——全类最活跃**

**核心功能**：把「你」装进 `~/.lens/`——三位一体节点 AXIOM（公理）/ ETHOS（伦理）/ MODUS（方式），让 agent 用你的嗓音思考、写作、评估、决策。覆盖 Google Antigravity、OpenClaw、Claude Code、OpenAI Codex 四个宿主，靠定期「权衡访谈」+ 每晚会话蒸馏进化，支持多机 Git 同步。

**技术机制**：本地目录即身份，跨宿主共享：

```bash
~/.lens/
├── AXIOM    # 你相信什么
├── ETHOS    # 你怎么判断对错
└── MODUS    # 你怎么做事
```

**实用场景**：四个 IDE 换着用但要求输出风格一致、多机多 agent 共享同一套「人设宪法」。**扣 1.5 星**：三节点概念近乎玄学，上手门槛高；2★ 口碑未验证；身份数据集中在一个目录，隐私面自己想清楚；权限要 env + filesystem + process + cron 四项。

## 彩蛋：turing-pyramid — 版本炼狱 ⭐⭐⭐

[ClawHub](https://clawhub.ai/tensusds/skills/turing-pyramid) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/tensusds/turing-pyramid/SKILL.md) · 3,270 下载 · 3★ · **121 个版本**。「给 agent 造了个马斯洛金字塔」：10 项需求带张力评分、执行门追踪、可选看门狗。7 个月 121 版，平均**每周 4 版**——迭代最勤，星标最少。它和 larry（143★ / 1 版）构成注意力经济的两极：一个从不更新拿星标王，一个疯狂更新无人问津。

## 应用场景总结

按需求对号入座：

| 你想要 | 装什么 | 一句话理由 |
|---|---|---|
| API 账单止血 | token-optimizer | Haiku + Ollama + 缓存三件套，19 版老将 |
| 装 skill 前先验毒 | guard-scanner | 364 模式静态扫 + 27 运行时查，CI 出 SARIF |
| 甩手掌柜式开发 | cc-godmode | 说 WHAT 不管 HOW 的自编排 |
| 代码交作业前自审 | simplify-and-harden | 完工后三连 pass，还有 CI 孪生 |
| 四个 IDE 一个你 | lens | 昨天还在更的 45 版身份引擎 |
| 看 agent 的马斯洛 | turing-pyramid | 121 版版本炼狱，快乐充值 |

三条实操建议：

1. **巨兽站别按分类薅**。1,200 条里 12% 才是真开发类，其余是倾倒场——按上表场景挑，比按分类批量装靠谱
2. **装桥接型 skill 前先看上游路线图**。LSP 军团 8 连灭是前车之鉴：上游内置之日就是 skill 死亡之时；治理型（成本 / 安全 / 质量）没有这个风险敞口
3. **健康度看三个数**：版本密度、最后更新日期、星标率。全类基准 0.049%——larry 的 0.9% 和 turing-pyramid 的 121 版 / 3★ 都是异常值，**两端都要警惕**

## 推荐指数排名

| 排名 | Skill | 星级 | 数据 | 一句话 |
|---|---|---|---|---|
| 1 | token-optimizer | ⭐⭐⭐⭐½ | 13,137 / 28★ / 19 版 | 编码人群星标第一，成本焦虑的答案 |
| 2 | guard-scanner | ⭐⭐⭐⭐ | 7,076 / 17 版 | 364 模式的生态免疫系统 |
| 3 | cc-godmode | ⭐⭐⭐⭐ | 6,808 / 12★ | 自编排流水线，注意权限面 |
| 4 | simplify-and-harden | ⭐⭐⭐⭐ | 3,135 / 11★ | 星标率 7 倍的完工仪式 |
| 5 | lens | ⭐⭐⭐½ | 3,439 / 45 版 | 昨天还在更的身份引擎 |
| 彩蛋 | turing-pyramid | ⭐⭐⭐ | 3,270 / 121 版 | 版本炼狱，马斯洛金字塔 |

## 下期预告

第四轮第四站：**communication（145 个 skills）**。巨兽下山，回到小分类。押三注：

1. **桥接定律的第二次检验**：OpenClaw 自带 message channel，第三方通讯桥（WhatsApp / Telegram / 邮件）会不会像 LSP 一样死于上游内置——「桥死治理活」在小分类还成立吗
2. **集中度反弹**：「分类越小越有王」（76.7% → 24.7% → 6.7% 单调递减），145 条的 communication 会不会回到 cli 量级甚至 clawdbot 量级——第四次检验
3. **中文三连冠？** stock-watcher、ai-ppt-generator 两连冠之后，微信 / 飞书 / 钉钉桥能不能在 communication 完成帽子戏法

*数据口径：ClawHub 公开 API（/api/v1/skills?owner=...）于 2026-12-25 实测，1,200 条目全量核对（890 个 owner，109 秒，零错误）；2 条直链 owner 根目录的异常条目（budget-variance-analyzer 确认死亡，codeconductor 按名匹配存活）；「真编码 / 杂音」为关键词口径（373 / 1,013），与 ClawHub 官方 development 标签口径（123 / 1,013）双轨呈现；形态分组存活率按名称 + 描述关键词归类（LSP 6 条 / MCP 7 条 / ClaudeCode 16 条 / Codex 系 33 条 / 审查 49 条 / token 42 条）。系列累计第 191 篇。*
