---
title: OpenClaw Skill 每日推荐 - 数据分析
date: 2026-12-27 11:30:00
tags:
  - openclaw
  - skill
  - data-and-analytics
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - 数据分析

> 第 62 期 · 第四轮第五站。data-and-analytics，清单实存 41 条（README 计数 41，本系列罕见的计数零漂移）。33 个 owner 全量过完 ClawHub API。答案三句话：**死亡率 34.1% 核爆级系列新高**（此前纪录 communication 16.8%，几乎翻倍）——但一半是杂物自清，一半是人设卡退潮；27 个活口 **100% 冻结在五月快照**里，10 月之后零心跳，系列第一个「全冻结」分类；可下载海平面反而翻倍（中位 4,359），下载王 csv-pipeline **终于姓「数据」**，星标王却是个做设计的杂音。

## 今日分类速览

**分类**: data-and-analytics（数据分析） · **总量**: 41 条（README 计数 41，零漂移） · **实测**: 33 个 owner / 41 条目逐一匹配

- **总下载 121,182**——约为 [communication](/2026/2026-12-26-openclaw-skill-showcase-communication/)（29.3 万）的四成、[cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/)（47.2 万）的四分之一，近几期最小体量；installs 3,582，**装/下比 2.96%**（上期 2.48%）——装的人占比反而更高
- **27 活 / 14 死，死亡率 34.1%——系列新高**（communication 16.8%、cli 16.1%、coding 15.6% 全被斩落）。死亡全是条目级弃养：owner 层零 404，**9 条死于 7 家清号，5 条死于选择性拆除**——两种死法下面细说
- **Top10 集中度 52.3%**——从上期 19.0% 大幅跳涨。体积定律第五档命中：36 条的 clawdbot-tools（76.7%）→ **41 条的 data（52.3%）** → 143 条的 communication（19.0%）→ 1200 条的 coding（6.7%），41 条目该有的浓度
- **中位下载 4,359——海平面系列新高**：cli 2,256、ai 2,356、coding 2,181、communication 2,117，四档全在 2.1K~2.4K 徘徊，本期直接站上 4.3K——死掉的是长尾杂物，活口集体变富
- **100% 冻结 + 10 月后零心跳**：27/27 全部停在 2026-05-11~18 快照窗口。communication 好歹还剩 3 次 6 月/9 月心跳（系列第一个「无活人」分类），本期连心跳都没有——**系列第一个「全冻结」分类**
- **星标 61 颗，星标率 0.050%**（上期 0.039%，回升兑现）；星标王 [canva](https://github.com/openclaw/skills/tree/main/skills/abgohel/canva/SKILL.md) 10★——星标王重回两位数，但它是设计技能
- **杂音 31.7%（13/41）——收容所浓度系列新高**：活着的设计/营销/CI 六件套 + 坟场自清七件套；把杂音请出去后，**纯数据口径 Top10 集中度升到 63.1%**
- **军团**：唯一 ≥3 条目 owner 是 [jeftekhari](https://github.com/openclaw/skills/tree/main/skills/jeftekhari/check-analytics/SKILL.md)——GA4 三件套（add/check/remove）合计 12,838 dl **全活**；另一个名字要记住：autogame-17，本类只挂 1 条（还死了），名下却有 25 个技能 27.8 万下载——飞书军阀，后文有它的故事
- **唯一 CJK**：[douban-sync-skill](https://github.com/openclaw/skills/tree/main/skills/cosformula/douban-sync-skill/SKILL.md)（2,442 dl，存活榜垫底 #27）——下载垫底，**版本登顶（10 版全类版本王）**

## 上期三注，今天结算

[communication 站](/2026/2026-12-26-openclaw-skill-showcase-communication/)收官时押的三注，逐一对账：

### 押注①：纯「调 API 拿数」型会被模型自带的分析能力挤死吗？——证伪，死法恰好相反

押注的逻辑是：agent 自己会写 pandas/SQL，取数管道没价值。实测正好反过来——**API 取数型活得相当滋润**：hyperliquid（#6，6,082）、yahoo-data-fetcher（#10，5,529）、harvest-time-reporting-api（#15）、ipinfo（#16）、umea-data（#17）、google-analytics-api（#20），一个没死。

全灭的是两类：**人设型**——data-analyst（数据可视化+SQL+报表）、senior-data-scientist、senior-data-engineer，三张「扮演数据科学家」的 prompt 卡全部阵亡；**BaaS 包装型**——supabase、nocodb 两个数据库壳同日下葬。

修正定律：**模型自带分析杀死的是「人设卡」，不是「水管工」**。会写 SQL 不等于有趁手的取数管道——恰恰因为模型分析能力变强，现成的数据管道反而更值钱（省 context、省试错）。死掉的人设卡们则死于更朴素的理由：模型不再需要「扮演」，角色卡失去了存在意义。

### 押注②：星标率回升？——兑现

0.039% → 0.050%，回到 cli 档，连跌两期后止跌。星标王 10★，终结了 blogburst 9★ 的个位数时代。但看对象：星标王是 canva——数据分类的用户，唯一愿意点星的对象是「能做图的」，不是「能算数的」。数据是哑巴赛道：用的人多，喝彩的人少。

### 押注③：下载王终于姓「数据」？——兑现

**csv-pipeline（8,057，占全类 6.6%）**——名字、业务、内容三对口。四任杂音王之后（stock-watcher 盯盘、ai-ppt-generator 做 PPT、portfolio-watcher 还是盯盘），第五任王终于干本职。而且它是个纯 playbook——整个 SKILL.md 就是一册 bash+python 数据处理菜谱，这倒是应了押注①的另一半：**在数据这个行当，菜谱比人设长寿**。

## 本类的两个真正故事

### 故事一：34.1% 死亡率核爆——一半自清，一半阵亡

14 条死亡的分账：

| 死法 | 条数 | 明细 |
|---|---|---|
| 清号带走 | 9 | alirezarezvani 两张人设卡（senior-data-engineer/scientist）、stopmoclay 的 supabase、oyi77 的 data-analyst、orosha-ai 的 OSINT 图谱、ceorater-skills 的 CEO 绩效分析、henrino3 的会话清洗器、orlyjamie 的两个测试问候 |
| 选择性拆除 | 5 | themrzz 两个 cleanup 并入 kradleverse 本体、noypearl 拆 get-weather 留 yahoo-data-fetcher、nickian 拆 nocodb 留一屋子生活技能、autogame-17 的 feishu-pcec 回娘家 |

选择性拆除各有体面，最体面的是 feishu-pcec——它的死因不是弃养，是**回娘家**：owner autogame-17 名下 25 个技能 27.8 万下载，其中飞书系 14 条，evolver 单品 91,939 dl；pcec 本来就是「capability-evolver 的内部 wrapper，强制汇报用」，被收编合情合理。一个在本类只占 1 条死号的作者，是隔壁好几个分类的隐形巨头——分类清单只显示它挂靠的那一条，ClawHub 才显示帝国的全貌。

另一条耐人寻味的是 noypearl 的精准断舍离：同门两兄弟，**get-weather 拆了，yahoo-data-fetcher 留了**。逻辑很诚实——天气模型张口就来，取数管道纯冗余；股票实时报价模型给不了，管道不可替代。这基本就是押注①修正定律的个体样本。

而真数据技能的阵亡名单（ceorater、data-analyst、supabase、nocodb、osint-graph-analyzer、senior-data-engineer/scientist）里，人设卡占三席——数据分类是「人设卡重灾区」：数据科学的门槛光环最诱人，所以「world-class data scientist」式的角色卡也批得最多，退潮时也最先搁浅。

### 故事二：41 条的类，13 条与数据无关——收容所浓度系列新高

活着进榜的杂音六件套：canva（#3，10★ 星标王，做设计的）、facebook-page-manager（#4，管脸书主页的）、cicd-pipeline（#5，跑 CI/CD 的）、netlify（#7，部署网站的）、design-assets（#12，做 favicon 的）、agi-artificial-geometric-intelligence（#14，名字最玄——「人工几何智能」——描述最空：「Designed multi-layer.」，4,359 恰好是全类中位数，**它就是中位数本位**）。

#2 daily-report 算半个杂音：SKYNET 晨间简报生成器，凌晨跑销售漏斗报告，硬编码「9:30 AM Spain」发送，特意注明用 ollama 本地模型——「simple aggregation, FREE」。报告算数据的下游，但它的主战场明显在营销类。

把杂音请出去后，纯数据口径的集中度从 52.3% 升到 **63.1%**——本类的真实结构比账面更头重脚轻。为什么会这样？数据和通讯一样是万能词：「data」「analytics」「report」是技能命名的高频后缀，注册分类靠自由联想，跟 communication 收留朋友圈文案是同一个机理。

## 精选 5 详解

### 1. csv-pipeline ⭐4.5

**[csv-pipeline](https://github.com/openclaw/skills/tree/main/skills/gitgoodordietrying/csv-pipeline/SKILL.md)** @gitgoodordietrying · 8,057 dl / 237 installs / 2★ / v1 · **本职下载王**

- **核心功能**：CSV/TSV/JSON/JSONL 全流程处理——过滤、join、分组聚合、去重、格式互转、汇总报告，触发词直白：拿到表格文件要分析就上。
- **技术机制**：纯 playbook，零第三方依赖——bash 三板斧（head/cut/awk/sort）打底，复杂转换上 Python csv/json 标准库，只要有 python3 或 uv 就能跑，linux/darwin/win32 全平台。

~~~bash
# 过滤第 3 列 > 100 的行（保留表头）
awk -F',' 'NR==1 || $3 > 100' data.csv > filtered.csv

# 按第 2 列去重（保留首次出现）
awk -F',' '!seen[$2]++' data.csv > deduped.csv

# 对第 4 列求和
awk -F',' 'NR>1 {sum += $4} END {print sum}' data.csv
~~~

- **实用场景**：甩给 agent 一个 50 万行的销售明细，「按地区汇总 Q4 金额输出 JSON」——不用装 pandas 环境，agent 照着菜谱直接出活。
- **点评**：v1 一步到位的教科书菜谱。作者是 gitgoodordietrying（名字都在喊「CI 或死」），名下另一条 [cicd-pipeline](https://github.com/openclaw/skills/tree/main/skills/gitgoodordietrying/cicd-pipeline/SKILL.md)（6,228，#5）是它走错的片场——同一套 playbook 手艺，一半在数据、一半在 CI，后者才是杂音。

### 2. duckdb-en ⭐4.5

**[duckdb-cli-ai-skills](https://github.com/openclaw/skills/tree/main/skills/camelsprout/duckdb-cli-ai-skills/SKILL.md)** @camelsprout · 5,639 dl / 184 installs / 3★ / v1 · 注册名 duckdb-en

- **核心功能**：DuckDB CLI 专家——CSV/Parquet/JSON 直接开 SQL 查询、文件互转、schema 检查、多文件 glob 聚合，触发词 duckdb/sql/parquet/convert data。
- **技术机制**：一行式 CLI 速查手册，把 DuckDB 的输出格式（csv/json/markdown/html）、dot commands、COPY 互转全套整理成 agent 可直接照抄的形态。

~~~bash
# CSV 直接查
duckdb -c "SELECT * FROM 'data.csv' LIMIT 10"

# glob 批量聚合 Parquet
duckdb -c "SELECT * FROM read_parquet('logs/*.parquet')"

# CSV 转 Parquet（还能顺手 WHERE）
duckdb -c "COPY (SELECT * FROM 'input.csv' WHERE amount > 1000) TO 'out.parquet' (FORMAT PARQUET)"
~~~

- **实用场景**：GB 级 CSV 分析（pandas 会爆内存的场景）、把散落的日志 Parquet 聚合成报表、随手做格式转换——「CSV 转 Parquet 顺便过滤」这种活，一行 COPY 就走。
- **点评**：和 csv-pipeline 组成本类唯一像样的「入门 → 进阶」阶梯：awk 干轻活，SQL 干重活。它也侧面修正了押注①：模型最强的自带分析能力恰恰是 SQL——这个 skill 的聪明之处是把模型的能力**对准本地文件**，而不是和模型抢活。

### 3. douban-sync-skill ⭐4

**[douban-sync-skill](https://github.com/openclaw/skills/tree/main/skills/cosformula/douban-sync-skill/SKILL.md)** @cosformula · 2,442 dl / 62 installs / 2★ / **10 版·全类版本王** · **全类唯一 CJK**

- **核心功能**：豆瓣书/影/音/游四类收藏全量导出为 CSV（Obsidian 兼容），日常走 RSS 增量同步，免登录。
- **技术机制**：双模式设计——首次全量走浏览器抓取或 HTTP 爬虫（页间限速 2-3 秒、被封退避 30 秒，三种脚本按封锁程度降级），日常增量走 douban-rss-sync.mjs 免登录同步；按豆瓣 URL 去重，重复跑安全；只需一个 DOUBAN_USER 环境变量。输出目录四个文件：书.csv / 影视.csv / 音乐.csv / 游戏.csv（title/url/date/rating/status/comment 三星制短评俱全）。

~~~bash
export DOUBAN_USER=你的豆瓣ID
node scripts/douban-rss-sync.mjs   # 建议 cron 每日跑一次
~~~

- **实用场景**：把十年豆瓣标记史变成 Obsidian 里的数据库，之后可以问 agent：「统计我近三年打四星以上的科幻片」「我标记了但一直没读的书有哪些」。
- **点评**：下载垫底（#27）版本登顶（10 版）——打磨与流量的经典倒挂，全类唯一还在认真迭代的技能偏偏是最后一名。aliyun-asr 之后中文系技能的第二个活样本：不搭平台桥，做**数据主权**——平台的数据应该以文件的形式躺在你自己的磁盘上。

### 4. thingsboard-skill ⭐3.5

**[thingsboard-skill](https://github.com/openclaw/skills/tree/main/skills/hoangnv170752/thingsboard-skill/SKILL.md)** @hoangnv170752 · 2,854 dl / 86 installs / **6★·纯数据星标王** / v1

- **核心功能**：ThingsBoard IoT 平台全家桶 REST 管理——设备、仪表盘、遥测时序、用户租户，一个 skill 全覆盖。
- **技术机制**：curl + jq 直调 REST API，TB_URL / TB_USERNAME / TB_PASSWORD 三个环境变量，token 登录 + 刷新自成闭环，SKILL.md 把设备增删、遥测读写、仪表盘管理的 endpoint 全部铺好。

~~~bash
# 拉取设备最新遥测
curl -s "$TB_URL/api/plugins/telemetry/DEVICE/{id}/values/timeseries?keys=temperature,humidity" -H "X-Authorization: Bearer $TB_TOKEN" | jq
~~~

- **实用场景**：「把车间 3 号传感器上周的温度拉出来，超 80°C 的时段列成表」——IoT 数据接进 agent 的最短路径。
- **点评**：6★ 是**纯数据技能**里最高的（canva 的 10★ 是杂音的）。IoT 受众小，但装的人粘性高——小众赛道的星标密度逻辑和通讯类的 blogburst 一致：用户少而爱得深。

### 5. check-analytics（GA4 三件套）⭐3.5

**[check-analytics](https://github.com/openclaw/skills/tree/main/skills/jeftekhari/check-analytics/SKILL.md)** @jeftekhari · 5,686 dl / 184 installs / 1★ / v1 · 三件套合计 **12,838 dl 全活**——本类唯一军团

- **核心功能**：GA4 生命周期三件套——[check-analytics](https://github.com/openclaw/skills/tree/main/skills/jeftekhari/check-analytics/SKILL.md) 审计已有实现（UA 残留、同步加载阻塞脚本、事件覆盖缺口等 10 类常见病），[add-analytics](https://github.com/openclaw/skills/tree/main/skills/jeftekhari/add-analytics/SKILL.md) 检测框架装 GA4 并配隐私合规，[remove-analytics](https://github.com/openclaw/skills/tree/main/skills/jeftekhari/remove-analytics/SKILL.md) 安全拆除。
- **技术机制**：纯 prompt playbook，审计输出分级报告：🔴 Critical（破坏性/已废弃）→ 🟡 Warning（违背最佳实践）→ 🟢 Suggestion（优化空间），附事件覆盖表（Page Views ✅ / Sign Up ❌ → 建议补 sign_up 事件）。
- **实用场景**：接手老项目先跑一遍 check-analytics，红黄绿三色清单直接决定埋点要不要重构——比肉眼扫 gtag 代码快得多。
- **点评**：本类唯一 ≥3 条目的 owner，三件套全活的存活模式值得所有想做技能系列的人抄作业：**生命周期全覆盖**——装、查、卸一起打包，用户从第一次接入到最终迁移都在你的技能里，单点技能怕弃养，全家桶是整条生命周期一起搬。

### 彩蛋：行情双雄与中位数本位

- 金融数据是本类隐藏主赛道：[hyperliquid](https://github.com/openclaw/skills/tree/main/skills/k0nkupa/hyperliquid/SKILL.md)（#6，6,082，只读——mark/mid/oracle 三个价、资金费率、L2 订单簿，支持自然语言和 hl 命令双解析）+ [yahoo-data-fetcher](https://github.com/openclaw/skills/tree/main/skills/noypearl/yahoo-data-fetcher/SKILL.md)（#10，5,529，/stock quote 现代价）合计 11,611 dl，拿走全类 9.6%——押注①里活得最滋润的就是它们。
- [umea-data](https://github.com/openclaw/skills/tree/main/skills/simskii/umea-data/SKILL.md)（3,332）：瑞典于默奥市的市政开放数据查询——数据技能的地方化样本，全类最小的「服务半径」：一座城。
- 而 41 条的中位数恰好压在 agi-artificial-geometric-intelligence（4,359）头上——「人工几何智能」是全类最玄的名字、最空的描述（「Designed multi-layer.」），却稳坐中位数本位。杂音的尽头是统计学。

## 应用场景总结

按「你要 agent 管什么数据」分五路：

1. **文件里的数据**：csv-pipeline（轻活，awk 菜谱）→ duckdb-en（重活，SQL 直查/互转）——零依赖两件套，装完这两个，agent 对本地表格文件的战斗力就齐了；
2. **平台里的数据**：GA4 三件套（网站）、thingsboard（IoT）、harvest（工时）——都是 REST/SDK 直连，注意 scope 最小化；
3. **金融行情**：hyperliquid（加密）、yahoo-data-fetcher（股票）——双双只读取数，把判断留给用户，是本类工程伦理最好的两条；
4. **个人数据主权**：douban-sync-skill——用 RSS + CSV 把平台数据搬到自己磁盘，Obsidian 生态无缝对接；
5. **杂音警戒**：canva/netlify/cicd-pipeline/design-assets 这批「路过注册」的技能本身质量不差，但它们不属于这个分类——按分类找数据分析工具时直接跳过即可。

**安全提醒（本类特供）**：取数类技能大多要 API key 或 token，装之前看三样——要的是只读 scope 还是全权令牌（hyperliquid 把 read-only 写进名字里，是正面范本）；数据过不过第三方（google-analytics-api 走 maton.ai 网关托管 OAuth，意味着 Google 凭据从网关走，介意就选直连方案）；凭据存哪（thingsboard 的 credentials.json 明文存密码，自托管内网可以接受，公网环境务必收紧）。douban-sync 的免登录 RSS 是「最小权限」的教科书：能不登录就不登录。

## 推荐指数排名

| 排名 | Skill | 指数 | 一句话理由 |
|---|---|---|---|
| 1 | csv-pipeline | ⭐4.5 | 零依赖数据处理菜谱，四任杂音王后第一任本职王 |
| 2 | duckdb-en | ⭐4.5 | SQL 直查 CSV/Parquet，模型自带分析的最佳拍档 |
| 3 | douban-sync-skill | ⭐4 | 全类唯一中文系，10 版打磨，豆瓣数据主权 |
| 4 | thingsboard-skill | ⭐3.5 | IoT 遥测全家桶，纯数据星标王（6★） |
| 5 | check-analytics | ⭐3.5 | GA4 生命周期三件套，本类唯一军团的存活范本 |

## 下期预告

第 63 期轮到 **devops-and-cloud（DevOps 与云服务）**。押三注：①死亡率从 34.1% 回落——核爆来自杂物自清与人设退潮的一次性叠加，不应连庄；②官方系 owner（Netlify、Datadog 这类真官方）会不会比个人系活得更稳——还是重演 communication 站 Telnyx 官方撤摊的剧本；③下载王会不会还是杂音——「devops」和「data」一样是平台词，大概率又收留一批 VPS 营销和监控杂音。

---

系列导航：[上期 communication](/2026/2026-12-26-openclaw-skill-showcase-communication/) · [coding-agents-and-ides](/2026/2026-12-25-openclaw-skill-showcase-coding-agents-and-ides/) · [cli-utilities](/2026/2026-12-24-openclaw-skill-showcase-cli-utilities/) · [clawdbot-tools](/2026/2026-12-24-openclaw-skill-showcase-clawdbot-tools/)
