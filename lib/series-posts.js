'use strict';

const fs = require('fs');
const path = require('path');
const fm = require('hexo-front-matter');
const moment = require('moment');
const crc16 = require('hexo-abbrlink/lib/crc16');
const { slugize } = require('hexo-util');

function toTagObjects(val) {
  if (!val) return [];
  const arr = (Array.isArray(val) ? val : String(val).split(/[,，]/))
    .map(item => String(item).trim())
    .filter(Boolean);
  return arr.map(name => ({ name }));
}

// 主题的 head 模板会调用 categories.first()，普通数组没有这个方法。
function namedList(items, pathFor) {
  const list = items.map(item => ({ name: item.name, path: pathFor(item.name) }));
  list.first = () => list[0];
  return list;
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

function readingOrder(filename, date) {
  const chapter = filename.match(/-ch(\d+)/) || filename.match(/^ADP-?(\d+)/) || filename.match(/gpu-learning-day-(\d+)/);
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

function loadSeriesPosts(series, baseDir) {
  const root = path.join(baseDir, series.source);
  const used = new Set();
  return walkMarkdown(root).map(full => {
    const raw = fs.readFileSync(full, 'utf8');
    const parsed = fm.parse(raw);
    const filename = path.basename(full);
    const relative = path.relative(root, full).split(path.sep);
    const date = parseDate(parsed.date, fs.statSync(full).mtime);
    const group = relative.length > 1
      ? relative[0]
      : (series.groupBy === 'month' ? date.format('YYYY-MM') : '其他');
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
      homepage: parsed.homepage === true,
      slug: abbrlink,
      date,
      order: readingOrder(filename, date),
      tags: namedList(tags.length ? tags : [{ name: series.defaultTag }], name => `tags/${slugize(name)}/`),
      categories: namedList(toTagObjects(parsed.categories), () => series.key),
      body: parsed._content || '',
      legacyPath: `${date.format('YYYY')}/${filename.replace(/\.md$/, '')}/index.html`,
    };
  }).sort((a, b) => {
    if (series.order === 'date-desc') {
      const byDate = b.date.valueOf() - a.date.valueOf();
      if (byDate) return byDate;
      return a.filename < b.filename ? 1 : a.filename > b.filename ? -1 : 0;
    }
    const group = a.group < b.group ? -1 : a.group > b.group ? 1 : 0;
    if (group) return group;
    if (a.order[0] !== b.order[0]) return a.order[0] - b.order[0];
    if (a.order[1] !== b.order[1]) return a.order[1] - b.order[1];
    return a.filename < b.filename ? -1 : a.filename > b.filename ? 1 : 0;
  });
}

module.exports = {
  walkMarkdown,
  parseDate,
  claimAbbrlink,
  loadSeriesPosts,
};