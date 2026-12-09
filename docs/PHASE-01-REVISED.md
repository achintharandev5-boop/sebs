# Phase 01 — Reference-Fidelity Correction

## Scope

This phase is limited to the navigation, typography and hero. Further sections remain paused until the corrected design is approved.

## Corrections made

- Replaced the centered, stacked desktop hero with the reference's centered character and lower-left/lower-right copy composition.
- Reworked the navigation into a compact desktop row and responsive menu panel.
- Set the hero to `Building what's next.` and the CTA to `Book a Free Consultation`.
- Removed the custom cursor, sound control, particle system, cyan details, idle float and loading placeholder from the hero.
- Simplified the original SEBS Labs robot, retaining pointer-following head and eye movement.
- Replaced the prior futuristic palette/tokens with the requested black, electric blue, white and dark grey palette.
- Recorded live-reference font metrics in [typography-comparison.md](./design/typography-comparison.md).

## Blocker and review status

The reference display face is TG - Neighbor Regular from a Framer CDN. The repository has no licensed font file, and the site's font declaration does not prove reuse rights. The user selected providing/confirming a licensed asset; that asset has not yet been added. The generic fallback currently changes headline wrapping. Do not treat the typography as approved or exact until the asset is loaded and compared.

## Validation status

- Layout metrics were checked at 1920, 1440, 1280, 768 and 390 CSS pixels.
- A 390px local screenshot was inspected; the missing display font visibly changes heading wrapping.
- Production build, lint and final visual comparisons remain pending.
- No additional sections have been implemented.
