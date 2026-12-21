import { MotionSection } from '@/components/sections/MotionSection';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/sections/ScrollReveal';
import { categories, isPublicInsight, type CategorySlug, type InsightCardData } from '@/lib/insights/catalog';
import { insightsRepository, isInsightsPreview } from '@/lib/insights/repository';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { JsonLd, pageGraph } from '@/lib/seo/structured-data';
import { ArticleCard } from './ArticleCard';
import { InsightsListing } from './InsightsListing';
import { NewsletterSection } from './NewsletterSection';
import './insights.css';

export function InsightsIndex({ category }: { category?: CategorySlug }) {
  const preview = isInsightsPreview();
  const articles = insightsRepository.list({ preview }).filter(article => !category || article.category === category);
  const featured = category ? undefined : articles.find(article => article.featured) ?? articles[0];
  const path = category ? `/insights/category/${category}` : '/insights';
  const label = category ? categories[category] : 'SEBS Labs Insights';
  const published = articles.filter(article => isPublicInsight(article));
  const cards: InsightCardData[] = articles.map(({ id, slug, title, excerpt, cover, alt, category, tags, author, publishedAt, minutes, status }) =>
    ({ id, slug, title, excerpt, cover, alt, category, tags, author, publishedAt, minutes, status }));

  return (
    <main id="main-content" tabIndex={-1}>
      <JsonLd graph={[
        ...pageGraph(path, label, 'CollectionPage', [
          { name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' },
          ...(category ? [{ name: label, path }] : []),
        ]),
        ...(published.length ? [{
          '@type': 'ItemList', name: label,
          itemListElement: published.map(({ slug, title }, index) => ({
            '@type': 'ListItem', position: index + 1, name: title, url: canonicalUrl(`/insights/${slug}`),
          })),
        }] : []),
      ]} />
      <MotionSection className="enterprise-hero insights-hero" aria-labelledby="insights-heading">
        <div className="enterprise-hero__content enterprise-shell">
            <p id="insights-label" className="enterprise-eyebrow enterprise-hero__eyebrow">Insights &amp; Perspectives</p>
            <h1 id="insights-heading" className="type-hero enterprise-hero__title" aria-labelledby="insights-label insights-heading">
            {category ? categories[category] : 'Ideas that move us'}<span>.</span>
          </h1>
          <p className="type-description enterprise-hero__description">Exploring technology, innovation and the future of business.</p>
        </div>
      </MotionSection>
      {preview && <p className="insights-draft insights-preview-note enterprise-shell" role="note">Local editorial preview · Drafts awaiting approval</p>}
      {featured && (
        <SectionContainer className="insights-featured" label="Featured insight">
          <ScrollReveal><ArticleCard article={featured} featured /></ScrollReveal>
        </SectionContainer>
      )}
      <SectionContainer className="insights-latest" labelledBy="latest-insights">
        <SectionHeading id="latest-insights">Latest insights.</SectionHeading>
        <InsightsListing key={category ?? 'all'} articles={cards} category={category} />
      </SectionContainer>
      {!category && <NewsletterSection />}
    </main>
  );
}
