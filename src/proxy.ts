import { NextResponse, type NextRequest } from 'next/server';
import { isCategory, legacyCategory, visibleInsights } from '@/lib/insights/catalog';
import { insightIndex, isInsightsPreview } from '@/lib/insights/editorial-index';
import { findService } from '@/lib/services/repository';

export function proxy(request: NextRequest) {
  const [, section, slug, category] = request.nextUrl.pathname.split('/');
  if (!slug || (section === 'insights' && slug === 'feed.xml')) return NextResponse.next();
  if (section === 'insights' && slug === 'category' && category) {
    const canonical = legacyCategory(category);
    if (canonical) {
      const target = request.nextUrl.clone();
      target.pathname = `/insights/category/${canonical}`;
      return NextResponse.redirect(target, 308);
    }
  }

  const valid = section === 'services' ? Boolean(findService(slug)) : slug === 'category'
    ? isCategory(category ?? '')
    : visibleInsights(insightIndex, isInsightsPreview()).some(article => article.slug === slug);
  if (valid) return NextResponse.next();

  // Reject missing publications before the article shell starts streaming.
  const url = request.nextUrl.clone();
  url.pathname = '/404';
  url.search = '';
  return NextResponse.rewrite(url, { status: 404, headers: { 'X-Robots-Tag': 'noindex' } });
}

export const config = {
  matcher: ['/insights/:slug', '/insights/category/:slug', '/services/:slug'],
};

