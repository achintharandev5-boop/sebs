# Phase 01 — Baseline Record

## Purpose

This document records the exact project state at the start of Phase 01 implementation, serving as a recovery reference if rollback is needed.

---

## Git state

| Property | Value |
|---|---|
| Branch created | `redesign/futuristic-ai-v4` |
| Created from | `master` branch |
| Baseline commit (master) | `b36cd38c5fe0e7f1cd5ab0dff23bc33acfd8ca5b` (short: `b36cd38`) |
| Recovery checkpoint commit | Created on `redesign/futuristic-ai-v4` with message: "Checkpoint: preserve existing owner work before Phase 01 redesign" |
| Remote push | None — local only |

### Pre-checkpoint Git status (15 changes)

**Modified (tracked):**
1. `README.md`
2. `package-lock.json`
3. `package.json`
4. `src/app/globals.css`
5. `src/app/layout.tsx`
6. `src/app/page.tsx`

**Untracked (new):**
7. `docs/` (existing redesign docs, screenshots, design analysis)
8. `src/app/fonts/` (Anton, Barlow Condensed, Oswald + licenses)
9. `src/app/homepage.css`
10. `src/app/lab/` (typography lab route)
11. `src/components/` (Navigation, HeroSection, HomepageSections, RobotScene, CustomCursor, etc.)
12. `src/config/` (design-tokens, site, homepage-content)
13. `src/hooks/` (useMediaQuery)
14. `src/lib/` (utils)
15. `tests/` (homepage content tests)

### Sensitive file check

- No `.env` files found in the project
- No API keys or credentials found in source code
- No secrets committed

---

## Color palette — locked (Option B)

| Name | Hex | Role |
|---|---|---|
| Primary black | `#000000` | Dominant background |
| Electric blue | `#2563FF` | Primary accent |
| Deep electric blue | `#1744C9` | Secondary accent |
| Dark blue | `#050B19` | Dark surface / hero background |
| Soft light blue | `#EEF3FF` | Light accent |
| White | `#FFFFFF` | Text and necessary uses |
| Dark grey | `#111111` | Surface / sections |

No palette migration required. Existing tokens preserved.

---

## Baseline check results

| Check | Command | Result |
|---|---|---|
| Lint | `npx eslint .` | PASS (exit code 0) |
| Typecheck | `npx tsc --noEmit` | PASS (exit code 0) |
| Tests | `node --test tests/homepage-content.test.mjs` | PASS (5/5 tests) |
| Build | `npx next build` | PASS (3 static routes) |

---

## Blender availability

**Result:** `where blender` did not find `blender` in the default Windows `PATH`, however **Blender 5.3.0** is installed at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe` (verified via `--version`).

**Impact:** Per the Phase 01 scope, Phase 01 uses a procedural Three.js NEX prototype. Production-quality GLB model creation in Blender 5.3.0 is scheduled for Phase 02.

---

## Technology stack (preserved)

- Next.js 16.5.1 (App Router, Turbopack, Cache Components, Partial Prefetching)
- React 19.3.1
- TypeScript 5 (strict)
- Tailwind CSS 4.3.3
- Three.js 0.187 + @react-three/fiber 9.8.2 + @react-three/drei 10.7.9
- Motion 15.0.1
- GSAP 3.15.1 + @gsap/react 2.1.2
- Lenis 1.3.30
- Zod 4.6.7
- lucide-react 1.89.0

No dependencies reinstalled or replaced. No new packages added for Phase 01 (Poppins is locally hosted font files, not an npm package).

---

## Recovery instructions

If rollback is needed:

```bash
# Return to the checkpoint commit on the redesign branch
git checkout redesign/futuristic-ai-v4
git reset --hard HEAD~1  # Only if explicitly approved by owner

# Or return to the original master state
git checkout master
```

**Never force-push. Never use destructive commands without explicit owner approval.**

---

*Recorded: 2026-12-09*
