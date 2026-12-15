# SEBS Labs SEO audit · Phase 01

Audited 12 December 2026. Target production origin is `https://www.sebslabs.com`. This report separates local production-build observations from checks against the public host. No application code, hosting or public content was changed. The local recovery branch is `recovery/pre-seo-20261212` at `77e0bad`.

## Prioritized findings

| Priority | Finding | Evidence and impact |
| --- | --- | --- |
| Critical | Verify production TLS and host routing | DNS resolved the www host through the apex. HTTPS requests from this audit environment failed server-name certificate validation on the www and apex hosts. The browser research tool also could not retrieve the homepage, robots or sitemap. Confirm the certificate, DNS and HTTPS redirects independently on the hosting platform before treating the site as crawlable. Production HTTP status, metadata, index coverage and sitemap remain unverified. |
| High | Canonical host correction | `src/config/site.ts` falls back to `http://localhost:3000`. With the environment variable unset, the local production build emitted that origin in the sitemap, RSS, canonical tags and Open Graph URLs. The homepage had no canonical at all. This is a confirmed configuration risk, with live impact dependent on hosting configuration. |
| High | Explicit crawl and staging policy | The local `/robots.txt` returned 404. Root metadata defaults to index/follow, and this checkout has no repository-level environment-wide noindex rule. Hosting protections may exist and were inaccessible to this audit. |
| High | Add default social preview images | No `og:image` appeared on the 15 production-build HTML routes scanned. The article template has per-article images, but all articles are drafts and the test draft returned 404. |
| Medium | Structured data coverage and identity | Only Contact emitted JSON-LD in the scanned current routes, using `Organization`. The published-article template contains an Article and breadcrumbs graph. There is no shared organization ID, homepage WebSite schema, or AboutPage or ContactPage graph. No production article was available to validate. |
| Medium | Service intent and discoverability | Software engineering, digital experiences, AI and infrastructure are present as visible homepage offerings. Service cards link to the consultation CTA. No standalone service, solution, industry, product or portfolio detail routes exist in this checkout. No indexable articles or job listings are currently available. |
| Medium | Local mobile workload | The homepage Lighthouse baseline reports 470 ms of Total Blocking Time and 52 KiB of potential unused JavaScript savings. Prioritize tracing initial execution and isolating optional interaction code before changing the approved animations. |
| Medium | No-JavaScript enquiry availability | Key heading text remained visible with script execution disabled. The Contact form itself was absent in that browser test. Test a progressive enquiry route or a visible verified fallback while preserving the current form experience. |
| Medium | Verification, conversion reporting and owner inputs | No Search Console or Bing configuration, consent-gated analytics integration, or verified contact profiles were available during the audit. The Contact UI hides unconfigured channels. A public locality appears in the footer. Confirm the business profile details with the owner before publishing richer contact or local-business information. |
| Low | Experimental AI overview | `/llms.txt` returned 404 locally. A concise public overview can list approved facts and canonical links. Keep it scoped to discovery and documentation. |
| Low | Metadata completeness on utility routes | Careers is correctly noindex while it has no openings, but it inherits the default description and homepage Open Graph URL. The typography lab is noindex/nofollow and also inherits the home Open Graph URL. Keep both out of the sitemap. |

## Route and endpoint inventory

| Surface | Baseline |
| --- | --- |
| `/` | Index/follow. Title is “Enterprise Technology Partner”. H1 is “Technology for enterprises.” No canonical. |
| `/about` | Index/follow. Unique title, description and H1. Self-canonical path resolved to the fallback host. |
| `/contact` | Index/follow. Unique title, description and H1. Self-canonical path resolved to the fallback host. Organization JSON-LD parsed. |
| `/insights` | Index/follow. Index, RSS alternate and unique heading exist. The public listing has no published articles. |
| `/insights/category/[slug]` | All nine registered categories responded. All nine currently return noindex/follow because they have no published posts. They share the intended listing template and have distinct metadata. |
| `/insights/[slug]` | One representative draft returned HTTP 404 in the production build. The repository exposes only published content to the sitemap and RSS. A true published article remains a verification gap. |
| `/careers` | Public empty-state page, noindex/follow. No JobPosting data. |
| `/lab/typography` | Public reference route, noindex/nofollow. A deployment control can restrict access if it is intended to be private. |
| `/sitemap.xml` | 200. Four entries for Home, About, Contact and Insights. No manufactured modification dates. Current fallback origin is localhost. |
| `/insights/feed.xml` | 200. Empty channel, with the localhost fallback in the channel link. |
| `/robots.txt`, `/llms.txt` | 404 in the local production build. |
| APIs and private surfaces | The checkout contains Chat, Contact and Newsletter API handlers. No admin, authentication or private dashboard page was found in the App Router inventory. |

## Verification and baseline

- Chromium scanned 15 rendered HTML routes. Each had one main H1, and that H1 was present in raw server HTML. Rendered same-site links and fragment targets produced zero failures in the sampled build. Image elements had no missing alt attributes. This check measures attribute presence and does not validate the quality of every description.
- At 320px there was no page-level horizontal overflow in the 15-route scan. The primary routes also had no desktop overflow in the 1440px no-JavaScript sample. The mobile axe check at 390px reported zero selected WCAG-tagged findings with reduced motion enabled. Automated results do not establish full WCAG conformance.
- Lighthouse 13.8.0, one mobile lab run, local production build: performance **88**, accessibility **100**, best practices **100**, SEO **100**. LCP **1.1 s**, CLS **0**, TBT **470 ms**, FCP **1.1 s**, root document response **20 ms**, page transfer **556 KiB**. These are local simulated values. Field INP, 75th-percentile Core Web Vitals, real latency and index coverage are unverified. TBT is a lab diagnostic. [PageSpeed Insights methodology](https://developers.google.com/speed/docs/insights/v5/about)
- Existing optimization includes locally hosted Geist through next/font, Next.js Image for editorial imagery, and delayed imports for chatbot messages and lead capture. The homepage uses a text hero, so verify the LCP element before adding image preload. Root-level Lenis and Motion, regional animations and chatbot initialization are candidates for trace-based review.

## Proposed implementation plan

1. **Origin and publication rules.** Centralize the production host, metadata defaults and canonical helpers. Give each supported public route a unique title, description and absolute social image. Add a preview/staging noindex control, provision host protection for private environments and keep the production sitemap aligned with actual indexability. Preserve draft and archive protections. Do not add placeholder routes.
2. **Crawler policy.** Allow public search discovery by Googlebot, Bingbot, OAI-SearchBot, PerplexityBot and Applebot, while scoping technical paths carefully. Treat ChatGPT-User as on-demand retrieval and review relevant server access rules separately. Disallow known training identifiers such as GPTBot and Applebot-Extended pending approval. Keep already-public noindex pages crawlable where needed so their directives can be read. Verify robots handling per crawler and keep private resources protected by authentication. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) · [Perplexity bots](https://docs.perplexity.ai/guides/bots) · [Applebot](https://support.apple.com/en-us/119829) · [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
3. **Entity and answer content.** Establish one Organization identity with verified fields, plus WebSite, AboutPage and ContactPage references. Add approved service definitions and use cases within existing sections. Assign core commercial service intent to the existing Services section, company and geography intent to About, conversion intent to Contact, and editorial questions to the published Insights routes. Link relevant published articles back to services. Use page-specific structured data only where visible content supports it. Add a concise public `llms.txt` and a branded 1200 × 630 social card. No hreflang until genuinely localized versions exist.
4. **Performance and accessibility.** Trace main-thread work, mobile layout and script loading, reduce hydration and deferred assets where measurements support it, and keep essential copy visible without animation. Review heading order, focus, motion and conversion fallbacks. Rerun Lighthouse under matching conditions and report lab deltas separately from production field data.
5. **Measurement and deployment preparation.** Prepare environment-based Search Console and Bing verification and consent-gated conversion events for approved analytics. Keep chatbot conversations and identities out of analytics. Require owner-supplied verification IDs, approved business details, verified social profiles and analytics consent policy. Hand off the certificate and redirect checks, index inspection, sitemap submissions and field monitoring for the eventual authorized release.

This delivery stops after the audit and proposed plan. Implementation and after-measurements follow owner approval.

