# SEBS Labs SEO · Phase 03 implementation

## Scope and recovery

Added the `/services` hub and 15 service detail routes, each matched to the existing approved catalogue before inclusion. The homepage service cards and About capability cards gained destinations without changes to the site’s layout or navigation. Services reuse the existing Geist typography, design tokens, buttons, footer, consultation CTA and site-wide chatbot.

The local recovery branch is `recovery/pre-seo-phase-03` at `2f8ff00`. It captures the approved Phase 02 worktree, including uncommitted files. No production deployment, DNS or hosting changes, draft publication or sitemap submission took place.

## Deliverables

- [Service page inventory](service-page-inventory.md)
- [Keyword strategy and assumptions](keyword-strategy.md)
- [Answer engines, company entity and crawler policy](aeo-geo-strategy.md)
- Services directory screenshots · [desktop](../reviews/seo-phase-03/services-desktop.png) · [mobile](../reviews/seo-phase-03/services-mobile.png)
- AI Agents detail screenshots · [desktop](../reviews/seo-phase-03/ai-agents-desktop.png) · [mobile](../reviews/seo-phase-03/ai-agents-mobile.png)

## Changes

| Area | Files |
| --- | --- |
| Editorial repository | `src/lib/services/content.ts`, `src/lib/services/repository.ts`, `src/lib/services/article-links.ts` |
| Routes and rendering | `src/app/services/layout.tsx`, `src/app/services/page.tsx`, `src/app/services/[slug]/page.tsx`, `src/app/services/services.css`, `src/components/services/ServiceBreadcrumbs.tsx`, `src/components/services/ServiceDetail.tsx` |
| Linking | `src/components/sections/ServicesShowcaseSection.tsx`, `src/styles/homepage-redesign.css`, `src/app/about/AboutContent.tsx`, `src/app/insights/[slug]/page.tsx` |
| Indexing and entity | `src/app/sitemap.ts`, `src/app/llms.txt/route.ts`, `src/lib/seo/policy.mjs`, `src/lib/seo/structured-data.tsx`, `src/proxy.ts` |
| Tests | `tests/service-pages.test.mjs`, `tests/homepage-redesign-checkpoint-a.test.mjs` |

The homepage links directly to all 15 service details and to the four corresponding directory groups, with regular HTML links for crawlability. About points to relevant groups and details. Each detail links to related services and to Contact. Published Insights articles display matching service links by editorial category. All current articles remain drafts, so live article cross-links could not be observed in production-mode HTML.

## Search and crawling

- The production-mode sitemap has 19 URLs: Home, About, Contact, the Services hub and 15 verified details. Preview emits an empty sitemap and noindex/nofollow in metadata and the HTTP header. An unknown service and a representative draft returned HTTP 404.
- All service pages have unique titles and descriptions, self-referencing absolute canonicals, site-branded Open Graph and X images, and inherited environment-aware index directives.
- The Services hub uses CollectionPage, BreadcrumbList and OfferCatalog, which is an ItemList subtype. Every detail emits Service and BreadcrumbList plus the shared WebPage graph. Providers refer to `https://www.sebslabs.com/#organization`. The published article template uses BlogPosting, an Article subtype. The visible service FAQs have no FAQPage markup.
- The LLMS response reads directly from the verified repository and contains all 15 linked descriptions. Search and user-retrieval agents share the existing technical route exclusions. Existing training restrictions were preserved.

## Mobile Lighthouse comparison

Local Lighthouse 13.8.0 runs using the same mobile preset and headless Edge. One run was taken per row, before the final CSS adjustment that made list markers visible. The service pages did not exist before Phase 03. Main-thread timing varies with the machine and running workload.

| Route and build | Performance | LCP | CLS | TBT | Transfer |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage · Phase 02 | 86 | 1.1 s | 0 | 550 ms | 556 KiB |
| Homepage · Phase 03 | 88 | 1.1 s | 0 | 470 ms | 557 KiB |
| Services hub · Phase 03 | 92 | 0.9 s | 0 | 340 ms | 369 KiB |
| AI Agents detail · Phase 03 | 84 | 0.9 s | 0 | 650 ms | 381 KiB |

LCP and CLS met the requested lab thresholds. None of the measured pages met the 95 performance or sub-200 ms TBT targets. The long-task report identified main-thread costs in shared Next.js/client chunks. The new service content has no client component, third-party script or image dependency. Further work on shared runtime costs would need measurement and review against the approved interaction design. Real-user field metrics remain unmeasured.

## Verification and production blockers

- Lint, standalone TypeScript checks, automated tests, preview build and production build passed.
- Raw server HTML, unique canonicals, robots directives, OG and X metadata, structured data references, service and draft HTTP status, XML sitemap and LLMS service inventory passed. A local audit checked 76 distinct internal links and fragments.
- Chromium checked all 16 service pages at 1440, 768, 390 and 320 px without horizontal overflow. The automated axe run found no violations for the selected WCAG tags on the service content. A no-JavaScript check confirmed the AI Agents comparison and FAQ remained visible. Automated scans do not establish full WCAG conformance.
- The public TLS issue remains unresolved. The certificate, hostname coverage, redirect chain and deployment checklist are recorded in the [Phase 02 report](phase-02-implementation.md). Public indexing, crawler access and search visibility remain unverified pending an authorized release.

