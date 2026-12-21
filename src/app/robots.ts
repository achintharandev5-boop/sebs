import type { MetadataRoute } from 'next';
import { canonicalUrl, resolveSeoEnvironment } from '@/config/seo-origin.mjs';
import { robotsPolicy } from '@/lib/seo/policy.mjs';

export default function robots(): MetadataRoute.Robots {
  const { indexable } = resolveSeoEnvironment();
  return robotsPolicy(indexable, canonicalUrl('/sitemap.xml'));
}
