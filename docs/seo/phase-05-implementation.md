# Phase 05 implementation

The Phase 04 site was checkpointed before edits at `recovery/pre-seo-phase-05`, commit `45a570b`, with `6a3c630` as its parent. This phase was implemented and verified locally.

- [Initial performance audit](performance-audit.md)
- [Before-and-after measurements](performance-comparison.md)
- [Bundle and asset analysis](bundle-analysis.md)
- [Performance regression checklist](performance-regression-checklist.md)
- [Lighthouse reports and screenshot pairs](../reviews/seo-phase-05/)

## Changes

- NEX uses a lightweight toggle and SVG on initial render. Its first open requests the conversation interface. Message rendering and lead capture retain their lazy boundaries. The conversation stays mounted once opened, preserving its state across minimize, expand and internal navigation. Requests still start only when a visitor sends a message.
- Above-the-fold headlines paint without an entrance delay. Below-the-fold reveals use a shared native observer and compositor-friendly CSS. Content remains in the server HTML. The homepage and About page editorial statements are Server Components. Their existing GSAP scroll timelines load as the statement approaches the viewport.
- Lenis loads after desktop wheel interaction, schedules frames only during an interaction, and resets on tab hide. The first wheel interaction retains native behavior while the optional script loads. Decorative background, marquee, globe and NEX work pauses when the tab is hidden. Viewport and reduced-motion checks remain in place.
- The main navigation stops eager viewport-based prefetch of destination pages. All links and keyboard interactions remain available. Styles specific to the homepage service cards load with that section.
- The 14 ecosystem PNGs used by the homepage now have smaller lossless WebP derivatives. The article cover identified in LCP gets high fetch priority. Existing Geist typography, responsive images and social assets are retained.
- Contact renders the default form fields before reading the optional category query. Storage verification still gates attachments. The schema is loaded when the visitor submits, and the server independently validates the enquiry. No contact or chat provider credentials are used in the benchmark.

## Files

| Area | Files |
| --- | --- |
| Global navigation and motion | `src/app/layout.tsx`, `src/components/layout/EnterpriseNav.tsx`, `src/components/providers/MotionProvider.tsx`, `src/hooks/observeViewport.ts`, `src/hooks/useViewportVisibility.ts`, `src/styles/design-system.css`, `src/styles/enterprise.css` |
| Section effects | `src/components/sections/{MotionSection,ScrollReveal,FooterSurface,AboutSection,EditorialReveal,ServicesShowcaseSection,TestimonialsGlobe,TechnologyEcosystem}.tsx`, `src/components/sections/editorial-motion.ts`, `src/app/about/AboutIntro.tsx` |
| NEX | `src/components/chatbot/{ChatbotProvider,ChatbotToggle,ChatbotControls,ChatbotConversation}.tsx`, `src/components/chatbot/chatbot.css` |
| Media | `src/app/insights/[slug]/page.tsx`, 14 `public/images/ecosystem/*.webp` derivatives |
| Contact | `src/app/contact/{page,ContactForm}.tsx`, `src/lib/contact/{providers,enquiry-schema,enquiry-options}.mjs` |
| Verification | `eslint.config.mjs`, `tsconfig.json`, `tests/phase-05-performance.test.mjs`, `tests/homepage-redesign-checkpoint-a.test.mjs`, five Phase 05 reports and the review evidence |

## Verification and results

- ESLint, TypeScript, all 52 automated tests, preview build and production build passed. Raw-server verification covered metadata, canonicals, JSON-LD, crawlers, sitemap, LLMS.txt, RSS, social images and 74 internal links or fragment targets. The preview routes stayed noindex and all 32 real draft article URLs stayed private. An isolated published fixture passed category, search, RSS, sitemap, LLMS.txt and service recommendation checks.
- The seven measured routes had Lighthouse medians of 99–100 on mobile and 100 on desktop. Median mobile LCP ranged from 0.92 to 1.15 s. Mobile TBT ranged from 47 to 109 ms. CLS medians were zero for every route. Insights mobile LCP fell from 3.66 to 0.92 s, and its script transfer fell from 299.1 to 177.4 KiB. The public empty Insights listing retains its intentional noindex policy and scores 66 in Lighthouse SEO. All other tested routes scored 100 for accessibility, best practices and SEO.
- The 14 screenshot pairs were byte-identical at 1440 and 390 px after the page settled. The seven representative pages and all 15 service details fit the nine required viewport widths. The selected axe rules found zero main-content violations on the representative routes. Browser testing covered mobile navigation, NEX focus and delayed requests, conversation persistence on navigation, enquiry category preselection and validation, portfolio keyboard and touch navigation, deferred editorial effects, and pausing the ecosystem marquee outside its viewport and under reduced motion. Chat API streaming and failure behavior were covered by automated tests. A live AI provider and physical mobile keyboard were outside the local runs.
- Production mode still requires approved testimonials before rendering their section. It was reviewed in code, including pausing the globe outside its viewport, when the tab is hidden, and under reduced motion. Lighthouse here cannot estimate populated testimonial or long-session real-user performance.

## Production status

Production TLS remains unresolved. The live website, DNS, hosting, sitemap submission and editorial publication were untouched. Acceptance of lab performance tradeoffs and verification with production traffic remain owner decisions.
