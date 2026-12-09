# SEBS LABS V4 — Redesign Progress Tracker

## Document purpose

This document tracks the state of the SEBS Labs V4 redesign project across all phases. It is updated at the end of each phase and whenever significant project state changes occur.

---

## Current status

**Phase:** Checkpoint A visual refinement validated; awaiting owner visual approval. Checkpoint B has not started.

**Branch:** `redesign/futuristic-ai-v4`

**Recovery base:** `815336c`. Checkpoint A refinement is saved in local commit `9864e21` (not pushed).

**Last action:** Refined About, Services, and Selected Work only. Lint, typecheck, all 14 tests, production build, and the nine-width overflow checks passed. The protected hero, navbar, NEX, global colors, and font setup remain unchanged. Some screenshot captures have viewport/scroll artifacts; missing full-homepage captures and other limitations are documented in `docs/redesign/homepage-redesign/checkpoint-a-report.md`. Pause for owner approval before Checkpoint B.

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

### 1.4 Git status (initial audit snapshot)

| Property | Value |
|---|---|
| Current branch | `master` |
| Last commit | `b36cd38c5fe0e7f1cd5ab0dff23bc33acfd8ca5b` (short: `b36cd38`) |
| Commit date | 2026-12-08 15:39:00 +0530 |
| Commit message | "Initial commit from Create Next App" |
| Author | sebslabs <achintha@sebslabs.com> |
| Other branches | None |
| Uncommitted changes | Yes — see below |

> This table records the initial audit snapshot, not the current branch state. Current branch: `redesign/futuristic-ai-v4`; Checkpoint A is based on recovery commit `815336c`.

### 1.5 Uncommitted changes (initial audit snapshot)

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

> This file list describes the initial audit, not the current Checkpoint A change set. See the Checkpoint A report for the current implementation files and validation state.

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

## 2. Color palette — RESOLVED (Option B approved)

### Owner decision (2026-12-09)

**Option B approved.** The actual existing codebase palette is the locked approved palette. The previously documented Neon Lime and Olive palette is no longer applicable. No palette migration is required.

### Approved locked colors

| Name | Hex | Role |
|---|---|---|
| Primary black | `#000000` | Dominant website background |
| Electric blue | `#2563FF` | Primary accent color |
| Deep electric blue | `#1744C9` | Secondary accent |
| Dark blue | `#050B19` | Dark surface / hero background |
| Soft light blue | `#EEF3FF` | Light accent / contrast |
| White | `#FFFFFF` | Text and necessary uses |
| Dark grey | `#111111` | Surface / sections |

### Token locations (unchanged)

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
| `homepage.css` `:root` | `--sebs-black` through `--sebs-grey` | Matching values |

Black remains the dominant background. Electric blue remains the primary accent. No pure white section backgrounds. Existing white text preserved.

---

## 3. Typography — current locked state

Poppins is locally hosted and is the approved UI font. The current Checkpoint A changes preserve the existing Poppins setup and do not alter global typography rules.

| Weight | Usage |
|---|---|
| 400 | Body text |
| 500 | Labels and supporting titles |
| 600 | Section headings and buttons |
| 700 | Main display headings |

---

## 4. Phase tracking

| Phase | Description | Status | Started | Completed |
|---|---|---|---|---|
| Pre-01 | Project audit, Git protection, documentation | Complete | 2026-12-09 | 2026-12-09 |
| 01 | Design system, floating navbar, hero prototype | Complete (Hero & Navbar locked by owner) | 2026-12-09 | 2026-12-09 |
| HP-A | Homepage Redesign Checkpoint A: About, Services, Selected Work | Awaiting owner visual approval (refinement validated; screenshot limitations documented) | 2026-12-09 | 2026-12-09 |
| HP-B | Homepage Redesign Checkpoint B: Industries, Technology, Products | Not started | — | — |
| HP-C | Homepage Redesign Checkpoint C: Process, FAQ, Consultation CTA, Footer | Not started | — | — |
| HP-D | Homepage Redesign Checkpoint D: QA, Accessibility, Performance, Report | Not started | — | — |
| 02 | Production-quality NEX model and advanced interactions | Deferred by owner | — | — |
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
| 2026-12-09 | Color palette discrepancy reported | Reported | Done |
| 2026-12-09 | **Option B approved** — codebase palette (`#000000`, `#2563FF`, `#1744C9`, `#050B19`, `#EEF3FF`, `#FFFFFF`, `#111111`) is the locked palette. No migration required. | Owner | Resolved |
| 2026-12-09 | Redesign branch `redesign/futuristic-ai-v4` created with recovery checkpoint commit | Implemented | Done |
| 2026-12-09 | Blender 5.3.0 verified installed at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe` (not in default PATH) — procedural Three.js NEX prototype used for Phase 01; Blender production model scheduled for Phase 02 | Checked | Verified |
| 2026-12-09 | Poppins font locally hosted (WOFF2, weights 400/500/600/700, SIL OFL) and verified loaded in Chromium | Implemented | Done |
| — | NEX 3D model — production-quality GLB asset | — | Awaiting Phase 02 |
| — | shadcn/ui installation decision | — | Deferred — not needed for Phase 01 |
| — | Backend service activation (Supabase, OpenRouter, Resend, Calendly) | — | Awaiting Phase 08 |

---

## 6. Known issues and limitations

1. **Blender 5.3.0 available for Phase 02, procedural prototype used for Phase 01** — `where blender` does not find `blender` in the default Windows `PATH`, but Blender 5.3.0 is installed at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`. Per Phase 01 scope, a temporary procedural Three.js prototype is used now, with production-quality GLB creation in Phase 02.
2. **No existing product screenshots** — `public/images/` is empty. WhatsFlow AI and InsuBuddy screenshots are not available. Concept previews will be used until actual screenshots are provided.
3. **No verified contact details** — `siteConfig.contact.email`, `.phone`, `.whatsapp` are all empty strings (environment-variable driven, not configured).
4. **No verified social media URLs** — `siteConfig.social.linkedin`, `.facebook`, `.instagram` are all empty strings.
5. **No Calendly URL** — `siteConfig.calendly.url` is empty. Consultation booking shows an unconfigured status message.
6. **No testimonials** — No verified customer testimonials exist. The testimonials section will be hidden.
7. **No job vacancies** — No positions to display. Careers page will show an empty state.
8. **No blog articles** — No content published. Insights page will show an empty/coming-soon state.
9. **No existing 3D models** — `public/models/` is empty. The robot is procedural Three.js geometry.
10. **Prior-phase docs** — `docs/` contains documentation from a prior "Fuzz reproduction" direction. These are preserved but superseded by `docs/redesign/`.
11. **Navigation routes not yet implemented** — `/about`, `/products`, `/insights`, `/careers`, `/contact` do not exist. Phase 01 navbar uses section anchors or temporary states for unimplemented destinations.

---

## 7. Pending owner inputs

- Product screenshots for WhatsFlow AI and InsuBuddy
- Verified company contact email and phone
- Verified social media URLs (LinkedIn, Facebook, Instagram)
- Calendly consultation booking URL
- Decision on Blender installation for Phase 02 NEX model production

---

*Last updated: 2026-12-09 — Checkpoint A validated; awaiting owner visual approval*
