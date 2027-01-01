/* global hexo */
'use strict';

const pagination = require('hexo-pagination');
const { mergeHomepagePosts } = require('../lib/homepage-index-posts');

hexo.extend.filter.register('before_generate', () => {
  delete hexo.extend.generator.list().index;

  hexo.extend.generator.register('index', function (locals) {
    const config = this.config;
    const basePosts = locals.posts.sort(config.index_generator.order_by).toArray();
    const posts = mergeHomepagePosts(basePosts, hexo.base_dir);

    const paginationDir = config.pagination_dir || 'page';
    const indexPath = config.index_generator.path || '';

    return pagination(indexPath, posts, {
      perPage: config.index_generator.per_page,
      layout: ['index', 'archive'],
      format: `${paginationDir}/%d/`,
      data: {
        __index: true,
      },
    });
  });
});