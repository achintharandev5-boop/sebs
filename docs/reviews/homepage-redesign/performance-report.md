# Performance and validation report

## Local preview

- Development preview: `http://localhost:3000/`
- Production preview: `http://localhost:3010/` (HTTP 200 during review)
- Production build output contains the static homepage route `/` and Next.js not-found route.

## Browser timing sample

One Navigation Timing sample from the local production preview reported:

| Metric | Value |
| --- | ---: |
| Time to first byte | 332ms |
| DOM content loaded | 365ms |
| Load event | 564ms |

This was a single local browser run at a 654×788 CSS viewport. It is not a Lighthouse run, not a network-throttled test, and not a repeatable performance benchmark. No Lighthouse score or 90+ target is claimed.

The hero robot is dynamically imported and rendered through React Three Fiber. The canvas was present after the lazy scene loaded. The browser console emitted a Three.js `THREE.Clock` deprecation warning.

## Required checks

| Command | Result |
| --- | --- |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm run test` | Passed: 4 tests, 0 failures |
| `npm run build` | Passed: production build compiled and static routes generated |

The tests cover the six service groups, placeholder/concept labeling, unverified metrics avoidance, technology names, and FAQ content.

## Known limitations

- A Lighthouse/performance score was not measured.
- The unlicensed/unavailable TG - Neighbor display font prevents final typography tuning.
- Reference desktop screenshot capture was constrained by the browser viewport and is not a valid 1440px visual baseline; see [reference-comparison.md](./reference-comparison.md).
- Calendly, company email/phone, and social links remain unconfigured; no fake booking confirmation or contact detail is shown.
- The product is intentionally limited to the homepage milestone; no other public pages or backend integrations were added.
