# Phase 06 implementation

Phase 06 is local and ready for configuration review. The recovery checkpoint is `recovery/pre-seo-phase-06` at `8402ee6`.

- [Analytics configuration and tracking plan](analytics-tracking-plan.md)
- [Production launch checklist](production-launch-checklist.md)
- [Domain and TLS diagnostics](domain-ssl-diagnostics.md)

## Implemented

- GA4, GTM, Microsoft Clarity, Meta Pixel and LinkedIn Insight Tag are configurable and opt-in. They require the explicit enable flag, a validated vendor ID and the approved production configuration. Only consented frames can receive the allowlisted event stream. The optional consent interface is omitted when providers are unconfigured.
- Google and Bing ownership verification use production-only Next.js metadata. Setting either token does not enable tracking.
- Build With Us, booking intent, channel clicks, elapsed service and article engagement, NEX interactions and durable enquiry conversions have explicit events. Only HTTP 201 from the existing deduplicating contact backend counts as a new lead. The event payload contains fixed values and no submitted fields or chat contents.
- Persistent preferences cover essential storage, analytics and marketing, with reject, accept, individual choices and withdrawal. Basic Google Consent Mode v2 applies before the Google tag loads. Optional scripts run in removable, opaque-origin frames.
- Existing design, crawler policy, sitemap rules, routes, SEO content and publication protections were preserved.

## Files

| Area | Files |
| --- | --- |
| Consent and measurement | `src/components/analytics/{SiteConsent.tsx,analytics.css}`, `src/lib/analytics/{config,dispatch,events,frame}.mjs`, `src/app/api/measurement/route.ts` |
| Site and CTA wiring | `src/app/layout.tsx`, `src/components/layout/EnterpriseNav.tsx`, `src/components/sections/{HeroSection,ConsultationButton}.tsx`, `src/components/ui/EnterpriseCta.tsx` |
| Enquiries and NEX | `src/app/contact/ContactForm.tsx`, `src/components/chatbot/{ChatbotProvider,ChatbotConversation,ChatbotControls,ChatbotLeadCapture}.tsx` |
| Configuration, tests and documentation | `.env.example`, `tests/analytics.test.mjs`, four Phase 06 documents |

## Production blockers

The live endpoint serves a certificate for `*.web-hosting.com` that covers neither production hostname. The intended hosting project and corresponding DNS and certificate configuration need owner verification. Vendor accounts, real conversion delivery, body-free error monitoring and the legal disclosures require separate production approval. Clarity is limited to isolated event instrumentation. The site document and replay surface remain outside its frame.

No live tracking was activated. No deployment, article publication, infrastructure edits or sitemap submissions were performed.
