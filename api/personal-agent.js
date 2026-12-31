'use strict';

const https = require('node:https');
const { createHmac } = require('node:crypto');
const { isIP } = require('node:net');
const { pipeline } = require('node:stream/promises');

const HOST = 'agent.daoyuly.cn';
const ORIGIN = 'https://' + HOST;
const ROUTES = new Map([['GET', 'quota'], ['POST', 'runs'], ['DELETE', 'session']]);
const MAX_BODY = 8192;

function fail(res, status) {
  if (res.destroyed || res.writableEnded) return;
  if (res.headersSent) return res.destroy();
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ message: status >= 500 ? '助理暂时无法连接，请稍后重试。' : '请求无效。' }));
}

async function readBody(req) {
  // Vercel may have already parsed JSON. The raw Node stream is also supported.
  const parsed = req.body;
  if (parsed !== undefined) {
    if (Buffer.isBuffer(parsed)) return parsed;
    return Buffer.from(typeof parsed === 'string' ? parsed : JSON.stringify(parsed));
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > MAX_BODY) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

module.exports = async function relay(req, res) {
  res.setHeader('Cache-Control', 'private, no-store, no-transform');
  const { host, origin, cookie = '' } = req.headers;
  if (host !== HOST || req.headers['sec-fetch-site'] === 'cross-site' ||
      ((origin !== undefined || req.method !== 'GET') && origin !== ORIGIN)) {
    return fail(res, 403);
  }
  // Vercel can expose either the original URL or the function destination.
  const [incoming, query] = req.url.split('?');
  const routed = incoming === '/api/personal-agent.js' || incoming === '/api/personal-agent';
  const target = routed ? (new URLSearchParams(query).get('route') || req.query?.route) : null;
  const unlock = req.method === 'POST' && (incoming === '/v1/quota' || target === 'quota');
  const name = unlock ? 'quota' : ROUTES.get(req.method);
  if (!name) return fail(res, 405);
  const path = '/v1/' + name;
  if (incoming !== path && target !== name) return fail(res, 404);

  const chat = name !== 'quota' ? req.headers['x-chat-id'] : undefined;
  if (chat !== undefined && (typeof chat !== 'string' ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(chat))) return fail(res, 400);

  let body;
  if (req.method === 'POST') {
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return fail(res, 415);
    if (Number(req.headers['content-length']) > MAX_BODY) return fail(res, 413);
    try {
      body = await readBody(req);
      if (!body || body.length > MAX_BODY) return fail(res, 413);
      const data = JSON.parse(body.toString('utf8'));
      if (unlock && (typeof data?.passphrase !== 'string' || Object.keys(data).length !== 1)) {
        return fail(res, 400);
      }
      if (!unlock && data?.passphrase !== undefined) return fail(res, 400);
    } catch {
      return fail(res, 400);
    }
  }

  try {
    const { ip, ca, token } = JSON.parse(process.env.PERSONAL_AGENT_RELAY);
    if (!isIP(ip) || !ca?.includes('BEGIN CERTIFICATE') || !token) return fail(res, 503);
    const headers = { Host: HOST, 'X-Relay-Token': token };
    // Only trust Vercel's own forwarding header. Never relay a caller-supplied bucket.
    const address = req.headers['x-vercel-forwarded-for'];
    if (body && typeof address === 'string' && isIP(address)) {
      const day = Math.floor((Date.now() + 8 * 3600000) / 86400000);
      headers['X-Agent-Rate-Key'] = createHmac('sha256', token)
        .update('agent-rate:' + day + ':' + address).digest('hex');
    }
    const cookies = cookie.split(';').map(s => s.trim()).filter(s => /^pa_(client|session|test)=/.test(s));
    if (cookies.length) headers.Cookie = cookies.join('; ');
    if (chat) headers['X-Chat-Id'] = chat;
    if (origin) headers.Origin = origin;
    if (req.headers['x-client-id']) headers['X-Client-Id'] = req.headers['x-client-id'];
    if (body) {
      headers['Content-Type'] = 'application/json';
      headers['Content-Length'] = body.length;
    }

    // Connect to the fixed ECS address to avoid traversing the public route again.
    const upstream = https.request({
      hostname: ip, port: 443, servername: HOST, ca, rejectUnauthorized: true,
      method: req.method, path, headers, signal: AbortSignal.timeout(52000)
    });
    res.once('close', () => upstream.destroy());
    const reply = await new Promise((resolve, reject) => {
      upstream.once('error', reject);
      upstream.once('response', resolve);
      upstream.end(body);
    });
    if (reply.statusCode >= 300 && reply.statusCode < 400) {
      reply.destroy();
      return fail(res, 502);
    }
    res.statusCode = reply.statusCode;
    for (const key of ['content-type', 'set-cookie', 'x-quota-remaining', 'x-quota-reset', 'x-quota-testing', 'retry-after']) {
      if (reply.headers[key] !== undefined) res.setHeader(key, reply.headers[key]);
    }
    res.flushHeaders?.();
    await pipeline(reply, res);
  } catch {
    fail(res, 502);
  }
};
