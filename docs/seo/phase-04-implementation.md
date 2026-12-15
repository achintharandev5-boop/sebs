# Phase 04 implementation

Phase 01 through Phase 03 reports were reviewed. This local phase extends the existing Insights platform and service links. The approved homepage, navigation, footer, chatbot and global visual tokens were preserved. The Git recovery branch is `recovery/pre-seo-phase-04` at `6a3c630`.

## Editorial scope

The 30 requested topics comprise 20 new drafts and 10 substantial revisions at their existing article URLs. Two additional existing drafts remain as supporting pieces. The reading manifest counts 18,691 words across 32 entries. The largest draft has 1,005 words. Many drafts are intentionally shorter than the indicative range and remain candidates for editorial expansion where owners identify a missing decision, example or source. Current pricing articles explain cost drivers and comparable scopes. They contain no unverified market quotes or company prices.

Eight categories organize Insights. The retired category slugs `technology-infrastructure`, `business-innovation` and `company-news` redirect permanently to Enterprise Technology and preserve query parameters. Article slugs stay intact. Each of the 15 approved service pages has an editorial cluster. Article pages link to explicitly mapped services, and service pages recommend only published material. Existing cards, search, category controls, related stories, reading progress, table of contents and sharing components were reused.

- [Content strategy](content-strategy.md)
- [90-day content calendar](90-day-content-calendar.md)
- [Topical authority map](topical-authority-map.md)
- [Editorial guidelines](editorial-guidelines.md)
- [Article inventory and references](article-inventory.md)

## Publishing and structured data

Public disclosure requires Published status, recorded approval, a valid chronological publication record and an effective date on or before the UTC build date. A new build evaluates newly eligible entries. Local development can show labeled Draft, In Review and Approved material. The preview flag cannot disclose drafts from a production build.

The repository supplies the listing, collection pages, article lookup, client search payload, related stories, reciprocal service links, sitemap, RSS and LLMS.txt. The listing uses CollectionPage with ItemList when it displays published articles. Published article pages emit BlogPosting and BreadcrumbList using the organization publisher ID `https://www.sebslabs.com/#organization`. Editorial previews have no public article schema. Empty collections remain noindex and outside the sitemap.

Existing AI training restrictions remain in place. Search and user-directed retrieval keep the technical route exclusions. The review compared current crawler documentation from [Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [Bing](https://www.bing.com/webmasters/help/help/which-crawlers-does-bing-use-8c184ec0), [OpenAI](https://developers.openai.com/api/docs/bots), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers), [Apple](https://support.apple.com/en-gb/119829) and [Anthropic](https://support.claude.com/en/articles/8896518). LLMS.txt is an experimental public reference and has no guaranteed discovery or citation outcome.

## Files updated

| Area | Files |
| --- | --- |
| Editorial content | `src/content/insights/*.mdx` (20 added and 10 revised), `src/lib/insights/editorial-index.ts`, `src/lib/insights/reading-manifest.ts` |
| Editorial model and build | `src/lib/insights/catalog.ts`, `src/lib/insights/repository.ts`, `next.config.ts`, `package.json`, `scripts/sync-insight-reading.mjs` |
| Insights and discovery | `src/app/insights/page.tsx`, `src/app/insights/[slug]/page.tsx`, `src/app/llms.txt/route.ts`, `src/proxy.ts`, `src/components/insights/{ArticleCard,InsightsIndex,InsightsListing}.tsx` |
| Service linking | `src/lib/services/article-links.ts`, `src/components/services/ServiceDetail.tsx` |
| Verification and documentation | `tests/insights.test.mjs`, `tests/editorial-workflow.test.mjs`, the six Phase 04 reports |

## Verification

- ESLint, standalone TypeScript, preview build, production build and all 48 automated tests passed.
- Raw server checks verified metadata, canonicals, noindex protections, schemas, sitemap XML, RSS and LLMS.txt. The production sitemap contained 19 canonical URLs and the preview sitemap was empty. The production pass checked 74 distinct internal links and fragment targets. All 32 real drafts returned HTTP 404 and remained absent from public outputs.
- A separate build of a synthetic fixture confirmed that one approved published record appeared in server HTML, category results, search data, the sitemap, RSS, LLMS.txt, a service recommendation and article schema. Approved-only, in-review, future-dated and archived fixtures returned HTTP 404. No real record was published for testing.
- The local editorial preview was checked at 1440, 768, 390 and 320 px for the Insights listing, the AI Automation collection and the automation platform comparison article. These routes had no horizontal overflow. Automated axe checks of main content at 320 px returned zero violations for the selected WCAG tags. Full conformance requires manual review.
- Browser checks confirmed that article table-of-contents links resolve to visible heading IDs and that the isolated production search returns matching results and announces the empty-results state after an unmatched query.

### Performance

Local Lighthouse 13.8.0 mobile runs used headless Edge, with one measurement per route. The listing used its current empty publication state. The article used the synthetic fixture with a real cover asset and short test content.

| Route | Performance | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: |
| `/insights` | 89 | 3.64 s | 0 | 114 ms |
| Isolated published article fixture | 99 | 2.11 s | 0 | 48 ms |

The listing missed the 2.5 s LCP target in this run. Real-user measurements and comparable Phase 03 Insights measurements are unavailable. A populated listing and a full-length published article may produce different results.

## Approval and production status

All articles are drafts awaiting owner review. Production TLS remains unresolved. No deployment, DNS or hosting changes, sitemap submission or publication was made.
