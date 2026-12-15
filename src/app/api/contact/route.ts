import { handleEnquiry } from '@/lib/contact/enquiry-handler.mjs';
import { contactProviders } from '@/lib/contact/providers.mjs';

export function POST(request: Request) {
  return handleEnquiry(request, contactProviders());
}
