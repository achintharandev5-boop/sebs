# SEBS Labs analytics tracking plan

The repository defaults to tracking off. Search ownership verification is independent of tracking and uses server-rendered metadata in properly configured production builds. Preview, staging and local development keep optional tracking disabled. The local consent test used isolated synthetic IDs and intercepted requests.

## Configuration

| Integration | Environment | Effective gate |
| --- | --- | --- |
| Google Search Console | `GOOGLE_SITE_VERIFICATION` | Production metadata `google-site-verification` |
| Bing Webmaster Tools | `BING_SITE_VERIFICATION` | Production metadata `msvalidate.01` |
| Google Analytics 4 | `SEBS_GA4_ID` | Analytics permission and no configured GTM container |
| Google Tag Manager | `SEBS_GTM_ID` | Both permissions and explicit enablement. GTM takes ownership of Google events when configured, so GA4 must be configured inside that container if desired. |
| Microsoft Clarity | `SEBS_CLARITY_ID` | Analytics permission. Isolated event instrumentation without access to main-site replay or heatmaps. |
| Meta Pixel | `SEBS_META_PIXEL_ID` | Marketing permission. A new stored enquiry maps to the standard Lead event. Automatic configuration is disabled. |
| LinkedIn Insight Tag | `SEBS_LINKEDIN_PARTNER_ID`, optional `SEBS_LINKEDIN_CONVERSION_ID` | Marketing permission. The explicit conversion requires a valid conversion ID. |

The optional scripts also require `SEBS_ANALYTICS_ENABLED=1` and approved production environment settings. Values come from the website owner's vendor accounts. Add them to the hosting environment and rebuild. The repository contains no account credentials or real verification or tracking IDs.

## Event inventory

| Signal | Trigger | Allowed event fields |
| --- | --- | --- |
| `build_with_us` | Homepage and navbar CTA clicks | Page type |
| `consultation_request` | Consultation link clicks across site and NEX | Page type and booking/contact channel. This is booking intent. |
| `whatsapp_click`, `email_click`, `telephone_click`, `social_click` | Link activation | Page type and a fixed channel name |
| `service_engagement`, `article_engagement` | Ten continuous seconds in view after analytics consent, tracked by route | Page type |
| `nex_open`, `nex_message_started` | NEX opens or the visitor initiates a message | Page type |
| `generate_lead` | Newly stored enquiry from Contact or NEX, confirmed with HTTP 201 | Page type and fixed source `contact_form` or `nex` |

The app sends fixed event names and enum values. The payload excludes visitor input, chat text, lead identifiers, company names, raw page URLs, link destinations, query strings and referrers. The API's existing duplicate response is HTTP 200 and generates no conversion. The dispatcher suppresses repeated adjacent interaction events inside 650 ms. GTM receives the same schema with a `sebs_` event prefix.

## Consent and vendor isolation

- Before opt-in, there are no vendor scripts, third-party pixels or analytics frames. Essential preference storage is versioned, expires after 180 days and synchronizes across tabs. Visitors can reopen Cookie settings and withdraw either category.
- After opt-in, each configured runtime loads inside a sandboxed frame without same-origin access to the website. The frame uses a no-referrer policy, a restricted vendor allowlist and a minimal document that contains no site data. Withdrawal removes the active frames and stops future dispatch for that purpose. It does not erase data vendors already processed.
- Basic Google Consent Mode v2 initializes all four states as denied and then applies the permitted storage and ad-user-data values. Ad personalization stays denied. The application disables automatic Google page views and personalization signals.
- Keep GA4 Enhanced Measurement for forms and outbound links, Meta Automatic Advanced Matching and automatic conversion rules disabled in the approved destinations. Use a consent-aware GTM configuration with no extra tags, no parent DOM readers and no duplicate GA4 or ad conversion rules. Validate the approved container with Tag Assistant and the destination debug views before enabling production traffic.
- Vendor SDKs may have reduced storage, attribution and preview behavior in an opaque frame. Validate delivery in the actual owned accounts and browser matrix before launch. Clarity cannot record website contents through this setup. Advertising pixel requests may still disclose network and device information that a vendor receives as part of the request.

## Privacy review required

The existing project links to an optional owner-approved `NEXT_PUBLIC_PRIVACY_URL`. This phase does not publish legal wording. Before activation, approve the privacy policy and cookie disclosures, confirm the named vendors and categories, identify the relevant controller and contact, document storage and retention, explain withdrawal and applicable transfer safeguards, and determine jurisdiction-specific requirements. Set the verified policy URL before launch.

[Google basic Consent Mode](https://developers.google.com/tag-platform/security/guides/consent?consentmode=basic) · [Clarity consent API](https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-management) · [Search Console verification](https://support.google.com/webmasters/answer/9008080) · [Bing verification metadata](https://learn.microsoft.com/en-us/bingwebmaster/verifying-wordpress)
