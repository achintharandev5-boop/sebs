import { siteConfig } from '@/config/site';
import { serviceCategories } from '@/config/homepage-redesign';
import { portfolioProjects } from '@/config/portfolio';
import { insightsRepository } from '@/lib/insights/repository';

function secureLink(value: string, domain?: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password ||
      (domain && url.hostname !== domain && !url.hostname.endsWith(`.${domain}`))) return '';
    return url.href;
  } catch {
    return '';
  }
}

const number = siteConfig.contact.whatsapp.replace(/\D/g, '');
export const handoff = {
  contact: '/contact',
  consultation: secureLink(siteConfig.calendly.url, 'calendly.com') || '/contact#enquiry',
  whatsapp: /^[1-9]\d{6,14}$/.test(number) ? `https://wa.me/${number}` : '',
};

const paths = ['/', '/about', '/#services', '/#work', '/insights', '/contact', '/contact#enquiry'];
export function verifiedChatLinks() {
  return [...paths, ...insightsRepository.list().map(article => `/insights/${article.slug}`)];
}

const terms = (value: string) => value.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [];
const searchAliases = [
  [/කෘත්‍රිම|ස්වයංක්‍රීය|செயற்கை|தானியக்க/u, 'artificial intelligence AI automation agents'],
  [/මෘදුකාංග|மென்பொருள்/u, 'software engineering application'],
  [/වෙබ්|ජංගම|இணைய|செயலி/u, 'website mobile development'],
  [/වලාකුළු|යටිතල|மேகம்|உள்கட்டமைப்பு/u, 'cloud infrastructure networking'],
] as const;

export const knowledgeRepository = {
  retrieve(query: string) {
    const expanded = [query, ...searchAliases.filter(([pattern]) => pattern.test(query)).map(([, value]) => value)].join(' ');
    const tokens = new Set(terms(expanded));
    const articles = insightsRepository.list().map(article => ({
      title: article.title,
      excerpt: article.excerpt,
      link: `/insights/${article.slug}`,
      score: [...new Set(terms(`${article.title} ${article.excerpt} ${article.tags.join(' ')}`))]
        .filter(term => tokens.has(term)).length,
    })).filter(article => article.score > 0).sort((a, b) => b.score - a.score).slice(0, 3)
      .map(({ title, excerpt, link }) => ({ title, excerpt, link }));

    return {
      company: {
        name: siteConfig.name,
        summary: 'A Sri Lanka-based technology company combining software engineering, artificial intelligence and technology infrastructure for local and international businesses.',
        leadership: ['Achintha Randev, Founder & CEO', 'Kevin Rushdi, Co-founder & COO'],
        about: '/about',
      },
      services: serviceCategories.map(({ title, description, capabilities }) => ({ title, description, capabilities, link: '/#services' })),
      portfolio: portfolioProjects.map(({ name, summary, classification }) => ({ name, summary, classification, link: '/#work' })),
      consultation: { title: 'Free 30-minute consultation', contactLink: '/contact#enquiry', calendlyConfigured: handoff.consultation.startsWith('https://') },
      contact: { ...siteConfig.contact, whatsapp: handoff.whatsapp ? siteConfig.contact.whatsapp : '', link: '/contact' },
      policies: { privacy: secureLink(process.env.NEXT_PUBLIC_PRIVACY_URL || ''), terms: secureLink(process.env.NEXT_PUBLIC_TERMS_URL || '') },
      pricing: 'No approved public pricing is available. Project budgeting is discussed with the team.',
      insights: { index: '/insights', relatedPublishedArticles: articles },
    };
  },
};
