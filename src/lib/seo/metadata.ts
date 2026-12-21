import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { canonicalUrl, resolveSeoEnvironment } from '@/config/seo-origin.mjs';

export const homeTitle = 'SEBS Labs | Software Development, AI & IT Services';
export const homeDescription = 'Based in Colombo, Sri Lanka, SEBS Labs builds custom software, AI automation and cloud infrastructure for startups, small businesses and enterprises worldwide.';
export const locale = 'en_LK';
export const socialImage = {
  url: canonicalUrl('/images/seo/sebs-labs-social.png'),
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'SEBS LABS. Technology for enterprises.',
};

export function indexing(eligible = true): NonNullable<Metadata['robots']> {
  const { indexable } = resolveSeoEnvironment();
  return indexable ? { index: eligible, follow: true } : { index: false, follow: false };
}

type PageMetadata = {
  path: string;
  title: string;
  description: string;
  eligible?: boolean;
  omitCanonical?: boolean;
  article?: { image: string; alt: string; publishedTime?: string; modifiedTime?: string; section: string; tags: string[] };
};

export function pageMetadata({ path, title, description, eligible = true, omitCanonical, article }: PageMetadata): Metadata {
  const url = canonicalUrl(path);
  const image = article ? { url: canonicalUrl(article.image), alt: article.alt } : socialImage;
  const common = { title, description, locale, url, siteName: siteConfig.brandName, images: [image] };
  return {
    title: { absolute: title },
    description,
    ...(omitCanonical ? {} : { alternates: { canonical: url } }),
    robots: indexing(eligible),
    openGraph: article ? {
      ...common, type: 'article', publishedTime: article.publishedTime, modifiedTime: article.modifiedTime,
      section: article.section, tags: article.tags,
    } : { ...common, type: 'website' },
    twitter: { card: 'summary_large_image', site: '@sebs_labs', title, description, images: [image] },
  };
}
