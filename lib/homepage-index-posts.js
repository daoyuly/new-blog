'use strict';

const { homepageTkdePosts } = require('./homepage-tkde');

function withListMethods(list) {
  if (!list) return list;
  if (typeof list.toArray !== 'function') {
    list.toArray = () => list.slice();
  }
  if (typeof list.first !== 'function') {
    list.first = () => list[0];
  }
  return list;
}

function adaptTkdeForIndex(post) {
  return {
    ...post,
    tags: withListMethods(post.tags),
    categories: withListMethods(post.categories),
  };
}

// hexo-pagination calls .slice; index-search-ul.ejs calls page.posts.each on the slice.
function indexPostsCollection(posts) {
  const list = Array.isArray(posts) ? posts : [...posts];
  const coll = {
    get length() {
      return list.length;
    },
    each(fn) {
      for (let i = 0; i < list.length; i++) fn(list[i], i);
      return coll;
    },
    forEach(fn) {
      return coll.each(fn);
    },
    toArray() {
      return list.slice();
    },
    first() {
      return list[0];
    },
    slice(start, end) {
      return indexPostsCollection(list.slice(start, end));
    },
  };
  return coll;
}

function mergeHomepagePosts(basePosts, baseDir) {
  const tkdePosts = homepageTkdePosts(baseDir).map(adaptTkdeForIndex);
  const merged = [...basePosts, ...tkdePosts];
  merged.sort((a, b) => {
    const stickyDiff = (b.sticky || 0) - (a.sticky || 0);
    if (stickyDiff) return stickyDiff;
    return b.date.valueOf() - a.date.valueOf();
  });
  return indexPostsCollection(merged);
}

module.exports = {
  indexPostsCollection,
  mergeHomepagePosts,
};