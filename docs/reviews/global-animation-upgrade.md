# SEBS Labs global animation upgrade

Owner review • 15 December 2026 • Local builds only

## Scope and recovery

The local Git branch `recovery/pre-global-animation` at `9fb8cbb` captures the pre-edit source, assets, tests, packages, database, scripts and SEO docs. A separate index preserved the original staging area. The checkpoint excludes historical review artifacts, logs and the pre-existing unstaged tsconfig change. No deployment, infrastructure change, site dependency install or production content change was made.

The active home route has the hero, About, Services, Technology Ecosystem, Selected Work, conditional Testimonials, Consultation and footer. The root layout owns navigation, NEX and optional consent UI. Selected Work retains its carousel. No retired sections were reinstated.

## Recordings

- [Desktop production tour, 1440 × 900](global-animation/desktop.webm)
- [Mobile production tour, 390 × 844](global-animation/mobile.webm)
- [Desktop testimonial preview with keyboard input](global-animation/testimonials-desktop.webm)
- [Mobile testimonial preview with a touch swipe](global-animation/testimonials-mobile.webm)

The tours cover home, NEX, About, Services, AI Agents, Contact and Insights. The development-only carousel uses the site's existing labeled placeholders. Production has no approved testimonials or published articles. The public Insights recording therefore shows the empty state. No draft or invented customer content was published.

## Implementation

- The header enters from above and changes to dark glass after 12 px of scrolling. The original CTA component supplies pointer-only magnetism. Link underlines, arrow motion and glow use CSS. The previous wheel interception was removed to keep browser scrolling native.
- WordReveal renders the hero and consultation text on the server with real word spacing. CSS masks reveal words in sequence. Existing ambient lights and marquees keep their visibility and pause controls. Parallax uses CSS view timelines where supported.
- The editorial statement uses a lazy GSAP ScrollTrigger timeline with purple keyword accents and icon rotation. Supported phones use native scroll timelines for the words and icons. Reduced motion leaves the paragraph readable. No section pins or scroll locks were added.
- Home service cards retain the four category SVGs. Brackets move together, the display slides, connected nodes pulse and the two server lights flash in sequence. Pointer position updates the light once per animation frame. The directory keeps its existing arrow icons.
- The testimonial track dims adjacent slides. It retains focus, interaction and visibility guards, touch scrolling, keyboard controls, looping, pause and the existing canvas globe. Footer lists stagger independently. The wordmark retains the original mixed-case “SEBS Labs” spelling, size and legal links.
- The NEX panel now springs into view on its first lazy mount. Existing breathing, blinking, floating, pointer tilt and message entries remain. The conversation stays in the shared root layout.
- About retains the introduction, vision and mission, values, capabilities, leadership, global presence, careers and consultation. The portrait treatment supports the existing placeholders. Service details stagger feature lists and use native, initially expanded FAQ disclosures. Browsers without animated disclosure sizing still toggle normally.
- Contact channel, field and feedback animations leave control availability unchanged. Insights retains its publication gates, category links, search, sorting and reading tools. Article headers and result lists use entrance transitions. Careers uses the shared header and status reveal.
- Reusable behavior lives in the existing ScrollReveal, MotionSection, EditorialReveal, CTA and marquee components, the new WordReveal, the route-aware MotionProvider and motion.css. Text masks, stagger groups and items, border light, parallax and page entrances are CSS and observer utilities. No page-wide exit overlay delays navigation.

## Verification

- Both local Next builds generated 45 pages. SEO_DEPLOYMENT_ENV was set to preview and then production with the canonical site origin for production.
- ESLint, TypeScript and 57 Node tests passed. Browser tooling was installed separately in a temporary directory.
- [Viewport results](global-animation/viewports.json) cover home, About, Services, AI Agents, Contact, Insights and Careers at widths of 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320 px. Each was checked in both motion modes in headless Edge. All 126 combinations fit the document width and the footer bounds where present. No running animations longer than 10 ms were detected in the reduced-motion samples.
- Main content remained readable with scripting disabled on all seven paths. The first FAQ closed in both motion modes. In the hydrated development preview, ArrowRight and a simulated touch swipe each advanced the active indicator from one to two.
- The layout checks specifically delayed the Geist request. The Services heading and description had changed line counts during the font swap. Equivalent em widths stabilized both. On phones the Insights filter pills now allow for wider fallback glyphs.
- These are local lab samples. No real enquiries, chat messages or newsletter subscriptions were sent. The checks did not exercise a live provider, a published article, every service slug, physical devices or browser engines beyond Chromium.
- [Interaction checks](global-animation/interactions.json) confirm the mobile native and desktop GSAP text progression, glass header and running, paused, resumed and offscreen marquee states. The NEX panel was absent before opening. An unsent draft survived client navigation to About.

## Performance against Phase 05

Each cell compares the [Phase 05 median](../seo/performance-comparison.md) with the [current local measurement](global-animation/verified/). Lighthouse 13.8.0 used headless Edge, default simulated mobile and the Phase 05 desktop settings of 1350 × 940, 40 ms RTT, 10,240 Kbps and 1× CPU. Current mobile figures are medians of three runs. Desktop figures use one run per route. The current benchmark used the performance category on loopback, except for [Insights](global-animation/insights-full/) where the table uses the full Phase 05 category set after the final CSS change. The historical baseline used three cold runs with all categories. Timing variation limits direct attribution. The old synthetic article fixture was excluded.

| Path | Device | Score | LCP ms | CLS | TBT ms | Missed targets |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| / | mobile | 100 → 97 | 1071 → 1065 | 0.000 → 0.000 | 60 → 185 | None |
| / | desktop | 100 → 100 | 449 → 314 | 0.000 → 0.003 | 0 → 26 | None |
| /services | mobile | 99 → 99 | 929 → 913 | 0.000 → 0.000 | 94 → 132 | None |
| /services | desktop | 100 → 100 | 259 → 408 | 0.000 → 0.000 | 0 → 34 | None |
| /services/ai-agents | mobile | 99 → 98 | 916 → 915 | 0.000 → 0.000 | 109 → 124 | None |
| /services/ai-agents | desktop | 100 → 100 | 258 → 253 | 0.000 → 0.000 | 0 → 21 | None |
| /insights | mobile | 100 → 93 | 923 → 928 | 0.000 → 0.000 | 47 → 333 | Score, TBT |
| /insights | desktop | 100 → 99 | 267 → 271 | 0.000 → 0.000 | 0 → 86 | None |
| /about | mobile | 100 → 100 | 1070 → 1059 | 0.000 → 0.000 | 55 → 64 | None |
| /about | desktop | 100 → 100 | 305 → 469 | 0.000 → 0.000 | 1 → 41 | None |
| /contact | mobile | 100 → 100 | 917 → 911 | 0.000 → 0.000 | 57 → 62 | None |
| /contact | desktop | 100 → 100 | 253 → 377 | 0.000 → 0.000 | 0 → 14 | None |

The acceptance targets are 95–100 performance, LCP below 2500 ms, CLS below 0.1 and TBT below 200 ms. The earlier diagnostic runs in the lighthouse and final directories preceded the font and mobile fixes. The verified directory contains the six-route sweep before the last Insights-only CSS adjustment. See insights-full and insights-recheck for that route after the change.

## Owner review

Eleven of twelve route and device samples met all four thresholds. Mobile Insights remains below the performance target. The largest element was the delayed description, so its entrance now starts at 80% opacity. This reduced median mobile LCP from 2985 ms to 928 ms. The [performance-only rerun](global-animation/insights-recheck/) returned 92, 934 ms LCP, zero CLS and 362 ms TBT. The full audit returned 93 and 333 ms TBT. Both checks exceeded the 200 ms blocking budget. The long-task reports include framework JavaScript. More profiling is needed to separate hydration cost from host variability. The Phase 05 performance goal remains open.

The final Insights change was scoped to the route stylesheet. Its [18 width and motion checks](global-animation/insights-viewports.json) passed again. The [desktop category recording](global-animation/insights-desktop.webm) and [mobile category recording](global-animation/insights-mobile.webm) supersede the Insights segment of the main tours.

The production test server was stopped. The pre-existing development server was left running. No deployment or infrastructure work was performed.
