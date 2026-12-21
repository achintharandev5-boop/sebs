import { SiteFooter } from './SiteFooter';
import { pageMetadata } from '@/lib/seo/metadata';
import { preferenceLifetime } from '@/lib/analytics/events.mjs';

const sections = {
  'Privacy Policy': [
    ['Who handles your information', 'SEBS (Private) Limited operates SEBS Labs in Colombo, Sri Lanka. Use the Contact page to request a conversation about privacy. A dedicated privacy address and controller details still need owner confirmation.'],
    ['What we use and why', 'Serving pages uses network and device information. We store your privacy settings locally. Enquiries may include contact details, project requirements and attachments. We use them to respond and assess requested work. If newsletter registration is enabled, we use your email to send requested updates.'],
    ['Proposed legal bases', 'Where applicable, we propose consent for optional measurement, external embeds and newsletters, steps requested before a contract for project discussions, legitimate interests for abuse prevention subject to a balancing assessment, and legal obligations where required. Local applicability and lawful bases require review.'],
    ['AI conversations', 'Sending a message shares recent conversation context with our server, OpenRouter and its selected model provider. We filter common contact patterns but cannot remove every identifier. Avoid sensitive data. Replies may be inaccurate. Chat history stays in page memory until cleared or reloaded. Rate limiting can use a keyed IP fingerprint.'],
    ['Providers and international transfers', 'Cal.com processes appointment details when you open its booking tools. Supabase can store enquiries and rate limits. Resend can deliver email and manage subscribers. Optional providers are listed in the Cookie Policy. Providers may process information outside your country. Locations, contracts and required transfer safeguards need confirmation before publication.'],
    ['Security and retention', 'Controls include server-side credentials, validation and access restrictions. No system is risk-free. We propose keeping records only for their purpose and applicable legal requirements. Exact enquiry, booking, log, backup and vendor schedules remain under review.'],
    ['Your choices and rights', 'Depending on your location, you may request access, correction, deletion, restriction, portability or objection, opt out of certain disclosures, withdraw consent or complain to a regulator. Use Cookie Settings for optional processing and Contact for other requests. Do not submit identity documents through chat.'],
    ['Updates', 'We will identify revisions here and request fresh choices for material consent changes. This draft has no effective date.'],
  ],
  'Cookie Policy': [
    ['Necessary storage', 'SEBS Labs stores sebs.cookie-preferences.v1 in first-party local storage. It contains permission flags, policy version, time saved and expiration. Choices are valid for ' + preferenceLifetime / 86400000 + ' days from saving. Local storage has no automatic browser expiry. We ignore expired or invalid choices.'],
    ['Analytics and marketing', 'If enabled by the site owner and accepted, Google Analytics and Microsoft Clarity can measure usage. Meta Pixel and LinkedIn Insight can measure conversions. Google Tag Manager requires both permissions. Measurement runs in isolated frames. No optional analytics cookies were observed in the local configuration. Vendor cookies and their lifetimes require a production configuration audit.'],
    ['External Services', 'Allowing external content requests the TechBehemoths image and makes the Cal.com calendar available on demand. External sites opened directly have their own storage rules. The chatbot sends messages only when you submit them.'],
    ['Changing your choices', 'Use Cookie Settings below to reject or change permissions. Global Privacy Control disables marketing. We stop applicable measurement and attempt to clear accessible cookies. Your browser can clear remaining site data. Withdrawing consent cannot undo earlier processing.'],
  ],
  'Terms and Conditions': [
    ['Using this site', 'SEBS Labs provides technology information and consultation options. Do not interfere with the service, bypass limits, submit harmful files or share confidential information without authorization.'],
    ['Proposals and AI', 'Examples and AI replies are informational. Confirm scope, pricing and delivery with our team in a separate agreement. A booking requires confirmation from the booking provider.'],
    ['Content and external services', 'Respect the rights of content owners. External providers have their own terms. Review their policies before using their services.'],
    ['Review and questions', 'Ownership, liability, governing law, dispute resolution and effective dates require owner and legal review. Contact SEBS Labs with questions.'],
  ],
};

export function legalMetadata(title: keyof typeof sections, path: string) {
  return pageMetadata({ title, path, description: 'SEBS Labs ' + title + ' review draft.', eligible: false });
}

export function LegalDraft({ title }: { title: keyof typeof sections }) {
  return <>
    <main className="legal-draft" id="main-content" tabIndex={-1}>
      <p>Review draft &middot; Pending owner and legal approval</p>
      <h1>{title}</h1>
      {sections[title].map(([heading, text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
      <a href="/contact">Contact SEBS Labs</a>
    </main>
    <SiteFooter homePath="/" topHref="#main-content" />
  </>;
}
