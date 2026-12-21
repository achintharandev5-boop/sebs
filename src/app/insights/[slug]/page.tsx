import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Children, type ReactNode } from 'react';
import { ConsultationSection } from '@/components/sections/ConsultationSection';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArticleCard, ArticleMeta } from '@/components/insights/ArticleCard';
import { ArticleFigure, ArticleVideo } from '@/components/insights/ArticleMedia';
import { CopyArticleLink, ReadingProgress } from '@/components/insights/ReadingTools';
import { categories, formatDate, headingId, isPublicInsight } from '@/lib/insights/catalog';
import { insightsRepository, isInsightsPreview } from '@/lib/insights/repository';
import { siteConfig } from '@/config/site';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, organizationId, pageGraph } from '@/lib/seo/structured-data';
import { servicesForArticle } from '@/lib/services/article-links';
import { servicePath } from '@/lib/services/repository';
import '@/components/insights/insights.css';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const articles = insightsRepository.list({ preview: isInsightsPreview() });
  return articles.length ? articles.map(({ slug }) => ({ slug })) : [{ slug: '__unpublished__' }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsRepository.find(slug, { preview: isInsightsPreview() });
  if (!article) notFound();
  return pageMetadata({
    path: `/insights/${slug}`, title: `${article.seoTitle} | SEBS Labs`, description: article.seoDescription,
    eligible: isPublicInsight(article), omitCanonical: !isPublicInsight(article),
    article: {
      image: article.ogImage, alt: article.alt,
      publishedTime: article.publishedAt ?? undefined,
      modifiedTime: article.updatedAt ?? undefined,
      section: categories[article.category], tags: [...article.tags],
    },
  });
}

function Contents({ headings }: { headings: string[] }) {
  return <ul>{headings.map(text => <li key={text}><a href={`#${headingId(text)}`}>{text}</a></li>)}</ul>;
}

function ArticleTable({ children }: { children?: ReactNode }) {
  return <div className="insight-table" role="region" aria-label="Scrollable article table" tabIndex={0}><table>{children}</table></div>;
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const preview = isInsightsPreview();
  const article = insightsRepository.find(slug, { preview });
  if (!article) notFound();
  const entry = await insightsRepository.load(slug, { preview });
  if (!entry) notFound();
  const Body = entry.default;
  const path = `/insights/${slug}`;
  const url = canonicalUrl(path);
  const categoryPath = `/insights/category/${article.category}`;
  const category = categories[article.category];
  const published = isPublicInsight(article);
  const services = servicesForArticle(article.services);
  const related = insightsRepository.related(article, { preview });
  const graph = [
    ...pageGraph(path, article.title, 'WebPage', [
      { name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' },
      { name: category, path: categoryPath }, { name: article.title, path },
    ]),
    {
      '@type': 'BlogPosting', '@id': `${url}#article`, url, inLanguage: 'en',
      headline: article.title, description: article.excerpt, mainEntityOfPage: { '@id': `${url}#webpage` },
      datePublished: article.publishedAt, dateModified: article.updatedAt ?? article.publishedAt,
      image: canonicalUrl(article.ogImage), articleSection: category, keywords: article.tags,
      author: article.author === siteConfig.brandName ? { '@id': organizationId } : { '@type': 'Organization', name: article.author },
      publisher: { '@id': organizationId },
    },
  ];

  return (
    <main id="main-content" tabIndex={-1} className="insight-detail">
      {published && (
        <JsonLd graph={graph} />
      )}
      <ReadingProgress />
      <div className="enterprise-shell insight-detail__shell">
        <article aria-labelledby="insight-title">
          <header className="insight-detail__header">
            <nav aria-label="Breadcrumb" className="insight-breadcrumb type-small">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/insights">Insights</Link></li>
                <li><Link href={categoryPath}>{category}</Link></li>
                <li aria-current="page">{article.title}</li>
              </ol>
            </nav>
            <Link href="/insights" className="ds-btn ds-btn--ghost"><ArrowLeft size={18} aria-hidden="true" /> Back to Insights</Link>
            <p className="enterprise-eyebrow"><Link href={categoryPath}>{category}</Link></p>
            <h1 id="insight-title" className="type-section">{article.title}</h1>
            <p className="type-description">{article.excerpt}</p>
            <ArticleMeta article={article} showAuthor />
            {published && article.updatedAt && article.updatedAt !== article.publishedAt && (
              <p className="insights-meta type-small">Updated <time dateTime={article.updatedAt}>{formatDate(article.updatedAt)}</time></p>
            )}
          </header>
          <div className="insights-cover insight-detail__cover">
            <Image src={article.cover} alt={article.alt} fill sizes="(max-width: 900px) 100vw, 1060px" loading="eager" fetchPriority="high" />
          </div>
          <div className="insight-detail__reading">
            <aside className="insight-toc insight-toc--desktop" aria-label="Table of contents">
              <p>In this article</p><Contents headings={article.headings} />
            </aside>
            <details className="insight-toc insight-toc--mobile">
              <summary>In this article</summary><Contents headings={article.headings} />
            </details>
            <div id="insight-reading-body" className="insight-prose type-description">
              <Body components={{
                h2: ({ children }: { children?: ReactNode }) => (
                  <h2 className="type-card" id={headingId(Children.toArray(children).join(''))}>{children}</h2>
                ),
                table: ArticleTable,
                Table: ArticleTable,
                Figure: ArticleFigure,
                Video: ArticleVideo,
              }} />
              {services.length > 0 && (
                <section aria-labelledby="article-services">
                  <h2 className="type-card" id="article-services">Related SEBS Labs services</h2>
                  <ul>{services.map(service => <li key={service.slug}><a href={servicePath(service.slug)}>{service.name}</a></li>)}</ul>
                </section>
              )}
              {article.references.length > 0 && (
                <section aria-labelledby="article-references">
                  <h2 className="type-card" id="article-references">References and further reading</h2>
                  <ul>{article.references.map(source => <li key={source.url}><a href={source.url}>{source.title}</a></li>)}</ul>
                </section>
              )}
              {published && (
                <div className="insight-share">
                  <h2 className="type-card">Share this article</h2>
                  <a className="ds-btn ds-btn--secondary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
                    target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={18} aria-hidden="true" /></a>
                  <a className="ds-btn ds-btn--secondary" href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(url)}`}>Email</a>
                  <CopyArticleLink url={url} />
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
      {related.length > 0 && (
        <SectionContainer labelledBy="related-insights">
          <SectionHeading id="related-insights">Related insights.</SectionHeading>
          <div className="insights-grid insights-preview-grid">
            {related.map(item => <ArticleCard article={item} key={item.id} />)}
          </div>
        </SectionContainer>
      )}
      <ConsultationSection />
    </main>
  );
}
