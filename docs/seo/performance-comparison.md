# Phase 05 performance comparison

Three cold Lighthouse runs per route, device profile and build. All figures below are medians from Lighthouse 13.8.0 and headless Edge 158. Timings represent simulated lab conditions on localhost. The article uses the same synthetic fixture and real cover in both builds. Insights has an empty public collection in both builds.

| Route | Profile | Performance | LCP (ms) | CLS | TBT (ms) | Main thread (ms) | Transfer (KiB) | Requests |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | mobile | 93 → 100 | 1086 → 1071 | 0.000 → 0.000 | 308 → 60 | 3709 → 1884 | 557.4 → 417.2 | 41 → 40 |
| / | desktop | 100 → 100 | 330 → 449 | 0.000 → 0.000 | 41 → 0 | 1294 → 630 | 621.7 → 434.1 | 57 → 43 |
| /services | mobile | 79 → 99 | 937 → 929 | 0.000 → 0.000 | 920 → 94 | 4162 → 1396 | 369.2 → 248.5 | 25 → 23 |
| /services | desktop | 100 → 100 | 269 → 259 | 0.000 → 0.000 | 16 → 0 | 779 → 348 | 415.2 → 248.5 | 37 → 23 |
| /services/ai-agents | mobile | 91 → 99 | 917 → 916 | 0.000 → 0.000 | 378 → 109 | 2986 → 1333 | 380.8 → 259.4 | 29 → 27 |
| /services/ai-agents | desktop | 100 → 100 | 273 → 258 | 0.000 → 0.000 | 20 → 0 | 843 → 548 | 413.8 → 259.4 | 37 → 27 |
| /insights | mobile | 83 → 100 | 3658 → 923 | 0.000 → 0.000 | 302 → 47 | 3036 → 1574 | 381.1 → 260.3 | 31 → 29 |
| /insights | desktop | 99 → 100 | 840 → 267 | 0.000 → 0.000 | 24 → 0 | 789 → 434 | 411.4 → 260.3 | 39 → 29 |
| Synthetic article | mobile | 76 → 100 | 1153 → 1145 | 0.000 → 0.000 | 1257 → 60 | 4840 → 1756 | 401.7 → 280.7 | 31 → 29 |
| Synthetic article | desktop | 95 → 100 | 445 → 282 | 0.000 → 0.000 | 185 → 0 | 1186 → 446 | 432.0 → 280.7 | 39 → 29 |
| /about | mobile | 91 → 100 | 924 → 1070 | 0.000 → 0.000 | 373 → 55 | 3950 → 1888 | 376.1 → 299.8 | 24 → 23 |
| /about | desktop | 100 → 100 | 271 → 305 | 0.000 → 0.000 | 47 → 1 | 1162 → 561 | 407.0 → 299.8 | 34 → 23 |
| /contact | mobile | 92 → 100 | 916 → 917 | 0.000 → 0.000 | 352 → 57 | 2973 → 1769 | 370.0 → 249.3 | 25 → 22 |
| /contact | desktop | 93 → 100 | 829 → 253 | 0.152 → 0.000 | 25 → 0 | 904 → 400 | 404.5 → 249.3 | 34 → 22 |

## Other Lighthouse categories after implementation

| Route | Profile | Accessibility | Best practices | SEO |
| --- | --- | ---: | ---: | ---: |
| / | mobile | 100 | 100 | 100 |
| / | desktop | 100 | 100 | 100 |
| /services | mobile | 100 | 100 | 100 |
| /services | desktop | 100 | 100 | 100 |
| /services/ai-agents | mobile | 100 | 100 | 100 |
| /services/ai-agents | desktop | 100 | 100 | 100 |
| /insights | mobile | 100 | 100 | 66 |
| /insights | desktop | 100 | 100 | 66 |
| Synthetic article | mobile | 100 | 100 | 100 |
| Synthetic article | desktop | 100 | 100 | 100 |
| /about | mobile | 100 | 100 | 100 |
| /about | desktop | 100 | 100 | 100 |
| /contact | mobile | 100 | 100 | 100 |
| /contact | desktop | 100 | 100 | 100 |

Public Insights intentionally emits noindex while it has no approved published content. Lighthouse reports that policy as a crawlability finding. An isolated published record passed indexability and discovery checks.

The final medians met every measured performance, accessibility, best-practices, LCP, CLS and TBT target. The desktop homepage and About LCP increased slightly while remaining comfortably within target. Lighthouse's machine benchmark index ranged from 377.5–1524 across baseline runs and 739.5–2236.5 across optimized runs. That variability limits the precision of timing comparisons. The transferred byte counts and identical screenshot pairs are more stable evidence. Local TBT does not measure real-user INP.

## Browser heap spot check

Fresh desktop Edge profiles used forced garbage collection before each sample. Initial homepage JavaScript heap with NEX closed went from 4.87 MB to 3.42 MB. After opening, it went from 5.24 MB to 4.68 MB. After ten reopen cycles and one final close, it went from 5.61 MB to 5.13 MB. This is one sample per build and is insufficient to establish long-session leak behavior. [Raw heap sample](../reviews/seo-phase-05/heap-sample.json)
