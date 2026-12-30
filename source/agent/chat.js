'use strict';

const form = document.querySelector('form');
const input = form.querySelector('textarea');
const send = form.querySelector('button');
const reset = document.querySelector('#reset');
const welcome = document.querySelector('#welcome');
const log = document.querySelector('#log');
const pane = document.querySelector('.scroll');
let topic;
let indexPromise;
let revision = 0;

async function answerQuestion(question) {
  const result = DaoyuAssistant.ask(question, topic);
  const terms = articleQuery(question);
  if (result.topic !== 'articles' || !terms) return result;
  try {
    indexPromise ??= fetch('/content.json', { signal: AbortSignal.timeout(5000) })
      .then(response => response.json());
    return findArticles(terms, await indexPromise);
  } catch {
    indexPromise = undefined;
    return { ...result, answer: '暂时无法搜索文章，下面是助理整理的资料。\n' + result.answer };
  }
}

function updateButton() {
  send.disabled = !input.value.trim();
}

async function ask(question) {
  if (!question || input.readOnly) return;
  const current = ++revision;
  input.readOnly = true;
  send.disabled = true;
  welcome.hidden = true;
  reset.hidden = false;
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = '正在查找公开资料…';
  log.append(status);
  pane.scrollTop = pane.scrollHeight;
  let result;
  try {
    result = await answerQuestion(question);
  } catch {
    result = { answer: '助理暂时无法加载，请刷新重试，或直接查看道玉的个人介绍。', sources: [{title: '个人介绍', url: '/about/'}] };
  }
  status.remove();
  if (revision !== current) return;
  input.readOnly = false;
  topic = result.topic;
  const turn = document.createElement('div');
  for (const [name, text] of [['question', question], ['answer', result.answer]]) {
    const p = document.createElement('p');
    p.className = name;
    p.textContent = text;
    turn.append(p);
  }
  const links = document.createElement('div');
  links.className = 'sources';
  for (const source of result.sources) {
    const link = document.createElement('a');
    link.href = new URL(source.url, 'https://www.daoyuly.cn/');
    link.textContent = source.title + ' ↗';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    links.append(link);
  }
  turn.append(links);
  log.append(turn);
  input.value = '';
  updateButton();
  input.placeholder = '继续提问…';
  pane.scrollTop += turn.getBoundingClientRect().top - pane.getBoundingClientRect().top - 16;
}

input.addEventListener('input', updateButton);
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
for (const button of welcome.querySelectorAll('button')) {
  button.addEventListener('click', () => ask(button.textContent));
}
reset.addEventListener('click', () => {
  revision++;
  input.readOnly = false;
  log.replaceChildren();
  topic = undefined;
  reset.hidden = true;
  welcome.hidden = false;
  input.value = '';
  input.placeholder = '输入你想问的问题…';
  updateButton();
  pane.scrollTop = 0;
  input.focus();
});
