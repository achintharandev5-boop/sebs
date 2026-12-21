import { notFound } from 'next/navigation';
import { ServiceDetail } from '@/components/services/ServiceDetail';
import { canonicalUrl } from '@/config/seo-origin.mjs';
import { pageMetadata } from '@/lib/seo/metadata';
import { JsonLd, organizationId, pageGraph } from '@/lib/seo/structured-data';
import { findService, publicServices, servicePath } from '@/lib/services/repository';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publicServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return pageMetadata({
    path: servicePath(service.slug),
    title: `${service.intent} | SEBS Labs`,
    description: service.metaDescription,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const path = servicePath(service.slug);
  const url = canonicalUrl(path);
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.name, path }];
  const graph = [
    ...pageGraph(path, service.name, 'WebPage', crumbs),
    {
      '@type': 'Service', '@id': `${url}#service`, url, name: service.name, serviceType: service.name,
      category: service.categoryTitle,
      description: service.intro, provider: { '@id': organizationId }, mainEntityOfPage: { '@id': `${url}#webpage` },
    },
  ];

  return <><JsonLd graph={graph} /><ServiceDetail service={service} crumbs={crumbs} /></>;
}
