---
title: OpenClaw Skill 每日推荐 - CLI 工具
date: 2026-12-24 11:42:00
tags:
  - openclaw
  - skill
  - cli-utilities
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - CLI 工具

> 第 59 期 · 第四轮第二站。cli-utilities，180 个 skills——系列开跑以来第二大的分类，仅次于下期那头 1200 条的巨兽。上期留的三个问题（隐形冠军、CLI 纯度、巨兽前哨）API 全量跑完，答案全都反着来：**这个分类没有冠军**（Top10 集中度 24.7%，系列最低），**四分之三的下载和 CLI 无关**，**死亡率却冲到系列最高**（16.1%）。还有一个彩蛋式发现：榜一是个中文 skill——一个用同花顺数据查 A 股自选股的小工具，在英文世界的命令行分类里闷声拿走了 8.2% 的下载量和 36.3% 的星标。

## 今日分类速览

**分类**: cli-utilities（CLI 工具） · **总量**: 180 skills · **实测**: 143 个 owner / 784 个 API 条目逐一匹配

**全量过 API：180 个条目，151 个有数据，29 个消失**（16.1%，系列最高——[ai-and-llms](/2026/2026-12-19-openclaw-skill-showcase-ai-and-llms/) 是 13.6%，clawdbot-tools 只有 8.3%）。3 条 awesome 清单风化链接从 ClawHub 侧校正找回 2 条（cli、domain），1 条确认改名还魂（torchliquidationagent → torchliquidationbot）。先给结论：

- **总下载 471,963**，installs 12,740，星标合计 245
- **Top10 集中度 24.7%——系列最低**。上期 clawdbot-tools 是 76.7%（一家占 44.2%），这里最平坦：榜一只占 8.2%，没有巨人、没有腰，一条纯长尾
- **榜一 stock-watcher（38,460 / 89★ / 1,257 inst）**：A 股自选股管理，同花顺数据源，下载、星标、installs 三个第一
- **榜二 camsnap（21,392 / 13★）**：steipete 的 RTSP/ONVIF 相机抓帧 CLI；榜三 myfeed（10,714）之后全体跌进万位以下
- **中位下载 2,256**——和 ai-and-llms（2,356）几乎一致，长尾主体是一群 2-4K 下载的小工具
- **星标率 0.05%**——47.2 万下载只换来 245 颗星（clawdbot-tools 同期 966★），CLI 用户是全生态最沉默的人群

子阵营格局（手工归类，151 个活口逐一对账）：

| 阵营 | Skills 数 | 合计下载 | 占比 |
|---|---|---|---|
| ⌨️ CLI 纯工具与系统 | 33 | 119,939 | 25.4% |
| 📈 投资交易与市场信号 | 17 | 85,094 | 18.0% |
| 🔌 SaaS / API 集成桥 | 21 | 71,480 | 15.1% |
| 🧠 Agent 元技能与自运维 | 23 | 58,862 | 12.5% |
| 🛡️ 安全与验证 | 11 | 28,664 | 6.1% |
| 🌱 生活与个人生产力 | 9 | 28,283 | 6.0% |
| 💼 商业与自由职业 | 11 | 24,404 | 5.2% |
| 💬 通讯与邮件 | 9 | 18,787 | 4.0% |
| 🧾 财务记账与税务 | 9 | 18,557 | 3.9% |
| 📱 内容与社交 | 8 | 17,893 | 3.8% |

## 上期三问，本期交卷

[上期](/2026/2026-12-24-openclaw-skill-showcase-clawdbot-tools/)（clawdbot-tools 收官站）押了三个观察点，本期全部兑现：

**① 隐形冠军？没有出现。** steipete 名下的 github（20.9 万）、gog（20.3 万）、weather（17.7 万）三个巨头都住在别的分类，本期榜一 38,460 只占 8.2%。「通用工具借道小分类薅流量」没有复现——反过来看，这个分类的流量不够肥，巨头看不上。上期的结论「招牌能给房客带流量」在这里拿到反例：**没有招牌的小分类，连房客都招不来**。

**② CLI 纯度？25.4%。** 名字叫 cli-utilities，真正写给命令行的工具只占下载量的四分之一。投资信号 18.0% + SaaS 桥 15.1% + Agent 元技能 12.5%，三块「非 CLI」加起来过半。招牌纯度比 clawdbot-tools（17.6%）略高，但结论一致：**awesome 清单的分类学正在失灵，cli-utilities 实际是生态的杂物抽屉**。

**③ 巨兽前哨？长尾极扁平 + 死亡率最高。** 三个信号：Top10 24.7%（史上最平）、中位 2,256、16.1% 死亡率。对下期 1200 条 coding-agents 的预测：死亡绝对数会到数百量级；本期发现的「家族式多发」（见特写②）在巨兽分类里会成规模；官方系工具可能把集中度拉回高位。下期验证。

## 三个本期特写

### ① 冠军是中文的：stock-watcher 与「下载扁平、星标尖顶」

cli-utilities 的榜一是一个纯中文 skill：6 位股票代码管理自选股、同花顺（10jqka.com.cn）实时行情、沪市深市科创板全覆盖。38,460 下载是第二名的 1.8 倍，1,257 installs 全类第一，89 颗星占全类星标的 36.3%。

真正反直觉的是结构：**下载量最扁平的分类，星标却最尖顶**。47.2 万下载只产生 245 颗星，其中三分之一给了榜一。上期 bluebubbles 的「沉默刚需」（装的人多、star 的人少）还是单个现象，本期是全类现象——**CLI 工具的用户把 agent 当家电用，装完即沉默**。对开发者的启示：在 CLI 分类做 skill，别指望星标反馈回路，看 installs 和下载增量。

还有一个细节：榜一的数据源是同花顺网页接口（stockpage.10jqka.com.cn）。中文互联网的公开行情数据 + 英文生态的 skill 注册表，这个组合是全球 agent 生态里少数派中的少数派——**中文刚需 skill 在英文分类里没有任何流量劣势**，这件事本身值得中文开发者记住。

### ② 三胞胎与注水条目：家族式多发

lifeissea 把同一个 skill 发了三遍：startup-0to1、startup-zero-to-one、startup-agent，SKILL.md 里明写「Alias for raon-os」，三胞胎合计 6,636 下载。类似的马甲家族本期抓到 7 个：

| 家族 | 成员 | 合计下载 |
|---|---|---|
| alltomatos | setup-automatik + aetup-automatik | 6,743 |
| lifeissea | startup-0to1 + startup-zero-to-one + startup-agent | 6,636 |
| fusionlabssource | captcha-ai + clawprint-verify | 6,368 |
| moep90 | restic-home-backup + restic-home-backup-safe | 4,627 |
| aronchick | expanso-sentiment-score + sentiment-score | 3,966 |
| moenassi | django-creator + django-tool | 3,629 |
| claudiodrusus | shelly-social-scheduler + shelly-social-media-scheduler | 3,044 |

七个马甲家族合计约 3.5 万下载，占全类 7.4%。**名义 180 条、活口 151 条，扣掉 7 个马甲副本，实际独立 skill 只有约 144 个**。注册表没有去重机制、awesome 清单来者不拒——同一个 skill 换个名字就多一个「上架位」。顺带一提，aronchick 的 expanso-* 家族一家占了 8 个条目。这个漏洞放进 1200 条的 coding-agents 分类会放大成什么规模，下期重点验。

### ③ 九个冠军全灭：deepseekoracle 人格军团

死亡名单 29 条里有 9 条来自同一位作者：deepseekoracle 的 lygo-champion-* 系列——aetheris-viral-truth、delta9ra-wolf、kairos-herald-of-time、lyra-starcore、omnisiren-silent-storm、sancora-unified-minds、sraith-shadow-sentinel、volaris-prism-judgment，外加一个 recursive-generosity-protocol，九个「冠军人格」整齐消失。

对照组很刺眼：同一作者名下 25 个 lygo-* 工具型 skill（lygo-llm-console、lygo-tv、lygo-ops-detector、lygo-project-forge……）全部健在。**世界观越华丽，死得越整齐**——人格化军团是三期以来最脆弱的 skill 形态。剔除这九连灭，本类死亡率从 16.1% 回落到 11.7%，与 ai-and-llms（13.6%）同量级：**大分类的死亡风险高度集中在「表演型批量发布」上**。

## 讣告专栏：29 个消失的条目

- **deepseekoracle 九连灭**（见特写③）——31% 的死亡来自一个人
- **create-cli（steipete）**——顶级维护者也有阵亡：名下 25 个 skill 健在，唯独这个没了。steipete 的车库同样报废旧车
- **emredoganer-fizzy（emredoganer）**——Fizzy 看板被作者亲手下架，同一账号现在只卖 basecamp-cli（3,644）。产品换赛道，作者比注册表先做了取舍
- **telnyx-voice-sip（teamtelnyx）**——企业账号的官方 skill 消失，公司入驻幽灵化的样本
- **dont-click-this（orlyjamie）**——名字叫「别点这个」，它真的被点了出去
- **torchliquidationagent（mrsirg97-rgb）**——唯一改名还魂：现在是 torchliquidationbot（3,915），Torch Market 清算 keeper，同门六个 torch-* 兄弟全部健在

数据现象延续：**151 个活口里 145 个（96%）的 updatedAt 冻结在 2026-05-11 ~ 05-18**，第三个分类复现「注册表快照七个月未动」。全类只剩 6 个活人：domain（09-29）、ez-google（11-09）、totp（09-30）、iyeque-local-system-info（10-10）、plusefin-analysis（07-13）、captcha-ai（06-07）。

另外本期实测：**5 个精选的详情页都没有 Security check 标签**——上期 clawdbot-tools 期每页都有。审计信号大概率按风险优先级灰度覆盖，长尾分类还排不上队。注意「没有标签」不等于「Clean」，装长尾 skill 前的安全自查仍然只能自己做。

## 精选 Skill 详解

### 1. stock-watcher — A 股自选股管理 ⭐⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/robin797860/skills/stock-watcher) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/robin797860/stock-watcher/SKILL.md)
- **数据**: 38,460 下载 · 1,257 installs · 89★ · v1.0.0（作者 robin797860）· 下载/星标/installs 三榜第一

**核心功能**：对话式管理 A 股自选股——6 位代码增删查清，实时行情概览直接进对话，覆盖沪市、深市、科创板。每只股票展示代码、名称、涨跌幅等关键指标，附同花顺详情页链接。

**技术机制**：数据源是同花顺（10jqka.com.cn），行情页 stockpage.10jqka.com.cn/{code}；核心操作全部带命令行脚本、统一的配置管理。日常使用说人话就行：

```
添加 600053 到自选股
删除 600053
查看自选股行情
清空自选股
```

**实用场景**：盯盘早报（开盘前让 agent 过一遍自选股异动）、持仓速查、给父母做「每日一股」播报。**扣 0.5 星的原因**：v1.0.0 发布至今零迭代（5 月冻结），数据源是单一网页接口，同花顺改版即失效——冠军的身板是单点依赖，装了要有心理预期。

### 2. camsnap — 相机抓帧 CLI ⭐⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/steipete/skills/camsnap) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/steipete/camsnap/SKILL.md)
- **数据**: 21,392 下载 · 1,175 installs · 13★ · v1.0.0（作者 steipete）

**核心功能**：从已配置的 RTSP/ONVIF 相机抓快照、录片段、盯动静——家里的摄像头直接变成 agent 的眼睛。steipete 出品（他名下还有 obsidian、github、weather 这些 10 万级下载的 skill），SKILL.md 写得像一份好 man page：短、准、可执行。

**技术机制**：配置在 ~/.config/camsnap/config.yaml，本体依赖 ffmpeg。六条命令覆盖全部场景：

```bash
camsnap add --name kitchen --host 192.168.0.10 --user user --pass pass   # 加相机
camsnap discover --info                    # 发现网内相机
camsnap snap kitchen --out shot.jpg        # 快照
camsnap clip kitchen --dur 5s --out clip.mp4   # 录 5 秒
camsnap watch kitchen --threshold 0.2 --action '...'   # 动静监测
camsnap doctor --probe                     # 排障
```

**实用场景**：门口有人让 agent 报告、婴儿房动静监听、多相机巡检。**扣 0.5 星**：v1.0.0；且 skill 是 camsnap CLI 的操作手册——本体需另行安装，agent 学会了开车，车钥匙还得自己配。

### 3. domain — 域名情报 MCP ⭐⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/abtdomain/skills/domain) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/abtdomain/domain/SKILL.md)
- **数据**: 7,445 下载 · 147 installs · 5★ · **21 个版本** · v3.1.4 · 2026-09-29 更新（作者 abtdomain）

**核心功能**：接 DomainKits 的域名情报 MCP——看正在注册什么、即将过期什么、刚刚掉落什么，几秒分析关键词价值和品牌风险，从想法到「这个域名能不能注册、多少钱」一步到位。

**技术机制**：标准 MCP HTTP 接入，一条命令挂进 Claude Code（也支持 Claude.ai / Claude Desktop / Gemini CLI / Cursor）：

```bash
claude mcp add --transport http domainkits https://api.domainkits.com/v1/mcp
```

v3.1.4 的更新日志全是工程语言：工具选择按域名生命周期阶段重组、多页结果与配额处理规则、跑多工具序列前先确认用户目标。**21 个版本、冻结期里仍在迭代**——全类 151 个活口只有 6 个做到，它是其中版本数最多的。**扣 0.5 星**：API 有账号配额（X-API-Key），重度使用要付费；域名情报对多数人是低频需求。

### 4. curl-http — curl 速查手册 ⭐⭐⭐⭐

- **链接**: [ClawHub](https://clawhub.ai/arnarsson/skills/curl-http) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/arnarsson/curl-http/SKILL.md)
- **数据**: 7,462 下载 · 242 installs · 6★ · v1.0.0（作者 arnarsson，他还写了 fd-find）

**核心功能**：一份 8K 字的 curl 圣经——GET/POST/PUT/DELETE/PATCH、认证、自定义头、cookies、代理、SSL/TLS、断点续传、性能测试，全带可运行示例。知识型 skill 的教科书样本：**不写代码，把一个每个人都以为会、其实只会 10% 的工具讲透**。

**技术机制**：纯知识型——示例即文档，文档即能力：

```bash
curl -L https://example.com            # 跟随重定向
curl -i https://api.example.com        # 连响应头一起看
curl -d '{"k":"v"}' -H 'Content-Type: application/json' https://api.example.com   # POST JSON
curl -C - -O https://example.com/big.zip    # 断点续传
```

**实用场景**：agent 调试第三方 API（比翻文档快）、写爬虫前的连通性验证、教 agent「先 curl 一下再写代码」。**扣一星**：知识型依赖模型执行力，同一手册不同模型跑出不同深度；v1.0.0 之后 curl 的新 flag 不会自动进来。

### 5. agent-commerce-engine — 代理商务协议 ⭐⭐⭐½

- **链接**: [ClawHub](https://clawhub.ai/nowloady/skills/agent-commerce-engine) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/nowloady/agent-commerce-engine/SKILL.md) · [独立仓库](https://github.com/NowLoadY/agent-commerce-engine)
- **数据**: 5,529 下载 · 162 installs · 9★ · **32 个版本（全类版本王）** · v1.7.1（作者 NowLoadY）

**核心功能**：「标准代理商务引擎」——给 agent 连电商后端定的一套客户端 + 协议：统一地搜商品、管购物车、读账户、下订单，**最后一步永远把付款交还给用户**。思路是反「每家商店一个定制工具」：后端按 SERVER_SPEC.md 实现一遍，所有 agent 通用。

**技术机制**：协议先行，参考实现齐备——SERVER_SPEC.md 给商店端，引擎给 agent 端，还挂了一个真实案例（Lafeitu 精品食材店）。安全设计有亮点：**从 v1.4.0 起密码只在首次登录出现，之后全程换成签名加密 token**。32 个版本的迭代密度说明作者在真用真改。

**实用场景**：商店想让 agent 帮顾客代购下单、agent 做比价助手。**扣 1.5 星**：典型的鸡蛋问题——协议价值和后端接入数量成正比，目前生态位还小；32 版高频迭代说明形态仍在变化，现在接入要接受 API 摇晃。

## 彩蛋：Cat Fact — 全类最纯粹的快乐 ⭐⭐⭐

[ClawHub](https://clawhub.ai/thesethrose/skills/catfact) · [SKILL.md](https://github.com/openclaw/skills/tree/main/skills/thesethrose/catfact/SKILL.md) · 3,643 下载 · 0★。catfact.ninja 的猫事实 + 品种百科，3,643 个人给自家 agent 装了猫百科。妙在作者：thesethrose 名下另一个 skill 是 kraken（3,916 下载的 Kraken 交易所工具）——左手量化交易，右手云养猫，这就是 CLI 分类的众生相。

## 应用场景总结

按需求对号入座：

| 你想要 | 装什么 | 一句话理由 |
|---|---|---|
| agent 盯 A 股自选股 | stock-watcher | 同花顺行情进对话，6 位代码即插即用 |
| agent 看家门口 / 婴儿房 | camsnap | RTSP/ONVIF 通吃，一条命令出快照 |
| 起名查重 / 域名抢注监控 | domain | 21 版迭代的域名情报 MCP，维护纪律满分 |
| agent 会调试 API | curl-http | 8K 字 curl 速查，排障开箱即用 |
| agent 替你比价下单 | agent-commerce-engine | 协议先行，先看 Lafeitu 参考实现 |
| 解压 | Cat Fact | 0★ 但 3,643 人在用，沉默的快乐 |

三条实操建议：

1. **大分类按需取用，别整类薅**。cli-utilities 只有 25.4% 是真 CLI，其余是杂物抽屉——按上表场景挑，比按分类批量装靠谱
2. **装之前查马甲**。同一 skill 多名上架（本期 7 个家族、7.4% 注水），翻 SKILL.md 找「Alias for」字样，认准正主再装
3. **维护纪律比世界观可靠**。lygo-champion 九连灭 vs domain 21 版、commerce-engine 32 版——changelog 的密度比命名的华丽度诚实得多

## 推荐指数排名

| 排名 | Skill | 星级 | 数据 | 一句话 |
|---|---|---|---|---|
| 1 | stock-watcher | ⭐⭐⭐⭐½ | 38,460 / 89★ | 中文区沉默刚需，三个第一的扁平冠军 |
| 2 | camsnap | ⭐⭐⭐⭐½ | 21,392 / 13★ | steipete 出品，把相机变成 agent 的眼睛 |
| 3 | domain | ⭐⭐⭐⭐½ | 7,445 / 21 版 | 冻结期里还在迭代的活人，工程纪律满分 |
| 4 | curl-http | ⭐⭐⭐⭐ | 7,462 / 6★ | 知识型 skill 教科书，人人受益没人 star |
| 5 | agent-commerce-engine | ⭐⭐⭐½ | 5,529 / 32 版 | 版本王，协议生态赌未来 |
| 彩蛋 | Cat Fact | ⭐⭐⭐ | 3,643 / 0★ | 全类最纯粹的快乐 |

## 下期预告

第四轮第三站：**coding-agents-and-ides（约 1,200 条）**——系列最大分类，前哨战打完，正面战场来了。上上期押给它的三个问题（404 率、MCP 时代编码工具的存活逻辑、杂音占比）挂账两期，下期兑现。本期再押三注：

1. 「agent-」前缀的从众命名占比——本期 180 条里已有 23 条，1200 条里会占几成
2. 量产军团（maverick-software 式一人 25+ skill）的数量与死亡率——本期 deepseekoracle 是预演
3. Top10 集中度会不会被官方系工具拉高——本期 24.7% 的扁平记录，巨兽分类大概率守不住

*数据口径：ClawHub 公开 API（/api/v1/skills?owner=...）于 2026-12-24 实测，180 条目全量核对（143 个 owner、784 个 API 条目逐一匹配）；3 条 awesome 清单风化链接从 ClawHub 侧校正找回 2 条；1 条改名还魂（torchliquidationagent → torchliquidationbot）；子阵营为手工归类，与总量 471,963 / 151 活口逐一对账。系列累计第 190 篇。*
