'use strict';

const retention = 30 * 86400000;

// A late pagehide or a retried heartbeat must never replace a newer snapshot.
function localStore(directory) {
  const { DatabaseSync } = require('node:sqlite');
  const path = require('node:path');
  require('node:fs').mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(path.join(directory, 'views.sqlite'));
  db.exec(`CREATE TABLE IF NOT EXISTS views (
    id TEXT PRIMARY KEY, seq INTEGER, time INTEGER, value TEXT
  ); CREATE INDEX IF NOT EXISTS views_time ON views(time)`);
  const write = db.prepare(`INSERT INTO views VALUES (?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET seq=excluded.seq, value=excluded.value
    WHERE excluded.seq > views.seq`);
  const remove = db.prepare('DELETE FROM views WHERE time < ?');
  const read = db.prepare('SELECT time, value FROM views WHERE time >= ? ORDER BY time DESC LIMIT ?');
  return {
    save({ id, seq, value }, now) {
      remove.run(now - retention);
      write.run(id, seq, now, JSON.stringify(value));
    },
    list(start, limit) {
      return read.all(start, limit).map(row => ({ time: row.time, value: JSON.parse(row.value) }));
    }
  };
}

// Index by first arrival. Expire the individual records even if traffic stops.
const upsert = `
local old = redis.call('GET', KEYS[2])
local time = tonumber(ARGV[1])
if old then
  local previous = cjson.decode(old)
  if previous.seq >= tonumber(ARGV[2]) then return 0 end
  time = previous.time
end
local ttl = tonumber(ARGV[4])
redis.call('SET', KEYS[2], cjson.encode({time=time,seq=tonumber(ARGV[2]),value=cjson.decode(ARGV[3])}), 'PX', ttl)
redis.call('ZADD', KEYS[1], time, KEYS[2])
redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', tonumber(ARGV[1])-ttl)
redis.call('PEXPIRE', KEYS[1], ttl)
return 1`;

function redisStore(url, token) {
  const index = '{reading}:index';
  async function command(...args) {
    const response = await fetch(url, {
      method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(args), signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error('Redis HTTP error');
    const { result, error } = await response.json();
    if (error) throw new Error('Redis command failed');
    return result;
  }
  return {
    save({ id, seq, value }, now) {
      return command('EVAL', upsert, 2, index, '{reading}:' + id, now, seq, JSON.stringify(value), retention);
    },
    async list(start, limit) {
      const keys = await command('ZREVRANGEBYSCORE', index, '+inf', start, 'LIMIT', 0, limit);
      if (!keys.length) return [];
      const rows = await command('MGET', ...keys);
      return rows.filter(Boolean).map(row => JSON.parse(row));
    }
  };
}

function openStore(env) {
  const { UPSTASH_REDIS_REST_URL: url, UPSTASH_REDIS_REST_TOKEN: token } = env;
  if (url && token) return redisStore(url, token);
  const { KV_REST_API_URL: kvUrl, KV_REST_API_TOKEN: kvToken } = env;
  if (kvUrl && kvToken) return redisStore(kvUrl, kvToken);
  if (env.VERCEL || url || token || kvUrl || kvToken) throw new Error('Missing Redis configuration');
  return localStore(env.READING_DIR || require('node:path').join(__dirname, '..', '.reading'));
}

module.exports = { openStore };
