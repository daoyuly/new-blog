'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const { Readable, Writable } = require('node:stream');
const https = require('node:https');
const relay = require('../api/personal-agent');
const config = require('../vercel.json');

const host = 'agent.daoyuly.cn';
const origin = 'https://' + host;
const body = { request_id: 'test', message: '你好' };

async function run(url, method, headers = {}, parsed) {
  const req = Readable.from([Buffer.from(JSON.stringify(body))]);
  Object.assign(req, { url, method, headers: { host, ...headers }, body: parsed });
  const chunks = [];
  const res = new Writable({ write(chunk, encoding, next) { chunks.push(chunk); next(); } });
  res.headers = {};
  res.setHeader = (name, value) => { res.headers[name.toLowerCase()] = value; };
  await relay(req, res);
  return { status: res.statusCode, headers: res.headers, data: Buffer.concat(chunks).toString() };
}

test('agent routes are scoped to the subdomain and point to isolated resources', () => {
  const routes = config.routes.filter(r => r.has?.some(h => h.type === 'host' && h.value === host));
  assert.deepEqual(routes.map(r => r.dest), [
    '/agent/lage/index.html', '/agent/lage/$1', '/api/personal-agent.js?route=$1'
  ]);
  for (const r of routes.slice(0, 2)) assert.match(r.headers['Cache-Control'], /no-store/);
  assert.match(routes[0].headers['Content-Security-Policy'], /frame-ancestors 'none'/);
});

test('relay rejects other sites, unexpected routes, content types and oversized JSON', async t => {
  t.mock.method(https, 'request', () => assert.fail('untrusted request forwarded'));
  assert.equal((await run('/v1/quota', 'GET', { host: 'www.daoyuly.cn' })).status, 403);
  assert.equal((await run('/v1/quota', 'GET', { 'sec-fetch-site': 'cross-site' })).status, 403);
  assert.equal((await run('/v1/runs', 'POST')).status, 403);
  assert.equal((await run('/v1/session', 'DELETE', { origin: 'https://example.com' })).status, 403);
  assert.equal((await run('/v1/other', 'GET')).status, 404);
  assert.equal((await run('/v1/runs', 'GET')).status, 404);
  assert.equal((await run('/v1/runs', 'POST', { origin })).status, 415);
  const headers = { origin, 'content-type': 'application/json' };
  assert.equal((await run('/v1/runs', 'POST', headers, { message: '字'.repeat(3000) })).status, 413);
  assert.equal((await run('/v1/runs', 'POST', headers, 'bad JSON')).status, 400);
  assert.equal((await run('/v1/quota', 'POST', headers, body)).status, 400);
  assert.equal((await run('/v1/runs', 'POST', headers, { passphrase: 'fixture' })).status, 400);
  assert.equal((await run('/v1/session', 'DELETE', { origin, 'x-chat-id': 'bad' })).status, 400);
  assert.equal(https.request.mock.callCount(), 0);
});

test('relay pins ECS and forwards only client identity, status, multiple cookies, quota and SSE', async t => {
  const cfg = { ip: '192.0.2.10', ca: '-----BEGIN CERTIFICATE-----', token: 'server-only' };
  const prev = process.env.PERSONAL_AGENT_RELAY;
  process.env.PERSONAL_AGENT_RELAY = JSON.stringify(cfg);
  t.after(() => {
    if (prev === undefined) delete process.env.PERSONAL_AGENT_RELAY;
    else process.env.PERSONAL_AGENT_RELAY = prev;
  });
  let sent, options, status = 200;
  const cookies = ['pa_client=x; Secure; HttpOnly', 'pa_session=y; Secure; HttpOnly'];
  t.mock.method(https, 'request', opts => {
    options = opts;
    const upstream = new EventEmitter();
    upstream.destroy = () => {};
    upstream.end = bytes => {
      sent = bytes;
      const response = Readable.from(['event: answer\n', 'data: {}\n\n']);
      response.statusCode = status;
      response.headers = {
        'content-type': 'text/event-stream', 'set-cookie': cookies,
        'x-quota-remaining': '0', 'x-quota-reset': '123456', 'x-quota-testing': '1', 'retry-after': '60',
        'x-relay-token': 'server-only', location: 'https://example.com'
      };
      upstream.emit('response', response);
    };
    return upstream;
  });
  const headers = { origin, cookie: 'blog=private; pa_session=y; pa_client=x', 'x-client-id': 'x',
    'x-relay-token': 'bad', authorization: 'bad', 'content-type': 'application/json' };
  for (const parsed of [undefined, body]) {
    const result = await run('/api/personal-agent.js?route=runs', 'POST', headers, parsed);
    assert.equal(result.status, 200);
    assert.equal(result.data, 'event: answer\ndata: {}\n\n');
    assert.equal(result.headers['x-relay-token'], undefined);
    assert.equal(result.headers.location, undefined);
    assert.deepEqual(result.headers['set-cookie'], cookies);
    assert.equal(result.headers['x-quota-remaining'], '0');
    assert.equal(result.headers['x-quota-reset'], '123456');
    assert.equal(options.hostname, cfg.ip);
    assert.equal(options.servername, host);
    assert.equal(options.ca, cfg.ca);
    assert.equal(options.rejectUnauthorized, true);
    assert.equal(options.path, '/v1/runs');
    assert.deepEqual(options.headers, { Host: host, Origin: origin, Cookie: 'pa_session=y; pa_client=x',
      'X-Relay-Token': cfg.token, 'X-Client-Id': 'x', 'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(JSON.stringify(body)) });
    assert.deepEqual(JSON.parse(sent), body);
  }
  for (const target of ['/v1/quota', '/api/personal-agent.js?route=quota']) {
    const result = await run(target, 'POST', { ...headers, cookie: 'pa_test=grant; blog=other' },
      { passphrase: 'fixture' });
    assert.equal(result.status, 200);
    assert.equal(result.headers['x-quota-testing'], '1');
    assert.equal(options.path, '/v1/quota');
    assert.equal(options.headers.Cookie, 'pa_test=grant');
    assert.equal(options.method, 'POST');
    assert.deepEqual(JSON.parse(sent), { passphrase: 'fixture' });
  }
  const chat = '3612dfb8-cf99-4f2d-8e03-355dce441bf5';
  for (const [url, method] of [['/v1/runs', 'POST'], ['/v1/session', 'DELETE'], ['/v1/quota', 'GET']]) {
    await run(url, method, { ...headers, 'x-chat-id': chat }, body);
    assert.equal(options.headers['X-Chat-Id'], method === 'GET' ? undefined : chat);
  }
  const from = async (ip, id) => {
    await run('/v1/runs', 'POST', { ...headers, 'x-client-id': id,
      'x-forwarded-for': '203.0.113.4', 'x-agent-rate-key': 'forged',
      'x-vercel-forwarded-for': ip }, body);
    assert.equal(options.headers['x-forwarded-for'], undefined);
    assert.equal(options.headers['x-vercel-forwarded-for'], undefined);
    return options.headers['X-Agent-Rate-Key'];
  };
  const key = await from('192.0.2.15', 'x');
  assert.match(key, /^[a-f0-9]{64}$/);
  assert.equal(key, await from('192.0.2.15', 'y'));
  assert.notEqual(key, await from('2001:db8::1', 'x'));
  assert.equal(await from('bad, address', 'x'), undefined);
  status = 429;
  const busy = await run('/v1/quota', 'GET');
  assert.equal(busy.status, 429);
  assert.equal(busy.headers['retry-after'], '60');
  assert.equal(options.path, '/v1/quota');
  status = 302;
  assert.equal((await run('/v1/session', 'DELETE', { origin })).status, 502);
  assert.equal(options.path, '/v1/session');
});

test('relay forwards the first delta while the upstream is still open', { timeout: 3000 }, async t => {
  const prev = process.env.PERSONAL_AGENT_RELAY;
  process.env.PERSONAL_AGENT_RELAY = JSON.stringify({
    ip: '192.0.2.10', ca: '-----BEGIN CERTIFICATE-----', token: 'fixture'
  });
  t.after(() => {
    if (prev === undefined) delete process.env.PERSONAL_AGENT_RELAY;
    else process.env.PERSONAL_AGENT_RELAY = prev;
  });
  const reply = new Readable({ read() {} });
  reply.statusCode = 200;
  reply.headers = { 'content-type': 'text/event-stream' };
  t.mock.method(https, 'request', () => {
    const upstream = new EventEmitter();
    upstream.end = () => upstream.emit('response', reply);
    upstream.destroy = () => reply.destroy();
    return upstream;
  });
  const req = Object.assign(Readable.from([]), { url: '/v1/runs', method: 'POST', body,
    headers: { host, origin, 'content-type': 'application/json' } });
  const chunks = [];
  const res = new Writable({ write(chunk, _, next) { chunks.push(chunk.toString()); next(); } });
  res.setHeader = () => {};
  const pending = relay(req, res);
  const first = 'event: delta\ndata: {"text":"你好，"}\n\n';
  reply.push(first);
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(chunks, [first]);
  reply.push('event: done\ndata: {}\n\n');
  reply.push(null);
  await pending;
  assert.equal(chunks.length, 2);
});
