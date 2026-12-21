# SEBS Labs motion review

Local checkpoint `checkpoint/pre-motion` at `3d8a841985fa11204ca65ad3407fe6d04b51f889` includes prior non-ignored changes. No deployment or push.

## Motion by surface

| Surface | Treatment |
| --- | --- |
| Hero | Perspective word entrance and staggered CTAs. Named view timeline recedes the lighting and foreground at different rates. Existing marquee remains independent. |
| About | Desktop GSAP ScrollTrigger groups the existing words by wrapped line at initialization. Each line unfolds while icon and word highlights progress. Scroll position drives a purple light field. |
| Services | Alternating card rotations and depth stagger. Pointer tilt uses the existing frame callback and reflection coordinates. Each axis is clamped to 3.5 degrees and resets on exit or cancellation. |
| Technology | Offset logo entrances and opposing row movement. Existing logo files, brand hover assets and marquee pause controls remain in place. Row movement pauses outside the viewport, on focus and on hover. |
| Portfolio | Native horizontal scroll and keyboard controls drive a perspective curve. Images reveal through an inset mask and pan with proportional scaling. No pinning. |
| Testimonials | Current card receives a soft highlight. Neighbours recede and turn toward the active card. Only existing development previews are available. |
| Consultation | Two light trails converge behind staggered headline words. The existing pointer magnet and a lime interaction glow identify the action. |
| Footer | Masked wordmark lifts from the baseline with a separate icon rotation. Existing link stagger, social depth and scroll-driven lighting leave the badge and legal links independent. |
| Other routes | Alternating About panels, directory and service cards, service details, Insights cover and card entrances, subtle article heading and figure reveals, existing reading progress, booking prompt depth, careers heading and legal draft sections. The calendar iframe is outside the new animation selector. |

Shared styles live in `src/styles/depth.css`, imported in the root layout. MotionProvider reuses pointer work and flags limited devices using CPU, memory and data saver hints. EditorialReveal and editorial-motion retain the on-demand GSAP import. No new library, WebGL scene, global scroll listener or smooth-scroll controller was introduced. CSS timelines progressively enhance supporting browsers. Smaller screens use less depth. System reduced motion disables the new animations. Existing local type choices and sizes were left intact, including global Geist and Poppins where already used.

## Verification

ESLint, TypeScript, all 61 tests and the production build passed. Chromium checked the homepage at 1920, 1440, 1280, 1024, 768, 430, 390, 375 and 320 CSS pixels. No document-level horizontal overflow was detected. ArrowRight advanced the gallery by 419px at 1440px. Pointer movement produced a 3D matrix. After switching to reduced motion, the main element reported no running animations. Production browser checks covered About, Services, Custom Software Development, Insights, Contact, Careers and Privacy Policy. The Insights listing contained no published articles, so article-specific effects still need visual review when approved content is available.

[Project gallery](gallery.png) · [Desktop footer](footer-1440.png) · [Mobile footer](footer-390.png)

### Mobile Lighthouse comparison

Local production homepage, headless Chromium, same flags with GPU disabled, one sample per build.

| Metric | Before | After |
| --- | ---: | ---: |
| Performance | 75 | 78 |
| Accessibility | 100 | 100 |
| LCP | 1.1 s | 1.1 s |
| CLS | 0 | 0 |
| Total blocking time | 1280 ms | 1010 ms |

LCP and CLS met the requested thresholds. Performance fell short of 95 on both builds and main-thread blocking remains high. One comparison cannot establish a trend. Actual 60 FPS performance on hardware, physical touch devices and browsers without CSS scroll timelines remains unverified. No external booking, chat or publishing actions were performed.

The JavaScript-disabled production check confirmed visible hero, service and portfolio content. The development preview showed the active testimonial at full size and its neighbours at -78px depth. An existing React hydration warning appeared on the development preview around the testimonial heading. No errors were recorded in the production sweep. The [viewport measurements](widths.json) include the development warning.
