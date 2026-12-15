import { findService } from './repository';

export function servicesForArticle(slugs: readonly string[]) {
  return slugs.flatMap(slug => {
    const service = findService(slug);
    return service ? [service] : [];
  });
}
