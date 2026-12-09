# Typography Comparison — Fuzz Reference and SEBS Labs V4

**Reference:** https://fuzz.framer.website/  
**Measured:** 2026-12-08  
**Scope:** Navigation and hero only; additional sections are held for approval.

## Reference font resources

The Fuzz hero and mobile menu use **TG - Neighbor Regular**, normal style, weight 400. The live page declares it as:

```css
@font-face {
  font-family: "TG - Neighbor Regular";
  src: url("https://framerusercontent.com/assets/2zoNf0T7ZVmzRFQrODmo5OiEeY.woff2");
  font-display: swap;
  font-style: normal;
  font-weight: 400;
}
```

The page also declares a `"TG - Neighbor Regular Placeholder"` face backed by local Arial for font loading fallback. The CDN declaration provides no license information. Its presence does not establish permission to reuse the file; the project does not contain a licensed copy. The user selected providing/confirming a licensed asset. No purchase or alternative font has been authorized.

The body and UI face is **Inter**. The reference serves Inter 500 and 600 WOFF2 resources from `framerusercontent.com`; this project uses the existing Inter integration from `next/font/google`.

## Measured reference styles

All values below were read from computed styles on the live page. `font-variation-settings` is `normal`; Framer additionally enables OpenType features `"blwf"`, `"cv03"`, `"cv04"`, `"cv09"` and `"cv11"`.

| Element | Font | Weight | Size / line height | Letter spacing | Alignment / transform |
|---|---|---:|---|---|---|
| Hero H1, ≥1200px | TG - Neighbor Regular | 400 | 108px / 97.2px | normal | left / uppercase |
| Hero H1, 810–1199px | TG - Neighbor Regular | 400 | 96px / 86.4px | normal | left / uppercase |
| Hero H1, ≤809px | TG - Neighbor Regular | 400 | 74px / 66.6px | normal | left / uppercase |
| Desktop navigation links | Inter | 600 | 13px / 15.6px | 0.78px | start / uppercase |
| Tablet menu links, 810–1199px | TG - Neighbor Regular | 400 | 68px / 62.56px | normal | left / uppercase |
| Mobile menu links, ≤809px | TG - Neighbor Regular | 400 | 52px / 47.84px | normal | left / uppercase |
| Hero eyebrow | Inter | 600 | 13px / 15.6px | 0.78px | start / uppercase |
| Hero description, ≥1200px | Inter | 500 | 17px / 24.65px | -0.17px | left / none |
| Hero description, 810–1199px | Inter | 500 | 16px / 23.2px | -0.16px | left / none |
| Hero description, ≤809px | Inter | 500 | 15px / 21.75px | -0.15px | left / none |
| CTA label | Inter | 600 | 13px / 13px | 0.52px | start / uppercase |

Responsive style rules observed on the live page include `(max-width: 1199px) and (min-width: 810px)` and `(max-width: 809px) and (min-width: 0)`. Breakpoint samples were also measured at 1920, 1440, 1280, 768 and 390 CSS pixels.

## SEBS Labs implementation

| Element | Declared implementation | Current status |
|---|---|---|
| Hero H1 | TG - Neighbor Regular, 400; 108/97.2px ≥1200px, 96/86.4px at 810–1199px, 74/66.6px ≤809px; normal spacing and variation; left aligned, uppercase | Metrics and text treatment match the measured reference. The licensed font file is not present, so the browser renders its generic sans-serif fallback; the actual letterforms and wrapping are not a match yet. |
| Desktop nav | Inter, 600, 13/15.6px, 0.78px, uppercase | Implemented |
| Mobile menu | TG - Neighbor Regular, 400; 68/62.56px tablet and 52/47.84px mobile; uppercase | Metrics declared; visual family pending the licensed font |
| Hero description | Inter, 500; 17/24.65px desktop, 16/23.2px tablet, 15/21.75px mobile; `-0.01em` | Implemented |
| Hero eyebrow | Inter, 600, 13/15.6px, 0.78px, uppercase | Implemented |
| CTA label | Inter, 600, 13/13px, 0.52px, uppercase | Implemented |

**Current implementation font status:** Inter is loaded. TG - Neighbor Regular is declared in CSS but is not loaded from a local, licensed asset. A computed `font-family` value alone does not mean the requested face is installed or being rendered. Do not treat the current generic fallback as an approved substitution or as exact typography.

## Visual validation status

The 390px local capture confirms the current fallback changes heading line wrapping. Exact typography comparison and approval remain pending the licensed TG - Neighbor asset. Do not claim exact visual fidelity or proceed to additional sections until the asset is supplied and the navigation/hero comparisons are reviewed.
