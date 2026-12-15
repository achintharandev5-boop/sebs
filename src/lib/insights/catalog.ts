export const categories = {
  'artificial-intelligence': 'Artificial Intelligence',
  'software-engineering': 'Software Engineering',
  'digital-transformation': 'Digital Transformation',
  'ai-automation': 'AI Automation',
  'cloud-devops': 'Cloud & DevOps',
  cybersecurity: 'Cybersecurity',
  'web-mobile-development': 'Web & Mobile Development',
  'enterprise-technology': 'Enterprise Technology',
} as const;

export type CategorySlug = keyof typeof categories;
export type PublicationStatus = 'draft' | 'in-review' | 'approved' | 'published' | 'archived';

export type EditorialState =
  | { status: 'draft' | 'in-review'; approvedAt: null; publishedAt: null; updatedAt: null }
  | { status: 'approved'; approvedAt: string; publishedAt: null; updatedAt: null }
  | { status: 'published'; approvedAt: string; publishedAt: string; updatedAt: string | null }
  | { status: 'archived'; approvedAt: string | null; publishedAt: string | null; updatedAt: string | null };

export interface Insight {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover: string;
  alt: string;
  category: CategorySlug;
  tags: readonly string[];
  author: string;
  approvedAt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  minutes: number;
  featured: boolean;
  status: PublicationStatus;
  seoTitle: string;
  seoDescription: string;
  ogImage: string;
  headings: string[];
  primaryKeyword: string;
  intent: 'commercial investigation' | 'informational';
  services: readonly string[];
  references: readonly { title: string; url: string }[];
}

export type InsightCardData = Pick<Insight,
  'id' | 'slug' | 'title' | 'excerpt' | 'cover' | 'alt' | 'category' | 'tags' | 'author' |
  'publishedAt' | 'minutes' | 'status'>;

export function isCategory(slug: string): slug is CategorySlug {
  return Object.hasOwn(categories, slug);
}

export function legacyCategory(slug: string): CategorySlug | undefined {
  const aliases: Record<string, CategorySlug> = {
    'technology-infrastructure': 'enterprise-technology',
    'business-innovation': 'enterprise-technology',
    'company-news': 'enterprise-technology',
  };
  return Object.hasOwn(aliases, slug) ? aliases[slug] : undefined;
}

export function headingId(text: string) {
  return text.toLowerCase().trim().replace(/[^\p{L}\p{N}\s-]/gu, '').replace(/\s+/g, '-');
}

const buildDate = Date.parse(process.env.SEBS_INSIGHTS_BUILD_DATE || '');

export function visibleInsights(records: readonly Insight[], preview = false, now = buildDate) {
  return records.filter(article =>
    isPublicInsight(article, now) || (preview && ['draft', 'in-review', 'approved'].includes(article.status)),
  );
}

function calendarDate(value: string | null) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value ? time : NaN;
}

export function isPublicInsight(article: Pick<Insight, 'status' | 'approvedAt' | 'publishedAt' | 'updatedAt'>, now = buildDate) {
  if (article.status !== 'published') return false;
  const approved = calendarDate(article.approvedAt);
  const published = calendarDate(article.publishedAt);
  const updated = article.updatedAt === null ? published : calendarDate(article.updatedAt);
  return approved <= published && published <= updated && updated <= now;
}

export function readingMinutes(words: number) {
  return Math.max(1, Math.ceil(words / 220));
}
export function filterInsights<T extends InsightCardData>(records: readonly T[], category: string, search = '', oldest = false) {
  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const rank = (article: InsightCardData) => article.publishedAt ? Date.parse(article.publishedAt) : 0;
  return records.filter(article => {
    const text = [article.title, article.excerpt, categories[article.category], ...(article.tags ?? [])].join(' ').toLowerCase();
    return (!category || article.category === category) && terms.every(term => text.includes(term));
  }).sort((a, b) => (oldest ? rank(a) - rank(b) : rank(b) - rank(a)) || a.id.localeCompare(b.id));
}

export const formatDate = (date: string) => new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric',
}).format(new Date(date));

