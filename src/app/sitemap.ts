import type { MetadataRoute } from 'next';
import { canonicalUrl, resolveSeoEnvironment } from '@/config/seo-origin.mjs';
import { insightsRepository } from '@/lib/insights/repository';
import { sitemapPaths } from '@/lib/seo/policy.mjs';
import { publicServices, servicePath } from '@/lib/services/repository';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = publicServices.map(({ slug }) => servicePath(slug));
  return sitemapPaths(resolveSeoEnvironment().indexable, insightsRepository.list(), paths).map(({ path, lastModified }) => ({
    url: canonicalUrl(path),
    ...(lastModified && { lastModified }),
  }));
}
