import { LegalDraft, legalMetadata } from '@/components/sections/LegalDraft';

const title = 'Privacy Policy';
export const metadata = legalMetadata(title, '/privacy-policy');

export default function Page() {
  return <LegalDraft title={title} />;
}
