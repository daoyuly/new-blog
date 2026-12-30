// The browser downloads only the public title/tag index. Questions stay on the device.
function articleQuery(question) {
  if (!/文章|博文|博客|写过|写了/.test(question)) return null;
  const latest = /最新|最近|近期/.test(question);
  const terms = question.toLowerCase()
    .replace(/我想看一下|我想看|我想读|我想了解|能不能|能推荐|可以推荐|能否|刘道玉|道玉|他|你|请问|请|给我|帮我|推荐|找找|找|查查|关于|有关|相关|方面|哪些|什么|几篇|一篇|有没有|有没|是否|有|最近|最新|近期|写过|写了|值得读|文章|博客|博文|的|吗|呢|[，。？?！!、：“”「」]/g, ' ')
    .trim().split(/\s+/).filter(Boolean);
  if (!terms.length && !latest) return null;
  return terms;
}

function findArticles(terms, posts) {
  const matches = posts.filter(post => {
    const text = [post.title, ...post.tags.map(tag => tag.name)].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  }).sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 3);
  return {
    topic: 'articles',
    answer: matches.length
      ? '按发布时间从新到旧，我找到了以下文章。'
      : '在公开文章的标题和标签里没找到匹配项。可以换个关键词，比如「写过哪些关于记忆的文章？」',
    sources: matches.map(post => ({ title: post.title, url: '/' + post.path }))
  };
}
if (typeof module !== 'undefined') module.exports = { articleQuery, findArticles };
