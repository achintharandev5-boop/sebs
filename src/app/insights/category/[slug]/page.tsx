import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { categories, isCategory } from '@/lib/insights/catalog';
import { insightsRepository, isInsightsPreview } from '@/lib/insights/repository';
import { InsightsIndex } from '@/components/insights/InsightsIndex';
import { pageMetadata } from '@/lib/seo/metadata';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(categories).map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isCategory(slug)) notFound();
  const description = `Perspectives on ${categories[slug]} from SEBS Labs.`;
  return pageMetadata({
    path: `/insights/category/${slug}`, title: `${categories[slug]} Insights | SEBS Labs`, description,
    eligible: !isInsightsPreview() && insightsRepository.list().some(article => article.category === slug),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  if (!isCategory(slug)) notFound();
  return <InsightsIndex category={slug} />;
}
