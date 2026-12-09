# Critical UI/UX Redesign — Stage A Audit

**Audit date:** 2026-12-09  
**Reference:** https://fuzz.framer.website/  
**Project:** SEBS Labs V4, local development preview  
**Scope:** Reference and current-page visual audit for typography, navigation, and hero. No application source files have been changed in this audit.

## Captures

| Capture | CSS viewport | Image |
| --- | ---: | --- |
| Fuzz reference, full-page desktop | 1440×900 | [reference-redesign-desktop.png](./reference-redesign-desktop.png) |
| Fuzz reference, full-page mobile | 390×844 | [reference-redesign-mobile.png](./reference-redesign-mobile.png) |
| SEBS current, full-page desktop | 1440×900 | [before-redesign-desktop.png](./before-redesign-desktop.png) |
| SEBS current, full-page mobile | 390×844 | [before-redesign-mobile.png](./before-redesign-mobile.png) |
| SEBS current, mobile hero | 390×844 | [before-redesign-hero-mobile.png](./before-redesign-hero-mobile.png) |

The browser captures use a 1.25 device scale factor. Raster dimensions therefore differ from the CSS viewport. For the full-page screenshots, the desktop images are 1781px wide and the mobile images are 469px wide.

## Reference typography and license status

The live reference loads **TG - Neighbor Regular**, normal style, weight 400, for display headings. The browser reported the face as loaded. Its WOFF2 resource was `2zoNf0T7ZVmzRFQrODmo5OiEeY.woff2` on `framerusercontent.com`. The live site does not provide a reuse or redistribution license, and no TG - Neighbor file is present in this project's `public` or `assets` folders.

The reference uses **Inter** for body and UI text. Other live computed properties:

| Element | Font and weight | Size / line height | Tracking |
| --- | --- | --- | --- |
| Hero display heading, ≥1200px | TG - Neighbor Regular, 400 | 108px / 97.2px | normal |
| Hero display heading, 810–1199px | TG - Neighbor Regular, 400 | 96px / 86.4px | normal |
| Hero display heading, ≤809px | TG - Neighbor Regular, 400 | 74px / 66.6px | normal |
| Section heading, desktop | TG - Neighbor Regular, 400 | 88px / 80.96px | normal |
| Project title, desktop | TG - Neighbor Regular, 400 | 36px / 36px | normal |
| Project title, mobile | TG - Neighbor Regular, 400 | 26px / 26px | normal |
| Desktop navigation | Inter, 600 | 13px / 15.6px | 0.78px |
| Desktop body sample | Inter, 500 | 17px / 24.65px | -0.17px |
| Mobile body sample | Inter, 500 | 15px / 21.75px | -0.15px |
| CTA label | Inter, 600 | 13px / 13px | 0.52px |

`font-stretch` computes to 100%; `font-variation-settings` computes to `normal`. Framer enables the OpenType features `"blwf"`, `"cv03"`, `"cv04"`, `"cv09"` and `"cv11"`. Its display headings are uppercase through styling, not because the font itself is stretched.

### Licensed display alternatives for approval

These are candidates only; none has been selected or installed. Their upstream Google Fonts repository folders provide the SIL Open Font License 1.1 text, which permits embedding and redistribution subject to the license terms.

| Candidate | Suggested display weight | Design fit |
| --- | ---: | --- |
| [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) | 700 | Condensed proportions and several weights for a robust, restrained headline. |
| [Oswald](https://fonts.google.com/specimen/Oswald) | 600 or 700 | Compact, strong display sans with a familiar editorial feel. |
| [Anton](https://fonts.google.com/specimen/Anton) | 400 | A notably heavy condensed display option; less weight flexibility. |

License source: [Barlow Condensed OFL](https://github.com/google/fonts/blob/main/ofl/barlowcondensed/OFL.txt), [Oswald OFL](https://github.com/google/fonts/blob/main/ofl/oswald/OFL.txt), and [Anton OFL](https://github.com/google/fonts/blob/main/ofl/anton/OFL.txt). “Open Font License” does not mean TG - Neighbor is available under the same license.

**Approval gate:** The reference font's terms cannot be established from its public font response. Do not copy its font file or silently replace it. Stage B depends on owner approval of a licensed alternative or provision of a properly licensed TG - Neighbor asset.

## Reference composition and responsive measurements

Reference geometry below comes from live browser measurements. The page's desktop content width is 1425 CSS pixels at a 1440px viewport (scrollbar excluded); mobile content width is 375px at a 390px viewport.

| Reference section | Desktop y / height | Mobile y / height | Desktop background |
| --- | ---: | ---: | --- |
| Hero | 0 / 900px | 0 / 844px | `rgb(207, 9, 13)` |
| Studio statement | 900 / 659px | 844 / 657px | `rgb(168, 4, 8)` |
| Selected work | 1559 / 1642px | 1501 / 1885px | `rgb(28, 7, 7)` |
| Services | 3201 / 922px | 3386 / 976px | `rgb(255, 243, 234)` |
| Stats | 4283 / 548px | 4466 / 727px | `rgb(207, 9, 13)` |
| Testimonial | 4832 / 642px | 5192 / 630px | `rgb(168, 4, 8)` |
| FAQ | 5474 / 716px | 5823 / 831px | `rgb(255, 243, 234)` |

The remaining document height contains the final CTA and footer. Reference desktop section padding is commonly `128px 44px`; mobile section padding is commonly `72px 20px`. The hero is viewport-height, but the other sections use content-driven heights. Work is a two-column desktop gallery and a single-column mobile gallery; each desktop project image measures about 648×484px and mobile imagery about 335×250px (1.34:1).

## Reference hero and navigation

- At 1440×900, the hero is 1425×900px with `120px 44px 48px` padding. Its intro block sits near the bottom (`y=617`, `h=235`); the H1 begins at `y=658`.
- The character visual is an absolutely positioned 1230×684px image/animation (`x=97`, `y=216`), creating a deliberate overlap with the lower-left headline and content. This avoids separate, disconnected hero columns.
- At 390×844, the hero remains viewport-height, uses `84px 20px 32px` padding, and positions the character above the headline and supporting copy.
- The reference navigation is 100px tall on desktop and 84px on mobile. It uses a logo at left, compact central links, and a pill CTA. At 500px scroll, its `position` is `relative` and its top is −500px: it scrolls out rather than staying fixed.
- Desktop links compute to Inter 600, 13px/15.6px, 0.78px tracking. Mobile navigation changes to a menu control and a dark open panel.
- The reference display headings use normal tracking and regular weight; their compact proportions come from the actual face. Neither artificial stretching nor a generic fallback reproduces those proportions.

## Current SEBS Labs findings

The current homepage requests TG - Neighbor in CSS but does not load it. The browser's loaded fonts are Inter and Next.js Geist; there is no TG - Neighbor WOFF resource. Its generic sans fallback is visibly much wider and lighter than the reference face.

At 1440×900, the current H1 computes to 108px/97.2px, but its element is 680×292px at `x=44`, `y=560`; the provided line break plus fallback wrapping produces three lines. At 390×844, it is about 70.95px/63.86px and 335×192px, also three lines. The reference H1 is two lines at both measured widths (74px/66.6px on mobile). Matching only the nominal font size is therefore not a typography match.

The current header is fixed and transparent, with white brand/navigation text. It hides while scrolling down and reappears on scroll-up. When it reappears over a light section, the transparent background and white foreground can lose contrast. The local project contains no SEBS logo image; the current brand is rendered as text. No licensed display font or logo asset was found in the project's `public` or `assets` folders.

The current before-redesign screenshots also show the issues reported by the owner: a disconnected hero composition, sparse/unfinished sections, and repeated black/white layouts. The current capability headings did not geometrically overlap their descriptions in the tested 1440px and 390px layouts, but they remain very wide editorial text and do not resolve the owner's visual overlap concern across all browser/rendering conditions. This audit does not claim that concern is fixed.

## Browser diagnostics

- The local page loaded at the inspected desktop and mobile viewports. No browser page errors or console errors were observed in the capture run.
- Three.js logs a `THREE.Clock` deprecation warning. The robot scene is outside Stage A and the logo/font approval gate; it has not been changed.
- The visible Next.js portal is the development-tools overlay. The current browser accessibility snapshot did not report a runtime exception or hydration error.
- This is a visual/design audit, not a Lighthouse run.

## Stage status

- **Stage A — reference audit:** completed and recorded here, with before/reference captures.
- **Stage B — typography, navigation, hero:** not started. The font cannot be legally reused based on available evidence; owner must approve a licensed alternative or provide a licensed original font file first.
- No robot modeling, other section redesign, backend work, or additional pages were performed.
