# SEBS Labs V4 — Stage B Visual Comparison Report

**Status:** Stage B preview complete; awaiting owner approval  
**Reference:** [Fuzz](https://fuzz.framer.website/)  
**Local preview:** http://localhost:3002/lab/typography  
**Captured viewports:** 1440×900 desktop and 390×844 mobile  
**Deployment:** None. All work remains local.

## Summary and approval gate

The homepage typography, navigation, and hero have been updated for visual review. The temporary font lab compares all five approved font faces, and the two hero color directions are available in the lab. **Barlow Condensed 700 and both palette directions remain provisional.** No additional homepage sections, robot model, backend features, or public deployment were done.

## Reference findings

Stage A browser inspection identified **TG - Neighbor Regular 400** as Fuzz's display face and **Inter** as its body/UI face. The reference font is not redistributed because no reuse license was established. The exact computed typography, dimensions, and licensing notes are in the [Stage A audit](../stage-ab-audit.md).

Reference screenshots captured directly from the site:

![Fuzz reference hero at 1440×900](./reference-hero-desktop.png)

![Fuzz reference hero at 390×844](./reference-hero-mobile.png)

## Licensed font comparison

The lab uses the same content widths, color conditions, and specimen layout for every candidate. Candidate-specific mobile hero sizes are reduced only enough to retain the two-line lockup; long single-word labels also fit their containers. No transform-based font stretching or compression is used.

| Candidate | Provisional assessment |
| --- | --- |
| **Barlow Condensed 700** | Closest licensed match in compact, bold proportions and overall headline presence. Recommended for owner review, not selected as final. |
| Anton 400 | Very heavy and block-like; less similar in character shape and tone. |
| Oswald 600 | Strong and compact, but more conventional and less close to the reference's display character. |
| Inter 500 / 600 | Suitable for body/UI, but too wide and restrained for the display role. At 390px, the specimen needs 44px/43px to fit the hero line, versus 64px for Barlow Condensed. |

At 1440px, the Barlow specimen's two hero lines measure about 356px and 535px at 108px. At 390px, its comparison specimen uses 64px and measures about 211px and 317px inside 335px. The homepage preview uses 66px on mobile, measuring 217px and 327px inside the same content width.

### Full lab and candidate captures

- [Full comparison and color lab — desktop](./typography-lab-desktop-full.png)
- [Full comparison and color lab — mobile](./typography-lab-mobile-full.png)

| Candidate | Desktop | Mobile |
| --- | --- | --- |
| Anton 400 | [Screenshot](./typography-anton-desktop.png) | [Screenshot](./typography-anton-mobile.png) |
| Barlow Condensed 700 | [Screenshot](./typography-barlow-condensed-desktop.png) | [Screenshot](./typography-barlow-condensed-mobile.png) |
| Oswald 600 | [Screenshot](./typography-oswald-desktop.png) | [Screenshot](./typography-oswald-mobile.png) |
| Inter 500 | [Screenshot](./typography-inter-500-desktop.png) | [Screenshot](./typography-inter-500-mobile.png) |
| Inter 600 | [Screenshot](./typography-inter-600-desktop.png) | [Screenshot](./typography-inter-600-mobile.png) |

The locally bundled font files and their SIL Open Font License texts are under [`src/app/fonts/`](../../../../src/app/fonts/).

## Hero typography and composition

The Barlow Condensed 700 preview uses reference-derived type and spacing. On mobile, the headline size is reduced from the nominal 74px to 66px so “WHAT'S NEXT.” fits naturally on one line without stretching or clipping.

| Measurement | 1440×900 | 390×844 |
| --- | ---: | ---: |
| Header height | 100px | 84px |
| Hero height | 900px | 844px |
| Hero headline | 108px / 97.2px line-height | 66px / 59.4px line-height |
| Headline position | x=44, y=658 | x=20, y=554 |
| Headline line widths | 356px / 535px | 217px / 327px of 335px |
| Description | x=1041, y=708, 340×74px | x=20, y=687, 335×65px |
| CTA | x=1041, y=808, 272×44px | x=20, y=768, 272×44px |

The desktop character canvas is approximately 1230×684px at x≈98, y=216. The existing NEX robot is intentionally retained only as a temporary composition element; it has not been modeled or refined in Stage B.

### Reference and current hero

| Fuzz reference | SEBS Labs preview |
| --- | --- |
| ![Fuzz desktop reference](./reference-hero-desktop.png) | ![SEBS desktop hero](./sebs-hero-desktop.png) |
| ![Fuzz mobile reference](./reference-hero-mobile.png) | ![SEBS mobile hero](./sebs-hero-mobile.png) |

## Navigation

- Desktop navigation is 100px high; mobile navigation is 84px high.
- The header is positioned in normal document flow (`position: absolute` at the page top), not fixed. At `scrollY=500`, its top is `-500px`.
- Desktop brand, centered links, and pill CTA align on one row.
- The mobile panel opens with an accessible toggle and closes with Escape; both states were browser-tested.
- The project has no approved logo asset, so the current text wordmark is temporary.

![Desktop navigation](./navigation-desktop.png)

![Mobile navigation open](./navigation-mobile-open.png)

## Color previews and contrast

The palette tokens are available for review, but the palette has **not** been applied permanently to the rest of the homepage.

| Preview | Composition | Relevant WCAG contrast |
| --- | --- | --- |
| A — Electric blue | `#2563FF` background, `#050B19` large heading, white supporting copy | Deep navy on electric blue: **4.03:1** (passes AA for large text, not normal text). White on blue: **4.88:1**. |
| B — Near-black | `#050B19` background, white text, electric-blue accents | White on navy: **19.66:1**. `#EEF3FF` on navy: **17.69:1**. |
| Lab labels | Near-black lab surface with accessible light-blue labels `#8FAAFF` | Light blue on navy: **8.76:1**. |
| CTA | Dark text on white pill | **19.66:1**. |

The electric-blue preview uses white for normal-size supporting text; its dark-on-blue treatment is limited to the large headline. Electric blue on near-black is below 4.5:1 for normal-size text, so it remains a non-text/large-text accent there. Ratios were calculated from the specified sRGB hex colors.

| Electric blue — desktop | Electric blue — mobile |
| --- | --- |
| ![Electric blue desktop preview](./hero-preview-electric-desktop.png) | ![Electric blue mobile preview](./hero-preview-electric-mobile.png) |

| Near-black — desktop | Near-black — mobile |
| --- | --- |
| ![Near-black desktop preview](./hero-preview-night-desktop.png) | ![Near-black mobile preview](./hero-preview-night-mobile.png) |

## Browser and build verification

Production preview checks were performed in Microsoft Edge with Playwright Core at both requested viewports.

- All five candidate font faces loaded in the lab; Inter and Barlow Condensed loaded on the homepage.
- The homepage headline remains two lines at both viewports. Its supporting copy and CTA fit within the initial viewport.
- `document.scrollWidth` did not exceed `document.clientWidth` at either viewport; the 15px difference is the reserved classic scrollbar gutter.
- Header scroll-out behavior and mobile menu open/Escape-close behavior passed.
- No page exceptions, console errors, failed requests, or HTTP error responses were observed.
- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed, 4/4 tests.
- `npm run build` — passed; Next.js generated `/`, `/_not-found`, and `/lab/typography`.

The Stage A development audit recorded the existing `THREE.Clock` deprecation warning for Stage C. It was not changed in Stage B. No Lighthouse/performance audit was run.

## Changed files

- `src/app/homepage.css`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/lab/typography/page.tsx`
- `src/app/lab/typography/typography-lab.css`
- `src/components/layout/Navigation.tsx`
- `src/components/sections/HeroSection.tsx`
- `src/config/design-tokens.ts`
- `src/app/fonts/` — approved local font files and OFL license texts
- `docs/reviews/homepage-redesign/stage-b/` — this report and final review screenshots

## Limitations and owner decision

- Barlow Condensed 700 is a recommendation only. The final display font and hero color direction require owner approval.
- NEX remains the existing primitive model; Stage C modeling and rendering were not started.
- Other homepage sections, page routes, backend/form integration, and the live site were not changed for this stage.
- The Stage B hero CTA is a presentation link; it does not create booking functionality.
- No full-homepage redesign screenshot or performance score is claimed because remaining sections and performance work are outside this stage.

**Stage B is stopped here for owner review.**
