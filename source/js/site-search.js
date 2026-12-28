(() => {
  const dialog = document.querySelector('#site-search');
  const open = document.querySelector('#site-search-open');
  if (!dialog || !open || !dialog.showModal) return;
  const root = dialog.dataset.root;
  const query = dialog.querySelector('[type=search]');
  const fullText = dialog.querySelector('[type=checkbox]');
  const status = dialog.querySelector('[role=status]');
  const results = dialog.querySelector('.site-search-results');
  const more = dialog.querySelector('.site-search-more');
  const batch = 20;
  // Use the blog's publishing timezone, even when visitors are abroad.
  const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' });
  let posts, bodies, matches, timer;
  let revision = 0;

  async function load(file) {
    const response = await fetch(root + file);
    if (!response.ok) throw new Error(file);
    return response.json();
  }

  function appendResults(count) {
    const start = results.childElementCount;
    for (const post of matches.slice(start, start + count)) {
      const link = document.createElement('a');
      link.href = root + post.path;
      link.textContent = post.title;
      const meta = document.createElement('small');
      meta.textContent = [dateFormat.format(new Date(post.date)), ...post.tags.map(tag => tag.name)].join(' · ');
      link.append(meta);
      results.append(link);
    }
    more.hidden = results.childElementCount >= matches.length;
  }

  async function search(restore) {
    const current = ++revision;
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    const includeBody = fullText.checked;
    dialog.scrollTop = 0;
    results.replaceChildren();
    more.hidden = true;
    if (!terms[0]) {
      status.textContent = includeBody && !bodies ? '首次加载约 16 MB' : '输入关键词开始搜索';
      return;
    }
    status.textContent = '正在查找…';
    try {
      posts ??= load('content.json').then(items => items.map(post => ({
        ...post,
        keywords: [post.title, ...post.tags.map(tag => tag.name)].join(' ').toLowerCase()
      }))).catch(error => { posts = null; throw error; });
      const items = await posts;
      if (current !== revision) return;
      const metadata = items.filter(post => terms.every(term => post.keywords.includes(term)));
      matches = metadata;
      appendResults(batch);
      if (includeBody) {
        status.textContent = '加载正文约 16 MB…';
        bodies ??= load('search-bodies.json').then(data => {
          for (const path of Object.keys(data)) data[path] = data[path].toLowerCase();
          return data;
        }).catch(error => { bodies = null; throw error; });
        const text = await bodies;
        if (current !== revision) return;
        const direct = new Set(metadata);
        matches = metadata.concat(items.filter(post => !direct.has(post) && terms.every(term =>
          post.keywords.includes(term) || text[post.path]?.includes(term))));
      }
      appendResults(Math.max(0, Math.max(batch, restore?.count || 0) - results.childElementCount));
      status.textContent = matches.length ? '找到 ' + matches.length + ' 篇' : '没有匹配的文章';
      if (restore) dialog.scrollTop = restore.scroll;
    } catch {
      if (current === revision) status.textContent = '索引加载失败，请重试或浏览归档';
    }
  }

  open.hidden = false;
  open.addEventListener('click', () => {
    dialog.showModal();
    query.focus();
    query.select();
  });
  dialog.querySelector('[value=close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', event => {
    event.preventDefault();
    clearTimeout(timer);
    search();
  });
  query.addEventListener('input', () => {
    ++revision;
    clearTimeout(timer);
    timer = setTimeout(search, 180);
  });
  fullText.addEventListener('change', () => {
    clearTimeout(timer);
    search();
  });
  more.addEventListener('click', () => {
    const next = results.childElementCount;
    appendResults(batch);
    results.children[next]?.focus();
  });

  // Desktop scrolls #container, while the mobile layout scrolls the window.
  const container = document.querySelector('#container');
  const listing = document.querySelector('.home-search-list-wrap, .archives-wrap');
  window.addEventListener('pagehide', () => {
    if (!listing && !dialog.open && !history.state?.siteList) return;
    const siteList = {
      top: container.scrollTop || window.scrollY,
      search: dialog.open && {
        query: query.value, full: fullText.checked,
        count: results.childElementCount, scroll: dialog.scrollTop
      }
    };
    history.replaceState({ ...history.state, siteList }, '');
  });
  window.addEventListener('pageshow', event => {
    const saved = history.state?.siteList;
    if (event.persisted || !saved || performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return;
    requestAnimationFrame(() => {
      if (container.scrollHeight > container.clientHeight) container.scrollTop = saved.top;
      else window.scrollTo(0, saved.top);
      if (saved.search) {
        query.value = saved.search.query;
        fullText.checked = saved.search.full;
        dialog.showModal();
        search(saved.search);
      }
    });
  });
})();
