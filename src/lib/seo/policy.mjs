const restrictedPaths = ['/api', '/admin', '/auth', '/dashboard', '/private'];
const searchAndRetrievalAgents = [
  'Googlebot', 'Bingbot', 'OAI-SearchBot', 'PerplexityBot', 'Applebot',
  'ChatGPT-User', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User',
];
const trainingAgents = ['GPTBot', 'Applebot-Extended', 'Google-Extended', 'ClaudeBot', 'CCBot'];

export const corePublicPaths = ['/', '/about', '/contact'];

/** @param {boolean} indexable @param {string} sitemap */
export function robotsPolicy(indexable, sitemap) {
  return {
    rules: [
      { userAgent: ['*', ...searchAndRetrievalAgents], allow: '/', disallow: restrictedPaths },
      { userAgent: trainingAgents, disallow: '/' },
    ],
    ...(indexable && { sitemap }),
  };
}

/**
 * @param {boolean} indexable
 * @param {{slug: string, category: string, publishedAt: string | null, updatedAt: string | null}[]} published
 * @param {readonly string[]} [services]
 * @returns {{path: string, lastModified?: string}[]}
 */
export function sitemapPaths(indexable, published, services = []) {
  if (!indexable) return [];
  const articles = published.filter(article => article.publishedAt);
  const categories = [...new Set(articles.map(article => article.category))];
  return [
    ...corePublicPaths.map(path => ({ path })),
    ...(services.length ? ['/services', ...services].map(path => ({ path })) : []),
    ...(articles.length ? [{ path: '/insights' }] : []),
    ...categories.map(category => ({ path: `/insights/category/${category}` })),
    ...articles.map(article => ({
      path: `/insights/${article.slug}`,
      lastModified: article.updatedAt ?? article.publishedAt ?? undefined,
    })),
  ];
}
