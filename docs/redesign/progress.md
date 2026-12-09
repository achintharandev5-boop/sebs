# SEBS LABS V4 — Redesign Progress Tracker

## Document purpose

This document tracks the state of the SEBS Labs V4 redesign project across all phases. It is updated at the end of each phase and whenever significant project state changes occur.

---

## Current status

**Phase:** Pre-Phase 01 (Project audit complete — awaiting owner approval to begin Phase 01)

**Branch:** `master` (redesign branch `redesign/futuristic-ai-v4` not yet created — awaiting Phase 01 prompt)

**Last action:** Project audit completed. Master specification saved. Progress tracker created.

---

## 1. Project audit findings

### 1.1 Framework and architecture

| Property | Value |
|---|---|
| Framework | Next.js 16.5.1 (App Router, Turbopack, Cache Components, Partial Prefetching) |
| React | 19.3.1 |
| TypeScript | 5.x (strict mode) |
| CSS | Tailwind CSS 4.3.3 (Turbopack integration, `@theme inline` in `globals.css`) |
| 3D | Three.js 0.187, @react-three/fiber 9.8.2, @react-three/drei 10.7.9 |
| Animation | Motion 15.0.1, GSAP 3.15.1 (+ `@gsap/react` 2.1.2), Lenis 1.3.30 |
| Validation | Zod 4.6.7 |
| Icons | lucide-react 1.89.0 |
| Utilities | clsx 2.1.1, tailwind-merge 3.7.3, class-variance-authority 0.7.1 |
| Testing | Node.js native test runner (`node --test`) |
| Linting | ESLint 10 + eslint-config-next 16.5.1 |
| Path alias | `@/*` → `./src/*` |
| Config | `cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS rules for Tailwind |

### 1.2 Existing routes

| Route | Type | Description |
|---|---|---|
| `/` | Static | Homepage — single-page marketing site with hero, company, work, services, capabilities, process, technology, FAQ, consultation CTA, footer |
| `/lab/typography` | Static | Typography comparison lab (development tool, `robots: noindex, nofollow`) |
| `/_not-found` | Static | Next.js 404 |

### 1.3 Source file inventory

```
src/
├── app/
│   ├── globals.css          — Tailwind theme tokens, global styles, responsive breakpoints
│   ├── homepage.css         — Homepage section styles (large file, ~2159 lines)
│   ├── layout.tsx           — Root layout, font loading (Inter + Anton + BarlowCondensed + Oswald), metadata
│   ├── page.tsx             — Homepage composition
│   ├── favicon.ico
│   ├── fonts/
│   │   ├── Anton-Regular.ttf
│   │   ├── BarlowCondensed-Bold.ttf
│   │   ├── Oswald-Variable.ttf
│   │   └── LICENSE-*.txt (3 OFL license files)
│   └── lab/
│       └── typography/
│           ├── page.tsx     — Typography comparison lab page
│           └── typography-lab.css
├── components/
│   ├── layout/
│   │   └── Navigation.tsx           — Desktop nav + mobile slide-down panel
│   ├── sections/
│   │   ├── HeroSection.tsx          — Hero with lazy-loaded RobotScene
│   │   ├── HomepageSections.tsx     — All homepage sections (Company, Work, Services, Marquee, Capabilities, Process, Technology, FAQ, Consultation, Footer)
│   │   ├── ProjectVisual.tsx        — SVG concept project visuals (4 designs)
│   │   ├── ConsultationButton.tsx   — Calendly-aware consultation CTA
│   │   └── ScrollReveal.tsx         — Motion-based scroll reveal wrapper
│   ├── three/
│   │   └── RobotScene.tsx           — Procedural Three.js robot (glass spheres, capsules, basic geometry)
│   └── ui/
│       └── CustomCursor.tsx         — AI-inspired custom cursor (desktop only, reduced-motion aware)
├── config/
│   ├── design-tokens.ts             — Color, typography, spacing, breakpoint, animation tokens
│   ├── site.ts                      — Site config (name, contact, social, navigation)
│   ├── homepage-content.mjs         — Homepage content data (services, projects, capabilities, process, technologies, FAQs)
│   └── homepage-content.d.mts       — TypeScript type declarations for homepage content
├── hooks/
│   └── useMediaQuery.ts             — useSyncExternalStore-based media query hook
├── lib/
│   └── utils.ts                     — cn() utility, formatDate(), slugify()
├── features/                        — (empty directory)
├── styles/                          — (empty directory)
└── types/                           — (empty directory)
```

### 1.4 Git status

| Property | Value |
|---|---|
| Current branch | `master` |
| Last commit | `b36cd38c5fe0e7f1cd5ab0dff23bc33acfd8ca5b` (short: `b36cd38`) |
| Commit date | 2026-12-08 15:39:00 +0530 |
| Commit message | "Initial commit from Create Next App" |
| Author | sebslabs <achintha@sebslabs.com> |
| Other branches | None |
| Uncommitted changes | Yes — see below |

### 1.5 Uncommitted changes

**Modified (tracked):**
- `README.md`
- `package-lock.json`
- `package.json`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`

**Untracked (new):**
- `docs/` (existing redesign docs, screenshots, design analysis)
- `src/app/fonts/` (local font files + licenses)
- `src/app/homepage.css`
- `src/app/lab/` (typography lab route)
- `src/components/` (all component files)
- `src/config/` (design tokens, site config, content data)
- `src/hooks/` (useMediaQuery)
- `src/lib/` (utils)
- `tests/` (homepage content tests)

> **NOTE:** All uncommitted changes are owner work and must be preserved. The `docs/` directory contains prior-phase documentation (including a previous master specification and phase completion reports from a prior "Fuzz reproduction" direction). The new `docs/redesign/` directory is separate.

### 1.6 Reusable components and assets

**Reusable components:**
- `Navigation.tsx` — Desktop/mobile navigation (will be replaced by floating glass nav)
- `HeroSection.tsx` — Hero section with theme support
- `RobotScene.tsx` — Procedural Three.js robot (will be replaced by production NEX model)
- `ScrollReveal.tsx` — Motion-based scroll reveal wrapper (reusable)
- `CustomCursor.tsx` — Custom AI cursor (reusable, needs adaptation)
- `ConsultationButton.tsx` — Calendly-aware CTA button (reusable pattern)
- `ProjectVisual.tsx` — SVG concept visuals (reusable for concept projects)
- `useMediaQuery.ts` — Media query hook (reusable)
- `utils.ts` — cn(), formatDate(), slugify() (reusable)

**Assets:**
- `public/images/` — Empty (no images yet)
- `public/models/` — Empty (no 3D models yet)
- `public/fonts/` — Empty (Poppins files to be added)
- `docs/reviews/homepage-redesign/` — 45 PNG screenshots from prior review work
- `docs/design/` — Typography comparison and reference analysis documents

### 1.7 Existing application behavior

The current website is a single-page homepage with:

1. **Fixed navigation** — Brand left, centered nav links (Home, Work, Services, About, Contact), CTA right ("Book a Free Consultation"). Mobile slide-down panel with large display-font links.
2. **Hero section** — Full-screen, "Meet NEX" eyebrow, "BUILDING WHAT'S NEXT." headline in Barlow Condensed Bold (uppercase, 108px desktop), description and "Book a Free Consultation" CTA. Procedural Three.js robot centered behind content with glass head, blue glowing eyes, pointer-following head/eye tracking. Hero theme switchable between "night" (dark) and "electric" (blue).
3. **Company section** — Dark grey background, large heading "We're a technology company for businesses ready to build what's next.", short description.
4. **Work section** — Black background, "Selected work" heading, 2-column grid of 4 concept projects (clinic booking, AI service assistant, field service planning, connected operations) with SVG visuals. Labeled "Concept project" with disclaimer.
5. **Services section** — Dark blue-tinted background, "What we do best." heading, 8-row service list with numbers, titles and descriptions.
6. **Services marquee** — Blue background, scrolling text marquee of service categories.
7. **Capabilities section** — Dark grey background, 3 large display-font rows: "Software.", "Intelligence.", "Infrastructure."
8. **Process section** — White background, "From an idea to something extraordinary." heading, 4-step process (Discover, Design, Develop, Deliver).
9. **Technology section** — Dark grey background, "Built with the right tools." heading, dark technology name marquee, disclaimer about no vendor partnerships.
10. **FAQ section** — White background, "Questions, answered." heading, 2-column layout with intro/email link on left, 7-item accordion FAQ on right.
11. **Consultation section** — Blue background, "Ready to build what's next?" heading, "Book a Free Consultation" button (Calendly-aware, shows status message when unconfigured).
12. **Footer** — Black background, oversized "SEBS LABS" wordmark, 4-column footer (Pages, Follow, Contact, Legal), copyright row.
13. **Custom cursor** — White circle with two black "eyes" that follow pointer, hover state on interactive elements, disabled on mobile/reduced-motion.

### 1.8 Baseline results

| Check | Command | Result |
|---|---|---|
| Lint | `npx eslint .` | PASS (exit code 0, no errors) |
| Typecheck | `npx tsc --noEmit` | PASS (exit code 0, no errors) |
| Tests | `node --test tests/homepage-content.test.mjs` | PASS (5/5 tests, 0 failures) |
| Build | `npx next build` | PASS (exit code 0, 3 static routes generated) |

Build output routes:
```
Route (app)
┌ ○ /
├ ○ /_not-found
└ ○ /lab/typography
○  (Static)  prerendered as static content
```

---

## 2. CRITICAL DISCREPANCY — Color palette

### Issue

The master specification (Section 6) documents an **approved brand palette**:

| Name | Hex |
|---|---|
| Carbon Black | `#0B0B0F` |
| Neon Lime | `#DCFF50` |
| Dark Olive | `#20251A` |
| Olive Green | `#91B52C` |
| Soft Sage | `#DDE4CE` |

However, the **actual project codebase** uses a completely different palette:

| Location | Token | Hex |
|---|---|---|
| `design-tokens.ts` | `black` / `background` | `#000000` |
| `design-tokens.ts` | `electricBlue` | `#2563FF` |
| `design-tokens.ts` | `deepBlue` | `#1744C9` |
| `design-tokens.ts` | `nearBlackNavy` | `#050B19` |
| `design-tokens.ts` | `lightBlueWhite` | `#EEF3FF` |
| `design-tokens.ts` | `white` / `primaryText` | `#FFFFFF` |
| `design-tokens.ts` | `darkGrey` / `surface` | `#111111` |
| `globals.css` `@theme` | `--color-background` | `#000000` |
| `globals.css` `@theme` | `--color-electric-blue` | `#2563FF` |
| `homepage.css` `:root` | `--sebs-black` | `#000000` |
| `homepage.css` `:root` | `--sebs-blue` | `#2563FF` |
| `homepage.css` `:root` | `--sebs-deep-blue` | `#1744C9` |
| `homepage.css` `:root` | `--sebs-near-black` | `#050B19` |
| `homepage.css` `:root` | `--sebs-blue-white` | `#EEF3FF` |
| `homepage.css` `:root` | `--sebs-white` | `#FFFFFF` |
| `homepage.css` `:root` | `--sebs-grey` | `#111111` |
| `RobotScene.tsx` materials | glass | `#FFFFFF` |
| `RobotScene.tsx` materials | body | `#111111` |
| `RobotScene.tsx` materials | blue/emissive | `#2563FF` |

### Status

**REPORTED — awaiting owner decision.** The documented approved palette (Carbon Black, Neon Lime, Dark Olive, Olive Green, Soft Sage) does not exist anywhere in the project codebase. The project currently uses a blue-dominant dark palette (`#000000`, `#2563FF`, `#1744C9`, `#050B19`, `#EEF3FF`, `#FFFFFF`, `#111111`).

Per the master specification: *"If the actual project palette differs from the documented palette, report the discrepancy before making any color-related changes."*

**Owner decision required:** Which palette is the locked approved palette for the redesign?
- **Option A:** The documented palette (Carbon Black `#0B0B0F`, Neon Lime `#DCFF50`, Dark Olive `#20251A`, Olive Green `#91B52C`, Soft Sage `#DDE4CE`) — requires a full palette migration.
- **Option B:** The current codebase palette (`#000000`, `#2563FF`, `#1744C9`, `#050B19`, `#EEF3FF`, `#FFFFFF`, `#111111`) — the documented palette in the spec is aspirational and the current colors should be locked.

---

## 3. Typography — current state

### Current fonts

The project currently loads **4 fonts** via Next.js font system:

| Font | Loader | Variable | Usage |
|---|---|---|---|
| Inter | `next/font/google` | `--font-inter` | Body text |
| Anton | `next/font/local` | `--font-anton` | Display (unused in production UI) |
| Barlow Condensed Bold | `next/font/local` | `--font-barlow-condensed` | Display headings (hero title, section headings, project titles, footer wordmark) |
| Oswald Variable | `next/font/local` | `--font-oswald` | Display (unused in production UI, only in typography lab) |

### Redesign requirement

The master specification requires **Poppins** as the sole UI font, replacing Barlow Condensed and all other display fonts. Poppins is not currently installed or loaded.

**Action needed in Phase 01:** Install Poppins font files (locally hosted, SIL OFL licensed) and configure via `next/font/local` or `next/font/google`.

---

## 4. Phase tracking

| Phase | Description | Status | Started | Completed |
|---|---|---|---|---|
| Pre-01 | Project audit, Git protection, documentation | Complete | 2026-12-09 | 2026-12-09 |
| 01 | Design system, floating navbar, hero prototype | Not started — awaiting owner prompt | — | — |
| 02 | Production-quality NEX model and advanced interactions | Not started | — | — |
| 03 | About section and interactive services | Not started | — | — |
| 04 | Industries and technology ecosystem | Not started | — | — |
| 05 | Products, FAQ, consultation CTA and footer | Not started | — | — |
| 06 | About, Products, Careers, Insights and Contact pages | Not started | — | — |
| 07 | NEX assistant and Build With Us frontend | Not started | — | — |
| 08 | Backend, database, AI integration, booking, email and admin CMS | Not started | — | — |
| 09 | Security, accessibility, SEO, performance and complete QA | Not started | — | — |
| 10 | Final owner review and deployment preparation | Not started | — | — |

---

## 5. Decisions log

| Date | Decision | Decided by | Status |
|---|---|---|---|
| 2026-12-09 | Master specification saved to `docs/redesign/master-specification.md` | Owner | Done |
| 2026-12-09 | Progress tracker created at `docs/redesign/progress.md` | Owner | Done |
| 2026-12-09 | Color palette discrepancy reported — awaiting owner decision (Option A vs Option B) | Reported | **BLOCKING** — awaiting owner |
| — | Redesign branch `redesign/futuristic-ai-v4` creation | — | Awaiting Phase 01 prompt |
| — | Poppins font installation | — | Awaiting Phase 01 |
| — | NEX 3D model — Blender availability check | — | Awaiting Phase 02 |
| — | shadcn/ui installation decision | — | Awaiting Phase 01 |
| — | Backend service activation (Supabase, OpenRouter, Resend, Calendly) | — | Awaiting Phase 08 |

---

## 6. Known issues and limitations

1. **Color palette discrepancy (BLOCKING)** — Documented approved palette does not match codebase. Owner decision required before color-related changes.
2. **Blender availability** — Blender is not confirmed available in the development environment. If unavailable, a clearly labeled procedural Three.js prototype will be used for the NEX model until a production-quality GLB asset can be produced.
3. **No existing product screenshots** — `public/images/` is empty. WhatsFlow AI and InsuBuddy screenshots are not available. Concept previews will be used until actual screenshots are provided.
4. **No verified contact details** — `siteConfig.contact.email`, `.phone`, `.whatsapp` are all empty strings (environment-variable driven, not configured).
5. **No verified social media URLs** — `siteConfig.social.linkedin`, `.facebook`, `.instagram` are all empty strings.
6. **No Calendly URL** — `siteConfig.calendly.url` is empty. Consultation booking shows an unconfigured status message.
7. **No testimonials** — No verified customer testimonials exist. The testimonials section will be hidden.
8. **No job vacancies** — No positions to display. Careers page will show an empty state.
9. **No blog articles** — No content published. Insights page will show an empty/coming-soon state.
10. **No existing 3D models** — `public/models/` is empty. The current robot is procedural Three.js geometry.
11. **Prior-phase docs** — `docs/` contains documentation from a prior "Fuzz reproduction" direction. These are preserved but superseded by `docs/redesign/`.

---

## 7. Remaining work before Phase 01 can begin

- [ ] Owner resolves color palette discrepancy (Option A or B)
- [ ] Owner issues Phase 01 implementation prompt
- [ ] Create `redesign/futuristic-ai-v4` branch
- [ ] Install Poppins font files
- [ ] Define design system tokens (spacing scale, border radius, typography clamp values) in code
- [ ] Build floating glass navigation component
- [ ] Build hero prototype with poster fallback + async 3D load
- [ ] Record Phase 01 deliverables in this document

---

*Last updated: 2026-12-09*
