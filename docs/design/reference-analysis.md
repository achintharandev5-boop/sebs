# Fuzz Reference Analysis — Navigation and Hero

**Reference:** https://fuzz.framer.website/  
**Inspection date:** 2026-12-08  
**Status:** Navigation and hero inspected; later sections are outside the current approval scope.

## Desktop hero

At 1920 × 1080, the fixed navigation is 100px tall. The logo, centered navigation group and pill CTA sit on one horizontal line. The hero uses a full-viewport red background, with the mascot centered and extending below the viewport. The eyebrow and two-line H1 anchor the lower left; a compact description and pill CTA anchor the lower right. The H1 bounding box is 460 × 194px at x=152, y=838.

At 1440 × 900 the H1 is 108px/97.2px and begins at x=44, y=658. At 1280 × 800 it remains 108px/97.2px. The content is not a centered text-over-button hero.

## Responsive behavior

The measured Framer style variants use:

- 1200px and wider: 108px H1, 17px hero description, compact desktop navigation.
- 810–1199px: 96px H1, 16px description, 68px menu-link typography.
- Through 809px: 74px H1, 15px description, 52px menu-link typography.

At 768px the hero content moves to the upper-left beneath the navigation. At 390px the robot occupies the upper portion while eyebrow, heading, supporting copy and CTA stack at the bottom. The mobile menu opens as a dark full-width panel over the existing hero; its large links and CTA remain visible without replacing the whole page.

## Typography

TG - Neighbor Regular, 400, is the display family; Inter is used for body/UI. Headings are uppercase where the reference styles them that way, not as a global text rule. The H1 uses normal letter spacing and `font-variation-settings: normal`. Framer enables OpenType features `"blwf"`, `"cv03"`, `"cv04"`, `"cv09"` and `"cv11"`. Detailed computed styles and the font resource declaration are recorded in [typography-comparison.md](./typography-comparison.md).

## Palette adaptation

The reference's red background maps to SEBS Labs black. White text and controls remain white; reference accents map to electric blue. Dark grey is available for contrast sections and the mobile menu. No extra palette colors or decorative gradients are introduced.

## Animation and interaction scope

The visible mascot follows pointer movement with its face/head and eyes. The SEBS Labs robot should follow the same interaction without sound. No extra particle, idle-float or cursor animation is part of the corrected hero. Scroll reveals and transitions for later sections are not being implemented until this phase is approved.
