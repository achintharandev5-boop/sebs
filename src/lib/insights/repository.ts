import { filterInsights, visibleInsights, type Insight } from './catalog';
import { insightIndex } from './editorial-index';

export { isInsightsPreview } from './editorial-index';

const content = {
  'how-ai-is-transforming-the-modern-enterprise': () => import('@/content/insights/how-ai-is-transforming-the-modern-enterprise.mdx'),
  'what-are-ai-agents': () => import('@/content/insights/what-are-ai-agents.mdx'),
  'ai-agents-vs-traditional-automation': () => import('@/content/insights/ai-agents-vs-traditional-automation.mdx'),
  'integrating-ai-into-business-systems': () => import('@/content/insights/integrating-ai-into-business-systems.mdx'),
  'ai-agent-development-cost': () => import('@/content/insights/ai-agent-development-cost.mdx'),
  'business-process-automation-guide': () => import('@/content/insights/business-process-automation-guide.mdx'),
  'intelligent-automation-operational-complexity': () => import('@/content/insights/intelligent-automation-operational-complexity.mdx'),
  'n8n-vs-make-vs-zapier': () => import('@/content/insights/n8n-vs-make-vs-zapier.mdx'),
  'customer-experiences-with-ai': () => import('@/content/insights/customer-experiences-with-ai.mdx'),
  'ai-automation-small-business-sri-lanka': () => import('@/content/insights/ai-automation-small-business-sri-lanka.mdx'),
  'custom-software-vs-off-the-shelf': () => import('@/content/insights/custom-software-vs-off-the-shelf.mdx'),
  'custom-software-development-cost-sri-lanka': () => import('@/content/insights/custom-software-development-cost-sri-lanka.mdx'),
  'choosing-a-technology-partner': () => import('@/content/insights/choosing-a-technology-partner.mdx'),
  'building-scalable-software': () => import('@/content/insights/building-scalable-software.mdx'),
  'software-development-timeline': () => import('@/content/insights/software-development-timeline.mdx'),
  'website-development-cost-sri-lanka': () => import('@/content/insights/website-development-cost-sri-lanka.mdx'),
  'website-vs-web-application': () => import('@/content/insights/website-vs-web-application.mdx'),
  'native-vs-cross-platform-mobile-app-development': () => import('@/content/insights/native-vs-cross-platform-mobile-app-development.mdx'),
  'high-performance-business-website': () => import('@/content/insights/high-performance-business-website.mdx'),
  'essential-ecommerce-platform-features': () => import('@/content/insights/essential-ecommerce-platform-features.mdx'),
  'aws-vs-azure-vs-google-cloud': () => import('@/content/insights/aws-vs-azure-vs-google-cloud.mdx'),
  'business-cloud-migration-guide': () => import('@/content/insights/business-cloud-migration-guide.mdx'),
  'what-is-devops': () => import('@/content/insights/what-is-devops.mdx'),
  'modern-enterprise-networking': () => import('@/content/insights/modern-enterprise-networking.mdx'),
  'cybersecurity-essentials': () => import('@/content/insights/cybersecurity-essentials.mdx'),
  'protect-business-data-cyber-threats': () => import('@/content/insights/protect-business-data-cyber-threats.mdx'),
  'what-is-managed-it-support-service': () => import('@/content/insights/what-is-managed-it-support-service.mdx'),
  'what-is-erp-software': () => import('@/content/insights/what-is-erp-software.mdx'),
  'odoo-erp-business-operations': () => import('@/content/insights/odoo-erp-business-operations.mdx'),
  'digital-transformation-sri-lanka': () => import('@/content/insights/digital-transformation-sri-lanka.mdx'),
  'enterprise-cloud-infrastructure': () => import('@/content/insights/enterprise-cloud-infrastructure.mdx'),
  'prepare-for-an-ai-driven-future': () => import('@/content/insights/prepare-for-an-ai-driven-future.mdx'),
};

export const insightsRepository = {
  list({ preview = false } = {}) {
    return filterInsights(visibleInsights(insightIndex, preview), '');
  },
  find(slug: string, { preview = false } = {}) {
    return visibleInsights(insightIndex, preview).find(article => article.slug === slug);
  },
  load(slug: string, { preview = false } = {}) {
    if (!visibleInsights(insightIndex, preview).some(article => article.slug === slug)) return;
    return content[slug as keyof typeof content]?.();
  },
  related(article: Insight, { preview = false } = {}) {
    return this.list({ preview }).filter(item => item.slug !== article.slug)
      .map(item => ({
        item,
        score: (item.category === article.category ? 1 : 0) + item.services.filter(service => article.services.includes(service)).length * 2,
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ item }) => item);
  },
  forService(slug: string) {
    return this.list().filter(article => article.services.includes(slug)).slice(0, 4);
  },
};
