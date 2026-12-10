'use strict';

// 系列发布器: 读取 source/software-design-philosophy 与 source/agentic-design-patterns
// 下按主题分目录的 *.md（不移动文件），渲染为独立文章页和按主题分组的目录页。
// URL: /:series/:abbrlink.html ，目录页 /:series/
// 不进入首页文章流。旧文章地址和旧专题页重定向到新地址。
// 依赖: hexo-front-matter、moment、hexo-abbrlink（与周报发布器相同）。

const fs = require('fs');
const path = require('path');
const fm = require('hexo-front-matter');
const moment = require('moment');
const crc16 = require('hexo-abbrlink/lib/crc16');

const SERIES = [
  {
    key: 'software-design-philosophy',
    title: '软件设计的哲学',
    source: 'source/software-design-philosophy',
    lead: '代码即设计决策的累加。本专题探讨软件架构、设计哲学与工程实践中的深层思考——从 AI 编程的理论边界到系统设计的本质规律。',
    defaultTag: '软件设计的哲学',
    legacyIndexes: [
      'tags/软件设计的哲学/index.html',
      'tags/软件开发/index.html',
    ],
  },
  {
    key: 'agentic-design-patterns',
    title: 'Agentic Design Patterns',
    source: 'source/agentic-design-patterns',
    lead: 'Agent 设计模式的系统化拆解——从 Prompt Chaining、Routing、Reflection 到 Multi-Agent Collaboration、Memory Management、Tool Use，覆盖 21 种核心模式及其工程落地。',
    defaultTag: 'Agentic Design Patterns',
    legacyIndexes: [
      'tags/Agentic-Design-Patterns/index.html',
      'tags/Agent-设计/index.html',
    ],
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function joinRoot(root, rel) {
  const base = !root || root === '/' ? '' : String(root).replace(/\/$/, '');
  return `${base}/${String(rel).replace(/^\//, '')}`;
}

function toTagObjects(val) {
  if (!val) return [];
  const arr = (Array.isArray(val) ? val : String(val).split(/[,，]/))
    .map(item => String(item).trim())
    .filter(Boolean);
  return arr.map(name => ({ name }));
}

function parseDate(value, fallback) {
  if (moment.isMoment(value)) return value;
  if (value instanceof Date) return moment(value);
  if (value) {
    const parsed = moment(String(value).trim(), [
      'YYYY-MM-DD HH:mm:ss',
      'YYYY-MM-DD H:mm:ss',
      'YYYY-MM-DD',
      'YYYY-M-D',
      'YYYY-MM-D',
      'YYYY-M-DD',
    ], true);
    if (parsed.isValid()) return parsed;
  }
  return moment(fallback);
}

function claimAbbrlink(preferred, used) {
  let abbrlink = String(preferred);
  while (used.has(abbrlink)) {
    abbrlink = String((Number(abbrlink) + 1) % 100000);
  }
  used.add(abbrlink);
  return abbrlink;
}

function groupLabel(name) {
  return String(name).replace(/^\d+-/, '');
}

function readingOrder(filename, date) {
  const chapter = filename.match(/-ch(\d+)/) || filename.match(/^ADP-?(\d+)/);
  if (chapter) return [0, Number(chapter[1])];
  const appendix = filename.match(/^ADP-\s*([A-G])(?:_|\s|-)/);
  if (appendix) return [1, appendix[1].toUpperCase().charCodeAt(0)];
  return [2, date.valueOf()];
}

function walkMarkdown(dir) {
  if (!fs.existsSync(dir)) return [];
  const found = [];
  const visit = current => {
    for (const name of fs.readdirSync(current)) {
      if (name.startsWith('.')) continue;
      const full = path.join(current, name);
      if (fs.statSync(full).isDirectory()) visit(full);
      else if (name.endsWith('.md')) found.push(full);
    }
  };
  visit(dir);
  return found;
}

function loadSeries(series) {
  const root = path.join(hexo.base_dir, series.source);
  const used = new Set();
  return walkMarkdown(root).map(full => {
    const raw = fs.readFileSync(full, 'utf8');
    const parsed = fm.parse(raw);
    const filename = path.basename(full);
    const relative = path.relative(root, full).split(path.sep);
    const group = relative.length > 1 ? relative[0] : '其他';
    const date = parseDate(parsed.date, fs.statSync(full).mtime);
    const title = parsed.title || filename.replace(/\.md$/, '');
    const abbrlink = claimAbbrlink(parsed.abbrlink || (crc16(title) >>> 0), used);
    const tags = toTagObjects(parsed.tags);
    return {
      source: `${series.source}/${relative.join('/')}`,
      filename,
      group,
      title,
      description: parsed.description || '',
      abbrlink,
      slug: abbrlink,
      date,
      order: readingOrder(filename, date),
      tags: tags.length ? tags : [{ name: series.defaultTag }],
      categories: toTagObjects(parsed.categories),
      body: parsed._content || '',
      legacyPath: `${date.format('YYYY')}/${filename.replace(/\.md$/, '')}/index.html`,
    };
  }).sort((a, b) => {
    const group = a.group < b.group ? -1 : a.group > b.group ? 1 : 0;
    if (group) return group;
    if (a.order[0] !== b.order[0]) return a.order[0] - b.order[0];
    if (a.order[1] !== b.order[1]) return a.order[1] - b.order[1];
    return a.filename < b.filename ? -1 : a.filename > b.filename ? 1 : 0;
  });
}

function redirectHtml(target) {
  const href = escapeHtml(target);
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<link rel="canonical" href="${href}">
<meta http-equiv="refresh" content="0; url=${href}">
<title>跳转中</title>
<script>location.replace(${JSON.stringify(target)});</script>
</head>
<body><p><a href="${href}">继续阅读</a></p></body>
</html>`;
}

function buildIndex(series, posts, root) {
  const groups = [];
  const byName = new Map();
  for (const post of posts) {
    if (!byName.has(post.group)) {
      const bucket = { name: post.group, label: groupLabel(post.group), posts: [] };
      byName.set(post.group, bucket);
      groups.push(bucket);
    }
    byName.get(post.group).posts.push(post);
  }

  const nav = groups
    .map(group => `<a class="series-nav-link" href="#${escapeHtml(group.name)}">${escapeHtml(group.label)} <span class="series-nav-count">(${group.posts.length})</span></a>`)
    .join(' · ');

  const sections = groups.map(group => {
    const items = group.posts.map(post => {
      const href = joinRoot(root, `${series.key}/${post.abbrlink}.html`);
      const desc = post.description
        ? `\n      <span class="series-desc">${escapeHtml(post.description)}</span>`
        : '';
      return `    <li class="series-item"><a href="${href}">${escapeHtml(post.title)}</a>${desc}</li>`;
    }).join('\n');
    return `  <section class="series-section" id="${escapeHtml(group.name)}">
    <h2 class="series-group">${escapeHtml(group.label)} <span class="series-group-count">(${group.posts.length} 篇)</span></h2>
    <ul class="series-list">
${items}
    </ul>
  </section>`;
  }).join('\n');

  return `<div class="biz-page series-page series-index">
  <p class="biz-lead">${escapeHtml(series.lead)}</p>
  <p class="series-back"><a href="${joinRoot(root, 'topics/')}">返回专题</a></p>
  <style>
    .series-index .series-nav{margin:1.2em 0 2em;padding:.8em 1em;background:#f6f8fa;border-radius:6px;line-height:2;font-size:14px}
    .series-index .series-nav-link{color:#4a86c5;text-decoration:none;margin-right:.4em}
    .series-index .series-nav-link:hover{text-decoration:underline}
    .series-index .series-nav-count,.series-index .series-group-count{color:#999;font-size:13px;font-weight:400}
    .series-index .series-section{margin-bottom:2.2em}
    .series-index .series-group{font-size:20px;font-weight:600;border-bottom:1px solid #eee;padding-bottom:.3em;margin:0 0 .8em;color:#333}
    .series-index .series-list{list-style:none;padding-left:0}
    .series-index .series-item{padding:.55em 0;border-bottom:1px dashed #f0f0f0;font-size:14px}
    .series-index .series-item:last-child{border-bottom:none}
    .series-index .series-item a{color:#4a86c5;text-decoration:none}
    .series-index .series-item a:hover{text-decoration:underline}
    .series-index .series-desc{display:block;margin-top:.25em;color:#888;font-size:13px;line-height:1.5}
    .series-back{margin:.2em 0 0;font-size:14px}
    .series-back a{color:#4a86c5;text-decoration:none}
    .series-back a:hover{text-decoration:underline}
  </style>
  <nav class="series-nav">${nav}</nav>
${sections}
</div>`;
}

hexo.extend.generator.register('series', function () {
  const root = this.config.root || '/';
  const results = [];

  for (const series of SERIES) {
    const posts = loadSeries(series);
    const indexPath = `${series.key}/index.html`;
    results.push({
      path: indexPath,
      layout: ['page'],
      data: {
        title: series.title,
        path: indexPath,
        comments: false,
        noDate: true,
        content: buildIndex(series, posts, root),
      },
    });

    const indexUrl = joinRoot(root, `${series.key}/`);
    results.push({
      path: `topics/${series.key}/index.html`,
      data: redirectHtml(indexUrl),
    });
    for (const legacyIndex of series.legacyIndexes || []) {
      results.push({
        path: legacyIndex,
        data: redirectHtml(indexUrl),
      });
    }

    for (const post of posts) {
      const articlePath = `${series.key}/${post.abbrlink}.html`;
      const html = hexo.render.renderSync({ text: post.body, engine: 'markdown' });
      const back = `<p class="series-back"><a href="${joinRoot(root, `${series.key}/`)}">返回${escapeHtml(series.title)}</a></p>`;
      results.push({
        path: articlePath,
        layout: ['post'],
        data: {
          title: post.title,
          date: post.date,
          slug: post.slug,
          abbrlink: post.abbrlink,
          description: post.description,
          content: `${back}\n${html}`,
          path: articlePath,
          source: post.source,
          tags: post.tags,
          categories: post.categories,
          comments: false,
          noDate: false,
        },
      });
      results.push({
        path: post.legacyPath,
        data: redirectHtml(joinRoot(root, articlePath)),
      });
    }
  }

  return results;
});
