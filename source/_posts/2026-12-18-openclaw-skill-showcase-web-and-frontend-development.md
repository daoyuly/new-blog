---
title: OpenClaw Skill 每日推荐 - Web 与前端开发
date: 2026-12-18 11:30:00
tags:
  - openclaw
  - skill
  - web-and-frontend-development
categories:
  - 技术推荐
---

# OpenClaw Skill 每日推荐 - Web 与前端开发

> 第 56 期 · 第三轮 Day 30 · 系列最大分类压轴登场。925 个 skills，是第 2 名（ai-and-llms，184 个）的 5 倍，一个顶五个分类的总和。这是 agent 领域最拥挤的战场——但挤进来的多数根本不写前端：查股票的、搜网页的、管智能家居的、发邮件的、炒币的，全在这里排队。真前端约 50 个，合计下载 13.7 万——榜一一个金融 skill 就顶它们全体的 44%。

## 今日分类速览

**分类**: web-and-frontend-development（Web 与前端开发） · **总量**: 925 skills（系列已覆盖分类中第 1 大；整个仓库当前最大的 coding-agents-and-ides 1200 个留待第四轮）

**本次全量抽查 923 个**（另 2 个路径异常），810 个有数据，**112 个 404**——讣告数系列新高。先给结论：

- **总下载 2,352,647**，全系列首个破 200 万的分类（上期 transportation 114K，这里一个分类是它的 20 倍）
- **Top10 集中度仅 12.3%**，系列最低——巨无霸市场，极度分散，没有垄断者
- **中位下载 2,141**，404 率 12.1%（112/923），双双刷新系列纪录
- **榜一第四次是金融**：[stock-analysis](https://clawhub.ai/udiedrichsen/stock-analysis)（60,173 下载 · 262 星）是 Yahoo Finance 股票/加密分析工具——分析 K 线的坐在「前端开发」分类的头把交椅上，是真前端冠军 awwwards-design（4,987）的 **12 倍**

子阵营格局（关键词粗口径，允许少量交叉）：

| 阵营 | Skills 数 | 合计下载 | 备注 |
|---|---|---|---|
| 🔍 搜索引擎类 | 148 | 453,550 | web search 借「web」之名渗流，最大杂音军团 |
| 🪙 加密 / Web3 | 143 | 440,631 | Solana/Monad/Base dapp 全家 |
| 🚀 部署 / 托管 / 域名 | 139 | 341,162 | 建站闭环的最后一环，勉强算沾边 |
| 🤖 浏览器自动化 | 35 | 191,134 | 其中 Playwright 家族 9 个合计 **108,556** |
| 🕷️ 抓取 / 爬虫 | 33 | 149,235 | firecrawler/apify 阵营 |
| 📧 邮件 / Gmail | 45 | 113,428 | 「web」的另一种理解 |
| 🎨 真前端核心（手工核对） | 48 | 137,078 | 单兵均值 2,856，是全分类中位数的 1.3 倍 |

**「web」是全系列最成功也最失控的分类品牌**：搜索、抓取、浏览器、邮件、部署——凡是沾 web 三个字母的都想挤进来。真前端约 5% 的人口拿走 5.8% 的下载，存在感不亏但也不赚。

## 讣告专栏：文档搬运型 skill 的集体葬礼

本期最重要的发现不在榜单上，在坟场里。**112 个 404**，系列迄今最大规模的下架潮，而且死得整整齐齐：

- **kjaylee 全家桶 12 连灭**：anti-slop-design、kj-ui-ux-pro-max、kj-web-design-guidelines、kj-web-deploy-github、web-design-pro、web-bundling、react-perf、playwright-testing、stripe-payments、game-dev-rust-godot、kj-evoweb-ai、kj-parallel-agents——从设计规范到部署测试的「前端全流程 12 件套」，一夜清零
- **leonaaardob lb-* 五连灭**：lb-tailwindcss-skill、lb-motion-skill、lb-vercel-skill、lb-zod-skill、lb-better-auth-skill——把 Tailwind/Motion/Vercel/Zod 官方文档搬进 SKILL.md 的「文档搬运全家桶」，全军覆没
- **martinforsulu neo-* 三连灭**（TS 工具）、typescript-lsp、vibe-ship、artifacts-builder 各自阵亡

死亡规律比死亡名单更有价值：**死掉的都是「把文档塞给模型」型，活下来的都有「模型不知道的东西」**。框架文档，模型的预训练里本来就有，而且更新——你把 Tailwind v4 文档复制进 skill，不如模型自己刷到的 changelog。上一轮任何试图用文档量取胜的作者，这一轮都在坟场里。这直接回答了上期观察点①：前端的虹吸不是来自某个超级 skill，是来自模型能力本身。

## 精选 Skill 详解

### 1. playwright-mcp —— 给 agent 一双眼睛和一双手 🎭

**评分: ★★★★★ (5/5)** · 下载 47,823 · installs 1,607 · 161 星 · 全榜第 2

整个分类实用价值的天花板，也是「Web 与前端开发」名正言顺的冠军——agent 测前端的标配。[Playwright MCP](https://github.com/microsoft/playwright-mcp) 是微软官方项目，这个 skill 把它接进 OpenClaw：

```bash
# 安装
npm install -g @playwright/mcp
# 首次装浏览器
npx playwright install chromium
# 启动 MCP server，Chrome/Firefox/WebKit 全控
npx @playwright/mcp
```

之后 agent 能导航网页、点击、填表、截图、抓数据——你的前端写完，让 agent 自己打开来点一遍做回归测试。161 星、4.8 万下载、Playwright 家族 9 个 skill 合计 10.9 万——**测试自动化是这个分类里最成建制的前端军团**。模型自带代码能力后，写代码不需要 skill；但「打开浏览器看效果」必须依赖工具，这就是它虹吸不动的原因。

### 2. here-now —— 一句话，网站上线 🌍

**评分: ★★★★★ (5/5)** · 下载 8,019 · 53 个版本 · 2026-12-01 更新（本分类最活跃维护）

agent 建站闭环的最后一环。[here.now](https://clawhub.ai/adamludwin/here-now) 把「发布」压到秒级：HTML、文档、图片、PDF、视频扔给它，吐回一个 `{slug}.here.now` 的公网 URL，支持自定义域名、密码保护、团队 workspace（`{label}.{workspace}.here.now`）。触发词覆盖「publish this / host this / make a website / share this on the web」全套自然语言——你不打命令，说人话就行。

真前端的终点不是 `npm run dev`，是 URL。写网页的 skill 死了一茬又一茬，发网页的 this.skill 53 个版本迭代到今天：**离模型能力越远的环节越长寿**，这是全期系列反复验证的规律。

### 3. next-best-practices —— Next.js 的 RSC 边界守门员 ⚛️

**评分: ★★★★☆ (4.5/5)** · 下载 3,922 · installs 107

Next.js 是前端框架 skill 的存活冠军，tuanvidev 三件套合计 **7,685**：[next-best-practices](https://clawhub.ai/tuanvidev/next-best-practices)（3,922）+ [next-cache-components](https://clawhub.ai/tuanvidev/next-cache-components)（1,901，Next.js 16 Cache Components / `use cache` / PPR）+ [next-upgrade](https://clawhub.ai/tuanvidev/next-upgrade)（1,862，官方 codemod 迁移）。

它活下来的方式值得每个 skill 作者抄作业——不搬文档，只装模型会犯的错：

- **RSC 边界检测**：async client component（非法）、非序列化 props 跨 Server/Client 边界、Server Action 异常吞没
- **版本细节**：v16 里 `middleware.ts` 改名 `proxy.ts`——这种 breaking change 模型的预训练大概率还没吃到
- 文件约定、并行/拦截路由、image/font 优化规则按 review checklist 组织，写完代码让 agent 过一遍

框架每半年大改一次的今天，「守边界」比「教语法」有生命力得多。

### 4. tg-miniapp —— 模型不可能自己知道的坑手册 📱

**评分: ★★★★ (4/5)** · 下载 3,925 · installs 108

Telegram Mini App 是个 3,900+ 下载的小众方向，但 [tg-miniapp](https://clawhub.ai/zenith2828/tg-miniapp) 是「活下来的 skill 该长什么样」的最佳标本——通篇是 **battle-tested 的平台坑**：

```tsx
// Telegram 容器带 transform，position:fixed 全部失效 → createPortal 挂到 body
import { createPortal } from 'react-dom';

// 安全区是异步且上下文相关的，用 reactive hook
const safeArea = useSafeAreaInset();
<div style={{ paddingTop: safeArea.top }}>Header</div>
```

safe area 陷阱、fullscreen 模式、BackButton 处理、inline mode 分享、React gotchas——这些坑不在任何官方教程里，只散落在踩坑者的墓志铭里。模型对 Telegram WebApp API 的了解远弱于对 React 的了解，**越冷门平台的坑越值钱**。

### 5. awwwards-design —— 治 AI 千篇一律审美的一味药 🎨

**评分: ★★★☆ (3.5/5)** · 下载 4,987 · 8 星（抽查期间该 skill 在 ClawHub API 上出现状态波动，统计有数据、详情接口 404，疑似作者重新发布中，装前先确认）

真前端榜一。[awwwards-design](https://clawhub.ai/mhaytman87/awwwards-design) 的目标是「award-winning, memorable websites」——高级动画、创意交互、有辨识度的视觉，直击 agent 生成页面的最大痛点：**全世界的 AI 前端长得都一样**（居中 hero + 三列卡片 + 渐变背景 + Inter 字体）。

它代表真前端的另一条活路：不比文档量，比**审美差异化**——当模型的代码能力把 80 分网页变成标配，往 95 分走的品味成了稀缺资源。3.5 星扣在两点：单版本无维护痕迹，以及本周的 API 状态波动。

**长尾还有一排好苗子**：[ui-ux-dev](https://clawhub.ai/wing8169/ui-ux-dev)（3,930，自然语言 → 实时服务的 HTML/CSS/JS 原型，改到满意为止）、[anima-design-agent](https://clawhub.ai/dannyshmueli/anima-design-agent)（2,793，prompt/Figma/网址三种输入 → 全栈 app，Anima 商业引擎）、[app-builder](https://clawhub.ai/stopachka/app-builder)（5,082，Instant + Next.js + Vercel 一条龙）、[dynamic-ui](https://clawhub.ai/theashbhat/dynamic-ui)（3,609，HTML 模板 + wkhtmltoimage 把表格图表渲染成图片）、[dash-cog](https://clawhub.ai/nitishgargiitd/dash-cog)（6,585，CellCog 仪表盘生成）、[shadcn-theme-default](https://clawhub.ai/guifav/shadcn-theme-default)（1,855，强制 shadcn/ui Neutral 主题 OKLCH 变量，杜绝硬编码色值）、[sveltekit-webapp](https://clawhub.ai/leo3linbeck/sveltekit-webapp)（2,875，PRD 审批制 SvelteKit PWA 脚手架）、[agent-analytics](https://clawhub.ai/dannyshmueli/agent-analytics)（8,968，61 个版本，consent-based 产品埋点）。

## 上期三问，今日对答案

1. **前端 skill 会被通用代码 skill（feature-forge 类）虹吸吗？** 会，但虹吸者是模型本身。证据链：kjaylee 12 件套 + lb-* 5 件套共 17 个「文档/规范搬运」skill 全部 404；而接入外部专业引擎的（anima、CellCog、Instant）和装平台坑的（tg-miniapp）全活着。skill 的护城河 = 模型不知道的 + 模型够不着的。
2. **具体框架 skill vs 通用 HTML/CSS 谁活得更好？** 框架派赢。Next.js 三件套 7,685、antd 3,412、SvelteKit 2,875、shadcn 主题 1,855——版本快速迭代的框架自带「模型预训练滞后」红利；而「通用 HTML/CSS」只有借实时预览（ui-ux-dev）或审美差异（awwwards）才能立住。
3. **transportation 乱入的 feature-forge 算剧透吗？** 基本算。本分类同类 skill 遍地（app-builder、ui-ux-dev、dynamic-ui），但没有一个形成垄断——web 是「想法→上线」全链路竞争，写、测、发、量四环各有专业选手，feature-forge 式一把梭在此地水土不服。

## 应用场景总结

| 场景 | 推荐组合 | 说明 |
|---|---|---|
| 写 Next.js | next-best-practices + next-cache-components | RSC 边界和 v16 改名守门员 |
| 组件体系 | shadcn-theme-default / ant-design-skill | 主题 token 约束，杜绝硬编码色值 |
| 嫌页面 AI 味重 | awwwards-design | 往获奖级审美走 |
| 回归测试 | playwright-mcp | agent 自己打开页面点一遍 |
| 秒级发布 | here-now | 说「publish this」就有公网 URL |
| 全栈一条龙 | app-builder（Instant） / anima-design-agent | 带数据库和登录的完整 app |
| 看数据 | agent-analytics / dash-cog / dynamic-ui | 埋点、仪表盘、图表图片化 |
| 冷门平台 | tg-miniapp | 坑值钱程度与平台冷门度成正比 |

**选型口诀**：写 Next 装守门员，RSC 越界查 cache-components，测页面给 agent 装 playwright-mcp，秒发网站喊 here-now，TG 小程序先读坑手册，AI 味太重来一剂 awwwards。

## 推荐指数排名

| Skill | 下载 | 推荐指数 | 一句话 |
|---|---|---|---|
| playwright-mcp | 47,823 | ★★★★★ | agent 的眼睛和手，前端测试标配 |
| here-now | 8,019 | ★★★★★ | 53 版本迭代到本月的发布闭环 |
| next-best-practices | 3,922 | ★★★★☆ | 模型会犯的错比文档值钱 |
| tg-miniapp | 3,925 | ★★★★ | 平台坑手册，冷门即护城河 |
| awwwards-design | 4,987 | ★★★☆ | 治 AI 千篇一律审美，状态波动扣分 |

## 数据附注

统计口径：ClawHub API（`clawhub.ai/api/v1/skills/<slug>?owner=<owner>`）的 `stats.downloads` 为主指标，抽查时点 2026-12-18。本次全量抽查 923 个（Python 并发抓取）：810 个返回数据、112 个 HTTP 404、1 个元数据损坏。另有 2 个条目 GitHub 路径异常（claw-stack、clawdbot-zoho-email）未计入。响应结构 `skill.stats.*` 与往期一致。GitHub raw 链接仍全 404，链接统一用 ClawHub 格式。子阵营数字为关键词粗口径（允许交叉），真前端核心 48 个为手工核对口径。杂音率约 75%（非前端功能 skill 按下载口径）——系列最失控的分类，但把 web 搜索/抓取/自动化拆出去看，它们在各自的赛道里都是合格选手。

下期预告：**ai-and-llms**（index 0，第 57 期）——第三轮收官站，回到系列的起点，届时将发布三轮全分类总结报告。观察点：①184 个 skill 的 AI 大本营，杂音会不会反而最少；②模型厂商自家工具（GLM/Claude/GPT 相关）占几成；③三轮 57 期总计 8,000+ skill 的抽查里，死掉的、活着的、戴冠的，终极规律是什么。
