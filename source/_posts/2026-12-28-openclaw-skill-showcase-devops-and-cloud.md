---
title: OpenClaw Skill 每日推荐 - DevOps 与云服务
date: 2026-12-28 11:30:00
tags:
  - openclaw
  - skill
  - devops-and-cloud
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - DevOps 与云服务

> 第 63 期 · 第四轮第六站。devops-and-cloud，清单实存 **392 条**（README 计数 392，零漂移）——系列第二大分类，仅次于 coding 的 1200 条，是 [data](/2026/2026-12-27-openclaw-skill-showcase-data-and-analytics/)（41 条）的近十倍。311 个 owner 全量过完 ClawHub API，25 并发零 429。答案三句话：**死亡率 13.3%，从上站 34.1% 的核爆位直落**——不连庄兑现，但 52 条死讯里埋着 Telnyx 的二次撤摊；**总下载 993,322，单站体量新标杆**，上站的 8.2 倍；下载王 [api-gateway](https://github.com/openclaw/skills/tree/main/skills/byungkyu/api-gateway/SKILL.md) **90,447 下载、395 星、224 个版本、12 月 6 日还在更新**——系列第一个「活人王」，可它的心脏是别人家的平台。

## 今日分类速览

**分类**: devops-and-cloud（DevOps 与云服务） · **总量**: 392 条（零漂移） · **实测**: 311 owner / 392 条目逐一匹配，0 错误

- **总下载 993,322**——逼近百万，是 data（12.1 万）的 8.2 倍、[communication](/2026/2026-12-26-openclaw-skill-showcase-communication/)（29.3 万）的 3.4 倍、[cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/)（47.2 万）的 2.1 倍；installs 24,513，<strong>装/下比 2.47%</strong>（上期 2.96%，回落）
- **340 活 / 52 死，死亡率 13.3%**——从 34.1% 的系列新高断崖回落，低于 comm 16.8%、cli 16.1%、coding 15.6%，**第四轮最低**。死亡全是条目级弃养（owner 层零 404）：**32 条死于 19 家清号，20 条死于选择性拆除**
- **Top10 集中度 19.7%**——体积定律第六档：36 条 clawdbot（76.7%）→ 41 条 data（52.3%）→ 143 条 comm（19.0%）→ **392 条 devops（19.7%）**→ 1200 条 coding（6.7%）。392 条的体量只跌到 19.7%，靠的是王独撑 9.1 个点——**别的类是十个凡人分蛋糕，这个类是一个巨人带着九个凡人**
- **中位下载 2,136**——海平面从 data 的 4,359 回落到 2.1K 档，与 ai（2,356）/coding（2,181）/comm（2,117）平齐：上站的海平面新高是死光杂物后的富集假象，池塘一大，水位就平
- **星标 842 颗，星标率 0.085% 系列新高**——但把 api-gateway 剔掉，剩下 447★ / 90.3 万 dl = **0.050%，与上期分毫不差**：王的 395★ 贡献了全部增量。62% 的活口零星标，50% 只发过 1 个版本
- **冻结率 94%**（318/340 停在 2026-05-11~18 快照），**10 月后活人心跳 10 条**（2.9%）——但含金量极高：api-gateway（12-06）、checkly（12-12）、duplicati（12-13）、agent-directory（10-03）全在这 10 条里，本站 5 个精选占 3 席
- **收容所浓度系列新高**：ClawHub 实际标签里挂 devops 系（devops/infrastructure/cloud/docker/kubernetes/monitoring/deployment）的只有 <strong>15/340 = 4.4%</strong>；标签分布是 integrations 64 / other 54 / operations 48 / automation 29 / agents 22 / lifestyle 20……关键词扫出 66 条（19.4%）赤裸杂音：订酒店、做婚恋匹配、玩 RPG、酿开菲尔、堆堆肥、给妈妈洗照片
- **军团**：thegovind 9 条全活 31,424（Azure SDK 全家桶）；mkpareek0315 5 条 38,120（邮件/求职/摘要杂音军团，下载军团冠军）；tkuehnl 3 条 5,750（**agentic-devops + log-dive + crash-fixer，本站唯一正经 devops 军团**）；lraivisto 7 条全灭
- **CJK 两条全是挂错片场的**：[12306](https://github.com/openclaw/skills/tree/main/skills/kirorab/12306/SKILL.md)（5,255 dl / 9★，火车票查询——交通出行技能）和 sales-rhythm-tracker（阿里铁军 B2B 销售法）。唯一的中文 devops 技能 k8s-memory-tune 已随 owner 清号阵亡

## 上期三注，今天结算

[data 站](/2026/2026-12-27-openclaw-skill-showcase-data-and-analytics/)收官时押的三注，逐一对账：

### 押注①：死亡率回落，不连庄？——兑现，34.1% → 13.3%

从系列核爆新高直落 21 个百分点，成了第四轮最温和的一站。结构上没有奇迹：死的还是 52 条，只是 392 条的分母把百分比稀释了——**大类的死亡率天然低，因为垃圾多、基数也大**。52 条死讯拆开看：32 条死于 19 家清号（lraivisto 一家贡献 7 条 researchvault 全家桶，alirezarezvani、zaynjarvis 各 3 条），20 条是选择性拆除。

值得记一笔的死法：**runeweaverstudios 的 dacker / docker-skill 双胞胎**——同名同描述的 Docker 安装技能提交两份，一起蒸发，系列最敷衍的「自体复制」死法；**k8s-memory-tune**（「触发词：oomkilled、memory_limit、jvm_heap」的中文 K8s 内存调优手册）随 2233admin 清号消失——**中文 devops 独苗阵亡，本站 CJK 只剩两个挂错片场的**。

### 押注②：官方系 vs 个人系，Telnyx 撤摊剧本重演吗？——半兑现，重演了，但只演了一半

**teamtelnyx 确实撤了**：telnyx-network 死，owner 账号清空——Telnyx 上上次在 communication 撤过一次摊，这次试水 devops 依旧说走就走。同批清号的还有 runeweaverstudios。但另一边：**thegovind 九条 Azure 全家桶 9/9 全活**（31,424 dl，创建于 1 月底，一个没删）；匈牙利主机商 Rackhost 的 ansible-skill 也活着。

官方系样本 24 条，存活 88%——和大盘 86.7% 没有显著差异。**修正定律：高危的不是「企业」，是「试水型企业」**——挂一两条探路的（Telnyx 挂 1 条、runeweaver 挂 2 条）说走就走；把整套 SDK 搬上来转型的（thegovind）反而最稳。撤离成本才是忠诚度。

### 押注③：下载王还是杂音吗？——反着兑现，出了个「活人王」

上期的王 csv-pipeline 8,057，本期王 api-gateway **90,447——11 倍**。更吓人的是成色：2026-02-01 创建、**224 个版本**（平均 1.5 天一版）、395★ 占全类 47%、2,506 installs、日均 274 下载、12 月 6 日还在更新。这是全系列第一个「日更型下载王」，前四任王（含杂音王 canva 10★）没有一个熬到过 12 月的心跳。

但严格审视，王的心脏是 **Maton 网关**：它调不了没连接过的服务，凭证托管在别人家。「devops」含量在它管理的 hosted automation——函数的部署/回滚/环境变量、触发器与 webhook、事件检查与重放。**平台词出了真王，但王本身就是个平台**。

## 精选 5 详解

### 1. api-gateway ⭐4.5

**[api-gateway](https://github.com/openclaw/skills/tree/main/skills/byungkyu/api-gateway/SKILL.md)** @byungkyu · 90,447 dl / 2,506 installs / 395★ / v224 · upd 2026-12-06 · **本职下载王**

- **核心功能**：通过 Maton 网关调用第三方 API——凭证由网关注入，用户连过哪个应用就能调哪个：读邮箱、查 CRM、建 issue、改表格、跑搜索。同时管理一整套 hosted automation：函数的创建/部署/更新/**回滚**/环境变量，触发器与 webhook 目的地（含签名密钥轮换），事件的列表/检查/**重放**。
- **技术机制**：SKILL.md 写了 9000 字的完整运营手册——安装 `maton` CLI 与 SDK、为 iCloud Mail 这类应用装本地桥（登录自启的后台服务，需用户批准）、`--exec` 事件处理器在每次触发时跑用户脚本。边界声明极诚实：它不是通用浏览器，到不了没连接的服务。
- **实用场景**：「把 Gmail 未读汇总成晨报」「用连好的 Jira 建个 bug」「这个 webhook 每次触发都跑一遍清洗脚本」「上次那个失败的事件重放一下」——一句话的事。
- **点评**：维护强度系列独一档，扣半星只为一件事：**凭证锁在 Maton 生态里**，选它就是选平台。如果团队已经用 Maton，这是无脑五星。

### 2. agentic-devops ⭐4

**[agentic-devops](https://github.com/openclaw/skills/tree/main/skills/tkuehnl/agentic-devops/SKILL.md)** @tkuehnl · 1,865 dl / 32 installs / v3 · **名字最正的 DevOps**

- **核心功能**：单脚本运维全家桶——`devops.py diag` 一条命令出全系统体检（CPU/内存/磁盘/Docker/端口/错误/top 进程），再加 docker status/logs/health/compose-status、进程与端口与僵尸进程排查、日志错误模式分析、HTTP 端点检查。
- **技术机制**：一个 Python 脚本 + 一本 MIT 菜谱，`requires: python3` 零依赖，linux/darwin 通吃。作者 Anvil AI（cacheforge-skills），名下还有 [log-dive](https://github.com/openclaw/skills/tree/main/skills/tkuehnl/log-dive/SKILL.md)（统一检索 Loki/Elasticsearch/CloudWatch，自然语言翻译成 LogQL/ES DSL/filter pattern，**只读、绝不改删日志**）和 crash-fixer——本站唯一正经 DevOps 军团。

~~~bash
# 一条命令的系统体检
python3 skills/agentic-devops/devops.py diag

# 容器日志带模式过滤
python3 skills/agentic-devops/devops.py docker logs <容器> --tail 100 --grep "error|warn"

# 日志错误模式频率分析
python3 skills/agentic-devops/devops.py logs analyze /var/log/syslog --pattern "error|fail|critical"
~~~

- **实用场景**：「服务器最近怎么这么卡」diag 一发定位到吃 CPU 的进程；「哪个容器在刷 error」grep 一条；「这个端口谁占着」proc ports 见分晓。
- **点评**：流量与名字成反比的典型——1,865 dl，不到杂音王 summarize-pro（32,617）的零头。**在 392 条里按名字找 DevOps，它排不进前二十；按内容找，它是第一**。

### 3. checkly-cli-skills ⭐4

**[checkly-cli-skills](https://github.com/openclaw/skills/tree/main/skills/vince-winkintel/checkly-cli-skills/SKILL.md)** @vince-winkintel · 4,087 dl / 38 installs / 2★ / v26 · upd 2026-12-12 · **活人认证**

- **核心功能**：Checkly CLI 全命令参考 + Monitoring as Code 工作流——合成监控、API checks、Playwright 浏览器检查、gRPC/SSL/traceroute 监视器、check 部署、账号配额与用量，路由到 auth/config/checks/monitors/testing/deployment/imports 等子技能。
- **技术机制**：严谨到令人发指——Node **22.13.0** 地板检查（「升级项目依赖绕不过 CLI 的宿主运行时下限」）、`npm install --save-dev --save-exact checkly@10.10.0` 版本钉死、allowed-tools 白名单收权、CHECKLY_API_KEY/CHECKLY_ACCOUNT_ID 双凭证。26 个版本，12 月 12 日还在更。
- **实用场景**：给 API 加合成监控、把 Playwright 测试转成线上巡检、「GitHub 上 Check 挂了让 agent 看看为什么」——运维盯梢活的标准答案。
- **点评**：小众但专业。全类 10 条 10 月后活跃里它排第三，流量却不配它的维护强度——**MaC 这词太小众，搜的人都少**。

### 4. aws-infra / azure-infra ⭐3.5

**[aws-infra](https://github.com/openclaw/skills/tree/main/skills/bmdhodl/aws-infra/SKILL.md)** + **[azure-infra](https://github.com/openclaw/skills/tree/main/skills/bmdhodl/azure-infra/SKILL.md)** @bmdhodl · 7,868 + 4,745 dl / 237 + 137 installs · **对话式云运维双胞胎**

- **核心功能**：把 AWS/Azure CLI 装进对话——查询、审计、监控云资源（EC2/S3/IAM/Lambda/ECS/RDS/CloudWatch/账单），写操作一律先出计划再确认。
- **技术机制**：安全设计是模板级的——开场先 `aws sts get-caller-identity` 报身份，**默认只读**，任何删/改/销操作必须显式确认 + 优先 `--dry-run`，「绝不泄日志里的密钥」写进 Safety Rules。region/profile 处理链：用户指定 > 环境变量 > ~/.aws/config。

~~~bash
# 开场必做：确认身份
aws sts get-caller-identity

# 只读盘点：哪些 S3 桶公开可读
aws s3api list-buckets --query 'Buckets[].Name'

# 改动一律先看计划
aws ec2 terminate-instances --instance-ids i-xxx --dry-run
~~~

- **实用场景**：「帮我看看哪些 S3 桶是公开的」「这个月云上花了多少钱」（Cost Explorer 只读）「这个 Lambda 最近报什么错」——云上审计三连。
- **点评**：「对话式运维」的正确打开方式——不是替你按红色按钮，是把 CLI 火力装进确认流程。合计 12.6K 下载的双胞胎是全类下载 Top10 里唯二真·云运维。

### 5. grafana-lens ⭐3.5

**[grafana-lens](https://github.com/openclaw/skills/tree/main/skills/awsome-o/grafana-lens/SKILL.md)** @awsome-o · 1,964 dl / 44 installs / 1★ / v4 · **观测全家桶**

- **核心功能**：19 个工具函数打穿 Grafana 全栈——`grafana_query`/`query_logs`/`query_traces`（PromQL/LogQL/TraceQL）、建改看板、建告警、注解、数据源探索、指标解释（`explain_metric`：这个指标正常吗）、**安全检查**（`security_check`：我的 agent 被入侵了吗）、`alloy_pipeline` 管采集管线。
- **技术机制**：一个 `grafana.url` + `grafana.apiKey` 配置就通。description 是系列最长的一串触发词——从 RED/USE 方法、告警疲劳、事后复盘到「为什么我的账单爆了」，几乎是一份 SRE 值班手册的目录。
- **实用场景**：「为什么这个月账单爆了」`investigate` 一发；「把日历/git/健身数据推成 Grafana 指标」`push_metrics` 支持回填历史；「收集 Docker 日志」Alloy 管线一句话。
- **点评**：观测领域的 grafana 版「瑞士军刀」，1★ 的星标配不上 19 个工具的野心。和 log-dive 互补：一个管日志检索，一个管指标看板。

## 落选遗珠（一句话带过）

- **[ansible-skill](https://github.com/openclaw/skills/tree/main/skills/botond-rackhost/ansible-skill/SKILL.md)** @botond-rackhost · 4,492 dl——匈牙利主机商 Rackhost 出品，pip/brew 装 Ansible，check 模式先行，附送 OpenClaw VPS 和安全加固 playbook，**企业号存活的正面样本**
- **[mcp-ssh-manager](https://github.com/openclaw/skills/tree/main/skills/imaxtomas/mcp-ssh-manager/SKILL.md)** @imaxtomas · 3,640 dl——会话复用/workdir 组织/内容持久化的 SSH 远程运维，`ssh_execute server="rock5t" command="df -h"` 的字典
- **[duplicati-skill](https://github.com/openclaw/skills/tree/main/skills/robnew/duplicati-skill/SKILL.md)** @robnew · 3,138 dl · upd 2026-12-13——Duplicati REST API 备份监控，把 `Backup_PreBackupVerify` 翻译成「正在校验现有文件」的人话模块
- **[1sec-security](https://github.com/openclaw/skills/tree/main/skills/cutmob/1sec-security/SKILL.md)** @cutmob · 7,842 dl——16 模块单二进制开源安全平台（AGPL），无 API key 跑全部检测，可选 Gemini 做跨模块威胁关联
- **[adguard](https://github.com/openclaw/skills/tree/main/skills/rowbotik/adguard/SKILL.md)** @rowbotik · 4,522 dl——curl 零依赖的 AdGuard Home 管控，`./adguard.sh check doubleclick.net` 直出封锁状态
- **[agent-directory](https://github.com/openclaw/skills/tree/main/skills/aerialcombat/agent-directory/SKILL.md)** @aerialcombat · 10,060 dl / 16★ / upd 10-03——AI agent 服务黄页，全类非王星标第二
- **[12306](https://github.com/openclaw/skills/tree/main/skills/kirorab/12306/SKILL.md)** @kirorab · 5,255 dl / 9★——中文独苗，查火车票余票的，**交通出行技能挂错片场**（下下站 transportation 见）
- **[newsnow](https://github.com/openclaw/skills/tree/main/skills/sorrycc/newsnow/SKILL.md)** @sorrycc · 2,894 dl / 11★——66 源 44 平台热榜聚合 CLI，出自国内前端圈的 sorrycc（ahooks/umi 作者），又一个挂错片场的

## 应用场景总结

**一条 incident 流水线**：出事时 agentic-devops `diag` 体检定位资源凶手 → log-dive 三后端搜日志拿错误链 → grafana-lens `investigate` 查指标环比定位「什么时候开始坏」→ checkly 合成监控复现并守门 → duplicati 确认备份可回滚。五个技能各管一段，全是活口。

**日常云上审计**：aws-infra 只读盘点 + Cost Explorer 账单体检，红色按钮全部锁进确认流程——把「让 agent 管云」的恐惧降到了可接受水位。

**凭证时代的取舍**：api-gateway 把「连接应用」变成 agent 的原生能力，代价是凭证进了 Maton 的保险柜——用不用它，本质上是在选「谁来当你的钥匙管家」。

## 推荐指数排名

| 排名 | Skill | 评分 | 一句话 |
|------|-------|------|--------|
| 1 | api-gateway | ⭐4.5 | 224 版日更的凭证网关王，心脏是 Maton |
| 2 | agentic-devops | ⭐4 | 名字最正的单脚本运维全家桶，配 log-dive 军团 |
| 3 | checkly-cli-skills | ⭐4 | 12 月还在更的 MaC 手册，活人认证 |
| 4 | aws-infra / azure-infra | ⭐3.5 | 只读优先的对话式云运维双胞胎 |
| 5 | grafana-lens | ⭐3.5 | 19 工具观测全家桶，SRE 值班搭子 |

## 下期押三注

下一站 [gaming](https://github.com/openclaw/skills/tree/main/categories/gaming)（第 64 期，遍历 11/30），押三注：

1. **死亡率回升**：devops 13.3% 是大类稀释的福利，游戏类小而偏娱乐，死人更随手——押 15% 以上
2. **无王回归**：90K 级的 api-gateway 是 devops 平台词的孤例，游戏类出不了王——押下载王 < 2 万，且大概率是杂音
3. **活人率反超**：游戏需求常青、迭代快，押 10 月后活跃占比 > 3%（本站 2.9%）——娱乐技能的作者可能比运维的更爱玩

彩蛋一枚：全类 842 颗星，api-gateway 一家 395——**王的星标份额 47%，比它的下载份额（9.1%）高五倍**：用星标投票的人，投的不是 devops，是「这玩意居然还在更新」的惊讶。
