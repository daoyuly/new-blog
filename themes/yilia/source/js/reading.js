(() => {
  if (navigator.globalPrivacyControl || [navigator.doNotTrack, window.doNotTrack].includes('1') ||
      !window.crypto?.getRandomValues || !window.fetch) return;

  const article = document.querySelector('article .article-entry');
  const { path, title } = document.currentScript.dataset;
  if (!article || !/^\/\d{4}\/[^/?#]+\/$/.test(path)) return;

  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const visit = {
    id: Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(''),
    path, title: title.slice(0, 160), device: innerWidth <= 768 ? 'mobile' : 'desktop',
    depth: 0, copies: 0, links: 0, errors: 0, lcp: null, cls: null
  };
  const failed = new WeakSet();
  function imageError(image) {
    if (image.tagName !== 'IMG' || failed.has(image)) return;
    failed.add(image);
    visit.errors++;
  }
  article.addEventListener('error', e => imageError(e.target), true);
  for (const img of article.querySelectorAll('img[src]')) {
    if (img.complete && !img.naturalWidth && img.getAttribute('src')) imageError(img);
  }
  document.addEventListener('copy', () => {
    if (article.contains(window.getSelection()?.anchorNode)) visit.copies++;
  });
  article.addEventListener('click', e => {
    if (e.target.closest('a[href]')) visit.links++;
  });

  function observe(type, update) {
    if (!window.PerformanceObserver?.supportedEntryTypes?.includes(type)) return false;
    const observer = new PerformanceObserver(list => list.getEntries().forEach(update));
    observer.observe({ type, buffered: true });
    return true;
  }
  observe('largest-contentful-paint', entry => { visit.lcp = Math.round(entry.startTime); });
  // CLS uses the largest burst of unexpected shifts, not a page-lifetime sum.
  let start = 0, last = 0, score = 0;
  if (observe('layout-shift', ({ hadRecentInput, startTime, value }) => {
    if (hadRecentInput) return;
    if (!score || startTime - last >= 1000 || startTime - start >= 5000) {
      score = 0;
      start = startTime;
    }
    last = startTime;
    score += value;
    visit.cls = Math.max(visit.cls, Math.round(score * 10000) / 10000);
  })) visit.cls = 0;

  const dwell = Array(10).fill(0);
  let activeUntil, sampledAt, timer, seq = 0, sent;
  function recordDepth({ top, height }) {
    if (height > 0 && top < innerHeight && top + height > 0) {
      const fraction = Math.min(1, (innerHeight - top) / height);
      visit.depth = Math.max(visit.depth, Math.floor(100 * fraction));
    }
  }
  function sample() {
    const now = performance.now();
    const elapsed = Math.min(2000, activeUntil - sampledAt, now - sampledAt);
    sampledAt = now;
    if (elapsed < 0) return;
    const { top, height } = article.getBoundingClientRect();
    const from = Math.max(0, -top);
    const to = Math.min(height, innerHeight - top);
    if (to <= from) return;
    recordDepth({ top, height });
    // Share time by visible height, including when the whole post fits on screen.
    for (let i = 0; i < dwell.length; i++) {
      const visible = Math.min(to, height * (i + 1) / 10) - Math.max(from, height * i / 10);
      dwell[i] += elapsed * Math.max(0, visible) / (to - from);
    }
  }
  let frame;
  function activity({ type } = {}) {
    if (type === 'scroll' && !frame && !document.hidden && visit.depth < 100) {
      frame = requestAnimationFrame(() => {
        frame = null;
        if (!document.hidden) recordDepth(article.getBoundingClientRect());
      });
    }
    const now = performance.now();
    if (now > activeUntil) sampledAt = now;
    activeUntil = now + 30000;
  }
  for (const type of ['scroll', 'keydown', 'pointerdown', 'touchstart']) {
    document.addEventListener(type, activity, { capture: true, passive: true });
  }

  let failures = 0;
  function send() {
    if (failures >= 3) return;
    // Round cumulative boundaries to keep the ten integer buckets additive.
    let sum = 0;
    const sections = dwell.map(ms => {
      const before = Math.round(sum / 1000);
      sum += ms;
      return Math.round(sum / 1000) - before;
    });
    const snapshot = { ...visit, sections, seconds: Math.round(sum / 1000) };
    const key = JSON.stringify(snapshot);
    if (sent === key) return;
    sent = key;
    fetch('/api/reading', {
      method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'strict-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...snapshot, seq: ++seq })
    }).then(response => {
      if (sent !== key) return;
      if (response.ok) failures = 0;
      else if (response.status === 404 || response.status === 503) failures = 3;
      else failed();
    }).catch(failed);
    function failed() {
      if (sent !== key) return;
      failures++;
      sent = undefined;
    }
  }
  function pause() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
    sample();
    send();
  }
  function resume() {
    if (document.hidden || timer) return;
    sampledAt = performance.now();
    activity();
    sample();
    send();
    let ticks = 0;
    timer = setInterval(() => {
      sample();
      if (++ticks % 15 === 0) send();
    }, 1000);
  }
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
  window.addEventListener('pagehide', pause);
  window.addEventListener('pageshow', resume);
  resume();
})();
