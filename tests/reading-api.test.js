'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const express = require('express');
const { createHandler } = require('../api/reading');

const view = {
  path: '/2026/test/', title: '测试', device: 'mobile', id: 'a'.repeat(32), seq: 1,
  depth: 30, seconds: 4, copies: 0, links: 0, lcp: null, cls: null, errors: 0,
  sections: [4, 0, 0, 0, 0, 0, 0, 0, 0, 0]
};

async function setup(t, token) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'reading-test-'));
  let now = Date.parse('2026-04-01T15:59:59Z');
  const env = { READING_DIR: directory, READING_TOKEN: token };
  const app = express();
  app.all('/api/reading', express.json(), createHandler(env, () => now));
  const server = app.listen(0, '127.0.0.1');
  await require('node:events').once(server, 'listening');
  t.after(() => {
    server.close();
    fs.rmSync(directory, { recursive: true });
  });
  const url = 'http://127.0.0.1:' + server.address().port + '/api/reading';
  return {
    post: (body, headers) => fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body)
    }),
    get: (days = 7, key = token) => fetch(url + '?days=' + days, { headers: { Authorization: 'Bearer ' + key } }),
    advance: ms => { now += ms; }
  };
}

test('disabled without credentials', async t => {
  const api = await setup(t);
  assert.equal((await api.post(view)).status, 503);
  assert.equal((await api.get()).status, 503);
});

test('reject cross-site requests, malformed snapshots and unauthenticated reads', async t => {
  const api = await setup(t, 'secret');
  assert.equal((await api.post(view, { Origin: 'https://example.org' })).status, 403);
  for (const bad of [{ depth: 101 }, { path: '/2026/a/?secret' }, { sections: [] }, { seconds: -2 }]) {
    assert.equal((await api.post({ ...view, ...bad })).status, 400);
  }
  assert.equal((await api.get(7, 'nope')).status, 401);
  assert.equal((await api.get(8)).status, 400);
});

test('keep latest snapshot per open, use first China calendar day, strip identifiers', {
  skip: !process.getBuiltinModule?.('node:sqlite')
}, async t => {
  const api = await setup(t, 'secret');
  assert.equal((await api.post(view)).status, 204);
  api.advance(2000);
  const latest = { ...view, seq: 3, depth: 92, cls: 0.1, lcp: 800, extra: 'ignored' };
  for (const row of [latest, latest, view]) assert.equal((await api.post(row)).status, 204);
  assert.deepEqual((await (await api.get(1)).json()).views, []);
  assert.equal((await api.post({ ...view, id: 'b'.repeat(32) })).status, 204);
  const response = await api.get();
  assert.match(response.headers.get('cache-control'), /no-store/);
  const { id, seq, extra, ...expected } = latest;
  const { views, truncated } = await response.json();
  assert.equal(truncated, false);
  assert.equal(views.length, 2);
  assert.deepEqual(views[1], { ...expected, date: '2026-04-01' });
  api.advance(30 * 86400000);
  assert.deepEqual((await (await api.get(30)).json()).views, []);
});

test('use complete Upstash or Vercel KV pairs without mixing credentials', async t => {
  const { openStore } = require('../server/reading-store');
  const kv = { KV_REST_API_URL: 'https://kv.example', KV_REST_API_TOKEN: 'kv' };
  const explicit = { UPSTASH_REDIS_REST_URL: 'https://redis.example', UPSTASH_REDIS_REST_TOKEN: 'redis' };
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push([url, options.headers.Authorization]);
    return { ok: true, json: async () => ({ result: [] }) };
  });
  await openStore({ VERCEL: '1', ...kv }).list(0, 10);
  await openStore({ ...kv, ...explicit }).list(0, 10);
  assert.deepEqual(calls, [['https://kv.example', 'Bearer kv'], ['https://redis.example', 'Bearer redis']]);
  assert.throws(() => openStore({
    UPSTASH_REDIS_REST_URL: explicit.UPSTASH_REDIS_REST_URL, KV_REST_API_TOKEN: kv.KV_REST_API_TOKEN
  }), /Missing Redis configuration/);
});
