'use strict';

const { stripHTML, unescapeHTML } = require('hexo-util');

// Keep the existing lightweight title/tag index. Fetch this file only on explicit opt-in.
hexo.extend.generator.register('search-bodies', ({ posts }) => {
  const bodies = Object.create(null);
  posts.forEach(post => {
    if (!post.published || post.noindex || post.password) return;
    bodies[post.path] = unescapeHTML(stripHTML(post.content)).replace(/\s+/g, ' ').trim();
  });
  return { path: 'search-bodies.json', data: JSON.stringify(bodies) };
});
