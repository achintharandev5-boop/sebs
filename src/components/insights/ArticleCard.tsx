import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories, formatDate, type InsightCardData } from '@/lib/insights/catalog';

export function ArticleMeta({ article, showAuthor = false }: { article: InsightCardData; showAuthor?: boolean }) {
  return (
    <div className="insights-meta type-small">
      {showAuthor && <span>{article.author}</span>}
      {article.publishedAt && <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>}
      {article.status !== 'published' && <span className="insights-draft">
        {article.status === 'approved' ? 'Approved for scheduling' : article.status === 'in-review' ? 'In editorial review' : 'Editorial draft'}
      </span>}
      <span>{article.minutes} min read</span>
    </div>
  );
}

export function ArticleCard({ article, featured = false }: { article: InsightCardData; featured?: boolean }) {
  const Title = featured ? 'h2' : 'h3';
  return (
    <article className={featured ? 'insights-card insights-card--featured' : 'insights-card'}>
      <Link href={`/insights/${article.slug}`} className="insights-card__link">
        <div className="insights-cover">
          <Image src={article.cover} alt={article.alt} fill sizes={featured ? '(max-width: 767px) 100vw, 50vw' : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw'} loading={featured ? 'eager' : 'lazy'} />
        </div>
        <div className="insights-card__copy">
          {featured && <p className="enterprise-eyebrow">Featured insight</p>}
          <p className="insights-category type-small">{categories[article.category]}</p>
          <Title className={featured ? 'type-section' : 'type-card'}>{article.title}</Title>
          <p className="type-description">{article.excerpt}</p>
          <div className="insights-card__bottom">
            <ArticleMeta article={article} showAuthor={featured} />
            <span className={featured ? 'ds-btn ds-btn--primary' : 'insights-card__arrow'} aria-hidden="true">
              {featured && 'Read Article'}<ArrowUpRight size={18} strokeWidth={1.75} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
