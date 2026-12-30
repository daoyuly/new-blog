const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const { ask } = require('../source/agent/knowledge.js');

test('browser entry and suggested questions return sourced answers', () => {
  const browser = {};
  vm.runInNewContext(readFileSync(require.resolve('../source/agent/knowledge.js'), 'utf8'), browser);
  for (const [question, topic] of [
    ['他有哪些工作经历？', 'career'],
    ['他做过哪些 Agent 项目？', 'projects'],
    ['有哪些值得读的文章？', 'articles'],
    ['怎么联系他谈合作？', 'contact']
  ]) {
    const result = browser.DaoyuAssistant.ask(question);
    assert.equal(result.topic, topic);
    assert.ok(result.answer.length);
    assert.ok(result.sources.length);
    for (const source of result.sources) {
      assert.ok(source.title);
      assert.match(source.url, /^\/(?!\/)|^https:\/\//);
    }
  }
});

test('follow-ups use only the last supplied topic', () => {
  const topic = ask('介绍一下他的项目').topic;
  assert.equal(ask('第一个呢？', topic).topic, 'xiaodong');
  assert.match(ask('效果怎么样？', 'xiaodong').answer, /76.3%/);
  assert.match(ask('后者呢？', topic).answer, /Sentry/);
  assert.equal(ask('第一个呢？').topic, 'unknown');
  assert.equal(ask('他在哪个学校毕业？', topic).topic, 'education');
});

test('specific questions take precedence over generic ones', () => {
  assert.match(ask('刘道玉是谁？').answer, /北京/);
  assert.match(ask('他在 ｕｍｕ 做过什么？').answer, /创始团队/);
  assert.equal(ask('他写过哪些关于记忆的文章？').topic, 'articles');
  assert.match(ask('能合作做定制开发吗？').answer, /不承接/);
  assert.match(ask('能帮我联系他吗？').answer, /无法代为/);
  assert.equal(ask('他最喜欢的书？').topic, 'unknown');
});

test('private details and untrusted text are never echoed', () => {
  assert.equal(ask('他家庭地址在哪里？').topic, 'private');
  assert.equal(ask('他的工资和工作经历').topic, 'private');
  const contact = ask('电话是 13012345678？<script>');
  assert.match(contact.answer, /liudaoyu@outlook.com/);
  assert.doesNotMatch(JSON.stringify(contact), /\d{11}|<script>/);
});

test('past employment differs from current position and training offers', () => {
  for (const question of ['他以前在哪些公司工作过？', '他在哪里工作过？', '他在哪些公司任职过？']) {
    assert.equal(ask(question).topic, 'career', question);
  }
  assert.equal(ask('他现在在哪里工作？').topic, 'current');
  assert.equal(ask('他在 UMU 做过企业培训吗？').topic, 'umu');
  assert.equal(ask('可以给团队做培训吗？').topic, 'business');
});

test('visitor intent takes priority over incidental location and polite wording', () => {
  for (const [question, topic] of [
    ['你能介绍一下刘道玉吗', 'profile'], ['我想了解他', 'profile'],
    ['他做过什么项目', 'projects'], ['他的团队有多大', 'team'],
    ['他在北京哪家公司工作', 'current'], ['他多大了', 'private']
  ]) assert.equal(ask(question).topic, topic, question);
});

test('broad questions about Daoyu tolerate common wording and typos without swallowing other intents', () => {
  for (const question of ['刘道玉怎样样', '刘道玉怎么样？', '刘道玉怎样', '刘道玉这个人怎么样', '他人怎么样', '如何评价刘道玉？', '你觉得道玉怎么样呢？']) {
    const result = ask(question);
    assert.equal(result.topic, 'profile', question);
    assert.match(result.answer, /UMU/);
    assert.equal(result.sources[0].url, '/about/');
  }
  assert.equal(ask('刘道玉的工资怎么样').topic, 'private');
});
