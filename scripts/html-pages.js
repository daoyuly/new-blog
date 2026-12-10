'use strict';

// 独立 HTML 页放在 source/html-pages，由 Hexo 原样复制到 /html-pages/。
// 原先挂在站点根路径的地址重定向到新位置，已发出的邀请链接仍然可用。

const fs = require('fs');
const path = require('path');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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
<body><p><a href="${href}">继续访问</a></p></body>
</html>`;
}

hexo.extend.generator.register('html-pages', function () {
  const root = this.config.root || '/';
  const dir = path.join(this.base_dir, 'source/html-pages');
  if (!fs.existsSync(dir)) return [];
  const base = !root || root === '/' ? '' : String(root).replace(/\/$/, '');
  return fs.readdirSync(dir)
    .filter(name => name.endsWith('.html'))
    .map(name => ({
      path: name,
      data: redirectHtml(`${base}/html-pages/${name}`),
    }));
});
