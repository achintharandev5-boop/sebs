import { LegalDraft, legalMetadata } from '@/components/sections/LegalDraft';

const title = 'Terms and Conditions';
export const metadata = legalMetadata(title, '/terms-and-conditions');

export default function Page() {
  return <LegalDraft title={title} />;
}
