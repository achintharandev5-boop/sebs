import type { Metadata } from 'next';
import { InsightsIndex } from '@/components/insights/InsightsIndex';
import { isInsightsPreview } from '@/lib/insights/repository';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { pageMetadata } from '@/lib/seo/metadata';

export function generateMetadata(): Metadata {
  const metadata = pageMetadata({
    path: '/insights', title: 'Software, AI & IT Infrastructure Insights | SEBS Labs',
    description: 'Browse SEBS Labs Insights by topic, from AI automation and software engineering to cloud infrastructure, cybersecurity and digital transformation.',
    eligible: !isInsightsPreview(),
  });
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { 'application/rss+xml': canonicalUrl('/insights/feed.xml') } },
  };
}

export default function InsightsPage() {
  return <InsightsIndex />;
}
