# Homepage visual comparison

Review date: 2026-12-08

## Capture set

The implementation screenshots were captured from the SEBS Labs production preview after the lazy Three.js hero canvas had rendered. The reference page was inspected live at `https://fuzz.framer.website/`. CSS viewports were set to 1440×900 and 390×844 where the browser allowed.

| View | File | Raster dimensions |
| --- | --- | ---: |
| SEBS Labs full-page desktop | [homepage-desktop.png](./homepage-desktop.png) | 1781×12605 |
| SEBS Labs full-page mobile | [homepage-mobile.png](./homepage-mobile.png) | 469×11401 |
| Fuzz reference wide capture | [reference-desktop.png](./reference-desktop.png) | 1781×9136 |
| Fuzz reference mobile | [reference-mobile.png](./reference-mobile.png) | 469×9445 |

Section captures for the implementation are also in this folder: hero, company, work, services, capabilities, process, technology, FAQ, consultation, and footer. The mobile hero, work, and FAQ captures are included as well.

## Capture limitation

The browser's visible reference viewport remained approximately 800×500 even after Playwright reported a 1440×900 CSS viewport. The wide reference image consequently shows the reference's collapsed/mobile navigation and is **not a valid 1440px desktop comparison**. Its raster size alone must not be interpreted as a 1440px capture. The 390px mobile reference and implementation captures have matching 469px raster widths.

Because of that browser mismatch, no pixel-difference score or claim of pixel-perfect desktop fidelity is made. The desktop reference must be recaptured in a browser that honors the requested viewport before a reliable side-by-side desktop review.

## Measured reference properties

Computed from the live reference:

| Element | 1440px CSS viewport | 390px CSS viewport |
| --- | --- | --- |
| Hero display heading | TG - Neighbor Regular, 400; 108px / 97.2px; normal tracking | 74px / 66.6px |
| Main section heading | TG - Neighbor Regular, 400; 88px / 80.96px; normal tracking | 52px / 47.84px |
| Work item title | TG - Neighbor Regular, 400; 36px / 36px | 26px / 26px |
| Navigation height | 100px | 84px |
| UI label/navigation sample | Inter, 600; 13px / 15.6px; 0.78px tracking | Same style family |
| Body copy sample | Inter, 500; 17px / 24.65px | 15px / 21.75px |
| Primary button | 44px tall, pill radius | Same treatment |
| Work visual ratio | Approximately 648×484 (1.34:1) | Approximately 335×250 (1.34:1) |

Measurements are computed CSS values and may vary slightly while the reference page finishes loading.

## Implementation comparison

- The SEBS page follows the requested editorial structure: character-led hero, company introduction, selected work, numbered services, marquees, capabilities, process, technology, FAQ, consultation CTA, and large wordmark footer.
- The SEBS palette is black, dark grey, white, and electric blue as requested. The reference's original red/cream palette and character are not reused.
- The portfolio uses original concept artwork and explicitly identifies concepts; no Fuzz project imagery or client claims were copied.
- The reference has four service rows. SEBS uses the six user-approved service groups. Process, technology capabilities, and technology stack sections are additional requested SEBS content.
- Testimonials are intentionally omitted because no verified SEBS testimonials were supplied.
- The SEBS homepage is longer than the reference because it includes those additional sections. Total page-height comparison is therefore not a useful similarity score.
- The reference navigation scrolls away with the page (`position: relative`; top was −500px after scrolling 500px). SEBS uses a fixed header that hides while scrolling down and reappears while scrolling up. This preserves the sticky-navigation requirement but is a known interaction difference.
- At 390px, the local page had no horizontal document overflow in the tested viewport. However, the unavailable display font changes text wrapping; absence of document overflow alone does not establish matching line breaks or prevent all visual clipping.

## Responsive checks

The implementation was checked at 1920, 1440, 1280, 1024, 768, 390, 375, and 320 CSS pixels. No horizontal document overflow was found. FAQ expansion was also checked at 320px. This is functional responsive validation, not a pixel match against the reference at every width.

## Conclusion

The composition, contrast, restrained motion, numbered services, marquees, and oversized typography follow the reference's design language while retaining original SEBS content. The unresolved display-font licensing/availability and the desktop reference screenshot limitation prevent a pixel-accurate acceptance claim.
