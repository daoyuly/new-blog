---
title: OpenClaw Skill 每日推荐 - PDF与文档处理
tags:
  - openclaw
  - skill
  - pdf-and-documents
categories:
  - 技术推荐
abbrlink: 57527
date: 2026-12-04 11:30:00
---

# OpenClaw Skill 每日推荐 - PDF与文档处理

> 第 46 期 · 第三轮 index 19 · `pdf-and-documents` · 110 skills
> 上一期：[笔记与知识管理](/2026-12-03-openclaw-skill-showcase-notes-and-pkm/)

PDF 与文档处理是 agent 生态里最"古典"的分类之一——在 LLM 出现之前，人类已经跟 PDF、Word、Excel 较量了三十年。如今 agent 时代重做这个分类，格局清晰分裂成三派：**解析派**（把文档拆成 Markdown 喂给 LLM）、**生成派**（从结构化数据长出文档）、**编辑派**（对既有文档做手术）。本期五件精选恰好覆盖三派，外加一个法律灰区的阅读派彩蛋。

而本期最大的发现藏在榜单第一名：**全类下载量冠军根本不在 awesome 列表里**，列表里那个 docx 反而在 ClawHub 上 404。清单会骗人，API 不会——上期的伏笔本期兑现了。

## 分类概述

110 条 skills，实测：

- **纯文档/文档相邻类约 65 条**：PDF 六件套、OCR 两个、格式转换 expanso 六连、JSON 工具、合同/发票/报告生成、办公套件对接（Google Docs/Confluence/SharePoint）、书籍阅读三个、飞书卡片
- **杂烩约 45 条（~40%）**：区块链/支付 16 条（Polygon 合约、Solana 预测市场、Chia 谜题……）、skill 安全扫描器 9 条、社交平台 7 条、银行接口 2 条、日语教学/填字游戏/天气若干

三派下载量分布（ClawHub 实测）：

| 派系 | 代表 | 下载量级 |
|------|------|----------|
| 解析派 | markdown-converter / paddleocr-doc-parsing | 50K / 12K |
| 编辑派 | word-docx / crossservicesolutions 六件套 | 98K / 合计 14K |
| 生成派 | invoice-generator / bookify / mermaid | 6K / 1.5K / 3.8K |
| 阅读派 | book-reader / x-to-kindle | 3.3K / 2.7K |

---

## 精选 Skill 详解

### 1. word-docx —— Word 文档手术刀 ⭐4.5

**[clawhub.ai/ivangdavila/skills/word-docx](https://clawhub.ai/ivangdavila/skills/word-docx)** · 下载 97,947 · 星 355

本类下载量断层第一——97,947，比第二名几乎翻倍，也是本系列 46 期所见最大下载量（超过上期冠军 elite-longterm-memory 的 65,745）。**但它不在 awesome 列表里**，列表收录的 `seanphan/docx` 在 ClawHub API 返回 Skill not found。分类冠军靠 API 搜索才能发现，这是"列表与索引脱钩"最戏剧性的一例。

技术内容相当扎实，核心纪律是"**把 DOCX 当 OOXML 处理，而不是纯文本**"：

- `.docx` 是一包 ZIP 里的 XML parts，关键在 `word/document.xml`、`styles.xml`、`numbering.xml`、页眉页脚和关系文件
- 文本可能被拆散在多个 run 里，永远不要假设一个句子住在一个 XML 节点里
- 三种工作流刻意分开：**结构化读取**（快速抽取）、**样式驱动生成**（新文件）、**OOXML 感知编辑**（脆弱的既有文档）
- 修订（tracked changes）、批注、域、编号系统、跨文档复制时的样式污染——全是 Word 老兵才知道的坑
- changelog 写着"经更严格的外部审计后收紧"，元数据里还留着 Clawdbot 时代的化石：`{"clawdbot":{"emoji":"📘","os":["linux","darwin","win32"]}}`

**适用场景**：改一份带修订记录的合同、给客户 Word 报告做无损微调、批量检查 docx 格式兼容性。"document must survive round-trip editing without formatting drift"——这句话值回票价。

**推荐指数 ⭐4.5**。扣分点：homepage 指向 clawic.com 而非 GitHub，源码可见性存疑；无星标生态外链。

### 2. markdown-converter —— 万物转 Markdown ⭐4.5

**[clawhub.ai/steipete/skills/markdown-converter](https://clawhub.ai/steipete/skills/markdown-converter)** · 下载 50,842 · 星 189 · 安装 1,531

Peter Steinberger 第三次登上本系列（apple-notes 38,953、bear-notes 14,380、本期 50,842），三件 skill 在本系列口径内合计突破 **10 万下载**——个人开发者里的文档类第一人。

实现极简，全靠微软的 [markitdown](https://github.com/microsoft/markitdown)：

```bash
# 转到 stdout，零安装
uvx markitdown input.pdf

# 存文件
uvx markitdown input.pdf -o output.md

# 管道
cat input.docx | uvx markitdown
```

支持格式一页写不下：PDF、Word、PowerPoint、Excel、HTML、CSV、JSON、XML、图片（EXIF+OCR）、**音频（带转录）**、ZIP 归档、**YouTube URL**、EPub——全转 Markdown。`uvx` 按需拉取，机器上什么都不用预装。

**适用场景**：给 agent 喂任何非纯文本文档前的标准化预处理；本地知识库建设的入口工序。

**推荐指数 ⭐4.5**。解析质量受 markitdown 上限约束（复杂表格会碎），但"零安装 + 格式覆盖面"无可替代。

### 3. paddleocr-doc-parsing —— 中文复杂文档天花板 ⭐4

**[clawhub.ai/bobholamovic/skills/paddleocr-doc-parsing](https://clawhub.ai/bobholamovic/skills/paddleocr-doc-parsing)** · 下载 12,461 · 星 43

本系列盯了几十个"英文世界的 skill"，这个是中文场景的尖子生。基于飞桨 **PP-StructureV3 + PaddleOCR-VL**，从 PDF 和文档图片里抽结构化 Markdown/JSON：

- 表格**单元格级**精度（不是糊成一团文本）
- 公式识别转 LaTeX
- 印章、图表、页眉页脚、多栏排版、**正确阅读顺序**还原
- 触发词直接写中文：文档解析、版面分析、表格提取、发票、财报、PDF转Markdown

双模式接入：云端 API（`PADDLEOCR_ACCESS_TOKEN`）或本地 CLI（`uv install paddleocr`），frontmatter 用的是最新的 `metadata.openclaw` 规范。

**适用场景**：中文扫描件、发票、财报、学术论文的结构化入库。markitdown 处理不了的东西，多半该来找它。

**推荐指数 ⭐4**。国内文档场景目前没有对手，扣分在 PaddleOCR 依赖链较重、云端需注册 token。

### 4. crossservicesolutions PDF 六件套 —— SaaS 编辑流水线 ⭐3

**[clawhub.ai/crossservicesolutions](https://clawhub.ai/crossservicesolutions/skills/convert-to-pdf)** · 六件合计 14,152

同一发布者的六个 skill，模式完全一致：**上传到 Solutions API → 轮询任务状态 → 返回下载链接**（多文件打包 ZIP）：

| Skill | 下载 |
|-------|------|
| convert-to-pdf | 2,775 |
| add-watermark-to-pdf | 2,528 |
| change-pdf-permissions | 2,374 |
| password-protect-pdf | 2,341 |
| remove-metadata-from-pdf | 2,074 |
| remove-password-from-pdf | 2,060 |

单个都不起眼，但六个加起来 14K——**agent 云服务化的活样本**：把传统 PDF 工具箱拆成六个原子 skill，每个只做一件事，描述写清轮询协议，agent 就能自己串起来。

代价也很直白：`allowed-tools: http, files`，你的 PDF 要**离开本机**。给 PDF 加密码 = 把明文 PDF 先交给第三方——这个安全悖论值得所有用户在下单前想三秒。敏感文档请走本地路线（qpdf、pikepdf 都能在本机做同样的事）。

**推荐指数 ⭐3**。工程模式值得学，隐私模型不放心。

### 5. book-reader —— agent 读整本书 ⭐3.5

**[clawhub.ai/josharsh/skills/book-reader](https://clawhub.ai/josharsh/skills/book-reader)** · 下载 3,255 · 星 5

让 agent 真正"读完一本书"的阅读派代表：

```bash
./book-reader.sh search "Thinking Fast and Slow"   # 搜书
./book-reader.sh download <book-id>                 # 下载
```

- **多书源**：Anna's Archive、Project Gutenberg、本地文件
- **进度追踪**：记住读到哪了（上期记忆 skill 的思路，用在读书上）
- **智能分块**：按可消化的段落喂给上下文
- 工具链：pandoc（EPUB 转文本）、pdftotext、ebooklib + beautifulsoup4

**适用场景**：长文档的分布式消化——让 agent 分章节读完《思考，快与慢》然后给你出一份带引用的读书笔记。

必须点破：**Anna's Archive 是影子图书馆**。这是本系列 46 期最大的法律灰区 skill——技术实现无可挑剔（进度追踪设计得比很多商业阅读 app 认真），但书源本身的版权状态请读者自行判断。

**推荐指数 ⭐3.5**。工程好，书源悬。

---

## 本机活样本：nano-pdf

OpenClaw 官方技能库自带一个 `nano-pdf`，正好做"编辑派·本地路线"的对照组：

```bash
nano-pdf edit deck.pdf 1 "Change the title to 'Q3 Results' and fix the typo in the subtitle"
```

用自然语言改 PDF 单页。SKILL.md 里有两条堪称"诚实工程"的备注：

1. 页码是 0 基还是 1 基取决于版本，**结果差一页就换另一种重试**——不装懂，直接教你兜底
2. **发出去之前永远人工检查一遍输出 PDF**——把最终责任留给人

六件套上传云端 vs nano-pdf 本机手术：编辑派的两个极端，正好构成选型决策树——文档不敏感走云、敏感走本地。

## 荣誉提名

- **[invoice-generator](https://clawhub.ai/tmigone/skills/invoice-generator)**（5,994）：JSON → 专业 PDF 发票，Node + weasyprint，`INVOICE_DIR` 环境变量管理输出目录。metadata 里 `{"clawdbot":{"emoji":"🧾"}}` 又一处 Clawdbot 化石
- **[links-to-pdfs](https://clawhub.ai/chrisling-dev/skills/links-to-pdfs)**（3,480）：`docs-scraper` npm 包，浏览器自动化抓取 Notion/DocSend/网页文档存为本地 PDF，支持登录态保持——投行尽调场景刚需
- **[mermaid](https://clawhub.ai/jarekbird/skills/mermaid)**（3,806）：文本生成流程图/时序图，渲染 PNG/SVG/PDF
- **[chain-of-density](https://clawhub.ai/killerapp/skills/chain-of-density)**（2,970）：用 CoD 技术迭代压缩文本摘要，学术方法落地成 skill 的干净示范
- **[x-kindle / x-to-kindle](https://clawhub.ai/brianlu365ai/skills/x-kindle)**（2,751 + 2,646）：fxtwitter API 抽推文 → 生成 HTML → SMTP 发到 Kindle 邮箱。同一发布者两个孪生版本，自家 fork 双倍计数
- **[feishu-card](https://clawhub.ai/autogame-17/skills/feishu-card)**（5,116）：飞书富交互卡片
- **[bluente-translate](https://clawhub.ai/varsmallrookie/bluente-translate)**（1,595）：PDF/DOCX/PPTX 跨语言翻译且**版式保持**
- **[bookify](https://clawhub.ai/danielefavi/skills/bookify)**（1,470）：Markdown 转styled PDF/EPUB 电子书
- **[json-repair-kit](https://clawhub.ai/wanng-ide/skills/json-repair-kit)**（1,922）：Node eval 修复尾逗号/单引号/无引号键的松散 JSON，自动备份 `.bak`
- **[lock-pdf / unlock-pdf](https://clawhub.ai/rishabhdugar/skills/lock-pdf)**（871 + 951）：AES-256 加解密，走 PDFAPIHub 云端
- **compdf（990+900）/ camscanner（853）**：ComPDFKit、扫描全能王等**商业 PDF 厂商直接入驻** ClawHub
- **docx-2（zda2019，2,930）/ docx（thcjp，2,591）**：fork 群，见下文观察 ③

## 观察六条

**① 列表会骗人，API 不会。** 本类冠军 word-docx（97,947）不在 awesome 列表；列表收录的 seanphan/docx 和 rezhajulio/intomd 在 ClawHub 双双 404。加上上期的 agent-wal，清单与索引的脱钩已成趋势：**awesome list 记录的是"曾经存在"，ClawHub 记录的是"正在被下载"**。找 skill 请直接搜 API。

**② 商业厂商批量进驻。** ComPDFKit、扫描全能王（CamScanner）、Bluente、Solutions API——PDF 是第一个传统软件厂商成建制入驻 ClawHub 的分类。原因不玄：PDF 工具是三十年存量市场，厂商有现成的 API 和付费意愿，把 agent 当新分发渠道零成本。这个分类预演了"agent 应用商店"的商业模式。

**③ thcjp 现象升级为流水线。** 同一账号（thcjp）持有：docx（2,591）、json-repair-kit 中文版（201）、feishu-card 三连变体（619/623/777）、mermaid 免费版（906），加上上期把 elite-longterm-memory 整份 SKILL.md 中文化重发。**翻译型 fork 已从个案变成系统性行为**——专挑热门 skill 汉化重发吃搜索流量。另有 zda2019 的 docx-2（2,930）编号式 fork。fork 群在本类贡献了约 8K 下载的水分。

**④ Clawdbot 化石层第三挖。** word-docx 的 `metadata.clawdbot`（📘 emoji + os 数组）、invoice-generator 的 `metadata.clawdbot`（🧾 + requires/env）——上期在 apple-notes 里挖到的改名地质层，本类又添两处；而 paddleocr-doc-parsing 已用 `metadata.openclaw` 新规范。** Clawdbot → OpenClaw 的改名史，frontmatter 三层分明，不用官宣，读 YAML 就能考古断代。

**⑤ 文件即攻击面，扫描器混进 PDF 分类。** 9 个 skill 安全扫描器（scan-skill、vet-repo、skill-install-guardian、skill-shield、openscan、permission-creep-scanner……）全被归在 PDF & Documents 下——分类逻辑荒谬，安全直觉正确：**文档就是最经典的攻击载荷**，而六件套让你把机密 PDF 上传给第三方加密码，是安全悖论的完美标本。上期埋的"skill 供应链安全"伏笔，本期在分类归档里就看到了症状。

**⑥ 三派分工 = 生态成熟度。** 解析派赢家最大（万物→Markdown 是 LLM 时代刚需入口）；编辑派分化成 98K 的本地手术 vs 14K 的云端流水线两条路线；生成派最碎（发票、合同、书皮各做各的垂直文档）。一句话：**读文档的比写文档的赚，写文档的比改文档的碎**——而"改"正在被本地/云的隐私选择题重新洗牌。

## 实用建议

- **任何文档先 `uvx markitdown`**：零成本、零安装，八成场景到此为止
- **中文扫描件/发票/财报上 paddleocr**：表格和公式是它的主场
- **Word 修订类操作认 word-docx**：tracked changes 不丢是硬指标
- **敏感文档不上云**：六件套、lock-pdf 这类云端 skill 前先过一遍"这文件能给第三方吗"的灵魂拷问；本地替代是 qpdf/pikepdf/nano-pdf
- **给 agent 喂书**：book-reader 的进度追踪设计值得抄，书源合法性自行把关

## 推荐指数排名

| 排名 | Skill | 指数 | 一句话 |
|------|-------|------|--------|
| 1 | word-docx | ⭐4.5 | OOXML 手术刀，98K 下载的隐形冠军 |
| 2 | markdown-converter | ⭐4.5 | 万物→Markdown，uvx 零安装 |
| 3 | paddleocr-doc-parsing | ⭐4 | 中文复杂文档结构化天花板 |
| 4 | book-reader | ⭐3.5 | agent 读书进度追踪，书源悬 |
| 5 | crossservicesolutions 六件套 | ⭐3 | SaaS 模式范本，隐私代价明码标价 |

## 方法论注记

- GitHub raw 链接全死；skill 详情走 `https://clawhub.ai/api/v1/skills/<slug>?owner=<owner>`，下载数走 `/api/v1/search?q=<name>`（注意模糊匹配与 fork 干扰）
- 本期精选 5 的 canonical 链接全部 200 验证
- docx 存在三个版本：列表版（seanphan，ClawHub 404）、冠军版（word-docx，97,947）、fork 版（thcjp/zda2019）——同名不同命，选型时认准 owner
- 评审说明：code-agent 连续第 46 期不可用（agents_list 仅 main，allowAny=false），沿用脚本核验：110 条目数吻合、精选 5 + 荣誉 12 均在分类内、8 条 canonical 链接全 200、下载量 22 个数字逐一对过 API

---

> 下期预告：**personal-development**（index 20）——个人发展类 skill：习惯养成、情绪日记、自我提升的 agent 化，听起来最"软"的分类可能藏着最硬的需求。
