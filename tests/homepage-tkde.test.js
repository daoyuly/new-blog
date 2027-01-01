'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadSeriesPosts } = require('../lib/series-posts');
const pagination = require('hexo-pagination');
const { homepageTkdePosts } = require('../lib/homepage-tkde');
const { mergeHomepagePosts } = require('../lib/homepage-index-posts');

test('loadSeriesPosts reads homepage flag and stable abbrlink', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, '2027-01-01-demo.md'), `---
title: "首页蒸馏样稿"
date: 2027-01-01 11:30:00
homepage: true
description: "摘要"
tags:
  - 技术蒸馏
---
正文
`);
  const posts = loadSeriesPosts({
    key: 'TKDE', source: 'source/TKDE', defaultTag: '技术蒸馏', groupBy: 'month', order: 'date-desc'
  }, root);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].homepage, true);
  assert.equal(posts[0].description, '摘要');
  assert.match(String(posts[0].abbrlink), /^\d+$/);
});

test('homepageTkdePosts keeps only homepage true', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-home-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'new.md'), `---\ntitle: "新稿"\ndate: 2027-01-01 11:30:00\nhomepage: true\ndescription: "新摘要"\n---\n新\n`);
  fs.writeFileSync(path.join(dir, 'old.md'), `---\ntitle: "旧稿"\ndate: 2026-12-22 11:30:00\ndescription: "旧摘要"\n---\n旧\n`);
  const posts = homepageTkdePosts(root);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].title, '新稿');
  assert.match(posts[0].path, /^TKDE\/\d+\.html$/);
});

test('mergeHomepagePosts yields paginated posts with each and homepage TKDE only', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-index-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'new.md'), `---\ntitle: "新稿"\ndate: 2027-01-01 11:30:00\nhomepage: true\ndescription: "新摘要"\n---\n新\n`);
  fs.writeFileSync(path.join(dir, 'old.md'), `---\ntitle: "旧稿"\ndate: 2026-12-22 11:30:00\ndescription: "旧摘要"\n---\n旧\n`);

  const merged = mergeHomepagePosts([], root);
  const titles = [];
  merged.each(post => titles.push(post.title));
  assert.deepEqual(titles, ['新稿']);

  const pages = pagination('', merged, { perPage: 1, layout: ['index', 'archive'], format: 'page/%d/' });
  assert.equal(typeof pages[0].data.posts.each, 'function');
  const pageTitles = [];
  pages[0].data.posts.each(post => pageTitles.push(post.title));
  assert.deepEqual(pageTitles, ['新稿']);
});

test('homepage TKDE posts merge into the feed with official permalinks', () => {
  const { mergeHomepageFeedPosts, preparePosts } = require('../lib/feed-policy');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-feed-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'new.md'), `---\ntitle: "新稿"\ndate: 2027-01-01 11:30:00\nhomepage: true\ndescription: "新摘要"\n---\n新\n`);
  fs.writeFileSync(path.join(dir, 'old.md'), `---\ntitle: "旧稿"\ndate: 2026-12-22 11:30:00\ndescription: "旧摘要"\n---\n旧\n`);

  const sitePost = {
    title: '站点稿',
    source: 'site.md',
    raw: '---\ntitle: Site\n---\n正文',
    date: { valueOf: () => new Date('2026-12-01T00:00:00Z').valueOf(), toDate: () => new Date('2026-12-01T00:00:00Z') },
    updated: { valueOf: () => new Date('2026-12-01T00:00:00Z').valueOf(), toDate: () => new Date('2026-12-01T00:00:00Z') },
    permalink: 'https://www.daoyuly.cn/2026/site/',
    description: '站点摘要',
    content: '正文'
  };
  const tkde = homepageTkdePosts(root)[0];
  const merged = mergeHomepageFeedPosts([sitePost], root, 'https://www.daoyuly.cn');
  const prepared = preparePosts(merged, { content_limit: 200 }, new Date('2027-01-02T00:00:00Z'));

  assert.equal(prepared.length, 2);
  assert.equal(prepared[0].title, '新稿');
  assert.equal(prepared[0].permalink, `https://www.daoyuly.cn/${tkde.path}`);
  assert.equal(prepared[0].feedSummary, '新摘要');
  assert.equal(typeof prepared[0].date.valueOf, 'function');
  assert.equal(typeof prepared[0].date.toDate, 'function');
  assert.equal(prepared[1].title, '站点稿');
  assert.equal(prepared.some(post => post.title === '旧稿'), false);
});

test('feed generator writes homepage TKDE permalinks into the manifest', async () => {
  const Hexo = require('hexo');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'tkde-feed-hexo-'));
  const dir = path.join(root, 'source', 'TKDE');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'new.md'), `---\ntitle: "新稿"\ndate: 2026-12-31 11:30:00\nhomepage: true\ndescription: "新摘要"\n---\n新\n`);
  fs.writeFileSync(path.join(dir, 'old.md'), `---\ntitle: "旧稿"\ndate: 2026-12-22 11:30:00\ndescription: "旧摘要"\n---\n旧\n`);
  const hexo = new Hexo(root);
  hexo.config = {
    ...hexo.config,
    title: '测试站点',
    subtitle: '摘要',
    author: '作者',
    url: 'https://www.daoyuly.cn',
    language: 'zh-CN',
    root: '/',
    feed: { enable: true, type: ['atom', 'rss2'], path: ['atom.xml', 'rss.xml'], limit: 50, content: false, content_limit: 200 }
  };
  hexo.extend.generator.register('atom', () => undefined);
  hexo.extend.generator.register('rss2', () => undefined);
  try {
    await hexo.loadPlugin(path.resolve(__dirname, '../scripts/feed-policy.js'));
    await hexo.extend.filter.exec('before_generate', null, { context: hexo });
    const sitePost = {
      title: '站点稿',
      source: 'site.md',
      raw: '---\ntitle: Site\n---\n正文',
      date: { valueOf: () => new Date('2026-12-01T00:00:00Z').valueOf(), toDate: () => new Date('2026-12-01T00:00:00Z') },
      updated: { valueOf: () => new Date('2026-12-01T00:00:00Z').valueOf(), toDate: () => new Date('2026-12-01T00:00:00Z') },
      permalink: 'https://www.daoyuly.cn/2026/site/',
      description: '站点摘要',
      content: '正文'
    };
    const locals = { posts: { toArray: () => [sitePost] } };
    const output = await hexo.extend.generator.get('atom').call(hexo, locals);
    assert.match(output.data, /https:\/\/www\.daoyuly\.cn\/TKDE\/\d+\.html/);
    assert.doesNotMatch(output.data, /旧稿/);
    await hexo.extend.filter.exec('after_generate', null, { context: hexo });
    const manifest = JSON.parse(fs.readFileSync(path.join(root, '.rss-build/manifest.json')));
    const tkde = homepageTkdePosts(root)[0];
    assert.equal(manifest.entries[0].id, `https://www.daoyuly.cn/${tkde.path}`);
    assert.equal(manifest.entries[0].title, '新稿');
    assert.equal(manifest.entries.some(entry => entry.title === '站点稿'), true);
    assert.equal(manifest.entries.some(entry => entry.title === '旧稿'), false);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});