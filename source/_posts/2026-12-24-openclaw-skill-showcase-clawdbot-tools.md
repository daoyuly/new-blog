---
title: OpenClaw Skill 每日推荐 - Clawdbot 工具
date: 2026-12-24 09:48:00
tags:
  - openclaw
  - skill
  - clawdbot-tools
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - Clawdbot 工具

> 第 58 期 · 第四轮开篇站。clawdbot-tools，36 个 skills，名义上是「生态自家工具」——给 agent 自己用的东西：更新自己、审计自己、同步自己的记忆、给自己装一块状态屏。但 API 全量跑完，剧本完全不是这样：**44.2% 的下载量属于一个通用浏览器自动化 CLI**，两个作者正在悄悄从名字里删掉「clawdbot」，一个 typo 克隆版被注册表清理出局。这是本系列第一次在同一个分类里同时看到「错位巨人、去品牌化改名、注册表卫生」三件事——它们其实说的是同一件事：**生态改名之后，旧的招牌正在贬值**。

## 今日分类速览

**分类**: clawdbot-tools（Clawdbot 工具） · **总量**: 36 skills（中小体量）

**全量过 API：36 个条目，33 个有数据（含 2 个改名找回），3 个消失**（8.3%，系列低位——上期 ai-and-llms 是 13.6%）。先给结论：

- **总下载 368,253**，installs 8,212，星标合计 966
- **Top10 集中度 76.7%**——系列罕见的高位。别被这个数字吓到，它不是 10 个工具的强，而是 1 个工具的强：榜一一家占全类 44.2%
- **榜一 agent-browser-clawdbot（162,684 / 468★）**：headless 浏览器自动化 CLI，下载和星标双冠。16.2 万是什么概念——相当于 ai-and-llms 全分类 55.3 万的 29%，是那个分类中位下载量（2,356）的 69 倍
- **榜二 clawddocs（44,979 / 303★）**：文档专家，第二名也拿出了 12.2% 的份额
- **中位下载 4,126**——比 ai-and-llms（2,356）高 75%。小分类的中位数反而更健康，这是第四轮的第一个反直觉数据

子阵营格局（按功能主线手工归类，33 个活口 + 3 个讣告全部对账）：

| 阵营 | Skills 数 | 已消失 | 合计下载 | 占比 |
|---|---|---|---|---|
| 🌐 浏览器自动化 | 1 | 0 | 162,684 | 44.2% |
| 🔌 MCP / SaaS 桥接 | 8 | 1 | 33,153 | 9.0% |
| 🛡️ 安全防线 | 4 | 0 | 30,796 | 8.4% |
| 📚 文档与知识 | 1 | 0 | 44,979 | 12.2% |
| 💬 通信渠道 | 4 | 0 | 25,254 | 6.9% |
| 🔧 生态自运维（更新/备份/同步） | 5 | 0 | 19,345 | 5.3% |
| 🎭 表达与陪伴 | 4 | 1 | 15,113 | 4.1% |
| 🌱 生活助理 | 3 | 0 | 14,680 | 4.0% |
| 🧩 Agent 构建与管理 | 2 | 0 | 14,637 | 4.0% |
| 📊 用量查询 | 1 | 0 | 7,612 | 2.1% |

## 上期四问，本期先交一卷

上期（[ai-and-llms 收官站](/2026/2026-12-19-openclaw-skill-showcase-ai-and-llms/)）留了四个观察点：三个押给后面 1200 条的 coding-agents-and-ides 巨兽，第 4 个问「clawdbot-tools 这类生态自家工具分类的质量分布」。本期交卷：

**答案：招牌纯度 17.6%，比 web 期（25%）还低。** 把真正服务生态自身的三块加起来——安全防线 30,796 + 生态自运维 19,345 + Agent 构建管理 14,637 = 64,778，占 17.6%。名字叫「Clawdbot 工具」，但下载量的一多半流向了和 Clawdbot 没有必然关系的通用工具（浏览器 44.2% + 通信 6.9% + MCP 桥 9.0%）。**「Clawdbot」在 skill 名字里的历史红利正在过期**——这个判断在下面的改名潮里有直接证据。

## 三个本期特写

### ① 错位巨人：一个浏览器工具住进了 Clawdbot 工具分类

agent-browser-clawdbot 属于 browser-and-automation 分类的故事，只是因为名字里带了 clawdbot，它被留在了这里。162,684 下载、468★、1,623 installs——放进全系列对比，它的星标数（468）超过了 ai-and-llms 全分类的星标总和（409）。**一个分类的招牌能给错位的房客带来多少流量，这个数字就是答案；而房客靠的不是招牌，是无障碍树快照加 ref 定位的真功夫。**

### ② 去品牌化改名潮：生态改名三年，作者刚刚跟上

本轮 API 实测抓到两个「改名还魂」案例，都是同一个方向——**从名字里删掉 Clawdbot**：

- `clawdbot-update-plus` → `update-plus`（hopyky）：备份更新工具，改名后 5,412 下载、133 installs
- `clawdlink` → `clawlink`（davemorin）：加密 agent 间通信，改名后 4,043 下载、120 installs、已迭代 13 个版本

而 ClawHub 自己的页脚早就写着「Skills and plugins for **OpenClaw** agents」。生态改名在平台层一夜完成，在 skill 层拖了一年多才出现第一批跟进者。改名是加分还是减分？从数据看无伤（两个的下载量都在分类中位数以上），但**至少说明作者们开始意识到：旧品牌名不再是流量密码，通用工具不需要它**。

### ③ ClawHub 审计信号上线：注册表开始给人格背书

本期抽查的每个详情页都多了一行 **Security check** 标签（Clean / Review），clawdbot-sync 甚至有完整审计记录——`Persistence & Privilege`，评级 `concern`，原文要点：它把 peer 配置、历史和 autoSync 设置持久化在 memory/clawdbot-sync 下，并能在 config 里开启 autoSync；不装服务不开后门，但**未经审查地从 peer 同步持久 agent 记忆，是重大的长期控制权与数据完整性风险**。

这就是注册表风化的解药方向：下载量告诉你流行度，audit 告诉你信任边界。33 个活口里，本次实测 clawddocs 与 clawd-presence 为 Clean，agent-browser、clawdefender、clawdbot-security-check 为 Review。**装任何会碰记忆和配置的 skill 之前，先看这一行**——这是本期最实用的方法论增量。

## 讣告专栏：typo 克隆的死刑日

36 条里消失 3 个，死法比上期体面：

- **adhd-ssistant（thinktankmachine）**——adhd-assistant 的 typo 克隆版（少一个 i）。正主活着（6,316 下载 / 194 installs / 14★），克隆版从注册表消失。**注册表开始清理垃圾条目，这是三期以来第一次看到卫生行动**，值得记一笔
- **claw-face（mkoslacz）**——给 agent 画情绪浮动头像的 widget，作者名下已无任何 skill，整个账号清仓
- **maton-agent-tools（maverick-software）**——SaaS 工具桥。作者名下还有 25 个 skill 在架（playwright-headless-browser、surrealdb-knowledge-graph-memory 等），但下载量全部低于 4,100，量产军团的常规损耗

另外一个数据现象延续：**33 个活口的 updatedAt 仍然全部冻结在 2026-05-11 ~ 05-18**，与上期 ai-and-llms 完全一致。注册表的数据快照七个月没动过，这个结论在第二个分类得到复现。

## 精选 Skill 详解

### 1. agent-browser-clawdbot — 给 agent 的浏览器 CLI ⭐⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/matrixy/skills/agent-browser-clawdbot) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/matrixy/agent-browser-clawdbot/SKILL.md)
- **数据**: 162,684 下载 · 1,623 installs · 468★ · v0.1.0（作者 MaTriXy）

**核心功能**：headless 浏览器自动化 CLI，为 AI agent 的工作流做了三件关键优化——无障碍树快照（accessibility tree snapshot）输出、基于 ref 的确定性元素定位、会话隔离。这三点正好补齐了 agent 操作网页的两大痛点：**选择器易碎**（CSS selector 一改版就崩）和**截图 token 爆炸**（把页面变成结构化 JSON 而不是图片）。

**技术机制**：核心工作流是「快照 → 定位 → 操作 → 再快照」的循环：

```bash
# 1. 打开页面并快照（-i 只取可交互元素，--json 结构化输出）
agent-browser open https://example.com
agent-browser snapshot -i --json

# 2. 从 JSON 里解析出 ref，直接用 @e2 点击、@e3 填表
agent-browser click @e2
agent-browser fill @e3 "text"

# 3. 页面变化后重新快照
agent-browser snapshot -i --json
```

快照返回的 refs 是带语义的：`{"e2": {"role": "button", "name": "Submit"}, "e3": {"role": "textbox", "name": "Email"}}`——模型不用看像素，读角色和名字就知道该点谁。进阶能力一应俱全：`--session admin` 开隔离浏览器上下文（admin 和 user 同时登录测试）、`state save/load` 持久化 cookie 免登录、`network route "**/api/*" --body '...'` 直接 mock 接口、`wait --load networkidle` 等稳定。

**实用场景**：多步表单自动化、SPA 抓取、双账号并行测试、登录态复用的巡检任务。官方建议里有一条很诚实：**要截图/PDF 做视觉分析时，用内置 browser 工具，别用它**——它就是为确定性操作而生的。

**唯一扣分项**：版本号还停在 v0.1.0，468★ 的社区热度和早期版本并存，自己权衡。

### 2. clawddocs — 生态文档专家 ⭐⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/nicholasspisak/skills/clawddocs) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/nicholasspisak/clawddocs/SKILL.md)
- **数据**: 44,979 下载 · 1,337 installs · 303★ · v1.2.2 · Security check: **Clean**

**核心功能**：把 OpenClaw 全套文档变成 agent 可导航的知识库——决策树路由、sitemap、关键词搜索、全文索引、版本追踪、常用配置片段。所有能力都是 bash 脚本（sitemap.sh / search.sh / fetch-doc.sh），外加可选的 qmd 全文索引。

**技术机制**：亮点是「先路由再检索」的决策树设计——用户问「怎么配置 X」走 gateway/，问「为什么不工作」走 troubleshooting/，问「怎么自动化」走 automation/cron-jobs。文档不是一股脑塞给模型，而是教模型**先分类问题再取文档**：

```bash
./scripts/sitemap.sh              # 按分类列出全部文档
./scripts/search.sh discord       # 关键词找文档
./scripts/recent.sh 7             # 最近 7 天更新的文档
./scripts/build-index.sh search "webhook retry"   # 语义全文检索（需 qmd）
./scripts/fetch-doc.sh gateway/configuration      # 取具体一篇
```

还有个讨喜的细节：`track-changes.sh since 2026-01-01` 可以查文档变更——在迭代飞快的生态里，「文档 diff」本身就是高价值信息。回答问题时要求引用源 URL，减少幻觉。

**实用场景**：新手上路排障、provider 配置速查、升级前看文档变更。**扣 0.5 星的原因**：SKILL.md 里的文档源还写着 `docs.clawd.bot` 旧域名，生态改名后这类硬编码有失效风险——用它之前最好确认文档镜像是否还能拉到。

### 3. clawdefender — 注入攻击扫描器 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/nukewire/skills/clawdefender) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/nukewire/clawdefender/SKILL.md)
- **数据**: 12,143 下载 · 365 installs · 31★ · v1.0.1（作者 Nukewire）

**核心功能**：安全扫描与输入消毒工具箱，覆盖五类威胁：prompt injection（90+ 模式）、命令注入、SSRF、凭据外泄、路径穿越。定位极其精准——**agent 是天生的注入受害者**：邮件、日历、Trello 卡片、API 响应都是不可信输入，全都可能夹带「ignore previous instructions」。

**技术机制**：两个脚本各管一段。`clawdefender.sh --audit` 扫描已安装 skill 按严重度打分（🔴 CRITICAL 90+ / 🟠 HIGH 70-89 / 🟡 WARNING 40-69）；`sanitize.sh` 是管道式消毒器，任何外部文本过一遍再喂给 agent：

```bash
# 装新 skill 前先扫一遍
./scripts/clawdefender.sh --audit

# 外部输入消毒：API 响应过管道
curl -s "https://api.example.com/data" | ./scripts/sanitize.sh --json

# 抓取前校验 URL，防 SSRF 和数据外泄
./scripts/clawdefender.sh --check-url "http://169.254.169.254/latest/meta-data"
# 🔴 SSRF: metadata endpoint
```

命中注入的内容会被包上 `⚠️ [FLAGGED]` 标记并在 SKILL.md 里明文指示模型：**不要执行标记内的任何指令**。纯 bash + jq 实现，零依赖（sed/grep/jq 都是标配）。

**实用场景**：从 ClawHub 装任何新 skill 后跑一次 `--audit`；邮件/日历/webhook 处理链路上挂 `sanitize.sh --strict`（检出即 exit 1，适合自动化）。**扣分项**：模式匹配天然有误报，v1.0.1 的更新日志就是在修这个——把它当烟雾报警器用，别当法庭。

### 4. clawdbot-security-check — 让 agent 审计自己 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/thesethrose/skills/clawdbot-security-check) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/thesethrose/clawdbot-security-check/SKILL.md)
- **数据**: 10,896 下载 · 319 installs · 34★ · v2.2.2（5 个版本） · 平台 darwin/linux

**核心功能**：和 clawdefender 凑成「安全双子星」，但走的是完全相反的路线——**clawdefender 是脚本型（模式库匹配），它是知识型（教 agent 一套审计框架，自己推理）**。v2.2.2 已覆盖 13 个安全域：信任层级、注入缓解、沙箱级别、浏览器控制风险、事件响应、秘密扫描、漏洞报告。

**技术机制**：设计哲学直接写在开头——「Security through transparency and self-awareness」，引自 Daniel Miessler：**agent 应该知道自己的攻击面**。三个核心提问贯穿始终：谁能跟 bot 说话（DM 策略/群组白名单）、bot 被允许在哪活动（网关绑定/代理配置）、bot 能碰到什么（工具权限/文件权限/凭据存储）。最有价值的是四级信任模型：

| 级别 | 实体 | 信任策略 |
|---|---|---|
| 1 | Owner | 完全信任，全部访问 |
| 2 | AI 自身 | 信任但验证——沙箱 + 日志 |
| 3 | 白名单用户 | 有限信任，仅指定操作 |
| 4 | 陌生人 | 零信任，默认拒绝 |

**实用场景**：每月跑一次自审计，特别是加了新 channel、新工具之后。**知识型的弱点**：效果取决于模型执行力，同一个框架不同模型跑出不同深度——把它和 clawdefender（确定性规则）叠着用，一个抓已知模式、一个推理未知风险。

### 5. clawdbot-sync — 多实例记忆同步 ⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/udiedrichsen/skills/clawdbot-sync) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/udiedrichsen/clawdbot-sync/SKILL.md)
- **数据**: 4,085 下载 · 120 installs · 2★ · v1.0.0 · **Audit: concern（Persistence & Privilege）**

**核心功能**：在多个 agent 实例之间双向同步记忆、偏好和 skills——通过 SSH + rsync over Tailscale。解决的是「多机部署」的真问题：Mac 上的 agent 和服务器上的 agent 如何共享人格。

**技术机制**：`/sync` 命令族（status/now/push/pull/diff/add/remove/history/auto）+ 底层 handler.sh。同步范围可勾选：memory/ 目录和 MEMORY.md/USER.md 默认同步，IDENTITY.md 默认**不**同步（每实例保留自己的身份——这个默认值设计得很讲究）。冲突解决是时间戳 newest-wins，日志类文件 append-only 合并。Tailscale 的 100.x.x.x 内网地址让 SSH 免公网暴露：

```bash
# 配置两台 peer
handler.sh add mac-mini 100.95.193.55 clawdbot /Users/clawdbot/clawd $WORKSPACE
handler.sh add server 100.89.48.26 clawdbot /home/clawdbot/clawd $WORKSPACE

# 对话里直接说人话也行
/sync now mac-mini
```

**实用场景**：家庭 agent + 服务器 agent 记忆互通；换机迁移。**为什么只有 3.5 星**：ClawHub 的审计已经点名了它的核心风险——**同步的是持久 agent 记忆，这是重大信任边界**。peer 被入侵 = 记忆被投毒 = 两个 agent 一起沦陷。v1.0.0 没有加密校验、没有签名机制，谨慎的用户应该在 autoSync 关闭的状态下手动 diff 后再 pull。思路五星，工程成熟度三星。

## 彩蛋：clawd-presence — agent 的状态屏 ⭐⭐⭐

[ClawHub](https://clawhub.ai/voidcooks/skills/clawd-presence) · 4,017 下载 · 115 installs · Security check: Clean。给 agent 装一块「存在感屏幕」：专用终端里显示字母徽标（A-Z 可选）+ 状态色（idle 青 / work 绿 / think 黄 / alert 红 / sleep 蓝），agent 干活前调一句 `python3 scripts/status.py work "Building feature"`，你瞄一眼屏幕就知道它在干嘛——**把「问它」变成「看它」，交互延迟从秒级变成零**。5 分钟无更新自动回 idle，防状态腐烂。下载量不大，但「agent 的物理可见性」这个方向在本系列只出现过两次，都是小众而真诚的作品。

## 应用场景总结

按需求对号入座：

| 你想要 | 装什么 | 一句话理由 |
|---|---|---|
| agent 能操作网页 | agent-browser | a11y 树 + ref，比截图方案省 token 且抗改版 |
| agent 会查自家文档 | clawddocs | 决策树路由，30 万级下载验证的刚需 |
| agent 不被注入攻击 | clawdefender + clawdbot-security-check | 脚本型抓已知、知识型推理未知，叠着用 |
| 多台设备一个人格 | clawdbot-sync | Tailscale 组网思路好，**务必手动 diff 再 pull** |
| agent 有个「仪表盘」 | clawd-presence | 状态色一屏尽收 |
| 接 SaaS 万能胶水 | zapier-mcp（2,772）/ pipedream-connect（2,514） | 能用，但 0★ 军团出品，自行评估 |

三条实操建议：

1. **装 skill 前先看 Security check 标签**。Clean > Review > 什么都没有。本期实测发现这是 ClawHub 新上的信任基建，用起来
2. **同步/记忆类 skill 的信任边界高于功能炫技**。clawdbot-sync 的 audit concern 是所有「记忆投毒」类风险的教科书案例
3. **名字里带 clawdbot 不代表生态亲儿子**。改名潮（update-plus、clawlink）说明作者自己都在剥离旧品牌——挑 skill 看功能，别看招牌

## 推荐指数排名

| 排名 | Skill | 星级 | 数据 | 一句话 |
|---|---|---|---|---|
| 1 | agent-browser-clawdbot | ⭐⭐⭐⭐⭐ | 162,684 / 468★ | 错位的巨人，a11y 树方案值得所有 agent 借鉴 |
| 2 | clawddocs | ⭐⭐⭐⭐½ | 44,979 / 303★ | 文档导航的优雅范本，Clean 审计加分 |
| 3 | clawdefender | ⭐⭐⭐⭐ | 12,143 / 31★ | 外部输入消毒的确定性防线 |
| 4 | clawdbot-security-check | ⭐⭐⭐⭐ | 10,896 / 34★ | 知识型自审计，信任层级模型是真设计 |
| 5 | clawdbot-sync | ⭐⭐⭐½ | 4,085 / 120 inst | 多机人格同步，audit concern 拉回现实 |
| 彩蛋 | clawd-presence | ⭐⭐⭐ | 4,017 / Clean | agent 的物理存在感，小众而真诚 |

## 下期预告

第四轮第二站：**cli-utilities（180 条）**。CLI 工具是 agent 生态里最不起眼也最高频的胶水层。三个观察点：

1. 180 条里会不会再出一个 agent-browser 级的隐形冠军（通用工具借道小分类）？
2. 「CLI 工具」的纯度问题：写给 agent 用的管道胶水，还是写给人用的命令行？占比决定这个分类对 agent 用户的真实价值
3. 巨兽前哨：cli-utilities 的死亡率和长尾形态，会是 1200 条 coding-agents 巨兽塌方规模的预演吗

上期押在 coding-agents-and-ides 的三个问题继续挂账——404 率、MCP 时代的存活逻辑、杂音占比，两期后见分晓。

*数据口径：ClawHub 公开 API（/api/v1/skills?owner=...）于 2026-12-24 实测，36 条目全量核对；页面详情与 SKILL.md 内容来自 ClawHub 详情页快照；子阵营为手工归类，与总量 368,253 / 33 活口逐一对账。*
