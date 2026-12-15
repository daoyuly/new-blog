---
title: OpenClaw Skill 每日推荐 - 语音与转录
date: 2026-12-15 11:30:00
tags: [openclaw, skill, speech-and-transcription]
categories: [技术推荐]
---

# OpenClaw Skill 每日推荐：语音与转录（第 54 期）

> 系列第 54 期。agent 终于开口说话了。上期留了三个问题：本地 Whisper 生态和云端转录 API 谁的份额大？TTS 会不会长出"agent 声音人格"？实时转录和会议场景会不会出现隐私红线设计？今天 **speech-and-transcription（语音与转录）**——45 个 skills——给出的答案是：单点王座被本地拿走、声音人格品类正式成立、而隐私红线不仅没出现，还长出了它的反面。

## 今日分类概述

45 个 skills，38 个有统计数据，合计 **163,209 次下载**。但先说一件系列首次发生的事：总榜第一名 [lnbits-with-qrcode](https://clawhub.ai/jamestsetsekas/skills/lnbits-with-qrcode)（22,798 次下载）是**闪电网络钱包**——跟语音没有半个字的关系，却以真冠军 2.5 倍的下载量戴着王冠坐在错位的王座上。排除 15 个杂音（占 33.3%，系列新高）后，真正的语音 skill 是 30 个，有数据的 25 个合计 **106,093 次下载**，中位数 3,751，Top 10 占 59.7%。

这期的形状和上期的"独峰+平原"完全不同，而是**四人决赛**：faster-whisper（9,249）、elevenlabs-voices（8,610）、kokoro-tts（8,579）、elevenlabs-tts（8,472）——第一名只比第四名高 9%，四强挤在同一条窄带里。更妙的是四强的构成：本地 STT、云端 TTS、本地 TTS、云端 TTS，**恰好两两对位**。安装数上四强同样胶着（kokoro 276 / elevenlabs-voices 275 / faster-whisper 261 / elevenlabs-tts 253），本地 TTS kokoro 以 3 个安装之差领跑——零 API 成本的新势头。

先给上期三个悬念的答案：

**① 本地 Whisper 拿下单点王座，云端聚合仍占多数。** faster-whisper（9,249）是全类真语音第一名，比任何单个云端转录 skill 都高。但云端转录 API 们加起来（assemblyai 4,507 + elevenlabs-transcribe 4,132 + deepgram 3,751 + addis 3,903 ≈ 1.6 万）是 Whisper 本地双子（faster-whisper + auto-whisper-safe ≈ 1.03 万）的 1.6 倍。不过这个战场本身不大——转录只占全类的 27%。

**② 声音人格品类成立，而且比预想的更成熟。** [jarvis-voice](https://clawhub.ai/globalcaos/skills/jarvis-voice)（6,450 次下载、15 个版本）把这件事做成了产品：一种跨七种语言统一的金属质感音色、"幽默拉到最大"的人设、全离线运行。它不是"把文字转成语音"的工具，而是"给你的 agent 一个固定的嗓子"。

**③ 隐私红线没长出来，长出来的是克隆。** 全类没有任何一个 skill 在转录或录音场景做隐私声明或确认闸门；反倒是 clonev 用 6 秒音频就能克隆任何人的声音，文档里明写着可以克隆名人。门锁期的红线靠集体缺席形成，语音期的红线——目前是空白。

## 精选 Skill 详解

### 1. faster-whisper —— 本地转录的全能王座（⭐⭐⭐⭐⭐）

- **作者/链接**: [ThePlasmak](https://github.com/openclaw/skills/tree/main/skills/theplasmak/faster-whisper/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/theplasmak/skills/faster-whisper)
- **数据**: 下载 9,249 ｜ 安装 261 ｜ 星标 5 ｜ 版本 20

真语音第一名，20 个版本的长跑选手。基于 CTranslate2 重写的 Whisper，比原版快 4-6 倍、精度持平，GPU 加速下约 20 倍实时（10 分钟音频 30 秒转完）。它的赢法不是"快"，而是**功能面**——别的转录 skill 是一个 API 封装，它是整个工作流：

```bash
# 基础转录
faster-whisper transcribe meeting.mp3

# 说话人分离 + 字幕导出
faster-whisper transcribe interview.mp4 --diarize --format srt

# 直接从 URL / YouTube 转录（自动 yt-dlp）
faster-whisper transcribe https://youtube.com/watch?v=xxx

# 转录整个播客 RSS 源
faster-whisper transcribe --rss https://feeds.example.com/podcast.xml

# 批处理 + 跳过已完成的 + 每文件不同语言
faster-whisper batch ./recordings/ --language-map zh:cmn,en:en
```

字幕格式覆盖 SRT/VTT/ASS/LRC/TTML（广播级），99+ 语言自动检测，`--translate` 一键译成英文，`--initial-prompt` 能把行业黑话喂给模型防止专有名词翻车。纯本地运行，模型下载后断网可用，音频不出机器——这本身就是最强的隐私设计。如果只装一个转录 skill，就是它。

### 2. kokoro-tts —— 本地 TTS 黑马（⭐⭐⭐⭐⭐）

- **作者/链接**: [edkief](https://github.com/openclaw/skills/tree/main/skills/edkief/kokoro-tts/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/edkief/skills/kokoro-tts)
- **数据**: 下载 8,579 ｜ 安装 **276（真语音第一）** ｜ 版本 1

一个 1 版本的 skill 冲到全类第三、安装数第一，靠的是路线本身：**本地 Kokoro 引擎，零 API 费用，零密钥**。配置就一个环境变量指向自建的 Kokoro 服务（默认 `http://localhost:8880`），用法极简：

```bash
node skills/kokoro-tts/scripts/tts.js "你好，这是测试" zh_xiaoxiao 1.0
# 输出：MEDIA: media/tts_1706745000000.mp3
```

注意输出那行 `MEDIA:` 前缀——OpenClaw 会自动识别并把文件作为语音消息发出，agent 无需任何额外胶水代码。声音选择从温暖的 `af_heart` 到英式 `bf_alice`，语速 0.25-4.0 可调。整个 skill 没有一行复杂代码，但把"本地 TTS + OpenClaw 音频分发"这条最短路径打通了。对照 ElevenLabs 的按字符计费，装它等于给自己一个不限量的免费嗓子。

### 3. elevenlabs-tts —— 云端表现力天花板（⭐⭐⭐⭐）

- **作者/链接**: [shaharsha](https://github.com/openclaw/skills/tree/main/skills/shaharsha/elevenlabs-tts/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/shaharsha/skills/elevenlabs-tts)
- **数据**: 下载 8,472 ｜ 安装 253 ｜ 星标 6 ｜ **版本 24（全类版本王）**

全类迭代最凶的 skill，24 个版本磨出来的成熟度。它卖的不是"能转语音"，而是**表现力**——ElevenLabs v3 的音频标签系统让你在文本里直接写情绪：

```
[soft] 今天和平常没什么不同…… [pause] 但总觉得哪里不对。
[nervous] 我拆信封的时候手都在抖。 [gasps] 我过了！ [excited] 我真的过了！
[laughs] [happy] 这下全都不一样了！
```

从 `[whispers]` 到 `[panicking]`，惊悚故事、庆祝致辞、闲聊反应各有专属标签，多语言混出。工程细节也讲究：密钥走 `ELEVENLABS_API_KEY` 环境变量（配合 `openclaw.json` 的 tts 配置），ffmpeg 自动把 MP3 转 Opus 以兼容 WhatsApp 语音消息。ElevenLabs 家族在本类合计约 2.7 万下载、占真语音的 26%，是云端 TTS 的事实标准——这个 skill 是家族里最完整的一个。扣一星给费用：表现力按字符收费。

### 4. jarvis-voice —— agent 的嗓子，也是它的人格（⭐⭐⭐⭐）

- **作者/链接**: [globalcaos](https://github.com/openclaw/skills/tree/main/skills/globalcaos/jarvis-voice/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/globalcaos/skills/jarvis-voice)
- **数据**: 下载 6,450 ｜ 安装 191 ｜ 星标 4 ｜ 版本 15

上期预测的"声音人格 skill"，本期最佳答案。官方描述直白得可爱："把你的 AI 变成 JARVIS。声音、机智、性格——全家桶。**幽默拉到最大**。英语/西班牙语/加泰罗尼亚语/法语/德语/意大利语/葡萄牙语，一个统一的金属质感嗓音，离线运行。"

技术栈是全离线的 sherpa-onnx + Piper 语音（vits 模型，从 GitHub releases 自动下载），7 种语言共用同一个人格化音色——这是关键设计：**换语言不换嗓子**，人设的连续性优先于每种语言的最优音质。配套的视觉元素（金属风转录样式）把这个 skill 从"转文字"推向"角色扮演"。15 个版本的迭代密度说明真的有人在用它养自己的 JARVIS。同类还有 her-voice（1,783）、cult-of-carcinization（3,221，"给你的 agent 声音和耳朵"）、claw-voice（4,298，WebSocket 实时语音会话）——人格品类已经有一整个梯队。

### 5. chichi-speech —— 中文本地 TTS 的独苗（⭐⭐⭐⭐）

- **作者/链接**: [hudeven](https://github.com/openclaw/skills/tree/main/skills/hudeven/chichi-speech/SKILL.md) ｜ [ClawHub 页面](https://clawhub.ai/hudeven/skills/chichi-speech)
- **数据**: 下载 3,148 ｜ 安装 92 ｜ 版本 3

全类里唯一一个面向中文用户的本地 TTS 服务：FastAPI 包装 Qwen3-TTS，主打**参考音色复用**——启动时算一次声纹 prompt，之后每次合成都复用，克隆音色又快又稳定：

```bash
# 启动服务，指定参考音频（可用自己的录音）
chichi-speech --port 9090 --ref-audio "https://.../clone_2.wav" \
  --ref-text "参考音频对应的文字内容"

# 合成
curl -X POST "http://localhost:9090/synthesize" \
  -H "Content-Type: application/json" \
  -d '{"text": "很高兴见到你", "language": "Chinese"}' \
  --output output/hello.wav
```

中文语音栈在本类的存在感偏弱：chichi-speech（Qwen3）、siliconflow-tts-gen（CosyVoice2，2,074）、feishu-minutes（飞书会议纪要，2,024）三支加起来约 7 千下载，而面向中文用户最对口的火山引擎豆包 TTS（doubao-api-open-tts）已经 404 消失。想用本地中文嗓子的 agent 用户，目前几乎只有这一个选项——但这个选项本身质量不错。

### 附：值得知道的三支小分队

- **auto-whisper-safe**（1,044）：解决的是没人管的问题——Whisper turbo/large 吃 6-10GB 内存，16GB 机器上跑 OpenClaw 会直接 OOM。它的方案是 ffprobe 探时长、超 10 分钟自动切块、默认 base 模型（1.5GB 内存）、无缝合并转录。资源安全也是一种安全设计。
- **claw-voice**（4,298）：`client.py agent` 命令起一个 WebSocket 循环——听用户说话、转给 `openclaw agent --message`、把回复说回去。这是"给 agent 打电话"的最小可行实现。
- **announcer**（3,552）：Airfoil + AirPlay 让 agent 的话在全屋音箱播报。作者 odrobnik 上期用 home-music 占了智能家居榜眼，这期换个分类继续做声音——小一号的 steipete 现象。

## 荣誉榜（真语音，下载 3,000+）

| Skill | 下载 | 一句话 |
|---|---|---|
| [faster-whisper](https://clawhub.ai/theplasmak/skills/faster-whisper) | 9,249 | 本地 STT 王座，字幕/说话人/URL/RSS 全能 |
| [elevenlabs-voices](https://clawhub.ai/robbyczgw-cla/skills/elevenlabs-voices) | 8,610 | 18 个人格嗓音 + 32 语种 |
| [kokoro-tts](https://clawhub.ai/edkief/skills/kokoro-tts) | 8,579 | 本地 TTS 黑马，安装数第一 |
| [elevenlabs-tts](https://clawhub.ai/shaharsha/skills/elevenlabs-tts) | 8,472 | 24 版本长跑，情感标签表现力天花板 |
| [jarvis-voice](https://clawhub.ai/globalcaos/skills/jarvis-voice) | 6,450 | agent 声音人格开创者，全离线 |
| [audio-gen](https://clawhub.ai/udiedrichsen/skills/audio-gen) | 4,597 | 有声书/播客批量生成 |
| [assemblyai-transcribe](https://clawhub.ai/tristanmanchester/skills/assemblyai-transcribe) | 4,507 | 云端转录，说话人+章节 |
| [elevenlabs-agents](https://clawhub.ai/pennyroyaltea/skills/elevenlabs-agents) | 4,479 | 创建/部署 ElevenLabs 对话代理 |
| [claw-voice](https://clawhub.ai/niczy/skills/claw-voice) | 4,298 | WebSocket 实时语音会话 |
| [elevenlabs-transcribe](https://clawhub.ai/paulasjes/skills/elevenlabs-transcribe) | 4,132 | ElevenLabs 转录 |
| [audio-reply](https://clawhub.ai/matrixy/skills/audio-reply-skill) | 4,122 | agent 用语音消息回话 |
| [addis-assistant-stt](https://clawhub.ai/dagmawibabi/skills/addis-assistant-stt) | 3,903 | 阿姆哈拉语 STT + 翻译，长尾语言的惊喜 |
| [deepgram](https://clawhub.ai/nerkn/skills/deepgram) | 3,751 | Deepgram 实时转录 |
| [clonev](https://clawhub.ai/instant-picture/skills/clonev) | 3,670 | XTTS v2 声音克隆，6 秒样本 |
| [inworld-tts](https://clawhub.ai/gugic/skills/inworld-tts) | 3,566 | 游戏引擎圈的角色 TTS |
| [announcer](https://clawhub.ai/odrobnik/skills/announcer) | 3,552 | AirPlay 全屋广播 |
| [cult-of-carcinization](https://clawhub.ai/loserbcc/skills/cult-of-carcinization) | 3,221 | 声音+耳朵，人格梯队成员 |
| [deepdub-tts](https://clawhub.ai/yuval-deepdub/skills/deepdub-tts) | 3,181 | 影视配音公司的 API |
| [chichi-speech](https://clawhub.ai/hudeven/skills/chichi-speech) | 3,148 | Qwen3 本地中文 TTS |

## 观察与思考

**一、agent 的嘴比耳朵发达，73:27。** 把 25 个真语音 skill 按"发声"和"听音"拆开：TTS/人格/克隆合计约 7.7 万下载，STT/转录合计约 2.9 万，比例 73:27。agent 生态更热衷让 agent 说话，而不是让 agent 听懂。这和聊天界面天然文字化有关——用户打字给 agent、agent 打字回来，语音进（转录）是刚需，语音出（TTS）却是体验升级；但下载分布恰恰反过来，说明大家给 agent 装嗓子的热情远大于装耳朵。等实时语音会话（claw-voice 这类）成熟，这个比例应该会倒转。

**二、本地与云端不在打架，在分战场。** 本地派（faster-whisper、kokoro、jarvis、clonev、chichi、auto-whisper-safe）约 3.2 万下载占 30%，云端约 4.8 万占 46%。但看头部：STT 单点王座是本地，云端 STT 靠厂商数量堆总量；TTS 四强里本地云端各占两席。规律很清晰——**STT 往本地走**（音频长、隐私敏感、Whisper 开源能打），**TTS 往云端走**（表现力差距还很明显），而"声音人格"这个新品类意外地选择了全离线（jarvis）——人设这种东西，用户不放心交给按字符计费的云。

**三、隐私红线的反面：克隆先来了。** 上期预测会议转录会长出隐私红线，结果没有任何 skill 做这件事；倒是 clonev 把克隆做到了"SUPER SIMPLE"——6 秒 WAV 样本 + 一行命令，文档明说可以克隆你自己、名人、任何角色，SKILL.md 里密集的"DO NOT"指令全部用来防 agent 乱碰 Docker 容器，没有一条防"克隆的声音被用来冒充"。对比门锁的集体缺席（社区自发不碰物理入口），声音冒充的边界完全靠开发者自觉。Faster-whisper 的"本地运行"客观上是最好的隐私设计，但那只是路线选择的副产品。**语音是这个系列里第一个"该有红线而没有"的领域。**

**四、杂音率 33.3% 再创系列新高，且杂音首次戴冠。** 15/45 与语音无关：闪电钱包俩兄弟（lnbits 22,798 + lnbits 3,098——前者是全类总榜第一）、财务四件套（akaunting、freshbooks、norman×2）、俱乐部管理、CRO 营销、agent 博客平台、写作三件套、希伯来语注音参考，外加俩错放的（alexa-cli 是智能家居、documents-ai 是 OCR）。结合上期 27.9%：**金融和账务类 skill 正在系统性渗流进每一个热门分类**，ClawHub 的分类体系已经不是"跟不上增长"，而是开始误导选型——按分类找语音 skill 的用户，第一眼看到的是一个闪电钱包。

**五、404 名单 7 个，豆包最扎心。** duby、eachlabs-voice-audio、elevenlabs-media、gettr-transcribe-summarize 已消失，其中 doubao-api-open-tts（火山引擎豆包 TTS）的消失让中文云 TTS 在生态里归零——加上上期 nostr-plantr 的教训，非英语市场的 skill 存活率明显更低，这不是技术问题，是分发问题。

## 推荐指数排名

| Skill | 推荐指数 | 一句话理由 |
|---|---|---|
| faster-whisper | ⭐⭐⭐⭐⭐ | 本地转录全能王，功能面最宽，断网可用 |
| kokoro-tts | ⭐⭐⭐⭐⭐ | 零成本本地嗓子，安装势头第一 |
| elevenlabs-tts | ⭐⭐⭐⭐ | 表现力天花板，24 版本成熟度，按字符付费 |
| jarvis-voice | ⭐⭐⭐⭐ | 声音人格品类开创者，全离线人设 |
| chichi-speech | ⭐⭐⭐⭐ | 中文本地 TTS 独苗，Qwen3 声纹复用 |
| claw-voice | ⭐⭐⭐ | "给 agent 打电话"的最小实现 |
| auto-whisper-safe | ⭐⭐⭐ | 16GB 机器的救命稻草，RAM 安全也是安全 |
| clonev | ⭐⭐ | 克隆很方便，伦理裸奔 |

## 应用场景总结

把 30 个真语音 skill 按用途铺开，agent 的语音能力已经覆盖四条战线：

- **听**: faster-whisper 转录会议/访谈/播客/YouTube（还能出字幕和章节）、assemblyai/deepgram 云端实时版、auto-whisper-safe 小内存机器版、addis 阿姆哈拉语这种长尾语言、feishu-minutes 直接拉飞书会议纪要；
- **说**: kokoro/elevenlabs-tts 日常回复、audio-reply 在聊天里发语音消息、audio-gen 批量做有声书和播客、announcer 全屋广播；
- **当个人**: jarvis-voice 的金属嗓 JARVIS、her-voice、cult-of-carcinization——agent 有了固定声线，人设才立得住；
- **扮声**: clonev XTTS 克隆、chichi-speech Qwen3 克隆、deepdub 影视级配音、inworld-tts 游戏角色——这一条战线的边界问题最多，见观察三。

选型建议一句话：**转录无脑 faster-whisper，白嫖嗓子 kokoro，要表现力上 ElevenLabs，要人设找 jarvis，中文本地选 chichi。** 唯一要三思的是克隆——技术上 6 秒就够，但"能不能"和"该不该"之间，目前没有任何机制帮你把关。

## 下期预告

第 55 期：**transportation（交通出行）**，第三轮还剩 3 期。观察点：① 地图与行程类 skill 里 Google Maps 和开源路线（OSM/Valhalla）怎么分蛋糕；② 打车、订票这类"花钱即出行"的动作，会不会复用购物期的确认闸门范式；③ 电动车（Tesla 及充电网络）会不会像八期前的样子继续统治这个分类。
