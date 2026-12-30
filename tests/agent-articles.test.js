const test = require('node:test');
const assert = require('node:assert/strict');
const { articleQuery, findArticles } = require('../source/agent/articles');

test('一般推荐保留精选，特定主题从标题和标签检索', () => {
  assert.equal(articleQuery('有哪些值得读的文章？'), null);
  assert.equal(articleQuery('他做过哪些 Agent 项目？'), null);
  assert.deepEqual(articleQuery('最近写了什么？'), []);
  const terms = articleQuery('他写过哪些关于 Agent 记忆的文章？');
  assert.deepEqual(terms, ['agent', '记忆']);
  const posts = ['2020', '2023', '2022', '2021'].map(date => ({
    title: '记忆系统', path: date + '/', date, tags: [{name:'AI Agent'}]
  }));
  posts.push({title:'其他', path:'other/', date:'2025', tags:[]});
  assert.deepEqual(findArticles(terms, posts).sources.map(s => s.url), ['/2023/', '/2022/', '/2021/']);
  assert.equal(findArticles(['无匹配'], posts).sources.length, 0);
});

test('口语化请求过滤检索主题之外的词', () => {
  assert.equal(articleQuery('能推荐几篇他的文章吗'), null);
  assert.deepEqual(articleQuery('我想看一下关于 Agent 的文章'), ['agent']);
});
