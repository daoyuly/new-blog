'use strict';

const form = document.getElementById('chat-form');
const input = form.querySelector('textarea');
const send = form.querySelector('[type=submit]');
const stop = document.getElementById('stop');
const reset = document.getElementById('reset');
const welcome = document.getElementById('welcome');
const pane = document.querySelector('.scroll');
const log = document.getElementById('log');
const statusLine = document.getElementById('status');
const modes = { model: 'AI 生成 · Kimi', profile: '公开资料', smalltalk: '闲聊', fallback: '检索结果', notice: '拉哥提示', weather: '天气预报' };
const quota = document.getElementById('quota');
const limit = document.getElementById('limit');
const unlockToggle = document.getElementById('unlock-toggle');
const unlock = document.getElementById('unlock');
const passphrase = document.getElementById('passphrase');
const unlockStatus = document.getElementById('unlock-status');
const unlockButton = unlock.querySelector('button');
const normalQuotaTitle = quota.title;
const avatar = document.getElementById('lage-avatar');
const examples = welcome.querySelectorAll('button');
const greeting = welcome.querySelector('h2');
const initialGreeting = greeting.textContent;
const updates = typeof BroadcastChannel === 'function' ? new BroadcastChannel('pa-quota') : null;
let remaining;
let testing = false;
let quotaEpoch = 0;
let resetAt = 0;
let refreshTimer;
let active;
let expiry;
let smileTimer;

function updateAvatar() {
  if (!avatar) return;
  const typing = !input.readOnly && document.activeElement === input && input.value.trim();
  avatar.dataset.state = smileTimer ? 'happy' : active ? 'thinking' : typing ? 'typing' : 'idle';
}

function stopSmiling() {
  clearTimeout(smileTimer);
  smileTimer = undefined;
}

function smile() {
  if (!avatar) return;
  stopSmiling();
  smileTimer = setTimeout(() => {
    smileTimer = undefined;
    updateAvatar();
  }, 2000);
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const sparks = new Set();
let sparkFrame;

function sparkle(x, y, count) {
  if (reducedMotion.matches || !form.animate) return;
  for (let i = 0; i < count; i++) {
    if (sparks.size >= 18) {
      const oldest = sparks.values().next().value;
      oldest.effect.target.remove();
      oldest.cancel();
      sparks.delete(oldest);
    }
    const star = document.createElement('span');
    star.className = 'chat-spark';
    star.setAttribute('aria-hidden', 'true');
    const size = i % 2 ? 9 : 14;
    Object.assign(star.style, {
      position: 'absolute', pointerEvents: 'none', zIndex: '3',
      left: (x - size / 2) + 'px', top: (y - size / 2) + 'px',
      width: size + 'px', height: size + 'px',
      background: i % 2 ? '#20b594' : '#f2ac2c',
      clipPath: 'polygon(50% 0,63% 37%,100% 50%,63% 63%,50% 100%,37% 63%,0 50%,37% 37%)'
    });
    form.append(star);
    const dx = (i % 2 ? 1 : -1) * (5 + Math.random() * 17);
    const dy = -20 - Math.random() * 23;
    const animation = star.animate([
      { transform: 'scale(.25)', opacity: .8 },
      { transform: `translate(${dx / 2}px,${dy / 3}px) rotate(20deg)`, opacity: 1, offset: .32 },
      { transform: `translate(${dx}px,${dy}px) rotate(85deg) scale(.15)`, opacity: 0 }
    ], { duration: 520 + Math.random() * 220, easing: 'ease-out' });
    sparks.add(animation);
    animation.onfinish = animation.oncancel = () => {
      star.remove();
      sparks.delete(animation);
    };
  }
}

// Mirror the complete line so edits in the middle preserve the textarea's wrapping.
function sparkleAtCaret() {
  if (!input.value || input.readOnly || document.activeElement !== input) return;
  const mirror = document.createElement('div');
  const style = getComputedStyle(input);
  Object.assign(mirror.style, {
    position: 'absolute', visibility: 'hidden', pointerEvents: 'none',
    width: input.clientWidth + 'px', padding: style.padding, font: style.font,
    lineHeight: style.lineHeight, letterSpacing: style.letterSpacing,
    whiteSpace: style.whiteSpace, overflowWrap: style.overflowWrap,
    wordBreak: style.wordBreak, tabSize: style.tabSize
  });
  const pos = input.selectionStart;
  mirror.textContent = input.value.slice(0, pos);
  const tail = document.createElement('span');
  tail.textContent = input.value.slice(pos) || '\u200b';
  mirror.append(tail);
  form.append(mirror);
  const x = tail.offsetLeft - input.scrollLeft;
  const y = tail.offsetTop - input.scrollTop;
  mirror.remove();
  if (y >= -5 && y < input.clientHeight) sparkle(input.offsetLeft + x, input.offsetTop + y + 4, 2);
}

// IMEs may report both compositionend and a final input in the same frame.
function scheduleSparkle() {
  if (reducedMotion.matches || !form.animate) return;
  cancelAnimationFrame(sparkFrame);
  sparkFrame = requestAnimationFrame(sparkleAtCaret);
}

// Use a site-local random identifier, without collecting browser characteristics.
// The server's independent HttpOnly cookie also works with storage disabled.
function clientHeaders() {
  try {
    const key = 'pa.client';
    let id = localStorage.getItem(key);
    if (!id || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) {
      id = crypto.randomUUID();
      localStorage.setItem(key, id);
    }
    return { 'X-Client-Id': id };
  } catch {
    return {};
  }
}

function exhausted() {
  return remaining === 0 && !testing;
}

function closeUnlock() {
  unlock.hidden = true;
  passphrase.value = '';
  unlockStatus.textContent = '';
  unlockToggle.textContent = '输入口令';
  unlockToggle.setAttribute('aria-expanded', 'false');
  form.hidden = false;
}

function setQuota(left, reset, response, grant, epoch) {
  if (!Number.isInteger(left) || left < 0 || left > 10 ||
      !Number.isSafeInteger(reset) || reset <= 0) return;
  // Older responses can arrive after a newer tab has used another turn.
  if (reset < resetAt || (reset === resetAt && (epoch !== quotaEpoch || left > remaining))) return;
  // Ignore quota requests that were already in flight when a grant changed.
  if (grant !== testing) quotaEpoch++;
  testing = grant;
  remaining = left;
  resetAt = reset;
  quota.classList.toggle('testing', testing);
  quota.textContent = testing ? '测试模式 · 北京时间零点失效' : `今日剩余 ${left} 轮`;
  quota.title = testing ? '本浏览器已解除今日 10 轮限制，全站模型额度仍有效。' : normalQuotaTitle;
  quota.classList.toggle('empty', exhausted());
  limit.hidden = !exhausted();
  if (limit.hidden) closeUnlock();
  greeting.textContent = exhausted() ? '下次可以问我' : initialGreeting;
  controls();
  clearTimeout(refreshTimer);
  const now = Date.parse(response.headers.get('Date')) || Date.now();
  refreshTimer = setTimeout(refreshQuota, Math.max(2000, reset * 1000 - now + 1000));
}

async function refreshQuota() {
  const epoch = quotaEpoch;
  try {
    const response = await fetch('/v1/quota', { headers: clientHeaders(), cache: 'no-store' });
    if (!response.ok) throw new Error();
    const data = await response.json();
    setQuota(data.remaining, data.reset_at, response, data.testing === true, epoch);
  } catch {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(refreshQuota, 30000);
  }
}

function controls() {
  newChat.disabled = openHistory.disabled = !!active || reset.disabled || unlockButton.disabled;
  unlockToggle.disabled = !!active || reset.disabled || unlockButton.disabled;
  send.hidden = !!active;
  send.disabled = !!active || reset.disabled || exhausted() || !input.value.trim();
  for (const button of examples) button.disabled = reset.disabled || exhausted();
  stop.hidden = !active;
  input.readOnly = !!active || reset.disabled || exhausted();
  input.placeholder = exhausted() ? '明天再来聊吧' : welcome.hidden ? '继续提问…' : '输入你想问的问题…';
  statusLine.classList.toggle('busy', !!active);
  updateAvatar();
}

function status(message) {
  statusLine.textContent = message;
  pane.scrollTop = pane.scrollHeight;
}

function clearView(message) {
  closeUnlock();
  clearTimeout(expiry);
  stopSmiling();
  log.replaceChildren();
  welcome.hidden = false;
  input.value = '';
  status(message);
  pane.scrollTop = 0;
  controls();
}

function add(parent, tag, className, text) {
  const item = document.createElement(tag);
  item.className = className;
  item.textContent = text;
  parent.append(item);
  return item;
}

function atBottom() {
  return pane.scrollHeight - pane.clientHeight - pane.scrollTop <= 24;
}

// Keep one text node per answer. Batch bursts from a buffering proxy into
// short frames without waiting for the visual queue to save the final answer.
function startReply(restoring = false) {
  const follow = atBottom();
  const reply = add(log, 'div', restoring ? 'reply restored' : 'reply', '');
  const mode = add(reply, 'div', 'mode', '拉哥正在回答');
  const body = add(reply, 'p', 'answer', '');
  const text = document.createTextNode('');
  body.append(text);
  const sources = add(reply, 'div', 'sources', '');
  reply.setAttribute('aria-busy', 'true');
  reply.classList.add('streaming');
  sources.hidden = true;
  statusLine.textContent = '';
  if (follow && !restoring) pane.scrollTop = pane.scrollHeight;

  let frame;
  let target = '';
  let complete = false;
  function draw() {
    frame = undefined;
    if (!reply.isConnected) return;
    const follow = atBottom();
    const rest = target.slice(text.length);
    // A new question or a hidden tab should never wait behind an animation.
    const immediate = restoring || reducedMotion.matches || document.hidden || reply !== log.lastChild;
    if (immediate || rest.length <= 3) {
      text.appendData(rest);
    } else {
      const chars = Array.from(rest);
      text.appendData(chars.slice(0, Math.max(2, Math.ceil(chars.length / 8))).join(''));
    }
    if (text.length < target.length) {
      frame = requestAnimationFrame(draw);
    } else if (complete) {
      sources.hidden = false;
      reply.classList.remove('streaming');
      reply.removeAttribute('aria-busy');
    }
    if (follow && !restoring && reply === log.lastChild) pane.scrollTop = pane.scrollHeight;
  }

  return {
    mode, sources,
    append(chunk) {
      target += chunk;
      if (!frame) draw();
    },
    finish(answer) {
      complete = true;
      // A repaired answer supersedes every provisional character and source.
      if (!answer.startsWith(target)) text.data = answer;
      target = answer;
      cancelAnimationFrame(frame);
      draw();
    },
    discard() {
      cancelAnimationFrame(frame);
      reply.remove();
    }
  };
}

function showAnswer(data, restoring = false, preview) {
  if (typeof data.answer !== 'string' || !data.answer.trim()) throw new Error();
  const reply = preview || startReply(restoring);
  const label = data.mode === 'profile' && !data.sources?.length
    ? '画像概括'
    : modes[data.mode] || 'AI 生成 · Kimi';
  reply.mode.textContent = label;
  const sources = reply.sources;
  for (const source of Array.isArray(data.sources) ? data.sources : []) {
    try {
      const url = new URL(source.url, 'https://www.daoyuly.cn/');
      if (url.protocol !== 'https:') continue;
      const link = add(sources, 'a', '', source.title + ' ↗');
      link.href = url.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } catch { /* Ignore malformed links. */ }
  }
  reply.finish(data.answer);
}

// SSE frames may split in the middle of a character or a CRLF pair.
async function* events(body) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let pending = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      pending += decoder.decode(value, { stream: !done });
      const frames = pending.split(/\r?\n\r?\n/);
      pending = done ? '' : frames.pop();
      for (const frame of frames) {
        const lines = frame.split(/\r?\n/);
        const type = lines.find(line => line.startsWith('event:'))?.slice(6).trim();
        const raw = lines.filter(line => line.startsWith('data:')).map(line => line.slice(5)).join('\n');
        if (type) yield { type, data: raw ? JSON.parse(raw) : {} };
      }
      if (done) return;
    }
  } finally {
    reader.cancel().catch(() => {});
  }
}

async function ask(message) {
  if (!message || active || reset.disabled || exhausted()) return;
  sparkle(send.offsetLeft + send.offsetWidth / 2, send.offsetTop + 6, 6);
  clearTimeout(expiry);
  stopSmiling();
  const version = clearVersion();
  const run = new AbortController();
  active = run;
  welcome.hidden = true;
  input.value = '';
  controls();
  const question = add(log, 'p', 'question', message);
  let preview;
  status('正在发送…');
  let answered = false;
  const epoch = quotaEpoch;
  try {
    const response = await fetch('/v1/runs', {
      method: 'POST', signal: run.signal,
      headers: { ...clientHeaders(), 'X-Chat-Id': chatId, 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ request_id: crypto.randomUUID(), message })
    });
    if (response.headers.has('X-Quota-Remaining')) {
      setQuota(Number(response.headers.get('X-Quota-Remaining')),
        Number(response.headers.get('X-Quota-Reset')), response,
        response.headers.get('X-Quota-Testing') === '1', epoch);
      updates?.postMessage('refresh');
    } else {
      refreshQuota();
    }
    if (active !== run) return;
    if (response.status === 429 && exhausted()) {
      status('');
      return;
    }
    if (!response.ok) {
      const errors = { 409: '上一轮还在结束，请稍后重试。', 429: '提问过于频繁，请稍后重试。' };
      status(errors[response.status] || '请求未成功，请稍后重试。');
      return;
    }
    for await (const { type, data } of events(response.body)) {
      if (active !== run) return;
      if (run.signal.aborted) throw new Error();
      if (type === 'progress' && !preview) {
        const follow = atBottom();
        statusLine.textContent = data.message;
        if (follow) pane.scrollTop = pane.scrollHeight;
      }
      if (type === 'reset') {
        preview?.discard();
        preview = undefined;
        statusLine.textContent = '正在核对回答…';
      }
      if (type === 'delta' && typeof data.text === 'string' && data.text) {
        preview ??= startReply();
        preview.append(data.text);
      }
      if (type === 'error') {
        status(data.message || '暂时无法回答，请稍后重试。');
        return;
      }
      if (type === 'answer') {
        const latest = clearVersion();
        if (latest !== version) {
          acceptClear(latest);
          return;
        }
        showAnswer(data, false, preview);
        answered = true;
        saveTurn(message, data);
        break;
      }
      if (type === 'done') break;
    }
    if (!answered) throw new Error();
  } catch {
    refreshQuota();
    updates?.postMessage('refresh');
    if (active === run && !answered) status(run.signal.aborted ? '已停止回答。' : '连接中断，请重新发送问题。');
  } finally {
    if (!answered) {
      preview?.discard();
      question.remove();
    }
    if (active === run) {
      active = null;
      if (!answered) input.value = message;
      else smile();
      controls();
      const last = readThread(chatId).at(-1);
      if (!answered && last && last.at + contextAge > Date.now()) expireContext(last.at);
    }
  }
}

unlockToggle.addEventListener('click', () => {
  if (!unlock.hidden) return closeUnlock();
  form.hidden = true;
  unlock.hidden = false;
  unlockToggle.textContent = '取消';
  unlockToggle.setAttribute('aria-expanded', 'true');
  passphrase.focus();
});
unlock.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !unlockButton.disabled) {
    closeUnlock();
    unlockToggle.focus();
  }
});
unlock.addEventListener('submit', async event => {
  event.preventDefault();
  if (unlockButton.disabled || !exhausted() || !passphrase.value.trim()) return;
  const epoch = quotaEpoch;
  passphrase.disabled = unlockButton.disabled = true;
  unlockStatus.textContent = '正在验证…';
  controls();
  try {
    const request = fetch('/v1/quota', {
      method: 'POST', cache: 'no-store', redirect: 'error',
      headers: { ...clientHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ passphrase: passphrase.value.trim() })
    });
    passphrase.value = '';
    const response = await request;
    if (!response.ok) {
      const errors = { 401: '口令不正确，请重试。', 403: '口令不正确，请重试。', 429: '尝试过于频繁，请稍后重试。' };
      unlockStatus.textContent = errors[response.status] || '暂时无法验证，请稍后重试。';
      return;
    }
    const data = await response.json();
    setQuota(data.remaining, data.reset_at, response, data.testing === true, epoch);
    if (exhausted()) throw new Error();
    updates?.postMessage('refresh');
    input.focus();
  } catch {
    unlockStatus.textContent = '暂时无法验证，请稍后重试。';
    refreshQuota();
  } finally {
    passphrase.value = '';
    passphrase.disabled = unlockButton.disabled = false;
    if (!unlock.hidden) passphrase.focus();
    else unlockStatus.textContent = '';
    controls();
  }
});
window.addEventListener('pagehide', closeUnlock);

input.addEventListener('focus', updateAvatar);
input.addEventListener('blur', updateAvatar);
input.addEventListener('compositionend', event => {
  if (event.data) scheduleSparkle();
});
input.addEventListener('input', event => {
  stopSmiling();
  controls();
  if (!event.isComposing && event.inputType?.startsWith('insert')) scheduleSparkle();
});
input.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
    event.preventDefault();
    form.requestSubmit();
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  ask(input.value.trim());
});
for (const button of examples) {
  button.addEventListener('click', () => ask(button.textContent));
}
stop.addEventListener('click', () => active?.abort());
// Display history is local. Only the opaque thread id accompanies a new question.
const newChat = document.getElementById('new-chat');
const openHistory = document.getElementById('open-history');
const historyDialog = document.getElementById('history-dialog');
const historyList = document.getElementById('history-list');
const clearHistory = document.getElementById('clear-history');
const historyNote = document.getElementById('history-note');
const prefix = 'pa.history.v1.';
const lastChat = 'pa.lastChat';
const clearedAt = 'pa.historyClear';
const clearChannel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('pa-history-clear') : null;

function clearVersion() {
  try { return localStorage.getItem(clearedAt); } catch { return null; }
}
let observedClear = clearVersion();

function acceptClear(version) {
  if (observedClear === version) return;
  observedClear = version;
  active?.abort();
  active = null;
  memory.clear();
  restore(crypto.randomUUID());
  if (historyDialog.open) renderHistory();
}
const week = 7 * 86400000;
const contextAge = 30 * 60000;
const validId = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
let chatId = crypto.randomUUID();
let cleanupTimer;
const memory = new Map();

function warning(text) {
  historyNote.textContent = text;
  historyNote.hidden = false;
}

function readThread(id) {
  if (memory.has(id)) return memory.get(id);
  try {
    const value = localStorage.getItem(prefix + id);
    if (!value) return [];
    const turns = JSON.parse(value);
    if (!Array.isArray(turns)) return [];
    return turns.filter(t => Number.isSafeInteger(t?.at) && typeof t.message === 'string' &&
      typeof t.data?.answer === 'string' && t.data.answer.trim());
  } catch {
    warning('无法读取部分本机历史。');
    return [];
  }
}

function writeThread(id, turns) {
  try {
    if (turns.length) localStorage.setItem(prefix + id, JSON.stringify(turns));
    else localStorage.removeItem(prefix + id);
    memory.delete(id);
  } catch {
    memory.set(id, turns);
    warning(turns.length ? '浏览器无法保存记录，新消息仅在当前页面可见。' : '无法删除本机记录，请检查浏览器存储权限。');
  }
}

function threadIds() {
  const ids = new Set(memory.keys());
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(prefix) && validId.test(key.slice(prefix.length))) ids.add(key.slice(prefix.length));
    }
  } catch {
    warning('浏览器未开放本机存储，历史仅在当前页面可见。');
  }
  return ids;
}

function rememberSelection() {
  try {
    sessionStorage.setItem(lastChat, chatId);
    localStorage.setItem(lastChat, chatId);
  } catch { /* A blocked storage area must not prevent a question. */ }
}

function expireContext(at) {
  clearTimeout(expiry);
  const notify = () => status('这段对话已闲置 30 分钟。历史仍可查看，继续提问请补充背景。');
  const delay = at + contextAge - Date.now();
  if (delay <= 0) notify();
  else expiry = setTimeout(notify, delay);
}

function restore(id, keepDraft = false) {
  const draft = keepDraft ? input.value : '';
  chatId = id;
  clearView('');
  input.value = draft;
  const turns = readThread(id);
  if (turns.length) {
    welcome.hidden = true;
    for (const turn of turns) {
      add(log, 'p', 'question restored', turn.message);
      showAnswer(turn.data, true);
    }
    pane.scrollTop = pane.scrollHeight;
    expireContext(turns.at(-1).at);
  }
  controls();
}

function renderHistory() {
  const threads = [...threadIds()].map(id => ({ id, turns: readThread(id) }))
    .filter(row => row.turns.length)
    .sort((a, b) => b.turns.at(-1).at - a.turns.at(-1).at);
  historyList.replaceChildren();
  clearHistory.disabled = !threads.length;
  if (!threads.length) add(historyList, 'p', '', '还没有对话记录');
  for (const { id, turns } of threads) {
    const item = add(historyList, 'button', 'history-item', '');
    item.type = 'button';
    item.setAttribute('aria-current', String(id === chatId));
    add(item, 'span', '', turns[0].message);
    const date = new Date(turns.at(-1).at);
    const time = add(item, 'time', '', date.toLocaleString('zh-CN', {
      month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit'
    }) + ' · ' + turns.length + ' 轮');
    time.dateTime = date.toISOString();
    item.onclick = () => {
      historyDialog.close();
      if (id !== chatId) restore(id);
      rememberSelection();
    };
  }
}

function pruneHistory() {
  clearTimeout(cleanupTimer);
  let next = Infinity;
  const now = Date.now();
  for (const id of threadIds()) {
    const turns = readThread(id);
    const fresh = turns.filter(t => t.at > now - week && t.at <= now);
    for (const t of fresh) next = Math.min(next, t.at + week);
    if (!fresh.length || fresh.length !== turns.length) {
      writeThread(id, fresh);
      if (id === chatId && !active) restore(id, true);
    }
  }
  if (next !== Infinity) cleanupTimer = setTimeout(pruneHistory, Math.max(100, next - now));
  if (historyDialog.open) renderHistory();
}

function saveTurn(message, data) {
  const at = Date.now();
  const turns = readThread(chatId);
  turns.push({ at, message, data: { answer: data.answer, mode: data.mode, sources: data.sources } });
  writeThread(chatId, turns);
  rememberSelection();
  expireContext(at);
  pruneHistory();
}

newChat.onclick = () => {
  restore(crypto.randomUUID());
  rememberSelection();
  input.focus();
};
openHistory.onclick = () => {
  pruneHistory();
  renderHistory();
  historyDialog.showModal();
};

async function deleteHistory(all) {
  if (!confirm(all ? '删除此浏览器中所有对话记录？此操作无法撤销。' : '清空当前对话？此操作无法撤销。')) return;
  historyDialog.close();
  const id = chatId;
  active?.abort();
  active = null;
  reset.disabled = true;
  if (all) {
    // Also invalidate in-flight first replies, which have no storage key yet.
    observedClear = crypto.randomUUID();
    try { localStorage.setItem(clearedAt, observedClear); } catch { /* Use the channel below. */ }
    clearChannel?.postMessage(observedClear);
  }
  for (const key of all ? threadIds() : [id]) writeThread(key, []);
  restore(crypto.randomUUID());
  rememberSelection();
  status('正在清空对话…');
  try {
    const response = await fetch('/v1/session', {
      method: 'DELETE', headers: all ? {} : { 'X-Chat-Id': id }
    });
    if (!response.ok) throw new Error();
    status('');
    refreshQuota();
  } catch {
    status('服务端未确认清空，已切换到新对话。');
  } finally {
    reset.disabled = false;
    controls();
  }
}

reset.onclick = () => deleteHistory(false);
clearHistory.onclick = () => deleteHistory(true);

clearChannel?.addEventListener('message', event => acceptClear(event.data));
window.addEventListener('storage', event => {
  if (event.key === clearedAt) return acceptClear(event.newValue);
  if (event.key !== null && !event.key.startsWith(prefix)) return;
  if (event.key === null || event.key === prefix + chatId) {
    const removed = event.newValue === null;
    if (removed) {
      active?.abort();
      active = null;
      memory.delete(chatId);
    }
    if (!active) restore(removed ? crypto.randomUUID() : chatId, true);
  }
  pruneHistory();
});

pruneHistory();
try {
  const selected = sessionStorage.getItem(lastChat) || localStorage.getItem(lastChat);
  if (selected && validId.test(selected)) {
    restore(selected);
    sessionStorage.setItem(lastChat, selected);
  }
} catch { /* Storage is optional. */ }

updates?.addEventListener('message', refreshQuota);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { pruneHistory(); refreshQuota(); }
});
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    const latest = clearVersion();
    if (latest) acceptClear(latest);
    pruneHistory();
    if (!active) restore(chatId, true);
  }
  refreshQuota();
});
