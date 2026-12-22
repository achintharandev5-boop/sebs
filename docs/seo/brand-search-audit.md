# SEBS Labs brand search review

22 December 2026 · Local build pending approval · No push, deployment, indexing request or live validation submission

## What is actually live

The audit used read-only HTTPS GET requests to [the canonical homepage](https://www.sebslabs.com/), all 20 URLs in the [sitemap](https://www.sebslabs.com/sitemap.xml), their linked destinations and the declared image assets. The reported search appearance came from the owner. No access to Google's selected favicon, crawl history, ranking signals or Search Console account was available.

The working tree started at 339513d with the earlier SEO work in fbfa991. The outstanding source edits were mobile layout, navigation, chat and responsive image changes, plus local review material. No pending changes to the SEO helpers, sitemap, robots or verification configuration were found before this audit. The live responses confirm the earlier SEO work is present. The older audit's references to an empty live sitemap and site-wide noindex are superseded by these measurements.

| Signal | Production at audit time | Optimized local build |
| --- | --- | --- |
| Homepage title | SEBS Labs &#124; Software Development, AI & IT Services | SEBS Labs – Technology Drives Growth |
| Description | Based in Colombo, Sri Lanka, SEBS Labs builds custom software, AI automation and cloud infrastructure for startups, small businesses and enterprises worldwide. | SEBS Labs builds intelligent software, AI automation and enterprise technology solutions for ambitious businesses in Sri Lanka and worldwide. |
| WebSite | SEBS Labs, alternate sebslabs.com | SEBS Labs, alternates SEBS and SEBS LABS |
| Branding | SEBS Labs in og:site_name and publisher data, uppercase visual wordmark | Same, with branded homepage WebPage name and synchronized OG and Twitter title and description |
| Icons | Next-generated ICO query string, 192, 512, 32 and 16px PNGs, Apple icon | Explicit stable ICO, 96 and 48px PNGs, SVG and Apple icon. Older PNG paths remain available |
| Organization | Legal name, 512px logo, Colombo, LK, four social profiles, no telephone or email emitted | Also alternate names, WhatsApp business enquiry URL and the existing TechBehemoths profile. AboutPage references the organization as its main entity |
| Indexability | 20 unique indexable sitemap pages | Same 20. Only the homepage title and description changed |
| Internal links | 541 link instances on the 20 pages, 32 destinations, no missing anchors | Same URLs and counts. Service links reference their visible category headings for assistive technology |

## Interpretation

**Globe.** The existing declared icons and bare ICO responded with HTTP 200 and image MIME types. Both large PNGs already met Google's size guidance. The new 48px, 96px and SVG paths returned 404 on production because they were absent and undeclared. This does not explain the globe by itself. The transparent lime artwork had poor contrast on white. The new assets use the exact geometric mark from the official standalone SVG on a padded dark tile. The app-directory ICO was moved to the public directory to avoid an additional automatic declaration. [Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search) describes crawl requirements and makes no display guarantee.

**Domain as name.** Production explicitly offered the domain as an alternate. Google can select an alternate or derive a name from other signals. This is a plausible contributor, not a confirmed diagnosis. The homepage now gives one WebSite node with the requested alternatives, canonical root and consistent publisher. See [Google site names](https://developers.google.com/search/docs/appearance/site-names).

**Sitelinks.** No missing direct link, broken canonical, redirected internal destination or sitemap omission was identified for the priority pages. The existing homepage services shortcut still scrolls to its section. The footer separately links to the full Services page. All 19 other indexable pages are reachable from the homepage. [Google selects sitelinks automatically](https://developers.google.com/search/docs/appearance/sitelinks). No special sitelink markup, hidden links, fabricated pages or changes to visible navigation were added.

| Homepage link | Canonical path | Live and local |
| --- | --- | --- |
| About Us | /about | 200, indexable |
| Services | /services | 200, indexable |
| AI Automation | /services/ai-automation | 200, indexable |
| Custom Software Development | /services/custom-software-development | 200, indexable |
| Insights | /insights | 200, indexable |
| Contact Us | /contact | 200, indexable |

**Company recognition.** The stable identifiers are https://www.sebslabs.com/#organization and https://www.sebslabs.com/#website. SEBS (Private) Limited, the Colombo locality and country LK, the existing logo, business description and supplied Facebook, Instagram, LinkedIn and X profiles are preserved. The WhatsApp link uses the owner-provided number +94 70 687 6719. It does not imply voice service. The [TechBehemoths profile](https://techbehemoths.com/company/sebs) is the same URL as the existing verification badge. A direct request encountered a 403 challenge, so profile content and ownership were not independently verified. No street, postcode, unconfirmed email, TikTok URL, awards or ratings were inferred. [Organization data](https://developers.google.com/search/docs/appearance/structured-data/organization) helps identification but does not guarantee a knowledge panel.

## Verification evidence

| Resource | Production | Local production mode |
| --- | --- | --- |
| /favicon.ico | 200 image/vnd.microsoft.icon | 200 image/x-icon with 16, 32 and 48px entries |
| /favicon-48x48.png and /favicon-96x96.png | 404 | 200 image/png |
| /favicon.svg | 404 | 200 image/svg+xml |
| /apple-touch-icon.png and legacy PNGs | 200 image/png | 200 image/png |
| /images/seo/sebs-labs-brand.png | 200 image/png | Identical bytes |
| /sitemap.xml and /BingSiteAuth.xml | 200 application/xml | Identical bytes |
| /robots.txt and /bb8571ca0b0f3351e5a8c29de9bfd4bc.txt | 200 text/plain | Identical bytes |

- Googlebot and Googlebot-Image user-agent probes found no crawl restriction for the homepage or declared icons. The [robots policy](https://www.sebslabs.com/robots.txt) allows these paths. The proxy matches only service and Insights detail patterns. A user-agent probe cannot establish treatment of verified crawler IPs.
- All 32 local public HTML routes returned 200 with unique titles and descriptions and a single H1. All 833 internal link instances resolved, including fragment targets. The 12 intentionally excluded pages retain noindex, follow. These are Careers, three legal pages and eight empty Insights categories. Portfolio remains a homepage section. No published article route was available.
- The 20 indexable pages on each build passed HTML assertions for self-canonicals, indexing, heading order, Open Graph, Twitter metadata and linked JSON-LD identities. Checked 19 internal breadcrumb trails, 15 Service nodes, 15 catalog items and three leadership Person records. Parsed all local JSON-LD. These checks validate the emitted HTML and graph relationships, without a third-party rich results submission.
- Google verification metadata was absent in both homepage responses. The existing production-only verification environment hook is unchanged. Domain verification can be DNS-based. The owner's Search Console status was not independently checked. No DNS, GitHub Actions or IndexNow settings changed.
- The existing social preview bitmap still says “Technology for enterprises.” Its alt text describes the actual image. The OG title and description use the new wording. Updating the artwork would require a separate design decision.
- Local production build with VERCEL_ENV=production passed. TypeScript passed. ESLint returned zero errors and four pre-existing unused-variable warnings in the modernize hook. All 74 automated tests passed, including production/preview policy, IndexNow and two new icon checks. Git whitespace check passed.

## Files and release boundary

Changes cover src/app/layout.tsx, src/app/page.tsx, src/config/site.ts, src/lib/seo/metadata.ts, src/lib/seo/structured-data.tsx, src/components/sections/ServicesShowcaseSection.tsx and the profile URL binding in src/components/sections/SiteFooter.tsx. Assets include public/favicon.svg, public/favicon.ico replacing src/app/favicon.ico, six favicon PNG sizes and public/apple-touch-icon.png. Tests are in tests/brand-assets.test.mjs. Existing mobile edits remain in place.

After approval and release, recheck the final public icon responses, canonical HTML and robots rules. Inspect the canonical homepage in Search Console and confirm the selected canonical and last crawl. Allow time for recrawling and processing. Check brand searches across devices and markets. Google controls the resulting name, icon, entity presentation and sitelink selection.
