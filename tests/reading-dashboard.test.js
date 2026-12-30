const test = require('node:test');
const assert = require('node:assert/strict');
const { summarize, groupArticles } = require('../source/reading/dashboard');

const views = [0, 25, 90, 100].map((depth, i) => ({
  path: i === 0 ? '/a/' : '/b/', depth, sections: [i, ...Array(9).fill(0)],
  seconds: i * 5, cls: [null, 0, null, null][i], lcp: [3000, 2000, 5000, 800][i],
  errors: i === 0 ? 3 : 0, copies: 1, links: 2,
}));

test('阅读分布按浏览加权，失败图片按受影响的浏览计数', () => {
  const stats = summarize(views);
  assert.deepEqual(stats.chart[0], { time: 1.5, reach: .75 });
  assert.equal(stats.chart[8].reach, .5);
  assert.equal(stats.end, .25);
  assert.equal(stats.seconds, 7.5);
  assert.equal(stats.failed, 1);
  assert.equal(stats.brief, 2);
  assert.equal(stats.links, 8);
});

test('体验分位数排除缺失样本并保留零值', () => {
  assert.deepEqual(summarize(views).cls, { n: 1, value: 0 });
  assert.deepEqual(summarize(views).lcp, { n: 4, value: 3000 });
  assert.equal(summarize([views[0]]).cls.n, 0);
});

test('按文章路径分组并按浏览次数降序排列', () => {
  assert.deepEqual(groupArticles(views), [views.slice(1), views.slice(0, 1)]);
});
