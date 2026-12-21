import { LegalDraft, legalMetadata } from '@/components/sections/LegalDraft';

const title = 'Cookie Policy';
export const metadata = legalMetadata(title, '/cookie-policy');

export default function Page() {
  return <LegalDraft title={title} />;
}
