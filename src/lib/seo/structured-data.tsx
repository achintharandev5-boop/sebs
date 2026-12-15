import { canonicalUrl } from '@/config/seo-origin.mjs';
import { siteConfig } from '@/config/site';

export const organizationId = `${canonicalUrl('/')}#organization`;
const websiteId = `${canonicalUrl('/')}#website`;
type Node = Record<string, unknown>;

function socialProfile(value: string, domain: string) {
  if (!URL.canParse(value)) return [];
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password && url.pathname !== '/' &&
    (url.hostname === domain || url.hostname.endsWith(`.${domain}`)) ? [url.href] : [];
}

function organization() {
  const { email, phone } = siteConfig.contact;
  const sameAs = [
    ...socialProfile(siteConfig.social.linkedin, 'linkedin.com'),
    ...socialProfile(siteConfig.social.facebook, 'facebook.com'),
    ...socialProfile(siteConfig.social.instagram, 'instagram.com'),
  ];
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.name,
    url: canonicalUrl('/'),
    logo: { '@type': 'ImageObject', url: canonicalUrl('/images/seo/sebs-labs-brand.png') },
    ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && { email }),
    ...(/^\+[1-9][\d ()-]{6,24}$/.test(phone) && { telephone: phone }),
    ...(sameAs.length && { sameAs }),
  };
}

export function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: canonicalUrl(path),
    })),
  };
}

export function pageGraph(path: string, name: string, type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' = 'WebPage') {
  const url = canonicalUrl(path);
  return [
    organization(),
    { '@type': 'WebSite', '@id': websiteId, url: canonicalUrl('/'), name: siteConfig.name, publisher: { '@id': organizationId }, inLanguage: 'en' },
    {
      '@type': type, '@id': `${url}#webpage`, url, name, inLanguage: 'en',
      isPartOf: { '@id': websiteId }, about: { '@id': organizationId },
    },
  ];
}

export function JsonLd({ graph }: { graph: Node[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
