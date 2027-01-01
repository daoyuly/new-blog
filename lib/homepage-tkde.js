'use strict';

const { loadSeriesPosts } = require('./series-posts');

const TKDE_SERIES = {
  key: 'TKDE',
  source: 'source/TKDE',
  defaultTag: '技术蒸馏',
  groupBy: 'month',
  order: 'date-desc',
};

function withToArray(list) {
  if (list && typeof list.toArray !== 'function') {
    list.toArray = () => list.slice();
  }
  return list;
}

function homepageTkdePosts(baseDir) {
  return loadSeriesPosts(TKDE_SERIES, baseDir)
    .filter(post => post.homepage === true)
    .map(post => ({
      title: post.title,
      date: post.date,
      description: post.description,
      path: `TKDE/${post.abbrlink}.html`,
      tags: withToArray(post.tags),
      categories: withToArray(post.categories),
      sticky: Number(post.sticky) || 0,
    }));
}

module.exports = { homepageTkdePosts };