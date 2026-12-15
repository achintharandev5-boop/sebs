import { insightsRepository } from '@/lib/insights/repository';
import { categories } from '@/lib/insights/catalog';
import { canonicalUrl } from '@/config/seo-origin.mjs';

const escape = (value: string) => value.replace(/[&<>"']/g, character =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[character] ?? character);

export function GET() {
  const indexUrl = escape(canonicalUrl('/insights'));
  const items = insightsRepository.list().map(article => {
    const url = escape(canonicalUrl(`/insights/${article.slug}`));
    return `<item><title>${escape(article.title)}</title><link>${url}</link><guid>${url}</guid><description>${escape(article.excerpt)}</description><category>${escape(categories[article.category])}</category><pubDate>${new Date(article.publishedAt!).toUTCString()}</pubDate></item>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>SEBS Labs Insights</title><link>${indexUrl}</link><description>Exploring technology, innovation and the future of business.</description>${items}</channel></rss>`, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
