'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { categories, filterInsights, type CategorySlug, type InsightCardData } from '@/lib/insights/catalog';
import { ScrollReveal } from '@/components/sections/ScrollReveal';
import { ArticleCard } from './ArticleCard';

export function InsightsListing({ articles, category }: { articles: InsightCardData[]; category?: CategorySlug }) {
  const [query, setQuery] = useState('');
  const [oldest, setOldest] = useState(false);
  const filtered = filterInsights(articles, category ?? '', query, oldest);

  return (
    <>
      <nav className="insights-filters" aria-label="Insight categories">
        <Link href="/insights#latest-insights" aria-current={!category ? 'page' : undefined}>All Insights</Link>
        {Object.entries(categories).map(([slug, label]) => (
          <Link key={slug} href={`/insights/category/${slug}#latest-insights`}
            aria-current={category === slug ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="insights-tools">
        <label className="insights-search">
          <span>Search articles</span>
          <span><Search size={18} aria-hidden="true" /><input name="q" type="search" autoComplete="off" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by topic…" /></span>
        </label>
        <label className="insights-sort">
          <span>Sort by</span>
          <select value={oldest ? 'oldest' : 'newest'} onChange={event => setOldest(event.target.value === 'oldest')}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>
      <p className="sr-only" role="status">{filtered.length} {filtered.length === 1 ? 'article' : 'articles'}</p>
      {filtered.length ? (
        <div className="insights-grid">
          {filtered.map((article, index) => (
            <ScrollReveal key={article.id} className="insights-grid__item" delay={(index % 3) * 0.09}>
              <ArticleCard article={article} />
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <p className="insights-empty type-description">
          {query.trim() ? 'No articles match your search.' : 'There are no published articles in this collection yet.'}
        </p>
      )}
    </>
  );
}
