'use strict';

function summarize(views) {
  const count = views.length;
  const total = key => views.reduce((sum, view) => sum + view[key], 0);
  function percentile(key) {
    const values = views.map(view => view[key]).filter(Number.isFinite).sort((a, b) => a - b);
    return { n: values.length, value: values[Math.ceil(values.length * .75) - 1] };
  }
  const chart = Array.from({ length: 10 }, (_, i) => ({
    reach: views.filter(view => view.depth >= (i + 1) * 10).length / count,
    time: views.reduce((sum, view) => sum + view.sections[i], 0) / count,
  }));
  return {
    count, chart, seconds: total('seconds') / count, end: chart[9].reach,
    copies: total('copies'), links: total('links'), lcp: percentile('lcp'), cls: percentile('cls'),
    failed: views.filter(view => view.errors > 0).length,
    brief: views.filter(view => view.seconds < 10).length,
  };
}

function groupArticles(views) {
  const groups = new Map();
  for (const view of views) {
    if (!groups.has(view.path)) groups.set(view.path, []);
    groups.get(view.path).push(view);
  }
  return Array.from(groups.values()).sort((a, b) => b.length - a.length);
}

function setup() {
  const el = id => document.getElementById(id);
  const node = (tag, text) => {
    const item = document.createElement(tag);
    item.textContent = text;
    return item;
  };
  const pct = ratio => (ratio * 100).toFixed(1) + '%';
  const duration = seconds => Math.round(seconds) + ' 秒';
  const article = el('article');
  let token = '';
  let data;
  let current;

  function metric(name, value, note) {
    const item = node('div', name);
    item.append(node('b', value), node('small', note));
    return item;
  }
  function bar(fraction, label) {
    const item = node('div', '');
    item.className = 'bar';
    const fill = node('i', '');
    fill.style.width = fraction * 100 + '%';
    item.append(fill, node('span', label));
    return item;
  }

  function render() {
    const device = el('device').value;
    const views = data.views.filter(view => (!device || view.device === device)
      && (!article.value || view.path === article.value));
    el('status').textContent = [
      data.truncated ? '数据量较大，所有筛选和指标仅基于最近 ' + data.views.length + ' 次浏览。' : '',
      !views.length ? '当前范围暂无阅读数据。' : '',
    ].join('');
    el('report').hidden = !views.length;
    if (!views.length) return;
    const stats = summarize(views);
    el('overview').replaceChildren(
      metric('浏览次数', stats.count, '每次打开文章计一次'),
      metric('平均活跃', duration(stats.seconds), '前台活跃时长估算'),
      metric('到达文末', pct(stats.end), '仅表示文末曾可见'),
      metric('复制 / 链接点击', stats.copies + ' / ' + stats.links, '正文内操作总次数'),
    );
    const chart = el('chart');
    chart.replaceChildren(node('b', '正文'), node('b', '到达率'), node('b', '平均停留'));
    const max = Math.max(...stats.chart.map(row => row.time)) || 1;
    stats.chart.forEach(({ reach, time }, i) => {
      chart.append(node('span', i * 10 + '–' + (i + 1) * 10 + '%'),
        bar(reach, pct(reach)), bar(time / max, time.toFixed(1) + 's'));
    });
    const { lcp, cls } = stats;
    el('quality').replaceChildren(
      metric('LCP', lcp.n ? (lcp.value / 1000).toFixed(2) + ' 秒' : '—', lcp.n + ' 次有效样本'),
      metric('CLS', cls.n ? cls.value.toFixed(3) : '—', cls.n + ' 次有效样本'),
      metric('图片加载失败', pct(stats.failed / stats.count), stats.failed + ' 次浏览受影响'),
      metric('活跃不足 10 秒', pct(stats.brief / stats.count), '含正在阅读的页面'),
    );
    el('ranking').hidden = !!article.value;
    const list = el('list');
    list.replaceChildren();
    if (article.value) return;
    for (const group of groupArticles(views)) {
      const { count, seconds, end } = summarize(group);
      const { path, title } = group[0];
      const row = node('tr', '');
      const cell = node('td', '');
      const button = node('button', title || path);
      button.title = path;
      button.onclick = () => {
        article.value = path;
        render();
        article.focus();
      };
      cell.append(button);
      row.append(cell, node('td', count), node('td', duration(seconds)), node('td', pct(end)));
      list.append(row);
    }
  }

  function lock() {
    current?.abort();
    current = null;
    token = '';
    data = null;
    el('token').value = '';
    el('report').hidden = el('controls').hidden = el('lock').hidden = true;
    for (const id of ['article', 'list', 'overview', 'quality', 'chart', 'status']) el(id).replaceChildren();
    el('login').hidden = false;
    el('enter').disabled = false;
  }

  async function load() {
    current?.abort();
    const controller = current = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    data = null;
    el('report').hidden = true;
    el('enter').disabled = true;
    el('status').textContent = '正在读取数据…';
    try {
      const response = await fetch('/api/reading?days=' + el('days').value, {
        headers: { Authorization: 'Bearer ' + token }, cache: 'no-store',
        redirect: 'error', signal: controller.signal,
      });
      if (current !== controller) return;
      if (response.status === 401 || response.status === 403) {
        lock();
        el('status').textContent = '口令无效，请重新输入。';
        el('token').focus();
        return;
      }
      if (!response.ok) throw new Error();
      const result = await response.json();
      if (current !== controller) return;
      const selected = article.value;
      const groups = groupArticles(result.views);
      article.replaceChildren(new Option('全部文章', ''));
      for (const [{ title, path }] of groups) article.add(new Option(title || path, path));
      if (selected) {
        if (!groups.some(([view]) => view.path === selected)) {
          article.add(new Option(selected, selected));
        }
        article.value = selected;
      }
      data = result;
      el('login').hidden = true;
      el('controls').hidden = el('lock').hidden = false;
      render();
    } catch {
      if (current !== controller) return;
      data = null;
      if (el('controls').hidden) token = '';
      el('status').textContent = '读取失败，请检查网络和统计服务配置后重试。';
    } finally {
      clearTimeout(timer);
      if (current === controller) el('enter').disabled = false;
    }
  }

  el('login').onsubmit = event => {
    event.preventDefault();
    token = el('token').value.trim();
    el('token').value = '';
    load();
  };
  article.onchange = el('device').onchange = () => { if (data) render(); };
  el('days').onchange = el('refresh').onclick = load;
  el('lock').onclick = lock;
  window.addEventListener('pagehide', lock);
}

if (typeof document === 'undefined') module.exports = { summarize, groupArticles };
else setup();
