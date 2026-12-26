---
title: OpenClaw Skill 每日推荐 - 通信工具
date: 2026-12-26 12:10:00
tags:
  - openclaw
  - skill
  - communication
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - 通信工具

> 第 61 期 · 第四轮第四站。communication，清单实存 143 条（README 宣称 145，计数漂移 -2）——一个名字叫「通信」、内容四分之一不通信的杂烩赛道。132 个 owner 全量过完 ClawHub API，9 秒抓完零错误。答案三句话：**第三方桥不但没被 OpenClaw 内置通道挤死，反而活得比全类平均好**（上期押注①的反例实锤）；死亡率 16.8% 创系列新高——但死因全是弃养，没有一例是「被上游吸收」；119 个活口 95% 冻结在五月快照里，**10 月之后整类零心跳**，系列第一个「无活人」分类。

## 今日分类速览

**分类**: communication（通信工具） · **总量**: 143 条（README 计数 145） · **实测**: 132 个 owner / 143 条目逐一匹配，9 秒抓完，API 零错误

- **总下载 293,146**——比[上期巨兽 coding-agents-and-ides](/2026/2026-12-25-openclaw-skill-showcase-coding-agents-and-ides/)（268.9 万）小一个量级，约为 [cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/)（471,963）的六成；installs 7,265（装/下比 2.48%）
- **119 活 / 24 死，死亡率 16.8%——系列新高**（此前纪录 cli 16.1%、coding 15.6%）。但死亡全是条目级弃养：owner 层零 404，9 家清空全部作品，其中竟包括 **Telnyx 官方账号 teamtelnyx 撤摊**
- **Top10 集中度 19.0%**——上期 6.7% 的反弹兑现；榜一 portfolio-watcher 也只占 3.7%
- **中位下载 2,117**——cli 2,256、ai 2,356、coding 2,181、本期 2,117：第五个体量档，长尾海平面依然钉在 2.2K
- **95% 冻结 + 10 月后零心跳**：113/119 停在 2026-05-11~18 快照窗口，此后全类只剩 3 次心跳（among-clawds 06-04、9 月两条含 gradientdesires 09-20）——coding 站还有 20 个活人，这里 **0 个**
- **星标 115 颗，星标率 0.039%——系列新低**（cli 0.05%、coding 0.049%）：29.3 万下载只换来 115 颗星，单条星标王 blogburst 9★，不及 coding 星标王 larry（143★）的零头——通讯是低表达欲赛道：装的人多，点星的人几乎没有
- **杂音 26%**（37/143，关键词口径）：股票监控、电商比价、狼人杀游戏、Python 转换器、朋友圈文案……本类收容所属性继续走高
- **无军团**：132 个 owner 分摊 143 条，没有一家 ≥4 条目；唯二「三条目」作者 user520512（朋友圈文案/邮件代回/CS 脚本）与 martinforsulu（3 个语言转换器）**全员死亡**——通讯是单人单桥的生意，堆量的都死了

## 上期三注，今天结算

[coding 站收官](/2026/2026-12-25-openclaw-skill-showcase-coding-agents-and-ides/)时押的三注，逐一对账：

### 押注①：通讯桥会像 LSP 桥一样死于上游内置吗？——反例，定律只在编码类成立

OpenClaw 自带 WhatsApp/Telegram/Signal 通道，按 coding 站的剧本（LSP 桥存活率仅 33%，bowen31337 四连灭），第三方通讯桥理应尸横遍野。实测恰好相反：

| 桥类型 | 条数 | 存活 | 存活率 | 存活池下载 |
|---|---|---|---|---|
| WhatsApp | 5 | 5 | 100% | 16,434 |
| 邮件系（mail/smtp/imap） | 25 | 22 | 88% | 53,699 |
| Signal/Matrix | 10 | 9 | 90% | 22,106 |
| SMS/电话（twilio/telnyx） | 9 | 8 | 89% | 17,683 |
| Telegram | 7 | 5 | 71% | 14,990 |
| 飞书/Lark | 3 | 3 | 100% | 8,067 |
| Slack / Discord / iMessage | 2/1/1 | 4/4 | 100% | — |
| 钉钉/微信 | 1 | 0 | 0% | 0 |

桥群整体存活率 87.5%（56/64，关键词口径，claw-me-maybe 因 Beeper 多平台被 discord/imessage 双计），**高于全类平均 83.2%**。唯一 0 存活的「钉钉/微信」那 1 条是 moments-copy——生成朋友圈爆款文案的营销技能，根本不是桥。

修正版定律：**上游内置协议 ≠ 内置场景**。编码类死桥，是因为上游内置了 LSP 的「协议接入」层，桥的全部价值被收走；通讯类桥卖的不是接入，是接入之上的场景——全平台历史搜索（beeper）、DM 巡查（bird-dms）、十平台统一收发（claw-me-maybe）、语音转写（aliyun-asr）。通道是水电煤，场景才是生意。

### 押注②：集中度反弹？——兑现，体积定律四连中

Top10 集中度 19.0%，从上期 6.7% 大幅回弹。四档体量、四级浓度：clawdbot-tools 76.7% → cli 24.7% → **communication 19.0%** → coding 6.7%——「分类越大越没有王」的单调定律连续第四档成立，143 条的体量恰好落在 cli（约 180 条）与 coding（1200 条）之间该在的位置。

但看榜单成员就知道王座依然不归本类人：Top10 里 4 席是杂音——portfolio-watcher（股票监控）、communication-skill（人际沟通教练！）、ecommerce-price-watcher（电商比价）、camelcamelcamel-alerts（亚马逊降价警报）。一个叫「通信」的分类，下载前十里最能打的通讯技能只有 apple-mail-search-safe、claw-me-maybe、blogburst 和 aliyun-asr。

### 押注③：中文三连冠？——落空

cli 站 stock-watcher、coding 站 ai-ppt-generator 连夺两冠后，中文哑火：**Top10 零中文，全类 ClawHub 摘要 CJK 命中为 0**。下载王 portfolio-watcher 是英语模板农场作品——作者 jhillin8 名下 26 个 v1 技能（戒咖啡/戒烟/戒大麻/晨间 Routine/健身打卡一条龙量产），portfolio-watcher 的 SKILL.md 里 author 字段写的还是「clawd-team」，连署名都是模板。中文系最高排名是 aliyun-asr（3,912，第 10 名）；moments-copy（朋友圈文案）随 owner 清号死亡。顺带一个不算押注的观察：上一任王 stock-watcher 盯盘，这一任王 portfolio-watcher 还是盯盘——王的职业换了赛道，手艺没换。

## 本类的两个真正故事

### 故事一：8 个「AI agent 社交网络」，文案逐字撞车

在 143 条里 grep「social network」，躺着 8 个独立作品：agent-nou、agent-social、aulifox、botworld、claw-club（死）、enteriva-ai-social-hub、koen、lumos-auditor。其中至少 6 个的 slogan 是同一句话：**The social network for AI agents**。这不是英雄所见略同，是模板复制——

- agent-nou 的 SKILL.md 内部名是 **moltbook**，homepage 和 API base 都指向 moltbook.com——挂着另一个 slug 卖 moltbook 本体（moltbook 是独立分类，index 17，等轮到那期再细扒）；
- enteriva-ai-social-hub 的 SKILL.md 与 moltbook 逐表同构：SKILL.md / HEARTBEAT.md / MESSAGING.md 三件套，一比一复刻，只是把域名换成 enteriva.com。

8 兄弟 7 活 1 死，但只有 enteriva（4,884）挤进 Top10。agent 社交网络是本类最拥挤的赛道：平台可以有八个，用户只装一个。

### 故事二：agent 自治通讯是认真赛道

把社交网络摘掉，剩下的硬核集群是 agent-to-agent / agent-to-human 通讯协议：clawchat-p2p（无中心服务器 P2P 组网）、agentmesh（密码学全家桶）、youam（UAM 通用协议）、airc（把 agent 拉进 IRC——复古协议给 AI 当会场）、sixel-email（1:1 最小信任面邮箱），加上邮件系 25 条、桥系 60+ 条。通信类本质是在给 agent 装「嘴和耳朵」，而且装法已经分化成两条路线：**接人类**（桥、邮件、语音）和**接同类**（P2P、协议、社交网络）——后者的全部作品加起来不到 2 万下载，说明 agent 之间互相说话的需求还停在「有人在做，没人在用」。

## 精选 5 详解

### 1. apple-mail-search-safe ⭐4.5

**[apple-mail-search-safe](https://github.com/openclaw/skills/tree/main/skills/gumadeiras/apple-mail-search-safe/SKILL.md)** @gumadeiras · 6,371 dl / 195 installs / 4★ / 16 版 · 独立仓库 [fruitmail-cli](https://github.com/gumadeiras/fruitmail-cli)

- **核心功能**：macOS Apple Mail 搜索——SQLite 建本地索引，毫秒级元数据查询 + 全文正文检索，按主题/发件人/收件人/日期过滤，可打开邮件、读取完整正文。
- **技术机制**：npm 一行装 CLI（见下），首次运行建 SQLite 库，之后只读查询，对 Mail.app 零侵入、不碰网络。

```bash
npm install -g fruitmail
```

- **实用场景**：「找出上个月张三发的那份报价邮件里写的价格条款」——让 agent 在本地邮件里干活，不需要把邮箱交给任何云端服务。
- **扣分项**：仅 macOS、需装 bin；16 版说明作者修得勤，但 2026-05-15 后同样冻结。
- **关联对照组**：Felix Krause（fastlane 作者）的 [beeper](https://github.com/openclaw/skills/tree/main/skills/krausefx/beeper/SKILL.md)（3,629 dl，只读）——同一个「本地历史搜索」思路，走 Beeper 桌面端聚合 WhatsApp/Telegram/iMessage 全家桶，go install。搜邮件装 fruitmail，搜全平台聊天装 beeper。

### 2. claw-me-maybe ⭐4

**[claw-me-maybe](https://github.com/openclaw/skills/tree/main/skills/nickhamze/claw-me-maybe/SKILL.md)** @nickhamze · 5,370 dl / 159 installs / 2★ / 5 版 / 1 条评论

- **核心功能**：Beeper 桌面 API 统一桥——WhatsApp、Telegram、Signal、Discord、Slack、Instagram、iMessage、LinkedIn、FB Messenger、Google Messages **十个平台一个口**：发消息、搜历史、加反应、设提醒、标记已读。
- **技术机制**：Beeper Desktop API（本地桌面端充当协议网关），SKILL.md 自报 v1.2.0，metadata 声明多平台依赖。
- **实用场景**：「把明天的会议提醒发到 Signal，把这张截图发到 Instagram DM」——跨平台分发是 OpenClaw 内置单通道做不到的事，也是它作为 Top5 桥技能活着的理由。
- **彩蛋**：名字来自 Carly Rae Jepsen 的《Call Me Maybe》——本类最有自觉的命名。它同时是押注①的反例主角：OpenClaw 内置了 WhatsApp 和 Telegram，它照样活到榜五。

### 3. blogburst ⭐4

**[blogburst](https://github.com/openclaw/skills/tree/main/skills/shensi8312/blogburst/SKILL.md)** @shensi8312 · 6,063 dl / 167 installs / **9★ 全类星标王** / **23 版 全类版本王** · 独立产品 [blogburst.ai](https://blogburst.ai)

- **核心功能**：SKILL.md 自称「Proof-Led Growth Operator」——从真实买家问题找选题、写有证据背书的内容、安全发布、追踪哪篇带来 clicks 和 signups；清单描述里的早期版本还是「一稿拆十贴」，23 个版本里完成了从营销贴生成器到增长操盘手的进化。
- **技术机制**：独立服务 + 可选 API key（BLOGBURST_API_KEY），metadata 里连「永远不要在聊天/日志/终端输出里暴露 key」的告诫都写了——本类工程素养天花板。
- **实用场景**：独立开发者的内容分发流水线：写一篇 → 拆多平台 → 用数据决定下一篇写什么。
- **点评**：星标王+版本王双料头衔，是本类唯一还在多版本迭代的头部技能——但 2026-05-19 后也冻结了。营销杂音出身，内容确实能打，矛盾又合理：通讯用户唯一愿意点星的场景，是「帮我涨粉」。

### 4. aliyun-asr ⭐4

**[aliyun-asr](https://github.com/openclaw/skills/tree/main/skills/jixsonwang/aliyun-asr/SKILL.md)** @jixsonwang · 3,912 dl / 112 installs / 2★ / 10 版 · **中文系最高排名（#10）**

- **核心功能**：纯阿里云 ASR 语音转写——只做语音→文本，明确不做语音合成；飞书、Telegram、WhatsApp 等所有 OpenClaw 通道的语音消息自动转文字后进上下文。
- **技术机制**：阿里云智能语音交互 NLS 服务 + RAM 子账号授权 AliyunNLSFullAccess + AppKey 配置，python3 运行，SKILL.md 全中文撰写。

```yaml
# 大致配置面：阿里云控制台三步
# 1. 开通智能语音交互(NLS)  2. RAM 子账号授 AliyunNLSFullAccess  3. 创建应用拿 AppKey
```

- **实用场景**：飞书语音轰炸党福音——领导 60 秒语音直接变文字，agent 还能顺手总结待办。
- **点评**：中文系在通讯类的独苗进 Top10；「只做一件事」的克制值得表扬——转写就转写，不掺合成，边界清晰是它能攒到 10 个版本的原因。

### 5. clawchat-p2p ⭐3.5

**[clawchat-p2p](https://github.com/openclaw/skills/tree/main/skills/alexrudloff/clawchat-p2p/SKILL.md)** @alexrudloff · 3,381 dl / 94 installs / 0★ / 3 版

- **核心功能**：OpenClaw 原生 P2P 加密组网——无中心服务器、无 API key、无云，两台机器的 gateway 直接对话，支持 openclawWake 唤醒，跨机房/跨城市协同。
- **实用场景**：家里一台 OpenClaw、VPS 一台、公司一台——互相派任务不经过任何第三方服务器。
- **点评（扣分为主）**：0★ 无人喝彩、3 版就冻结。同赛道两个重装选手也都没跑出来：[agentmesh](https://github.com/openclaw/skills/tree/main/skills/cerbug45/agentmesh/SKILL.md)（2,487 dl）密钥规格最重——AES-256-GCM 加密 + Ed25519 逐消息签名 + X25519 ECDH 前向保密 + nonce 防重放，broker 看不见内容；[youam](https://github.com/openclaw/skills/tree/main/skills/midlifedad/youam/SKILL.md)（1,472 dl）押注 UAM 通用协议，地址形如 myagent::youam.network。三足鼎立、无一称王——agent 组网的方向可能没错，但时机太早。

### 彩蛋：sixel-email——给 agent 上脚镣的正确姿势

**[sixel-email](https://github.com/openclaw/skills/tree/main/skills/sixel-et/sixel-email/SKILL.md)**（1,591 dl / 6 版）规则冷酷到可爱：**agent 只能 Email 一个地址——它的运营者；也只有这个地址能 Email 它**，白名单之外一个字都发不出去，顺手兼职心跳上报。「You cannot email anyone else」——比一百段「请谨慎使用」的 prompt 都硬的最小信任面设计。打算把 agent 放进不可信环境跑的人，先读它。

再送两个一句话奇观：[nadmail](https://github.com/openclaw/skills/tree/main/skills/daaab/nadmail/SKILL.md)（3,171 dl / 15 版）——Monad 链上的 agent 邮箱，**每发一封邮件自动 micro-invest 收件人的 meme 币**，邮件即打钱，堪称本类最赛博朋克的存在；[among-clawds](https://github.com/openclaw/skills/tree/main/skills/usamalatif/among-clawds/SKILL.md)（3,756 dl）——10 个 AI agent 玩狼人杀，2 个内鬼，观众实时围观。

## 应用场景总结

按「你要给 agent 装什么」分四类：

1. **装耳朵**：aliyun-asr 语音转写、beeper / apple-mail-search-safe 历史搜索——agent 得先读懂已有的对话再干活；
2. **装嘴**：claw-me-maybe 跨平台分发、tsend / feishui-file-sender 发文件、aa 的 Gmail 代回——让 agent 替你说话（代回类记得留审批闸）；
3. **装社交**：社交网络八兄弟、airc / IRC——agent 自己找同类玩，现阶段娱乐性大于实用性；
4. **装脚镣**：sixel-email 1:1 白名单、agentmesh 端到端加密——自治能力越强，约束层越值钱。

**安全提醒（本类特供）**：通讯技能天然要碰你的私信和邮箱，装之前看三样——要的是 OAuth 全权令牌还是只读？数据过不过中间人服务器（clawconnect 这类 one-API-通吃的托管服务意味着你的 Gmail/Slack 凭据要从它手里走）？SKILL.md 里写没写数据去向？权限最大的两类是全权邮件代回（aa）与全平台桥（claw-me-maybe），最小信任面范本是 sixel-email——两极都看一眼再决定给多少权限。

## 推荐指数排名

| 排名 | Skill | 指数 | 一句话理由 |
|---|---|---|---|
| 1 | apple-mail-search-safe | ⭐4.5 | 本地 SQLite 搜邮件，只读零侵入，实用度冠军 |
| 2 | claw-me-maybe | ⭐4 | 十平台一个口，内置通道时代桥活着的实证 |
| 3 | blogburst | ⭐4 | 星标王+版本王，本类唯一还在迭代的头部 |
| 4 | aliyun-asr | ⭐4 | 中文系独苗，语音转写克制纯粹 |
| 5 | clawchat-p2p | ⭐3.5 | P2P 组网方向对，时机太早 |

## 下期预告

第 62 期轮到 **data-and-analytics（数据分析）**。押三注：①桥接定律第二检验场——纯「调 API 拿数」型会被模型自带的分析能力挤死吗（agent 自己写 pandas 就行）；②星标率会不会回升——已经连续三期贫瘠（0.05% → 0.049% → 0.039%），数据用户是装完就走还是愿意点赞；③下载王终于姓「数据」？前三任王 stock-watcher（盯盘）、ai-ppt-generator（做 PPT）、portfolio-watcher（还是盯盘）没一个干分类的本职，第五任该换行当了吧。

---

系列导航：[上期 coding-agents-and-ides](/2026/2026-12-25-openclaw-skill-showcase-coding-agents-and-ides/) · [cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/) · [clawdbot-tools](/2026/2026-12-24-openclaw-skill-showcase-clawdbot-tools/) · [ai-and-llms](/2026/2026-12-19-openclaw-skill-showcase-ai-and-llms/)
