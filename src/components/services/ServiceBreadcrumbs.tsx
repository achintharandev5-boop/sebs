import { ChevronRight } from 'lucide-react';

export type ServiceCrumb = { name: string; path: string };

export function ServiceBreadcrumbs({ items }: { items: ServiceCrumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="service-breadcrumb type-small">
      <ol>
        {items.map(({ name, path }, index) => (
          <li key={path}>
            {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
            {index === items.length - 1 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
