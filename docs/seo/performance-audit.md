# Phase 05 initial performance audit

The baseline is the Phase 04 production build for recovery checkpoint `45a570b`. A separate production build of the same site provided the synthetic article. Both ran on localhost. Desktop and mobile used separate Lighthouse profiles and three cold navigations per route. The first 42 reports are in [the baseline evidence directory](../reviews/seo-phase-05/before/). See [the performance comparison](performance-comparison.md) for the measured medians.

| Priority | Finding | Evidence |
| --- | --- | --- |
| High | The Insights headline's entrance delayed LCP even though the listing had no articles or cover to fetch. | The baseline mobile LCP median was 3.66 s. Lighthouse selected `h1#insights-heading`. The shared hero rule delayed this element 100 ms and animated it from transparent over 600 ms. The LCP trace attributed nearly all elapsed paint time to element render delay. |
| High | Every route initialized interaction code for the global chatbot and smooth scrolling before it was needed. | The layout mounted the conversation state machine, panel, composer and response contract ahead of open. Lenis was imported statically and scheduled a frame callback continuously. Browser script transfer ranged near 290–306 KiB on the baseline mobile matrix. |
| High | Hydration and route loading competed with the first paint. | Baseline bootup and main-thread audits showed script evaluation and long tasks on shared framework and app chunks. The global navigation used viewport-based route prefetch. The About statement used GSAP and ScrollTrigger in its initial client boundary. |
| Medium | Shared reveals created independent Motion component instances and hid below-fold HTML during ordinary hydration. | Services, portfolio, company cards, Insights and consultation used the wrapper. Reduced motion and no-script overrides already existed. A shared IntersectionObserver and CSS can preserve the reveal without the Motion runtime for these wrappers. |
| Medium | Homepage service styling loaded on unrelated routes. | The root layout imported the stylesheet. Its selectors belong to the homepage service grid. |
| Medium | Technology logos transferred more bytes than needed. | The live marquee used 14 transparent PNGs including the Odoo hover variant, totaling 179,429 bytes. Its duplicated slide lists reuse asset URLs and enable an uninterrupted loop. |
| Low | Existing font and content assets were already optimized. | Public routes requested one 28,356-byte locally hosted variable Geist subset with font-display swap. Other local fonts support the typography lab. Project and article covers were already small WebP files. Founder photos are absent and the existing leadership placeholders produce no requests. |

## LCP elements observed

Baseline mobile reports selected the homepage About statement, service hero introductory paragraphs, the Insights H1, the synthetic article's cover, the About route's editorial statement, and Contact's introductory copy. The same static paragraphs can vary between runs as the viewport and font paint settle. Prioritizing the synthetic article's cover is grounded in observed LCP. The public Insights listing currently has no featured cover to prioritize.

## Rendering, requests and assets

- The production build represents Home, About, Contact, the Services directory and all 15 service details, published article parameters, collection parameters and discovery files as static or prerendered routes. The chat, newsletter and enquiry endpoints run dynamically. The existing authorization, request validation and editorial safeguards remain the relevant boundaries.
- The sole font preload on public pages is the existing Latin Geist variable file. Baseline requests identify no third-party resources in the tested cold navigation windows. External booking and chat provider operations occur after explicit interaction. Open Graph and X use the existing separately fetched social image.
- Existing logos and SVGs were reviewed by role. The vendor artwork varies by brand. The optimized derivatives preserve transparency and logo variants. Replacing the raster files with traced SVGs could change official brand geometry.
- The portfolio uses responsive Next.js Image assets and browser scroll behavior. The live testimonial section only renders with approved testimonials. Globe performance was reviewed in code because this production snapshot has no approved testimonial records.
- Local production headers confirmed a one-year immutable cache for hashed JavaScript. Robots and sitemap used revalidation headers, while the static RSS and LLMS routes declared a one-year shared-cache TTL. The existing chat handler returned no-store responses. This phase keeps these policies and relies on a rebuild for editorial publication.
- Local origin latency stayed small relative to the baseline LCP bottleneck. This measures the local production server and gives no information about the unresolved production domain or real-world network latency.

## Constraints of the baseline

Lighthouse main-thread times and machine benchmark indexes varied substantially across sequential runs. They describe this test bed. The test does not establish field Core Web Vitals or long-session memory stability. A representative desktop trace with approved testimonial data and production device telemetry remain separate follow-up measurements.
