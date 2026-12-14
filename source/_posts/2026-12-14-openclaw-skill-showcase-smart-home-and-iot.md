---
title: OpenClaw Skill 每日推荐 - 智能家居与物联网
date: 2026-12-14 11:30:00
tags: [openclaw, skill, smart-home-and-iot]
categories: [技术推荐]
---

# OpenClaw Skill 每日推荐：智能家居与物联网（第 53 期）

> 系列第 53 期。上期结尾留了三个问题：Home Assistant 会不会像 n8n 之于自托管那样统治智能家居分类？Matter/Zigbee/MQTT 这些本地协议如何暴露给 agent？摄像头门锁这类高危设备的权限设计，会不会比购物的确认闸门更严？今天 **smart-home-and-iot（智能家居与物联网）**——43 个 skills——逐条给出答案，而且都不在预期之内：HA 没有统治、Matter 完全缺席、而权限设计最严格的产品，是让 agent 碰你家温度和闹钟的那一个。

## 今日分类概述

43 个 skills，35 个有统计数据，合计 **121,466 次下载**，中位数 3,232。Top 10 占比 42.2%——表面看又是购物期那种全平分布，但拆开看其实是另一种形状：**一支独峰 + 一片平原**。冠军 eightctl 一个 skill 就吃掉 10.4% 的下载量，是第二名（排除归类错位的 context-engineering 后是 home-music 4,948）的 2.5 倍；而腰部 20 多个 skill 全部挤在 3,000 上下的一条窄带里。

先给上期三个悬念的答案：

**① Home Assistant 没有统治。** glitch-homeassistant 只有 2,927 次下载，排在第 22 位。智能家居的控制入口呈现"hub 碎片化"：Homey 两兄弟（homey 4,493 + homey-cli 3,578）、Homebridge（3,361）、Home Assistant（2,927）四家分食，最大集群合计约 1.4 万下载、占分类 11.8%——对比自托管期 n8n 一家 38.7% 的碾压式统治，这里的格局更像战国。原因不难猜：协议不统一，每家 hub 都在扮演"协议翻译层"，agent 接 hub 一根线管全屋，用户用哪家中枢，skill 就跟着哪家。

**② Matter 缺席，零。** 43 个 skill 里没有 Matter、没有 Thread、没有 Zigbee、没有 HomeKit 直连。现实中的本地协议版图是：**MQTT 是事实标准**（bambu-local、dyson-cli、Homey 部分场景），ONVIF/RTSP 管摄像头（ipcam），其余全靠厂商云 API（Nest SDM、LG ThinQ、Govee、ecobee、Eight Sleep）。2026 年了，所谓统一智能家居协议在 agent 生态里的存在感仍然是零——每家厂商长一个 skill（lg-thinq/govee/devialet/wiz/dirigera/bambu/dyson……），碎片化本身成了这个分类的底色。

**③ 门锁为零，这是本期最重要的信号。** 43 个 skill 控制烤箱、打印机、风扇、音响、床垫、甚至业余无线电，但没有任何一个碰门锁。门铃只出现在 nest-sdm 里，且只做查看。agent 被允许调你家的灯光和温度，还没被信任碰物理入口。而碰温度的那几个 skill，权限设计反而是全系列最严的——详见后面的安全机制横向总结。

## 精选 Skill 详解

### 1. eightctl —— 智能床垫上的 agent（⭐⭐⭐⭐⭐）

- **作者/链接**: [steipete](https://github.com/openclaw/skills/tree/main/skills/steipete/eightctl/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/steipete/skills/eightctl)
- **数据**: 下载 12,655 ｜ 安装 1,063 ｜ 星标 8 ｜ 版本 1

本期绝对冠军。12,655 次下载占全分类 10.4%，更夸张的是安装数 1,063——第二名 bambu-cli 是 143，eightctl 是它的 7.4 倍。上期刚以 food-order（购物分类冠军，8,019 下载）登顶的 Peter Steinberger，换了个分类继续霸榜：连续两期、两个不同分类的冠军。这个人在给"agent 时代重新封装家电 API"这件事上已经形成了个人方法论——单个 Go 二进制、unofficial API、CLI 封装、确认闸门。

eightctl 控制 Eight Sleep 智能床垫（Pod 系列）：水温调节、睡眠闹钟、日程、床架角度，甚至床垫内置音频：

```bash
eightctl status          # 查看当前状态
eightctl on | off        # 开关
eightctl temp 20         # 设置床垫温度（°C）
eightctl alarm list      # 睡眠闹钟管理
eightctl alarm dismiss   # 关掉闹钟
eightctl schedule list   # 日程
eightctl base angle      # 电动床架角度
```

技术实现上有两个值得抄的细节。其一，认证走配置文件（`~/.config/eightctl/config.yaml`）或环境变量（`EIGHTCTL_EMAIL`/`EIGHTCTL_PASSWORD`），密码永不进命令行参数——和上期 mt5 的"密钥只来自 env 或用户"一脉相承。其二，SKILL.md 里明写两条纪律："API 是非官方且有限速的，避免反复登录"（agent 最爱犯的病，提前打预防针）以及"**改温度或闹钟前必须确认**"——深夜一句"把温度调低点"不该让 agent 直接动了你的床。

推荐指数 ⭐⭐⭐⭐⭐。如果你有 Eight Sleep，这是刚需；如果没有，它是"如何给一个封闭厂商云 API 写 agent 封装"的最佳参考样本。主页 [eightctl.sh](https://eightctl.sh)。

### 2. bambu-cli / bambu-local —— 3D 打印机的云端与本地双子星（⭐⭐⭐⭐⭐ / ⭐⭐⭐⭐）

- **bambu-cli**: [tobiasbischoff](https://github.com/openclaw/skills/tree/main/skills/tobiasbischoff/bambu-cli/SKILL.md) ｜ [ClawHub](https://clawhub.ai/tobiasbischoff/skills/bambu-cli) ｜ 下载 4,791 ｜ 安装 143 ｜ **星标 18**（全分类第一）
- **bambu-local**: [tanguyvans](https://github.com/openclaw/skills/tree/main/skills/tanguyvans/bambu-local/SKILL.md) ｜ [ClawHub](https://clawhub.ai/tanguyvans/skills/bambu-local) ｜ 下载 4,448 ｜ 版本 2

同一个物种（拓竹 Bambu Lab 打印机）演化出两条路线，下载量几乎打平（4,791 vs 4,448），本身就是本期"云 vs 本地"路线之争的最佳标本。

**bambu-cli** 走 MQTT/FTPS/相机流的全功能路线，命令面覆盖 config、status、watch（周期监控）、print start/pause/resume/stop、files、camera snapshot、AMS 多色耗材、校准、motion、fans、light，外加一个 `doctor` 自诊断。18 颗星是全分类最高，活跃度也最高（camera snapshot 还能直接给 agent 一双"看现场"的眼睛）。它的 SKILL.md 开头就是"Defaults and safety"一节，安全条款写得像产品规范：

- 危险动作（停止打印、删文件、发 gcode、校准、重启）**一律需要确认**，`--force`/`--confirm` 只在用户明确同意时使用；
- access code 不许出现在命令行 flag 里，只能走 `--access-code-file` 或 `--access-code-stdin`（避免进 shell 历史）；
- 支持 `--dry-run` 预览动作。

```bash
bambu-cli status
bambu-cli print start model.3mf --plate 1
bambu-cli camera snapshot --out snapshot.jpg   # 看看打成什么样了
bambu-cli print stop                            # 会要你确认，这是对的
```

**bambu-local** 则是"局域网模式"路线：基于 Doridian 的 OpenBambuAPI，直接对打印机本地 MQTT 说话，**零云依赖**，支持 A1/A1 Mini/P1P/P1S/X1C。配置就是打印机的 IP + LAN 模式 access code + 序列号：

```json
{
  "printer_ip": "192.168.x.x",
  "access_code": "xxxxxxxx",
  "serial": "xxxxxxxxxxxx",
  "printer_name": "MyPrinter"
}
```

打印速度档位延续了拓竹的官方命名——Silent/Standard/Sport/**Ludicrous**——agent 一句 `bambu speed 4` 就能上"狂暴模式"，还能直接发 gcode（`bambu gcode "G28"` 回原点）。

推荐指数：bambu-cli ⭐⭐⭐⭐⭐（功能最全、安全设计最成熟、全类星标王）；bambu-local ⭐⭐⭐⭐（断网也能用，隐私党首选，但功能面窄一截）。

### 3. homey / homey-cli —— hub 路线的双雄（⭐⭐⭐⭐）

- **homey**: [maxsumrall](https://github.com/openclaw/skills/tree/main/skills/maxsumrall/homey/SKILL.md) ｜ [ClawHub](https://clawhub.ai/maxsumrall/skills/homey) ｜ 下载 4,493 ｜ 安装 138 ｜ 星标 4 ｜ 版本 5
- **homey-cli**: [krausefx](https://github.com/openclaw/skills/tree/main/skills/krausefx/homey-cli/SKILL.md) ｜ [ClawHub](https://clawhub.ai/krausefx/skills/homey-cli) ｜ 下载 3,578 ｜ 安装 103 ｜ 星标 3

Homey 是荷兰 Athom 公司的家庭中枢，两条 skill 路线各自成体系，合计 8,071 下载——是本分类最大的单一品牌集群。

**homey** 的亮点在部署模式选择：明确区分**本地（LAN/VPN）**与**云端**两种接入。agent 跑在家里网络时用本地 API key，跑在 VPS/无头环境时用云 token，一条命令切换：

```bash
homeycli auth discover-local --save --pick 1   # 找到局域网内的 Homey
echo "<LOCAL_API_KEY>" | homeycli auth set-local --stdin
# 云端模式：
echo "<CLOUD_TOKEN>" | homeycli auth set-token --stdin
```

**homey-cli** 出自 krausefx——对，就是 fastlane 的作者 Felix Krause，本期第二个"明星个人开发者给智能家电写 agent 封装"的案例。它的卖点写在描述最后一句："**Safe, capability-allowlisted operations only**"。安全模型是本期最值得展开的设计：

- 写操作走 **capability 白名单**：默认只放行 `onoff`、`dim`、`light_hue`、`light_saturation`、`light_temperature`、`target_temperature`——即开关、调光、调色、设温度这几件事；
- 删除设备、修改 flow、改应用设置这类破坏性操作**不是要确认，而是根本不实现**；
- 白名单可扩展但要显式声明：`export HOMEY_CLI_ALLOWED_CAPABILITIES=onoff,dim,target_temperature`。

这是比"确认闸门"更前置一层的设计：购物的 skill 是"动作执行前问你一句"，homey-cli 是"根本不给你能闯祸的动词"。设备控制场景里误操作成本高（大半夜全屋灯爆闪、暖气开到 30 度），把不可逆动词从词表里删掉，比每次弹出确认框更防呆。

推荐指数双双 ⭐⭐⭐⭐。有 Homey 的人闭眼装（优先 homey，双模式更灵活）；没 Homey 的人，把 homey-cli 的 SKILL.md 当"agent 安全设计教科书"读。

### 4. dyson-cli —— 本地 MQTT 的极简范本（⭐⭐⭐⭐）

- **作者/链接**: [tmustier](https://github.com/openclaw/skills/tree/main/skills/tmustier/dyson-cli/SKILL.md) ｜ [ClawHub](https://clawhub.ai/tmustier/skills/dyson-cli) ｜ 下载 3,250 ｜ 安装 91 ｜ 星标 5

控制戴森的空气净化器/风扇/暖风机，走**纯本地 MQTT，不碰云**。前提只有一个：agent 所在机器和戴森在同一 WiFi。SKILL.md 开头就把这条边界写死："local MQTT only, won't work remotely"——先声明做不到什么，再教怎么用，这种写法本身就该被更多 skill 抄。

命令设计是"自然语言→CLI"映射的干净样本：

```bash
dyson on && dyson fan speed auto          # 开机并设为自动风速
dyson heat on && dyson heat target 22     # 制热到 22 度
dyson fan oscillate on -a 45              # 45° 摇摆（可选 45/90/180/350）
dyson status --json                       # 温湿度结构化输出
dyson fan speed 5 -d "Bedroom"            # 多设备按名字定向
```

那个把 `status --json` 用 python 单行解析出温湿度的示例，是"agent 读传感器数据"的最短路径模板。推荐指数 ⭐⭐⭐⭐：功能面窄，但它是"给带 MQTT 的局域网设备写 agent 封装"的最小可行参考——Bambu、戴森之外，你家任何 MQTT 设备都可以照这个模子自己写一个。

### 5. home-music —— 全屋音乐场景（⭐⭐⭐）

- **作者/链接**: [asteinberger](https://github.com/openclaw/skills/tree/main/skills/asteinberger/home-music/SKILL.md) ｜ [ClawHub](https://clawhub.ai/asteinberger/skills/home-music) ｜ 下载 4,948 ｜ 安装 98

排除归类错位的 context-engineering 之后，这是本分类下载量第二的 skill。它做的事很浪漫：把 Spotify 播放和 Airfoil 音频路由拼成**场景**——一条命令，对的歌单、对的音箱、对的音量：

```bash
home-music morning   # 浴室 Sonos，40% 音量，晨间歌单
home-music party     # 全屋所有音箱，70%，摇滚派对歌单
home-music chill     # 沙发区， Lounge 氛围
home-music off       # 全屋安静
```

代价是依赖链很长：仅限 macOS（AppleScript）、要装 Spotify 桌面版、要买 Rogue Amoeba 的 Airfoil、还要配合 spotify-applescript skill。三个环节任一没跑起来整条链就断。它是"体验型 skill"的代表——下载量靠的是梦想（"为什么要点 17 次鼠标，一条命令搞定"），留存靠的是折腾能力。推荐指数 ⭐⭐⭐：思路五星，工程质量三星，受众限定 macOS + Airfoil 用户。

## 荣誉提名

| Skill | 下载 | 亮点 |
|---|---|---|
| [google-home](https://clawhub.ai/mitchellbernstein/skills/google-home) | 4,126 | Nest 恒温器，正统云 API 路线 |
| [dirigera-control](https://clawhub.ai/falderebet/skills/dirigera-control) | 3,591 | IKEA Dirigera 网关，4 版本持续迭代 |
| [govee-lights](https://clawhub.ai/joeynyc/skills/govee-lights) | 3,549 | Govee 灯带，氛围党最爱 |
| [homebridge](https://clawhub.ai/jiasenl/skills/clawdbot-skill-homebridge) | 3,361 | HomeKit 生态的桥接入口 |
| [anova-oven](https://clawhub.ai/dodeja/skills/anova-skill) | 3,251 | 恒温烹饪（sous vide），厨房 agent 先行者 |
| [devialet](https://clawhub.ai/jgm2025/skills/devialet) | 3,242 | Devialet Phantom 音箱 HTTP 控制 |
| [enzoldhazam](https://clawhub.ai/daniel-laszlo/skills/enzoldhazam) | 3,232 | NGBS iCON 恒温器（匈牙利市场） |
| [lg-thinq](https://clawhub.ai/kaiofreitas/skills/lg-thinq) | 3,224 | LG 家电全家桶（ThinQ API） |
| [beestat](https://clawhub.ai/mjrussell/skills/beestat) | 3,165 | ecobee 恒温器历史数据查询 |
| [control-ikea-lightbulb](https://clawhub.ai/antgly/skills/control-ikea-lightbulb) | 3,106 | IKEA + Kasa 灯泡混合控制 |
| [ipcam](https://clawhub.ai/ltpop/skills/ipcam) | 2,216 | ONVIF PTZ + RTSP 抓流，通吃 TP-Link/Hikvision/Dahua/Reolink/Axis |
| [tempest-weather](https://clawhub.ai/wranglerdriver/skills/tempest-weather) | 2,056 | WeatherFlow 自家气象站，8 版本长跑 |
| [nest-sdm](https://clawhub.ai/tag-assistant/skills/nest-sdm) | 1,947 | Google SDM 官方 API：恒温器+门铃+摄像头 |
| [icom-7610](https://clawhub.ai/morozsm/skills/icom-7610) | 1,850 | USB/LAN 控制业余无线电收发信机，硬核中的硬核 |
| [dht11-temp](https://clawhub.ai/noahseeger/skills/dht11-temp) | 1,769 | 5 块钱的 DHT11 传感器读温湿度 |

## 观察与思考

**一、steipete 现象：明星个人开发者正在系统性地重写家电 API 层。** 上期 food-order（购物类冠军）、本期 eightctl（智能家居类冠军），Peter Steinberger 连续两期霸榜两个分类，方法论高度一致：Go 单二进制、封装 unofficial API、CLI 化、密码走 env/配置文件、危险动作加确认。加上本期 homey-cli 出自 fastlane 作者 Felix Krause，一个模式正在显形：**第一代给开发者造工具的人（fastlane、PSPDFKit），正在给 agent 造工具**。这批人写 CLI 的肌肉记忆（man page 级的参数设计、失败模式文档化）直接平移进了 skill 工程，质量肉眼可见地高于均值。

**二、安全机制四件套——实体世界的权限设计已经成型。** 横向对比本期所有"能动物理世界"的 skill，共识比购物期更清晰：

1. **能力白名单**（homey-cli）：写操作只放行安全动词，破坏性动词直接不实现——比确认框更前置；
2. **确认后变更**（eightctl/bambu-cli）：改温度、改闹钟、停打印、发 gcode、重启，执行前必须过用户；bambu-cli 还提供 `--dry-run`；
3. **凭证不进命令行**（bambu-cli/homey-cli/ipcam）：access code 和 token 一律走文件、stdin 或 `~/.config`，避免进 shell 历史和 agent 上下文；
4. **本地优先**（dyson-cli/bambu-local）：同 WiFi 直连 MQTT、零云依赖，攻击面和隐私风险同步收窄。

对比上期购物五条（preview-first、fresh yes、动作白名单、注入防御、密钥隔离）：购物防的是"被骗着花钱"，家居防的是"误操作物理世界"。两期合起来看，**agent 碰钱和碰物理世界，都已经有了社区自发形成的权限范式**——而门锁的集体缺席说明大家心里有同一根红线：灯光温度可以自动化，物理入口不行。

**三、杂音率创系列新高：27.9% 的 skill 跟智能家居无关。** 43 个里有 12 个是纯杂音——anthropology（人类学教学）、fivem-dev（游戏服开发）、echodecks（背单词卡）、crabnet（跨 agent 协作注册表）、dellight-cfo（CFO 财务汇报）、lygo-champion-cosmara（已标注 DEPRECATED 的玄学 skill）……其中 context-engineering 以 5,006 下载排在全分类第二，实际是上下文压缩工具。排除杂音后，真正的智能家居 skill 是 27 个、约 9.4 万下载。结合上期金融 skill 挤进购物分类的现象，结论越来越明确：**ClawHub 的分类体系已经跟不上 skill 增长的速度**，教育、上下文工程、金融交易都该有自己的类目。

**四、404 名单 8 个，frigate 最可惜。** arccos-golf、communication-coach、dellight-cfo-financial-ops、frigate、google-tv、govpredict、nostr-plantr、nostr-weather 已从 API 消失。其中 frigate（NVR 摄像头 + 会话认证）正好卡在本期最想观察的"摄像头权限设计"上——想看的样本自己消失了。另外 nostr-plantr/nostr-weather 是 Nostr 协议上的植物传感器/气象站数据源，思路清奇（IoT 数据上 Nostr 中继），可惜没活下来。

## 推荐指数排名

| Skill | 推荐指数 | 一句话理由 |
|---|---|---|
| eightctl | ⭐⭐⭐⭐⭐ | 分类下载/安装双料冠军，agent 封装封闭 API 的教科书 |
| bambu-cli | ⭐⭐⭐⭐⭐ | 全类星标王（18 星），安全规范最完整，还能"看"打印现场 |
| homey | ⭐⭐⭐⭐ | 本地/云双模式，hub 路线首选 |
| homey-cli | ⭐⭐⭐⭐ | fastlane 作者出品，能力白名单安全模型范本 |
| dyson-cli | ⭐⭐⭐⭐ | 本地 MQTT 最小可行模板，SKILL.md 边界声明典范 |
| bambu-local | ⭐⭐⭐⭐ | 零云依赖，断网可用 |
| home-music | ⭐⭐⭐ | 场景设计满分，依赖链偏脆 |
| ipcam | ⭐⭐⭐ | ONVIF/RTSP 通吃主流摄像头，PTZ 可控 |

## 应用场景总结

把本期 27 个真智能家居 skill 按场景铺开，agent 已经搬进你家的大部分房间：

- **睡眠**: eightctl 管床垫水温、闹钟、床架角度——"十一点了，把床调到 19 度"是本期最像未来的用法；
- **厨房**: anova-oven 恒温烹饪、lg-thinq 洗碗机洗衣机烤箱、bring-add 购物清单，晚饭前的 agent 工作流已齐；
- **客厅**: home-music 全屋音乐、google-tv（已 404）与 devialet 音箱、govee 灯带氛围；
- **空气质量/温控**: dyson-cli、beestat（ecobee）、enzoldhazam、nest-sdm、glitch-homeassistant——恒温器是竞争最激烈的单品；
- **制造间**: bambu 双子星 + camera snapshot，"睡前启动打印、早上问 agent 打完没、顺便看张照片"是 3D 打印玩家的日常闭环；
- **院子/农场**: tempest-weather 自家气象站、farmos-weather 农田数据、dht11-temp 土豪一点用 DHT11 自己搭；
- **硬核角落**: icom-7610 让 agent 盯业余无线电频段，是整个分类离"IoT"字面义最远、离极客最近的一支。

共同的前提是上期那句话的物理版：**密码永远不进 agent 上下文，门锁永远不进 skill 白名单。**

## 下期预告

第 54 期：**speech-and-transcription（语音与转录）**。agent 终于要开口说话了。观察点：① OpenAI Whisper 生态（含本地 whisper.cpp）与云端转录 API 的份额之争；② TTS 侧是否出现"agent 声音人格"类 skill（固定音色/语气的产品化）；③ 实时转录 + 说话人分离这类会议场景，会不会长出和购物确认闸门对等的"隐私红线"设计——录音这种事，边界比门锁更微妙。
