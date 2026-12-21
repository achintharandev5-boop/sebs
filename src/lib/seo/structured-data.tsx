import { canonicalUrl } from '@/config/seo-origin.mjs';
import { siteConfig } from '@/config/site';

export const organizationId = `${canonicalUrl('/')}#organization`;
const websiteId = `${canonicalUrl('/')}#website`;
type Node = Record<string, unknown>;

function organization() {
  const { email, phone } = siteConfig.contact;
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: siteConfig.brandName,
    legalName: siteConfig.legalName,
    description: 'Software engineering, AI automation and IT infrastructure services for businesses in Sri Lanka and worldwide.',
    address: { '@type': 'PostalAddress', addressLocality: 'Colombo', addressCountry: 'LK' },
    sameAs: Object.values(siteConfig.social),
    url: canonicalUrl('/'),
    logo: {
      '@type': 'ImageObject', url: canonicalUrl('/images/seo/sebs-labs-brand.png'),
      width: 512, height: 512, caption: siteConfig.brandName,
    },
    ...(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && { email }),
    ...(/^\+[1-9][\d ()-]{6,24}$/.test(phone) && { telephone: phone }),
  };
}

function breadcrumbData(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, index) => ({
      '@type': 'ListItem', position: index + 1, name, item: canonicalUrl(path),
    })),
  };
}

export function pageGraph(
  path: string,
  name: string,
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' = 'WebPage',
  crumbs = [{ name: 'Home', path: '/' }, { name, path }],
) {
  const url = canonicalUrl(path);
  const breadcrumb = path === '/' ? null : { '@id': `${url}#breadcrumb`, ...breadcrumbData(crumbs) };
  return [
    organization(),
    {
      '@type': 'WebSite', '@id': websiteId, url: canonicalUrl('/'), name: siteConfig.brandName,
      alternateName: 'sebslabs.com', publisher: { '@id': organizationId }, inLanguage: 'en',
    },
    {
      '@type': type, '@id': `${url}#webpage`, url, name, inLanguage: 'en',
      isPartOf: { '@id': websiteId }, about: { '@id': organizationId },
      ...(breadcrumb && { breadcrumb: { '@id': breadcrumb['@id'] } }),
    },
    ...(breadcrumb ? [breadcrumb] : []),
  ];
}

export function JsonLd({ graph }: { graph: Node[] }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
