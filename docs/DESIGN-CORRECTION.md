# SEBS Labs V4 — Mandatory Design Correction

## Required direction

Reproduce the Fuzz reference's existing visual language with SEBS Labs branding, the original SEBS Labs transparent-glass AI robot, and only the approved palette:

- Black `#000000`
- Electric blue `#2563FF`
- White `#FFFFFF`
- Dark grey `#111111`

Do not redesign the page as a futuristic reinterpretation. Avoid unreferenced grids, particles, gradients, glass panels, cursor effects, sound and loading screens. Preserve reference capitalization behavior without applying uppercase globally.

## Current phase scope

Correct only:

1. Navigation layout, compact desktop links and responsive menu.
2. Display/body font declarations and responsive hero typography.
3. Hero character placement, overlapping heading, supporting copy and CTA.

The hero headline is `Building what's next.` and the primary CTA is `Book a Free Consultation`. The robot follows pointer movement with its head and eyes. Sound effects are not used. Do not start further page sections until this phase is approved.

## Reference measurements

The live page uses TG - Neighbor Regular, 400, for display text and Inter for body/UI text. The hero heading measures 108/97.2px at 1200px and wider, 96/86.4px from 810px to 1199px, and 74/66.6px through 809px. Desktop nav labels are Inter 13/15.6px, weight 600, 0.78px tracking; mobile menu labels use TG - Neighbor Regular at 68px tablet and 52px mobile. Full measured properties and source declarations are in [typography-comparison.md](./design/typography-comparison.md).

## Font rights and status

The custom font is served from Framer's CDN, but its license cannot be established from the site's `@font-face` declaration. No licensed font file is in this repository. The user selected providing/confirming a licensed asset. No purchase or alternative font has been approved. The current generic browser fallback does not satisfy visual matching; typography approval is blocked until that asset is available.

## Implementation and validation

The first correction pass updates the navigation, hero composition, responsive typography metrics and robot treatment. The custom cursor, particles, cyan details, loading placeholder and sound control are not part of this pass. A local 390px capture shows that the missing display font affects heading wrapping. Do not claim exact visual fidelity or implement additional sections until the approved font is loaded and the required viewport comparisons are reviewed.
