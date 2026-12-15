import { canonicalUrl } from '@/config/seo-origin.mjs';
import { insightsRepository } from '@/lib/insights/repository';
import { serviceDirectory, servicePath } from '@/lib/services/repository';
import { categories } from '@/lib/insights/catalog';

export function GET() {
  const home = canonicalUrl('/');
  const services = serviceDirectory.map(group =>
    `### ${group.title}\n\n${group.description}\n\n${group.services.map(service =>
      `- [${service.name}](${canonicalUrl(servicePath(service.slug))}): ${service.intro}`).join('\n')}`,
  ).join('\n\n');
  const resources = insightsRepository.list().map(article =>
    `- [${article.title}](${canonicalUrl(`/insights/${article.slug}`)}): ${article.excerpt} Category: ${categories[article.category]}.`,
  ).join('\n');
  const content = `# SEBS Labs

> SEBS Labs is a Sri Lanka-based technology company providing enterprise software engineering, digital experiences, artificial intelligence and technology infrastructure.

SEBS Labs helps businesses modernize operations, integrate systems and build digital products. The company serves businesses in Sri Lanka and works with international customers. Its target markets include the United States, United Kingdom and Europe.

## Services

${services}

## Technology ecosystem

The website presents technologies spanning application development, workflow automation, cloud infrastructure, enterprise networking and cybersecurity. See the [Technology Ecosystem](${home}#technology-ecosystem).

## Public links

- [Homepage](${home})
- [About SEBS Labs](${canonicalUrl('/about')})
- [Services](${canonicalUrl('/services')})
- [Selected Work](${home}#work)
- [Insights](${canonicalUrl('/insights')})
- [Contact SEBS Labs](${canonicalUrl('/contact')})

Use the Contact page for business enquiries and consultation requests.
${resources ? `\n## Published resources\n\n${resources}\n` : ''}
`;

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
