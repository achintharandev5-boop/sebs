import type { MetadataRoute } from 'next';
import { canonicalUrl, resolveSeoEnvironment } from '@/config/seo-origin.mjs';
import { robotsPolicy } from '@/lib/seo/policy.mjs';

export default function robots(): MetadataRoute.Robots {
  return robotsPolicy(resolveSeoEnvironment().indexable, canonicalUrl('/sitemap.xml'));
}
