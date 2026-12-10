---
title: OpenClaw Skill 每日推荐 - 安全与密码
date: 2026-12-10 11:30:00
tags: [openclaw, skill, security-and-passwords]
categories: [技术推荐]
---

# OpenClaw Skill 每日推荐：安全与密码（第 50 期）

> 系列第 50 期。今天轮到 **security-and-passwords（安全与密码）** 分类——54 个 skills。这个分类直面 AI agent 时代最尖锐的矛盾：agent 是天生的安全隐患。它能读你的文件、执行你的命令、还会把过程忠实写进日志——包括那些本该烂在保险库里的东西。这一类 skill 的使命，就是给这把双刃剑配剑鞘。

## 今日分类概述

**基本信息**：54 个 skills，48 个在 ClawHub 查到下载数据，累计下载 **18.1 万次**，中位数 2730 次。下载量 Top 10 占全分类的 **44.8%**——比上一期搜索分类的 22% 集中得多，本质上这是个"冠军说了算"的生态：1password 一家就占全分类下载的 19.6%，是第二名的 **5 倍**。

**分类构成**：密码管理器连接器 7 条（1Password×1、Bitwarden×2、Dashlane×1，再加 vault/加密单件）；密钥泄露检测与治理约 6 条（gg、credential-manager、golden-master 一族）；URL/内容安全 4 条；agent 自身安全（IDS、policy gate、人机确认）约 5 条；加密工具 4 条（含后量子）；区块链认证/签名 5 条。剩下接近三分之一是错位户——后面细说。

**一个先说结论的发现**：这个分类的"agent 原生安全"子生态比预期成熟。不只是密码管理器 wrapper 的堆场——入侵检测、策略门、人机确认环、HSM vault，安全工程里的经典分层正在被成建制地搬到 agent 身上。

## 精选 Skill 详解

### 1. 1password — 分类冠军，guardrails 教科书 ⭐⭐⭐⭐⭐

- **作者**：steipete（Peter Steinberger） ｜ **下载**：35412（全分类第一，占 19.6%）｜ **星标**：54（全分类第一）｜ **installs**：1307（全分类第一）
- **链接**：[clawhub.ai/steipete/skills/1password](https://clawhub.ai/steipete/skills/1password)

**它是什么**：1Password 官方 CLI（`op`）的接入 skill。装 CLI、接桌面应用、登录（单账户/多账户）、读密钥、注入、以密钥身份执行命令——全流程教 agent 走完。

**为什么是三冠王**：下载、星标、实际安装量三个第一。安全类 skill 的最大信任门槛是"我不会把密钥搞丢搞泄"，而 1Password 恰好是付费密码管理器里 agent 集成心智最成熟的——`op run` 和 `op inject` 从设计之初就是给自动化流程用的，密钥永远不落明文。

**技术亮点：tmux 会话强制模式**。这是整个 skill 最有意思的工程决策：agent 的 shell 工具每条命令都是全新 TTY，而 `op` 的交互式授权在一次性 TTY 里会反复弹窗失败。解法是强制所有 `op` 命令跑在一个专用 tmux 会话里（fresh socket + 时间戳会话名），用 `capture-pane` 抓输出：

```bash
SOCKET="$SOCKET_DIR/clawdbot-op.sock"
SESSION="op-auth-$(date +%Y%m%d-%H%M%S)"
tmux -S "$SOCKET" new -d -s "$SESSION" -n shell
tmux -S "$SOCKET" send-keys -t "$SESSION":0.0 -- "op signin" Enter
tmux -S "$SOCKET" capture-pane -p -J -t "$SESSION":0.0 -S -200
```

更值得抄的是它的 guardrails 部分，几乎是安全 skill 文档的范本：**"Never paste secrets into logs, chat, or code"**、优先 `op run`/`op inject` 而非落盘、`op whoami` 必须成功才能读密钥、tmux 不可用时停下来问人。四条规则，条条都对着 agent 的真实失败模式。

### 2. ggshield-scanner — 大厂正规军，隐私说明罕见地诚实 ⭐⭐⭐⭐

- **作者**：amascia-gg（GitGuardian 官方） ｜ **下载**：4173 ｜ **版本**：3 个
- **链接**：[clawhub.ai/amascia-gg/skills/ggshield-scanner](https://clawhub.ai/amascia-gg/skills/ggshield-scanner)

**它是什么**：GitGuardian ggshield CLI 的封装，检测 **500+ 种硬编码密钥**——AWS/GCP/Azure 凭证、Stripe/Slack token、数据库连接串、私钥、助记词——在它们进 git 之前拦下来。

**为什么值得装**：密钥泄露是 agent 工作流的高频事故。agent 帮你写代码、配部署，顺手把 `API_KEY=sk-xxx` 写进 `config.py` 是常有的事。这个 skill 的五个命令刚好覆盖全链路：

```
scan-repo    全仓库扫描（含 git 历史）
scan-file    单文件
scan-staged  只扫 staged 变更（pre-commit 快速通道）
install-hooks  装成 git pre-commit 钩子——提交即拦截
scan-docker  扫 Docker 镜像层里的密钥
```

**检测机制**是四种手段叠加：熵值检测（高熵随机串）、模式匹配（已知密钥格式如 AWS 前缀）、公开 CVE 交叉引用、机器学习。误报处理走 `ggshield secret ignore --last-found`。

**隐私说明部分值得表扬**：文档明确写了"只发送密钥的 hash、相对路径、行号，绝不发送密钥本身和文件内容"，还给了 GitGuardian Enterprise 的本地部署选项。上上期 checkmate 树立的"罕见诚实"标杆，这里又见到一次——安全工具自己先把数据流向说清楚，这本身就该是行业底线。

需要 `GITGUARDIAN_API_KEY`（dashboard 免费注册）。

### 3. bitwarden（rbw 版）+ bitwarden-vault（bw 版）— 开源自托管双雄 ⭐⭐⭐⭐

- **bitwarden**：asleep123 ｜ 下载 7031 ｜ [clawhub.ai/asleep123/skills/bitwarden](https://clawhub.ai/asleep123/skills/bitwarden)
- **bitwarden-vault**：startupbros ｜ 下载 4799 ｜ [clawhub.ai/startupbros/skills/bitwarden-vault](https://clawhub.ai/startupbros/skills/bitwarden-vault)

**它们是什么**：同一个目标的两条路线。bitwarden 走 **rbw**（社区 Rust 客户端），支持 Bitwarden 官方和自托管 **Vaultwarden**；bitwarden-vault 走官方 **bw** CLI，支持 email/密码、API key 两种认证。两者合计 11830 次下载——开源阵营对 1password 冠军的挑战，规模约为其三分之一。

**rbw 路线的巧劲**：rbw 是为脚本和 agent 场景设计的——`rbw unlock` 后会话密钥缓存在 agent 守护进程里，后续 `rbw get "Name"` 直接出结果，不用每次解锁。交互输入用 `pinentry-curses` 兜底：

```bash
rbw config set baseurl https://vault.example.com  # 自托管 Vaultwarden
rbw login && rbw unlock
rbw sync   # 永远先 sync 再取，保证不是旧缓存
rbw get --full "Name"  # 拿完整 JSON
```

**怎么选**：用自托管 Vaultwarden 的闭眼选 rbw 版；用官方云端 + 企业策略的选 bw 版。两个 skill 的共同短板是版本迭代都只有 1 个版本，维护活跃度远不如 1password 那条线——开源社区在这里贡献了选择，但没贡献持续投入。

### 4. credential-manager — 密钥治理的 .env 单一真源流派 ⭐⭐⭐

- **作者**：callmedas69 ｜ **下载**：6998 ｜ **版本**：4 个
- **链接**：[clawhub.ai/callmedas69/skills/credential-manager](https://clawhub.ai/callmedas69/skills/credential-manager)

**它是什么**：OpenClaw 密钥散落治理方案。全盘扫描常见凭证位置（`~/.config/*/credentials.json`、workspace 里的 `*-creds.json`、各种 `.env`），备份后统一收进 `~/.openclaw/.env`（mode 600），再验证权限、gitignore、格式。

**设计上最有想法的一点：fail-fast 强制机制**。它不只管理自己的密钥，还想让别的 skill 拒绝在不合规环境里跑——

```python
sys.path.insert(0, str(Path.home() / '.openclaw/skills/credential-manager/scripts'))
from enforce import require_secure_env, get_credential
require_secure_env()   # .env 不是 600 就直接退出
```

密钥没锁好，skill 集体罢工。这个"生态级约定"的思路值得所有 skill 作者借鉴。

**为什么要扣两星**：文档通篇大写 "MANDATORY"、"This Is Not Optional" 的传教式话术有点越位——一个社区 skill 自称"强制安全地基"，实际只是约定而非机制；更根本的是 `.env` 是**明文文件**，和 1password 那种 vault 级保护隔着一个安全等级。它解决的是"散落"问题，不是"泄露"问题。当起步方案很合格，当终态方案不够格。

### 5. domain-trust-check — agent 上网前先查户口 ⭐⭐⭐

- **作者**：jamesouttake ｜ **下载**：2419 ｜ **版本**：8 个，持续迭代 ｜ **installs**：54
- **链接**：[clawhub.ai/jamesouttake/skills/domain-trust-check](https://clawhub.ai/jamesouttake/skills/domain-trust-check)

**它是什么**：agent 在访问或推荐一个 URL 之前的强制安检——调 Outtake Trust API 查钓鱼、恶意软件、品牌仿冒、诈骗。

```bash
curl -s -X POST https://app.outtake.ai/api/v1/trust/check \
  -H "Authorization: Bearer $OUTTAKE_API_KEY" \
  -d '{"url": "https://suspicious-site.com"}'
# → {"verdict": "malicious", "confidence": 0.92,
#    "safe_to_visit": "unsafe", "threat_categories": ["phishing"]}
```

**两个细节做得好**：一是 **confidence 语义透明**——1.0 是人工复核，0.7-0.99 是 ML 分类，0.0 是无数据，agent 拿到数就知道该多信它；二是 `suspicious` 和 `unsafe` 分离，中间态有独立的处理规则（warn 而非 block）。外加批量接口一次查 50 个 URL，扫邮件链接列表正合适。

**为什么只有三星**：单 API 依赖的早期创业公司服务（同作者的 outtake-bounty-network 挂着"每发现一个新恶意域名赚 $5 USDC"的商业模式），可用性和存续风险都待观察。但思路是对的——agent 收到钓鱼链接的概率不比人低，点下去的代价却可能比人大。8 个版本的迭代节奏说明作者在认真喂这个闭环。

## 应用场景总结

把 54 个 skill 按"攻防时序"摆开，这其实是三层防御：

**事前（别让事故发生）**：ggshield-scanner 装上 pre-commit 钩子，密钥进不了 git；1password/1claw 把密钥锁进 vault，根本不进上下文；domain-trust-check 在 agent 点链接前查户口。

**事中（出事时拦住）**：authensor-gateway（3882 下载，9 版）给 marketplace skill 装策略门；hopeids（3804，5 版）做推理式入侵检测，可疑进程直接隔离 + 人工确认；mfa-word（2069）是最朴素的版本——agent 要碰敏感文件或执行敏感命令前，先向人类要一个口令，相当于给 agent 配了个人肉 sudo。

**事后（收拾现场）**：clawdstrike-test（3278）对 OpenClaw gateway 主机做安全审计和威胁建模，出 OK/NOK 报告；credential-manager 清点密钥散落现场。

**推荐组合**：个人用户起步 = 1password（或 rbw 版 bitwarden）+ ggshield pre-commit 钩子，两个动作十分钟搞定；自托管用户加上 authensor-gateway；跑生产 agent 的，hopeids 的隔离机制和 mfa-word 的人机确认环值得认真评估。

## 推荐指数排名

| Skill | 下载 | 版本 | 核心价值 | 推荐指数 |
| :-- | --: | --: | :-- | :-- |
| 1password | 35412 | 2 | 官方 CLI + tmux 鉴权模式 + guardrails 范本 | ⭐⭐⭐⭐⭐ |
| ggshield-scanner | 4173 | 3 | 500+ 密钥检测 + pre-commit 拦截 + 隐私诚实 | ⭐⭐⭐⭐ |
| bitwarden / bitwarden-vault | 7031 + 4799 | 1 / 1 | 开源自托管双路线（rbw / bw） | ⭐⭐⭐⭐ |
| credential-manager | 6998 | 4 | .env 单一真源 + 生态级 fail-fast | ⭐⭐⭐ |
| domain-trust-check | 2419 | 8 | agent 访问前 URL 安检 + verdict 语义清晰 | ⭐⭐⭐ |

## 生态观察

**1. "分类会骗人"系列最严重的一集**。11 个错位 skill 占了全分类下载的 20.6%：facebook（6752，发帖工具）、guardian-angel（4070，托马斯主义美德伦理评测）、dotnet-expert（3973，.NET 开发）、botpicks（3810，预测市场交易）、jeffaf 四件套 trivia CLI（breweries/countries/harrypotter/starwars，合计约 10659）……安全分类成了杂物抽屉。好在核心安全 skill 约 30 条成色不虚，错位户没有污染 Top 3。

**2. 密码管理器三国杀格局**。1password（35412）> Bitwarden 阵营（11830）> dashlane（3710）。开源自托管是 Bitwarden 的护城河，但维护投入差距肉眼可见——1password 有 2 版 54 星 1307 安装，Bitwarden 两条线都停在 1 版。付费厂商的 agent 生态投入正在兑现成集中度。

**3. 安全 skill 里的商业公司浓度是全系列最高**。GitGuardian 官方下场、Outtake 拿 skill 当获客漏斗（check 免费 + bounty 网络付费）、1claw（2539 下载，11 版）卖 HSM 后端服务、saysigned（1851）做 ESIGN 法案合规的 agent 电子签名。安全是付费意愿最强的品类，这个分类可能是 ClawHub 商业化最先跑通的地方。

**4. 后量子加密已经有货**。safe-encryption-skill（作者 grittygrease，即前 Cloudflare 加密负责人 Nick Sullivan）用 SAFE CLI 做 GPG 替代品，支持后量子算法；cifer-sdk/cifer-security 双件套做区块链场景的抗量子加密。小众，但作者成色很硬。

**5. 迭代狂人在区块链**。xproof（MultiversX 链上认证 agent 输出）24 个版本是全分类第一，1claw 和 outtake-bounty-network 各 11 版。安全类里最活跃的维护者一半在链上——安全叙事 + 代币激励，迭代动力确实足。

**6. 6 个 skill 只在 GitHub 仓库有名字、ClawHub 查无此人**（audit-badge-demo、clawdstrike、devinism、exec-display、leak、test-upload2），其中 exec-display 在分类文件的链接本身就指向无 SKILL.md 的路径。清单和数据源不同步的老问题，这个系列已经记了三期了。

## 写在最后

第 50 期。前 50 期扫过约 1500 个 skills，一个感受越来越清晰：安全分类是整个生态里"问题定义"最诚实的地方——别的分类在锦上添花，这里每一个下载都在给一个真实的恐惧投票。冠军 1password 的 guardrails 那四行字，值得每个 skill 作者抄一遍：

> Never paste secrets into logs, chat, or code.

agent 时代的安全不是新问题，是老问题被放大了 N 倍的版本。好消息是，分层防御的老答案正在被系统地搬到新战场上。

下期预告：**self-hosted-and-automation（自托管与自动化）**——agent 帮你管 NAS、管 Docker、管家庭服务器的日子到什么程度了。

---

*数据来源：ClawHub API（2026-12-10 抓取）。分类 54 个 skill 中 48 个查到下载数据（6 个仅存在于 GitHub 仓库清单，详情页 404）；文中"下载"为详情页统计，installs 为安装量。中位数 2730，Top 10 集中度 44.8%，1password 占比 19.6%（35412/180632）。下载量 Top 10：1password 35412、bitwarden 7031、credential-manager 6998、facebook 6752、bitwarden-vault 4799、ggshield-scanner 4173、guardian-angel 4070、dotnet-expert 3973、authensor-gateway 3882、botpicks 3810。*
