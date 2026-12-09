# Animation implementation report

## Implemented

- **Hero heading:** Motion for React reveal from below; 0.8s duration, 0.2s delay, easing `[0.16, 1, 0.3, 1]`.
- **Section reveals:** Motion for React opacity/22px vertical reveal, 0.7s duration, same easing, once per section when 14% is in view.
- **Navigation:** Fixed header hides while scrolling down beyond the top area and returns while scrolling up; 0.3s transition. Mobile menu opens/closes with a 0.3s height/opacity transition and supports Escape.
- **NEX:** Three.js character is lazy-loaded. Pointer movement smoothly adjusts the head and eyes. Reduced-motion mode disables the animated response and uses demand rendering.
- **Marquees:** CSS-based repeated text marquees. Reduced-motion styles disable continuous movement.
- **Portfolio and controls:** CSS hover/focus transitions provide restrained interaction feedback. FAQ uses native disclosure controls.
- **Accessibility:** Keyboard focus-visible styles are provided. The custom pointer effect is disabled for reduced-motion preferences and coarse-pointer devices.

## Reference comparison and limits

The implementation uses Motion for React and CSS. Although GSAP, ScrollTrigger, and Lenis were mentioned as possible tools, they are not used in the homepage source. Native browser scrolling is retained.

Reference animation durations/easing were not reliably measurable in the available browser session, so only implementation timings above are claimed. No sound effects or loading screen were added. The reference's proprietary character/animation was not reused.

## Verification

The mobile navigation, Escape-to-close behavior, FAQ expansion, reduced-motion marquee behavior, and reduced-motion robot behavior were checked. No browser page errors remained after the SVG hydration fix. A Three.js `THREE.Clock` deprecation warning remains; it did not fail the build or browser checks.
