'use strict';

const { timingSafeEqual } = require('node:crypto');
const { openStore } = require('../server/reading-store');

const DAY = 86400000;
const offset = 8 * 3600000;
const day = time => new Date(time + offset).toISOString().slice(0, 10);
const integer = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;

function snapshot(body) {
  if (!body || typeof body !== 'object') return;
  const { id, seq, path, title, device, seconds, depth, copies, links,
    lcp, cls, errors, sections } = body;
  if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id) ||
      !integer(seq, 1000000) || typeof path !== 'string' || path.length > 1024 ||
      !/^\/\d{4}\/[^/?#\\\s]+\/$/.test(path) ||
      typeof title !== 'string' || title.length > 160 ||
      !['desktop', 'mobile'].includes(device) ||
      !integer(seconds, 86400) || !integer(depth, 100) ||
      ![copies, links, errors].every(n => integer(n, 10000)) ||
      !(lcp === null || integer(lcp, 3600000)) ||
      !(cls === null || (Number.isFinite(cls) && cls >= 0 && cls <= 1000)) ||
      !Array.isArray(sections) || sections.length !== 10 ||
      !sections.every(n => integer(n, seconds + 1)) ||
      Math.abs(sections.reduce((sum, n) => sum + n, 0) - seconds) > 10) return;
  return { id, seq, value: { path, title, device, seconds, depth, copies, links,
    lcp, cls, errors, sections } };
}

function authorized(header, token) {
  const actual = Buffer.from(header || '');
  const expected = Buffer.from('Bearer ' + token);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function createHandler(env, clock = Date.now) {
  let store;
  return async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    const fail = status => res.status(status).end();
    if (!env.READING_TOKEN) return fail(503);
    const now = clock();
    try {
      if (req.method === 'POST') {
        const origin = req.headers.origin;
        if ((origin && origin !== 'https://' + req.headers.host && origin !== 'http://' + req.headers.host) ||
            req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
        if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
        if (Number(req.headers['content-length']) > 4096) return fail(413);
        const view = snapshot(req.body);
        if (!view) return fail(400);
        store ||= openStore(env);
        await store.save(view, now);
        return res.status(204).end();
      }
      if (req.method !== 'GET') return fail(405);
      if (!authorized(req.headers.authorization, env.READING_TOKEN)) return fail(401);
      const days = req.query.days || '7';
      if (!['1', '7', '30'].includes(days)) return fail(400);
      const start = (Math.floor((now + offset) / DAY) - Number(days) + 1) * DAY - offset;
      store ||= openStore(env);
      const rows = await store.list(start, 2001);
      return res.json({
        truncated: rows.length > 2000,
        views: rows.slice(0, 2000).map(({ time, value }) => ({ ...value, date: day(time) }))
      });
    } catch (error) {
      console.error('Reading storage unavailable', error.name);
      return fail(503);
    }
  };
}

module.exports = createHandler(process.env);
module.exports.createHandler = createHandler;
