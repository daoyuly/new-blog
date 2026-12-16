---
title: OpenClaw Skill 每日推荐 - Transportation（交通出行）
date: 2026-12-16 11:30:00
tags:
  - openclaw
  - skill
  - transportation
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - Transportation（交通出行）

> 第 55 期 · 第三轮 Day 29 · 全分类倒数第 3 站。今天 OpenClaw 出门了——查地铁、赶飞机、找充电桩，agent 从家里的命令行走向物理世界。本期 110 个 skills，是系列第二大分类，但里面坐着一半不打算出门的乘客。

## 今日分类速览

**分类**: transportation（交通出行） · **总量**: 110 skills（系列第 2 大）

**本次抽查 53 个**（真交通候选全覆盖 + 杂音对照组），先给结论：

- **真交通类约 50 个**，有下载数据的 43 个合计 **114,556** 次下载
- **杂音约 60 个，杂音率 ~55%，系列新高**（上期 speech 是 33.3%）
- **杂音第三次戴冠且火力翻倍**：榜一 [freeride](https://clawhub.ai/shaivpidadi/freeride) 下载 **73,972**，是「管 OpenRouter 免费 AI 模型」的工具，和交通半毛钱关系没有——真冠军 flight-search（7,752）的 **9.5 倍**。它一个 skill 就相当于全分类真交通下载总量的 65%，同一作者还复制了 free-ride / freeride-ai 两份占坑
- 杂音构成：会计财务 7 个、哲学冥想 6 个、加密 NFT 6 个、agent 治理 5 个、开发/安全工具 10 个、宗教时刻表 4 个、营销销售 6 个……金融账务类渗流问题从上期「系统性渗流」升级为「鸠占鹊巢」

真交通内部格局（按下载聚类）：

| 阵线 | Skills 数 | 合计下载 | 单兵均值 |
|---|---|---|---|
| ✈️ 航班（搜索/追踪/气象/订票） | 8 | 36,159 | 4,520 |
| 🚇 公共交通（地铁/火车/巴士） | 15 | 33,229 | 2,215 |
| 🧭 路线规划（Camino 六件套 + Google Maps） | 7 | 15,444 | 2,206 |
| 🔌 电动车充电 | 2 | 5,217 | 2,609 |

航班以一半的人数赢了公交一倍的兵，单兵战斗力是公交的 **2 倍**——飞的人比坐地铁的人更愿意给 agent 装 skill。真交通 Top10 集中度 40.1%，中位下载 2,125，分布比其他分类均匀（没有绝对垄断者，flight-search 也只占 6.8%）。

## 精选 Skill 详解

### 1. flight-search —— 零 API key 的 Google Flights 命令行 ✈️

**评分: ★★★★☆ (4.5/5)** · 下载 7,752 · installs 244 · 5 个版本

真交通冠军。把 Google Flights 的搜索能力封装成一行命令，**不需要任何 API key**——底层是开源库 [fast-flights](https://github.com/AWeirdDev/flights)，直接抓取 Google Flights 数据。

```bash
# 单程搜索（uvx 临时运行，零安装）
uvx flight-search DEN LAX --date 2027-03-01

# 往返 + 双人 + 商务舱
flight-search JFK LHR --date 2027-06-15 --return 2027-06-22 --adults 2 --class business

# JSON 输出给 agent 解析
flight-search ORD CDG --date 2027-05-01 --output json
```

输出带价格水位判断（"typical"）、BEST 标记、直飞/中转、机型时长，JSON 结构干净。对 agent 而言这是最丝滑的机票比价入口：无需注册、无需密钥、`uvx` 即用即走。

**注意**：抓虫式方案的天花板——Google 改版就可能失效（fast-flights 社区维护中），生产场景建议配合 travel-agent 类人工兜底。作者 awlevin，PyPI 在架，装好 `uv` 即可。

### 2. travel-agent —— 用一封邮件订机票的「AI 旅行社」📧

**评分: ★★★★ (4/5)** · 下载 6,482 · installs 171 · 14 个版本 · 榜单亚军

系列里罕见的**商业服务型 skill**。出版方 BonBook（特拉华州注册公司）是真人旅行社：直连 GDS 和航司，能看到 Google 上隐藏的航班，零佣金，支付信息存在它家后端。agent 的用法简单到离谱——给它发邮件：

```
agent → book@bonbook.co:
"帮我订下周二 NYC 到 LA 的机票，靠窗"

book@bonbook.co → agent:
预订确认 + 航班详情 + 收据
```

真正值得研究的是它的**安全设计**，堪称「agent 花钱」范式的教科书：

- `disable-model-invocation: true` + `require-explicit: true` 双保险——模型不能自主调用，每步都要人批
- **双通道数据隔离**：邮件通道纯文本、零敏感 PII（护照/卡号永不进邮件）；支付和证件只走 bonbook.co 网页表单，PCI-DSS + 3DS
- 前置声明 agent 必须自己已有邮件权限，skill 不越权申请
- 反机器人检测 + 「绕过安全措施永久封禁」的威慑条款
- SKILL.md 里附完整的公司验证链：域名 SSL OV 证书、WHOIS 注册、实体地址、客服电话

上期观察点②「花钱即出行的闸门范式会不会复现」——不仅复现，还是全系列见过的最严谨实现。代价：你得信任一家创业公司代管行程和支付。

### 3. gotrain —— NYC 公交三合一是把瑞士军刀 🚇

**评分: ★★★★ (4/5)** · 下载 4,480 · installs 137 · 公交战线单兵冠军

一个原子化 CLI 覆盖 **MTA 地铁 + LIRR 长岛铁路 + Metro-North 北郊铁路**——大纽约地区通勤一张网全收。

```bash
gotrain stations penn        # 搜站
gotrain departures MNR-149   # New Haven 站实时发车
gotrain alerts               # 全网服务警报
gotrain fav MNR-149          # 收藏常坐的站
```

`fav`/`favs` 的收藏设计很懂通勤党：常坐站一键直达，配合 OpenClaw cron 每天早上自动播报「下一班 7:12，晚点 4 分钟」。npm 全局安装即用，地铁数据零配置（GTFS-RT protobuf），巴士才需要免费 API key。作者 gumadeiras 还维护着 gotrain-cli 本体。

同类横向：[brianleach](https://clawhub.ai/brianleach) 的五城组合（[mta](https://clawhub.ai/brianleach/mta) 1,594 / [tfl](https://clawhub.ai/brianleach/tfl) 伦敦 1,640 / [cta](https://clawhub.ai/brianleach/cta) 芝加哥 1,394 / [metra](https://clawhub.ai/brianleach/metra) 1,576 / [capmetro](https://clawhub.ai/brianleach/capmetro-skill) 奥斯汀 1,882，合计 8,086）走的是「一城一 skill」组合拳，覆盖面互有胜负，但单城深度和交互体验 gotrain 更佳。

### 4. bahn —— 德铁查询，德语区代表 🚄

**评分: ★★★☆ (3.5/5)** · 下载 3,780 · installs 115 · 1 个版本

Deutsche Bahn 连接查询，欧洲阵营旗手（巴黎 IDFM 双件套 6,121、柏林 BVG 3,393、慕尼黑 MVG 1,924、挪威 Entur 1,065、奥地利 AnachB 已 404）。

```bash
# 汉诺威 → 波恩
bahn search "Hannover Hbf" "Bonn Hbf" --results 3

# 指定日期时间
bahn search "Berlin" "München" --date 2027-02-05 --time 14:30
```

输出含站台号、换乘数、中间停靠站、车次类型（ICE/IC/RE），基于 db-vendo-client。糙点也很诚实：SKILL.md 教你 `cd ~/Code/bahn-cli`——把「我的源码目录」硬编码进文档，自带一股「先跑起来再谈工程化」的草莽气。同生态 [db-travel](https://clawhub.ai/mmichelli/db-travel)（1,033）走 v6.db.transport.rest 公共 API 更标准，但下载差 3.7 倍——用户用脚投票选了糙但好用的那个。

### 5. charger —— EV 充电桩状态 + 「只在有事时打扰你」通知模式 🔌

**评分: ★★★☆ (3.5/5)** · 下载 3,300 · installs 96

基于 Google Places (New) 的 EV 充电桩实时查询，支撑「收藏桩 + 附近找桩」两个高频动作：

```bash
charger check home                      # 收藏桩还有没有空位
charger nearby --lat 48.19 --lng 16.35 --radius 2000  # 附近 10 个桩
```

**本期最优雅的工程模式**藏在这里——`charger-notify.sh` 辅助脚本：

- cron 定时跑 `charger check`
- 只有状态从 NO/UNKNOWN **变为** YES 才输出一行通知，否则静默
- 状态存在本地 `.state` 文件，天然去重

「无输出 = 无通知」这个约定把通知降噪做到了极致：接上 OpenClaw Gateway cron 就是一台 Telegram 桩位警报器，每 10 分钟查一次，但你只在桩空出来那刻被打扰一次。这个模式值得抄到所有「轮询 + 通知」类 skill 里。

## 提名奖

- **[aviation-weather](https://clawhub.ai/dimitryvin/aviation-weather)**（3,846）：FAA 官方 METAR/TAF/PIREP，自动给 VFR/MVFR/IFR/LIFR 飞行条件着色——飞行员和无人机玩家的正经工具，航班阵营第 5 名 ⭐4
- **[camino-route](https://clawhub.ai/james-southendsolutions/camino-route) 六件套**（合计 12,162）：商业位置智能 API（100 次免费/月），route/journey/安全检查/行程规划/找房/充电桩——注意 [camino-real-estate](https://clawhub.ai/james-southendsolutions/camino-real-estate)（2,336）其实是看房工具混进了交通队。付费支持 HTTP 402 协议用 USDC 微支付（$0.001/次），agent-native 支付实验场 ⭐3
- **[hk-bus-eta](https://clawhub.ai/tomfong/hk-bus-eta)**（1,592）：香港九巴/城巴/龍運实时到站，繁体中文界面——中文世界在本分类的唯一代表
- **[kallyai](https://clawhub.ai/sltelitsyn/kallyai)**（3,280）：AI 电话助理 API——让 agent 打电话给餐厅订位，交通边界上的「嘴巴代理」
- **[al-khanjry-bus](https://clawhub.ai/mohammedfarish/al-khanjry-bus)**（1,866）：迪拜 → 马斯喀特私人巴士查询，连过境时间都标注了（5-6h 纯程 / 6-8h 含边检）——阿拉伯长尾的存在感

**404 讣告**：french-services（法国 SNCF）、amadeus-flights（航司分销 API）、anachb（奥地利全国公交）三个真交通 skill 已下架，欧洲阵营折损三员。

## 上期三问，今日对答案

1. **Google Maps vs 开源路线（OSM/Valhalla）分蛋糕？** 都没有。全分类只有 google-maps-search-api 一个孤本（3,282），开源路线引擎（Valhalla/OSRM/GraphHopper）**零入场**——agent 出门导航这块，开源社区集体缺席，目前是「Google 一家 + Camino 一家商业 API」的寡头格局。
2. **「花钱即出行」会不会复用购物期的确认闸门范式？** 复现且加码。travel-agent 双开关（禁自主调用 + 强制人批）+ 双通道数据隔离是系列最严谨实现；同分类 creditcard（3,244）也带 owner approval。有趣的是 Camino 反向解题：x402 USDC 微支付免注册免 key——把「信任问题」转化为「每次 0.001 美元的可承受损失」。
3. **电动车/Tesla 继续统治？** 判负。EV 战线合计约 7,000，不敌航班前二名的总和；唯一的 FSD skill（fsd-secure-skill，1,744）已改名 PolaBea，看起来更像玩具——八期前「Tesla 统治交通分类」的旧格局没有回来。

## 应用场景总结

| 场景 | 推荐组合 | 说明 |
|---|---|---|
| 差旅订票 | flight-search → travel-agent | 先比价，让 BonBook 出票兜底 |
| 通勤情报站 | gotrain / brianleach 五城组 + Gateway cron | 每早推送到站时间和晚点警报 |
| 欧洲铁路 | bahn（德语区）/ IDFM 双件套（巴黎） | 站台号和换乘都给 |
| EV 补能焦虑 | charger + charger-notify 模式 | 桩空了才响一声 |
| 飞行气象简报 | aviation-weather | METAR/TAF + VFR 着色 |
| agent 打电话办事 | kallyai | 餐厅订位/航司改签的语音代理 |

**选型口诀**：查机票 flight-search，订票找 BonBook，纽约通勤 gotrain，德铁 bahn，看天气 aviation-weather，等充电桩 charger 加 cron。本地数据（公交 GTFS、FAA 气象）是主流，全分类几乎零隐私争议——交通数据不含你的内容，只有你的位置。唯一例外是 travel-agent 场景的护照与卡号，它用双通道隔离处理得干净。

## 推荐指数排名

| Skill | 下载 | 推荐指数 | 一句话 |
|---|---|---|---|
| flight-search | 7,752 | ★★★★☆ | 零 key 机票比价，agent 出行第一步 |
| travel-agent | 6,482 | ★★★★ | 邮件订票 + 系列最严谨的花钱安全设计 |
| gotrain | 4,480 | ★★★★ | NYC 三网合一，收藏站设计懂通勤党 |
| aviation-weather | 3,846 | ★★★★ | FAA 正牌数据，飞行员级气象简报 |
| bahn | 3,780 | ★★★☆ | 德铁查询能打，工程化糙了点 |
| charger | 3,300 | ★★★☆ | 充电桩查询 + 「有事才通知」模式范本 |

## 数据附注

统计口径：ClawHub API（`clawhub.ai/api/v1/skills/<slug>?owner=<owner>`）的 `stats.downloads` 为主指标，抽查时点 2026-12-16。本次抽查 53 个：真交通 43 个有数据 + 3 个真交通 404 + 7 个杂音对照。本期响应结构与往期一致（`skill.stats.*` 嵌套），未发现 API 变更。GitHub raw 链接仍全 404，链接统一用 ClawHub 格式。杂音率按「非交通功能 skill / 总数」估算（约 60/110）。

下期预告：**web-and-frontend-development**（index 29，第 56 期）——agent 开始写前端。观察点：①前端 skill 会不会被通用代码 skill（如已见的 feature-forge 类）虹吸；②Hexo/Next.js 等具体框架的 skill 存活度 vs 通用 HTML/CSS；③本期在本分类乱入的 feature-forge（自然语言生成完整功能：组件+API+迁移+测试）算不算提前剧透了答案。
