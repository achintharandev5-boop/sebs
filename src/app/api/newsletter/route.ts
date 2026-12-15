import { handleNewsletter } from '@/lib/insights/newsletter.mjs';

export function POST(request: Request) {
  return handleNewsletter(request);
}
