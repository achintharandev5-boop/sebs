# SEBS Labs SEO audit and release review

22 December 2026 · Local production build · Awaiting owner approval

## Executive summary

All 20 URLs in the production sitemap returned HTTP 200, identified themselves as canonical, and allowed indexing. Every public page was reachable from the homepage. The crawl covered 541 internal link instances and 32 unique destination paths, including intentionally excluded pages. After the fixes it found no unresolved paths or fragments. No deployment, push, DNS change, Search Console submission or public validation request was made.

Local validation establishes what this build emits. The last live audit found an empty sitemap and site-wide noindex. Those findings remain unverified on the live domain until a fresh production release is checked. The [sitemap audit](sitemap-fetch-report.md) records the prior findings. Do not interpret this report as evidence that Google has indexed the site.

## Findings and changes

| Area | Finding and action |
| --- | --- |
| Brand | The original data used inconsistent capitalization and depended on optional social variables. Organization, WebSite, social metadata and publisher references now use SEBS Labs. The visible uppercase wordmark stays unchanged. |
| Organization | The organization ID is `https://www.sebslabs.com/#organization`. The graph includes the legal name SEBS (Private) Limited, Colombo and country LK from the footer, a description, the existing logo and four public profiles. Email and telephone require valid configured values. Leadership uses the same organization ID for the three existing Person records. |
| WebSite | The homepage declares SEBS Labs, alternate name sebslabs.com, canonical URL, English language and publisher. Internal pages reference the same website ID. See [Google site names](https://developers.google.com/search/docs/appearance/site-names) and [organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization). |
| Social identity | The footer and sameAs now share [LinkedIn](https://www.linkedin.com/company/sebslabs/), [Facebook](https://www.facebook.com/profile.php?id=61584487451279), [Instagram](https://www.instagram.com/sebslabs_/) and [X](https://x.com/sebs_labs). These are the site's supplied URLs. Profile ownership was not independently authenticated. TikTok has no confirmed URL. WhatsApp is a messaging destination. Both are excluded from sameAs. |
| Favicon and logo | Verified the local 512 × 512 brand PNG visually and by byte comparison with the 512px favicon. The 192px and 512px icons are listed ahead of the smaller PNGs. The existing ICO and Apple icon remain available. All eight icon, logo and preview image endpoints returned images. Check the [favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search) after release. |
| Page hierarchy | Retained the visible heading text. Each page has one H1 and no skipped heading levels in the rendered outline. Added a semantic homepage header, connected headings with existing labels and descriptions, named service main regions and gave service links descriptive accessible text. |
| Internal links | The homepage links to all 19 other indexable pages. The Services index links to all 15 offerings. Existing related-service links and service categories remain. Replaced stale `/contact#enquiry` references with `/contact` because the booking page has no enquiry fragment. Configured booking overrides and Cal.com remain unchanged. |
| Breadcrumbs | Added missing hierarchy to About, Insights and Contact. Verified one linked BreadcrumbList per internal page, ordered from Home to the canonical current page. Service detail trails include Services. Existing visible breadcrumbs were retained. See [breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb). |
| Services | All 15 detail pages have Service data with the visible service name and introduction, category, provider reference and page identity. The service catalog contains 15 corresponding offers. No invented prices, partners, aggregate ratings or reviews were added. |
| Articles | There are no published Insights articles in this build. BlogPosting is an Article subtype. A local in-memory fixture verified the headline, publication date, author and publisher identity, four-level breadcrumb and draft suppression. The fixture was never added to editorial data. See [article guidance](https://developers.google.com/search/docs/appearance/structured-data/article). |
| Search snippets | Service introductions previously doubled as snippet text. All 20 pages now have distinct titles and descriptions. Titles span 46–56 characters and descriptions 143–159. The language reflects actual services, Sri Lanka, international work, and the needs of startups, small businesses and enterprise teams. Search engines can rewrite snippets. |
| Social sharing | Verified page-specific Open Graph and X titles and descriptions, site name, X account, canonical destination, image URL and alternative text. The 1200 × 630 PNG remains the existing shared image. Its artwork reads “Technology for enterprises.” Its alt text describes that artwork. A new social graphic would require separate creative approval. |
| Crawl controls | Preserved sitemap generation, canonical origin, Vercel production detection, robots rules and exclusions. Portfolio remains a homepage section. Empty Insights categories, draft publications, the careers placeholder, review-stage legal pages, developer routes and APIs stay outside the sitemap. |

## Rendered metadata inventory

Each path below uses `https://www.sebslabs.com`. The inventory was extracted from the final local production HTTP responses.

| Path | Title | Meta description |
| --- | --- | --- |
| `/` | SEBS Labs \| Software Development, AI & IT Services | Based in Colombo, Sri Lanka, SEBS Labs builds custom software, AI automation and cloud infrastructure for startups, small businesses and enterprises worldwide. |
| `/about` | About SEBS Labs \| Software & IT Team in Sri Lanka | Meet the leadership behind SEBS Labs in Colombo, Sri Lanka. Explore our approach to software engineering, artificial intelligence and IT infrastructure. |
| `/contact` | Contact SEBS Labs \| Discuss Your Software or IT Project | Book a consultation with SEBS Labs in Colombo, Sri Lanka. Discuss your software, AI or IT infrastructure project and the next steps for your business. |
| `/insights` | Software, AI & IT Infrastructure Insights \| SEBS Labs | Browse SEBS Labs Insights by topic, from AI automation and software engineering to cloud infrastructure, cybersecurity and digital transformation. |
| `/services` | Software, AI & IT Services in Sri Lanka \| SEBS Labs | Explore 15 services for businesses in Sri Lanka and worldwide, from mobile apps and SaaS development to AI automation, cloud, cybersecurity and IT support. |
| `/services/custom-software-development` | Custom Software Development in Sri Lanka \| SEBS Labs | Replace spreadsheet handoffs with custom business software. SEBS Labs builds approval workflows, reporting tools and integrations around your operations. |
| `/services/web-application-development` | Web Application Development for Businesses \| SEBS Labs | Build secure customer portals and internal web applications with sign-in, role-based access and workflows for managing business records across devices. |
| `/services/saas-development` | SaaS Development for Startups & Businesses \| SEBS Labs | Plan a subscription software product with SEBS Labs. Explore tenant isolation, account onboarding and the infrastructure needed to operate a SaaS platform. |
| `/services/api-system-integration` | API Development & System Integration \| SEBS Labs | Connect business applications through APIs. Plan data ownership, validation, error handling and reliable information exchange across your systems. |
| `/services/website-development` | Business Website Development in Sri Lanka \| SEBS Labs | Plan and launch a business website with clear navigation, content publishing tools and enquiry forms. Explore the SEBS Labs website development process. |
| `/services/mobile-app-development` | Mobile App Development in Sri Lanka \| SEBS Labs | Turn field tasks and customer self-service into mobile workflows. Explore how SEBS Labs plans, builds and integrates mobile apps for your business. |
| `/services/ui-ux-design` | UI/UX Design for Web & Mobile Apps \| SEBS Labs | Design web and mobile interfaces around customer and staff tasks. Explore user flows, prototypes and usability improvements for digital products. |
| `/services/ai-automation` | AI Workflow Automation in Sri Lanka \| SEBS Labs | Automate repetitive tasks while keeping people in control of exceptions. Connect AI to your existing business systems, approval steps and data. |
| `/services/ai-agents` | AI Agent Development for Enterprises \| SEBS Labs | Build AI assistants that answer questions and take approved actions using your business data. Define access limits, escalation rules and human review. |
| `/services/cloud-devops` | Cloud Infrastructure & DevOps Consulting \| SEBS Labs | Plan cloud deployments, automate software releases and prepare for outages. SEBS Labs helps teams balance availability, recovery needs and operating costs. |
| `/services/networking-infrastructure` | Business Network Infrastructure in Sri Lanka \| SEBS Labs | Connect offices and branches with business networks designed around traffic, segmentation and resilience. Explore network planning and implementation. |
| `/services/hardware-solutions` | Business IT Hardware Solutions in Sri Lanka \| SEBS Labs | Choose IT hardware for your team and infrastructure. Plan device compatibility, rollout and ongoing support around business workloads and budgets. |
| `/services/cybersecurity` | Business Cybersecurity Services in Sri Lanka \| SEBS Labs | Prioritize security work for your business. Review access controls, endpoint protection, recovery planning and incident readiness with SEBS Labs. |
| `/services/it-support` | IT Support & Maintenance in Sri Lanka \| SEBS Labs | Plan IT support for small businesses and enterprise teams in Sri Lanka. Define maintenance needs, support coverage and escalation for devices and software. |
| `/services/technology-consulting` | IT Strategy & Technology Consulting \| SEBS Labs | Evaluate technology options before you invest. Map business requirements, system dependencies, delivery risks and costs with the SEBS Labs team. |

## Performance and Core Web Vitals

A local Chromium run sampled six page templates at 1440 × 900 and 390 × 900. Each test used a new browser context, local production assets, no network or CPU throttling, a two-second wait after load and one consent dismissal followed by a 700ms observation window. The figures below are a single lab sample per combination. Transfer includes same-origin document and resource timing data, including any early prefetches. JavaScript is a subset. Interaction is the longest recorded event duration with an interaction ID for that click or tap. No horizontal overflow was observed.

| Route | Desktop LCP ms | Mobile LCP ms | Desktop / mobile interaction ms | Desktop / mobile transfer KiB | Desktop / mobile JS KiB |
| --- | ---: | ---: | --- | --- | --- |
| / | 316 | 76 | 32 / 64 | 574 / 487 | 222 / 178 |
| /services | 164 | 124 | 56 / 80 | 303 / 303 | 178 / 178 |
| /services/ai-automation | 140 | 192 | 48 / 80 | 310 / 301 | 178 / 178 |
| /about | 168 | 92 | 56 / 64 | 384 / 330 | 222 / 178 |
| /insights | 224 | 188 | 56 / 80 | 316 / 316 | 180 / 180 |
| /contact | 92 | 172 | 48 / 88 | 297 / 297 | 175 / 175 |

All 12 samples recorded zero unexpected layout shift during observation. The largest accumulated time above 50 ms across long tasks was 23 ms on the desktop homepage. The homepage had the largest transfer and request count, with 62 desktop and 58 mobile resource entries. Review the carousel assets and font loading first if real-user loading is slow. Keep the existing animations and measure against a baseline before changing asset delivery. The SEO implementation adds no third-party runtime or tracking script.

These measurements do not establish field LCP, CLS or INP. Local hosting, fast CPU, consent UI and page animations can affect the observed candidates. A single consent interaction cannot represent visit-wide responsiveness. After approval, compare mobile and desktop field data at the 75th percentile in Search Console or CrUX. [Google's Core Web Vitals guidance](https://developers.google.com/search/docs/appearance/core-web-vitals) gives targets of LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1.

## Validation and release priorities

1. **Build and tests passed.** Next.js production build completed with VERCEL_ENV=production. All 64 tests passed. TypeScript passed. ESLint returned zero errors and four pre-existing unused-variable warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`.
2. **Local crawler checks passed.** The sitemap and robots endpoints returned 200 with XML and plain text respectively. Parsed the XML namespace, checked uniqueness, and verified the sitemap declaration, Googlebot access, canonical links, HTML robots directives and response headers. Preview and development behavior remains covered by environment tests.
3. **Structured data passed local checks.** Parsed the JSON-LD blocks from all 20 HTML responses and checked types, URLs, references, social links, breadcrumbs, catalog counts and service names against rendered content. These checks do not constitute validation by Google or an exhaustive Schema.org conformance test.
4. **After approval and deployment**, check the live homepage, About, Services, a service detail, Insights and Contact with [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/). Use URL Inspection to check rendered output and Google's selected canonical, verify production headers and submit the sitemap. Check the first real article when approved and published.
5. **Editorial priority.** Insights currently shows an empty collection. Obtain editorial approval for original, useful articles and link them to relevant service pages. No article was published as part of this audit. Use Search Console query and country data to prioritize topics for Sri Lankan and international audiences. No ranking, search volume or traffic estimates were fabricated.
6. **Measure outcomes.** Compare branded searches, non-brand service queries, impressions, clicks and international versus Sri Lankan traffic over comparable 28-day periods. [Google generates sitelinks automatically](https://developers.google.com/search/docs/appearance/sitelinks). The validated site hierarchy improves discovery signals without guaranteeing sitelinks, recognition, rankings or rich results.
