import { serviceCategories } from '@/config/homepage-redesign';
import { serviceContent } from './content';

export const serviceDirectory = serviceCategories.map(category => ({
  ...category,
  services: serviceContent.filter(service => category.capabilities.some(name => name === service.name)),
}));

export const publicServices = serviceDirectory.flatMap(category =>
  category.services.map(service => ({ ...service, categoryId: category.id, categoryTitle: category.title })),
);

export type PublicService = typeof publicServices[number];

export function servicePath(slug: PublicService['slug']) {
  return `/services/${slug}` as const;
}

export function findService(slug: string) {
  return publicServices.find(service => service.slug === slug);
}

export function serviceForCapability(name: string) {
  return publicServices.find(service => service.name === name);
}

export function relatedServices(service: PublicService) {
  return service.related.flatMap(slug => {
    const related = findService(slug);
    return related ? [related] : [];
  });
}
