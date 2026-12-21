# SEBS Labs privacy implementation

Local review only. Recovery branch `checkpoint/pre-privacy` includes the existing non-ignored work at `c04e43ae2a4a29266f924cb497b3f9d3572e59c7`. No keys were added to the checkpoint. No deployment, subscription, or analytics activation was performed.

## How consent works

The existing React SiteConsent manager already controlled sandboxed vendor frames, Google consent commands, cross-tab sync and expiry. After reviewing [Vanilla CookieConsent v3](https://cookieconsent.orestbida.com/essential/getting-started.html), I chose to extend this manager. Installing another consent manager alongside it would create competing UI and records. No new runtime dependency was installed.

The root layout renders public content independently of consent. Optional permissions start off. The banner appears after hydration, including when tracking is unconfigured. Cookie Settings in the footer opens a native modal. Escape discards unsaved changes. The banner yields to the open chat panel. Functional was omitted because no standalone optional functional storage was found.

## Storage inventory

| Name | Provider | Category and purpose | Lifetime |
|---|---|---|---|
| sebs.cookie-preferences.v1 | SEBS Labs | Necessary first-party localStorage. Records analytics, marketing and external choices, savedAt and expires timestamps and policy version 2. No visitor ID. | Proposed 180 days after save. Local storage has no automatic physical expiration. Invalid records are ignored and replaced on save. |
| Chat messages | SEBS Labs | In-memory React state for user-requested conversations | Until reset, full reload or tab closure |

No first-party tracking cookies are written by application code. No optional vendor cookies were established by the disabled local measurement configuration. A name on the cleanup list is not evidence that the cookie is deployed. Verify names, scopes and actual expiration with approved vendor IDs before enabling measurement.

| Defensive cleanup names | Potential provider and purpose | Category | Actual local expiry |
|---|---|---|---|
| _ga, _ga_*, _gid, _gat | Google measurement identifiers and throttling | Analytics | Absent |
| _clck, _clsk | Microsoft Clarity visitor and session continuity | Analytics | Absent |
| _fbp, _fbc | Meta conversion attribution | Marketing | Absent |
| li_fat_id | LinkedIn attribution | Marketing | Absent |
| _gcl_au | Google conversion attribution, precaution only | Marketing | Absent |

Configure NEXT_PUBLIC_CONSENT_DAYS from 1 to 365 before building. Increment policyVersion in src/lib/analytics/events.mjs on material changes. Policy revision and duration changes invalidate earlier records. The storage key suffix identifies the existing key namespace. Missing, malformed, future-dated, expired and incompatible records grant nothing. Storage failures leave the decision in tab memory. A browser Global Privacy Control signal overrides marketing, including Accept All. Cross-tab storage events update other tabs.

Withdrawal unmounts relevant frames and attempts deletion of accessible root-path cookies for the host and SEBS parent domain. Third-party, HttpOnly and inaccessible paths cannot be cleared by this code. Withdrawal does not erase earlier transfers. Once loaded, the Cal.com SDK may remain in memory until reload.

## Service inventory

| Service | Conditions and data flow |
|---|---|
| Google Analytics 4, GTM | Disabled locally. [Basic Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) gates scripts before consent. The sandbox queues default denial and updates before loading. GA4 alone requires analytics. GTM requires both permissions. Personalization remains denied. No standalone Google Ads configuration found. Audit container contents before activation. |
| Microsoft Clarity | Analytics only. Isolated frame limits access to the parent document. Verify whether this isolation meets measurement needs. |
| Meta Pixel and LinkedIn Insight | Marketing only. The site forwards limited conversion events. Validate vendor initialization and downstream collection before activation. |
| TechBehemoths | External Services permits a remote badge request. The profile link and text remain available without loading the CDN. |
| Cal.com | External Services plus explicit calendar request. The alternative direct link navigates to Cal.com under its own terms. Verify provider storage in a controlled booking session before release. |
| OpenRouter and selected model providers | Chat sends recent messages through /api/chat only after submission. No browser key. Contact filtering is partial. Review free development routing and provider retention separately. |
| Supabase and Resend | Server-side enquiry storage, quotas, transactional mail and optional newsletter handling when configured. No consent record sent to these providers. |
| Social and media | Outbound social links and native media. No additional social or video tracking embeds identified. |

## Verification

ESLint, TypeScript, 61 automated tests and the production build passed. Headless Chromium inspected the homepage and contact page with a fresh profile. No external requests or measurement frames were observed before consent. Accept All permitted the badge request. Reject, refresh, analytics alone, reopening, withdrawal, test cookie removal, corrupted records, simulated GPC, Enter, Escape and focus restoration passed. No console or hydration errors were recorded in the tested flow. Live advertising IDs were not enabled. Production vendor behavior, physical mobile devices and screen-reader testing remain outstanding.

[Desktop](banner-1440.png) · [Tablet](banner-768.png) · [Mobile](banner-390.png) · [Preferences](preferences.png)

## Owner and legal review before release

Draft routes /privacy-policy, /cookie-policy and /terms-and-conditions are server-rendered, marked noindex and excluded from sitemap additions. Noindex does not restrict access. Do not publish this build before approval. Confirm any configured external policy URLs. Existing canonical, Open Graph, robots, LLMS and structured data infrastructure remains in place.

Confirm controller details and a monitored privacy request channel. The verified /contact route offers booking, and no dedicated privacy address was supplied. Confirm actual storage periods, backups, lawful bases, data transfers, contracts, AI handling, rights workflows, age restrictions, jurisdiction, contract terms, accessibility and effective dates. Decide whether server-side consent evidence is required. Approve the proposed duration and GPC scope. No compliance certification is implied.

Review applicability with counsel using the [Sri Lankan DPA](https://dpa.gov.lk/faqs), [EU GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng), [ePrivacy Directive](https://eur-lex.europa.eu/eli/dir/2002/58/oj/eng), [ICO guidance on UK consent](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/how-do-we-manage-consent-in-practice/) and [California GPC guidance](https://oag.ca.gov/privacy/ccpa/gpc). Assess other US state rules based on actual audience and processing.

### Lighthouse

Three mobile homepage runs on the local production build returned performance scores of 87, 65 and 79. Accessibility was 100 and cumulative layout shift was 0 in all three. Total blocking time varied from 520 to 4,710 ms. The first run had 1.1 s LCP and a 339 ms task attributed to the Turbopack runtime. The above-95 goal remains open. Profile main-thread work against a matched baseline on a quiet machine before release. These results do not establish a single cause.
