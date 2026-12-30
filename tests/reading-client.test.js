const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const script = fs.readFileSync(require.resolve('../themes/yilia/source/js/reading.js'), 'utf8');

function page({ navigator = {}, hidden = false, height = 2000, status = 204 } = {}) {
  const events = {}, reports = [], observers = {};
  let now = 0, tick;
  function on(type, callback) { events[type] = callback; }
  const rect = { top: 0, height };
  const article = {
    getBoundingClientRect: () => rect, addEventListener: on,
    querySelectorAll: () => [], contains: node => node === article
  };
  const document = {
    hidden, addEventListener: on, querySelector: () => article,
    currentScript: { dataset: { path: '/2026/%E8%AF%BB/', title: '读' } }
  };
  const context = {
    navigator, document, innerWidth: 390, innerHeight: 400,
    requestAnimationFrame(fn) { fn(); }, performance: { now: () => now }, crypto: require('node:crypto').webcrypto,
    addEventListener: on, getSelection: () => ({ anchorNode: article }),
    setInterval(fn) { tick = fn; return 1; }, clearInterval() { tick = null; },
    PerformanceObserver: class {
      static supportedEntryTypes = ['largest-contentful-paint', 'layout-shift'];
      constructor(callback) { this.callback = callback; }
      observe({ type }) { observers[type] = entries => this.callback({ getEntries: () => entries }); }
    },
    async fetch(url, options) {
      reports.push({ url, ...options, ...JSON.parse(options.body) });
      return { ok: status === 204, status };
    }
  };
  context.window = context;
  vm.runInNewContext(script, context);
  return {
    reports, rect, observers, events,
    hide(value) { document.hidden = value; events.visibilitychange(); },
    wait(seconds) { for (let i = 0; i < seconds; i++) { now += 1000; tick?.(); } }
  };
}

test('opt out before creating a visit and wait for visibility', () => {
  for (const navigator of [{ globalPrivacyControl: true }, { doNotTrack: '1' }]) {
    assert.deepEqual(page({ navigator }).events, {});
  }
  const p = page({ hidden: true });
  p.wait(60);
  assert.equal(p.reports.length, 0);
  p.hide(false);
  const visit = p.reports[0];
  assert.match(visit.id, /^[a-f0-9]{32}$/);
  assert.equal(visit.path, '/2026/%E8%AF%BB/');
  assert.equal(visit.url, '/api/reading');
  assert.equal(visit.credentials, 'omit');
  assert.equal(visit.referrerPolicy, 'strict-origin');
  assert.equal(visit.seconds, 0);
  assert.equal(visit.device, 'mobile');
  assert.notEqual(page().reports[0].id, visit.id);
});

test('snapshots exclude idle, hidden and out-of-article time across page restoration', () => {
  const p = page();
  p.wait(60);
  assert.deepEqual(p.reports.map(r => r.seconds), [0, 15, 30]);
  p.rect.top = -1600;
  p.events.scroll();
  p.wait(6);
  p.hide(true);
  p.events.pagehide();
  p.wait(50);
  p.hide(false);
  p.events.pageshow();
  p.rect.top = -2200;
  p.wait(5);
  p.events.pagehide();
  assert.deepEqual(p.reports.map(r => r.seq), [1, 2, 3, 4]);
  assert.equal(new Set(p.reports.map(r => r.id)).size, 1);
  assert.equal(p.reports[0].depth, 20);
  const final = p.reports.at(-1);
  assert.equal(final.seconds, 36);
  assert.equal(final.depth, 100);
  assert.deepEqual(final.sections, [15, 15, 0, 0, 0, 0, 0, 0, 3, 3]);
});

test('short posts split dwell across visible bands and record interaction and experience counts', () => {
  const p = page({ height: 100 });
  p.wait(10);
  p.events.copy();
  p.events.click({ target: { closest: () => true } });
  const target = { tagName: 'IMG' };
  p.events.error({ target });
  p.events.error({ target });
  p.observers['largest-contentful-paint']([{ startTime: 435.9 }]);
  p.observers['layout-shift']([
    { value: 0.1, startTime: 0 }, { value: 0.2, startTime: 100 },
    { value: 0.7, startTime: 200, hadRecentInput: true }, { value: 0.1, startTime: 2000 }
  ]);
  p.events.pagehide();
  const r = p.reports.at(-1);
  assert.deepEqual(r.sections, Array(10).fill(1));
  assert.deepEqual([r.depth, r.copies, r.links, r.errors, r.lcp, r.cls], [100, 1, 1, 1, 436, 0.3]);
});

test('a brief scroll to the end counts for depth but not dwell', () => {
  const p = page();
  p.rect.top = -1600;
  p.events.scroll({ type: 'scroll' });
  p.rect.top = 0;
  p.wait(2);
  p.events.pagehide();
  assert.equal(p.reports.at(-1).depth, 100);
  assert.deepEqual(p.reports.at(-1).sections, [1, 1, 0, 0, 0, 0, 0, 0, 0, 0]);
});

test('unconfigured or broken endpoints trigger a retry limit', async () => {
  for (const status of [404, 503, 500]) {
    const p = page({ status });
    for (let i = 0; i < 6; i++) {
      await new Promise(resolve => setImmediate(resolve));
      p.events.scroll();
      p.wait(15);
    }
    assert.equal(p.reports.length, status === 500 ? 3 : 1);
  }
});
