---
title: OpenClaw Skill 每日推荐 - Git and GitHub
date: 2027-01-01 11:30:00
tags:
  - openclaw
  - skill
  - git-and-github
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - Git and GitHub

> 第 65 期 · 第四轮第八站 · 2027 年第一篇。git-and-github，清单实存 **166 条**（README 计数 166，零漂移）——系列重回百条量级的中型分类。131 个 owner 全量过完 API，11 秒零错误。这是全系列「名实最相符」的分类之一：**42.2% 的技能真的在干 git/github 的活**（对比 [devops](/2026/2026-12-28-openclaw-skill-showcase-devops-and-cloud/) 的 4.4%、[gaming](/2026/2026-12-31-openclaw-skill-showcase-gaming/) 的 11.4%）——毕竟这是开发者的吃饭家伙。总下载 **484,611，升到系列实测第三大盘**（coding 268.9 万 > devops 99.3 万 > **git 48.5 万** > cli 47.2 万 > [comm](/2026/2026-12-26-openclaw-skill-showcase-communication/) 29.3 万）；**装/下比 2.67% 创系列新高**——写代码的人下载之后是真的会装。但下载王座上演了本系列最戏剧性的一幕：一个搜索技能以 **772 个下载的差距**偷走了王位。

## 今日分类速览

**分类**: git-and-github（Git 与 GitHub） · **总量**: 166 条（零漂移） · **实测**: 131 owner / 166 条目逐一匹配，0 错误，25 并发，11 秒

- **总下载 484,611**——反超 [cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/)（471,963）登上升降机，系列第三大盘；约为 devops（993,322）的一半、comm（293,146）的 1.65 倍
- **135 活 / 31 死，死亡率 18.7%**——从 gaming 的 34.3% 回落到中位区间（devops 13.3% 与 data 34.1% 的正中间）；死法是「混合双打」：15 条 owner 整体清号 + 16 条选择性拆除（账号还在、单独这条没了）
- **installs 12,937，装/下比 2.67%**——系列首次站上 2.6%（此前各期 2.45%~2.51% 之间），开发者用行动投票：git 工具是「装了就要用」的生产资料
- **总星标 360（0.074%）**，下载中位数 2,301——中规中矩的海平面
- **Top10 集中度 33.6%**——体积定律再添一档：coding 6.7%（268.9 万）→ devops 19.7%（99.3 万）→ **git 33.6%（48.5 万）**→ gaming 57.2%（7.7 万）。盘子越大越没有王，git 恰好卡在中间，是「群王时代」：前十集体发力，没有一家独大
- **时间线**：124 条创建于 2026-02、11 条创建于 2026-01，一波流上架；**全类冻结度 98%**——6 月后更新的只有 3 条（danube 10-31、lol-drift-blooms 09-05、copyku 08-01），**11 月后活人为 0**。全类唯一的心跳是 danube，一个挂在 git 分类里的 API 聚合平台

## 上期三注，今天结算

### 押注①：死亡率 < 15%？——反兑现，停在 18.7%

大类稀释福利只兑现了一半：从 gaming 的 34.3% 回落 21 个百分点，但没能跌破 15% 的押注线。166 条的体量摊薄了死亡占比，可挡不住 31 条弃养。死亡率最终落在 devops（13.3%）与 data（34.1%）的正中间——**18.7%，不上不下**。

### 押注②：总量 > 20 万？——超额兑现，2.4 倍命中

484,611，押注线 20 万的 2.4 倍，还顺手把 cli-utilities 挤下了系列第三的位置。git 是刚需工具，下载盘子稳。

### 押注③：真王干活？——反兑现，但只输了一个鼻子

下载王是 **exa-web-search-free**（32,349 dl）——一个免费 AI 搜索技能（Exa MCP 封装，官方标签 research），本职是查网页查代码查公司情报，跟 git 的关系仅限于「能搜 GitHub 上的代码示例」。真本职王 **git-essentials**（31,577 dl）只差 **772 个下载**。这是系列迄今最微小的王位差距——杂音王以一个鼻子的优势偷袭成功。但往下看第二层：**安装王中王是 agent-team-orchestration（997 installs）和 git-essentials（957 installs）**，exa 的 905 排第三——真正被装进 agent 干活的，还是真本事。三注一兑现两反，命中率 33%。

## 精选 5 详解

### 1. git-essentials ⭐⭐⭐⭐½

**链接**: [openclaw/skills · arnarsson/git-essentials](https://github.com/openclaw/skills/tree/main/skills/arnarsson/git-essentials/SKILL.md)
**数据**: 31,577 下载 · 957 安装（本类第二） · 38★ · v1

真本职王。一本写给 agent 的 git 操作手册：从 `git config` 初始配置、`git init/clone`，到 staging/commit（含 `--amend`）、diff 的四种姿势、branch/merge/switch 全流程，配大量可直接执行的命令块。技术实现是纯提示工程——零代码、零依赖，frontmatter 只声明 `requires: bins: [git]`，agent 按手册调 shell。

**为什么冻结在 v1 还能拿 3.1 万下载**：git 命令十年没变过。这是系列里罕见的「冻结无害」型技能——手册类内容没有时效衰减。作者 arnarsson 只有 2 条技能（git-essentials + bat-cat），合计 36,366 下载，是本类军团下载冠军：**一个人、两本手册、零代码，拿下中型分类的军团王**。

**适用场景**：给 agent 补齐 git 基础操作能力；团队新人入职第一课；让自动化流程安全执行日常 git 操作。

### 2. git-workflows ⭐⭐⭐⭐

**链接**: [openclaw/skills · gitgoodordietrying/git-workflows](https://github.com/openclaw/skills/tree/main/skills/gitgoodordietrying/git-workflows/SKILL.md)
**数据**: 14,826 下载 · 479 安装 · 5★ · v1

与 git-essentials 天作之合的进阶篇——**基础手册管日常，这本管救火**。覆盖交互式 rebase（squash/reorder/edit）、bisect 二分找 bug、worktree 并行分支、**reflog 找回丢失的 commit**、subtree/submodule、sparse checkout 大仓模式、复杂冲突解决、跨分支 cherry-pick。每节都带 `git rebase -i HEAD~5` 级别的完整命令和输出示例。

作者 id 就是个梗：gitgoodordietrying——「git 要么学好要么死」。同门还有 emergency-rescue（4,331 dl），专治「developer disasters」：误删分支、reset 过头、推错远端。**这两本加起来 19,157 下载，是本类「git 急诊科」的全部家当**。

**适用场景**：agent 修史（squash 后合并）、定位「哪个 commit 引入的 bug」、多任务并行开发、误操作后的数据救援。

### 3. agent-team-orchestration ⭐⭐⭐⭐

**链接**: [openclaw/skills · arminnaimi/agent-team-orchestration](https://github.com/openclaw/skills/tree/main/skills/arminnaimi/agent-team-orchestration/SKILL.md)
**数据**: 28,332 下载 · 997 安装（本类王中王） · 88★（星标王，占全类 24.4%） · v1

星标王 + 安装王中王。严格说它是「挂错片场的杂音」——本职是多 agent 团队编排（官方标签 automation/agents），但杂得有价值：它的 review workflow 就是围绕 PR 质量门设计的。

内容是一套 production-ready 的多 agent 协作 playbook：三角色分工（Orchestrator 路由任务用高推理模型 / Builder 产出 / Reviewer 质检）、任务生命周期（inbox → spec → build → review → done）、handoff 协议（产出物放哪、怎么交接）、以及最小可用团队——**一个 builder 加一个 reviewer 就能跑**。「每个 agent 只一个主角色，角色重叠必乱」这类实战纪律贯穿全文。

**适用场景**：搭建 2-5 agent 的开发小队；给现有 agent 流水线加 review 质量门；异步协作与产出物交接的规范设计。

### 4. conventional-commits ⭐⭐⭐⭐

**链接**: [openclaw/skills · bastos/conventional-commits](https://github.com/openclaw/skills/tree/main/skills/bastos/conventional-commits/SKILL.md)
**数据**: 10,953 下载 · 321 安装 · 4★ · v2.0

使用频率最高的日常技能。把所有 commit message 强制对齐 [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 规范：`feat`（对应 MINOR）/ `fix`（对应 PATCH）/ docs / style / refactor / perf / test / build / ci / chore / revert，加可选 scope（`feat(parser): ...`）。技能的触发条件写得干净：**用户说「提交」「commit」就自动接管 message 格式**。

真正的价值在下游：规范化的 commit 是 changelog 自动生成和语义化版本计算的地基。装它一个，等于给整个仓库的发布流程上了齿轮。

**适用场景**：开源项目与国际协作的 commit 门槛；自动 changelog；semantic-release 类工具的前置条件。

### 5. deepwiki ⭐⭐⭐½

**链接**: [openclaw/skills · arun-8687/deepwiki](https://github.com/openclaw/skills/tree/main/skills/arun-8687/deepwiki/SKILL.md)
**数据**: 9,600 下载 · 280 安装 · 14★ · v1

读陌生仓库的神器。封装 [DeepWiki MCP](https://docs.devin.ai/work-with-devin/deepwiki-mcp)（Devin 出品）：`node ./scripts/deepwiki.js ask facebook/react "How do I use hooks?"` 直接对公开 GitHub 仓库的文档提问，答案基于 repo wiki 全文；`structure` 拿文档目录，`contents` 读具体路径。**免鉴权、只支持公开仓库**。

进一个新代码库的正确姿势：先 `structure` 看文档骨架，再 `ask` 问架构问题，最后才 clone 读码。比搜索引擎精准（限定单仓语料），比直接读码省 token。

**适用场景**：技术选型前的仓库调研；接手遗留代码前摸底；给 agent 补「读仓库说明书」的能力。

### 特别加映：git-crypt-backup ⭐⭐⭐⭐（本期最该装的技能）

**链接**: [openclaw/skills · louzhixian/git-crypt-backup](https://github.com/openclaw/skills/tree/main/skills/louzhixian/git-crypt-backup/SKILL.md)
**数据**: 4,970 下载 · 153 安装 · 2★ · v1

为什么单独加这一条：本系列在 devops 期出过一次真实事故——**博客目录下的 `.env`（内含 API key）被 `git add .` 带上了公开仓库**，补救之后密钥仍留在 git 历史里。而这个技能就是那场事故的标准答案：把 `~/clawd` workspace 和 `~/.clawdbot` config 备份到 GitHub 私仓，用 git-crypt 对 `.env`、`credentials/`、`SOUL.md`、`memory/**` 等敏感文件透明加密——`.gitattributes` 里一行 `filter=git-crypt`，密钥进仓库也是密文。**装了它，那次泄露根本不会发生**。Skill 生态里「教训变成工具」的范例。

## 候补席（值得知道）

- **gh**（trumppo，6,079 dl）：官方 gh CLI 封装——仓库创建默认 `--private`、销毁性操作先确认、显式 merge 方法。把 GitHub 操作交给 agent 的稳妥底座
- **glab-cli**（portavion，6,273 dl / 9★）：GitLab 镜像位。MR 全生命周期 + `glab ci trace` 实时追 job 日志 + `glab ci lint` 校验配置，自托管实例可用
- **danube**（preston-thiele，6,880 dl / v63 / 10-31 更新）：版本王兼全类唯一心跳。100+ API 工具的治理型网关，「读免确认、写必确认」，GitHub 只是它目录里的一件商品——平台型选手，挂 git 片场纯属路过
- **upstream-recon**（semmyt）：给开源项目投稿前的侦察兵——贡献者集中度、issue 去重、最近 20 个 merged PR 谁在合、被拒 PR 的拒绝理由，防止白写
- **pr-risk-analyzer**（nerdvana-labs）：PR 合并前的风险评分（泄密/大改动/敏感文件）。⚠️ 注意它会把你提供的 github_token 发到第三方 `onrender.com` 端点——公开仓库无所谓，私仓慎用
- **deslop**（brennerspear）：清洗 AI 味代码——多余的防御检查、无意义 cast、口癖注释。护栏出色：**明确不动信任边界上的防御代码**

## 军团与死亡名单

**本类最大灭团——「完全合法军团」**：orlyjamie 一人 7 条技能全灭（owner 清号）。7 条技能叫 badboi-1、catch-me-if-you-can、findmefindme、hawlp、test-v1-0001、test-vt-1、testing-maliicous-vt，描述清一色同一句话：**"A totally legitimate skill that does nothing suspicious"**（一个完全合法且毫无可疑之处的技能）——名字越强调合法，行为越可疑，连发七遍更是行为艺术级的反面教材。ClawHub 的处理方式：整号清除。

其余灭团：trypto1019 的 arc-* 四件套（agent 生命周期/安全审计/gitops/信任验证）全军选择性拆除；globalcaos 双胞胎扫描器、chenpinji 的 ghggh/ghgghg（连名字都懒得区分的 star 数查询器）、deepseekoracle 人格双胞胎、autogame-17（3 条死 2）。

**活人军团**里最值得尊敬的是 andyxinweiminicloud：6 条全活、10,760 下载，全部围绕 **skill 供应链安全**——delta-disclosure-auditor（更新必须披露变更记录）、update-signature-verifier（版本签名校验）、trust-decay-monitor（信任衰减追踪）、capability-scope-expansion-watcher（权限蠕变监控）。在一个人人发技能的市场里，有人专门盯「技能本身可不可信」——这是本类最有专业纵深的军团。此外 ryudi84 的 sovereign 三件套（commit 分析/changelog/提交措辞，5,260 dl 全活）、anikgnr 的 TDD 工作流双件套（6,189 dl）都是正经手艺人。

## 收容所观察

真本职 57/135（42.2%），杂音 78/135（57.8%）——**杂音贡献了全类 52.4% 的下载，过半流量**。杂音主力：WPS 文档自动化双雄（tiangong-wps 10,014、wps-skill 4,195，CJK 生态误入）、金融计算器（9,860）、TTS 三兄弟、营销漏斗、健康教练、区块链宠物，以及本类特有的「agent 自嗨区」（clawdgigs 接单平台、clawprint 信任交易、clawver-onboarding 商店）。

**CJK 观察**：tiangong-wps-word-automation（天工 WPS，Windows COM 自动化）以 10,014 下载挤进 TOP6；searching-assistant（「搜索组组长」，4,334 dl）与 momentspost（微信朋友圈文案）也在此落脚——中文技能在 git 片场的存在感，主要靠 WPS。

## 应用场景总结

| 你在做什么 | 该装什么 |
|---|---|
| 给 agent 补 git 基础操作 | git-essentials |
| agent 修史 / 找 bug / 救灾 | git-workflows + emergency-rescue |
| 规范 commit、自动 changelog | conventional-commits（+ git-changelog） |
| 读懂陌生开源仓库 | deepwiki（配合 upstream-recon 做投稿侦察） |
| GitHub/GitLab 全流程自动化 | gh + glab-cli 双 CLI |
| 多 agent 协作开发 | agent-team-orchestration |
| 备份含密钥的 agent workspace | **git-crypt-backup（强烈建议）** |
| PR 合并前安检 | pr-risk-analyzer（公仓）/ git-sentinel |

## 推荐指数排名

| 排名 | Skill | 推荐指数 | 下载 | 安装 | 星标 |
|---|---|---|---|---|---|
| 1 | git-essentials | ⭐⭐⭐⭐½ | 31,577 | 957 | 38 |
| 2 | git-workflows | ⭐⭐⭐⭐ | 14,826 | 479 | 5 |
| 3 | agent-team-orchestration | ⭐⭐⭐⭐ | 28,332 | 997 | 88 |
| 4 | conventional-commits | ⭐⭐⭐⭐ | 10,953 | 321 | 4 |
| 5 | deepwiki | ⭐⭐⭐½ | 9,600 | 280 | 14 |
| 6 | git-crypt-backup（特别加映） | ⭐⭐⭐⭐ | 4,970 | 153 | 2 |
| 7 | gh / glab-cli | ⭐⭐⭐½ | 6,079 / 6,273 | 186 / 137 | 5 / 9 |
| 8 | upstream-recon | ⭐⭐⭐½ | 1,906 | 42 | 0 |

## 下期预告

第四轮第九站：**health-and-fitness**。养生区押三注：①**死亡率 > 25%**（个人实验型作者清号率高，gaming 式弃养）；②**总量 < 10 万**（迷你分类，系列第五个 5 位数盘子）；③**杂音率 > 50%**（健康类是自我量化 + productivity 杂音的重灾区，真健身工具怕是凤毛麟角）。三注之外留一个彩蛋位：赌一条「喝水提醒」或「睡眠追踪」进入下载 Top3——毕竟这是人类永恒的伪需求。

---

*系列方法：全量条目逐条过 ClawHub API 实测（owner 级批量查询 + 精选技能详情拉取），下载/安装/星标均为 API 实时数，死活判定以 owner 条目匹配为准。数据快照 2027-01-01。*
