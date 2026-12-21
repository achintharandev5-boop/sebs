import type { MetadataRoute } from 'next';
import { canonicalUrl, resolveSeoEnvironment } from '@/config/seo-origin.mjs';
import { insightsRepository } from '@/lib/insights/repository';
import { sitemapPaths } from '@/lib/seo/policy.mjs';
import { publicServices, servicePath } from '@/lib/services/repository';

export default function sitemap(): MetadataRoute.Sitemap {
  const services = publicServices.map(({ slug }) => servicePath(slug));
  const entries = sitemapPaths(resolveSeoEnvironment().indexable, insightsRepository.list(), services);
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const { path, lastModified } of entries) {
    const url = canonicalUrl(path);
    urls.set(url, { url, ...(lastModified && { lastModified }) });
  }
  return [...urls.values()];
}
