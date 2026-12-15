# Phase 05 browser evidence

- [Baseline Lighthouse reports and screenshots](before/)
- [Optimized Lighthouse reports and screenshots](after/)
- [Route medians and transfer comparison](../../seo/performance-comparison.md)
- [Repeatable benchmark settings](../../seo/performance-regression-checklist.md)
- [Browser heap sample](heap-sample.json)

Each device profile includes three complete Lighthouse JSON reports per route. The screenshots use a fixed 900 px viewport height, a width of 1440 or 390 px, local Geist, and reduced motion to stabilize the screenshot comparison.

Use Lighthouse 13.8.0 with a local production server and a clean headless Edge profile. An example mobile command is `npx --yes lighthouse@13.8.0 http://localhost:3058/insights --output=json --output-path=insights-mobile-1.json --chrome-flags="--headless --disable-extensions"`. Set `CHROME_PATH` to the local Edge binary. Use the desktop settings recorded in the checklist and retain the same settings across builds. The raw reports include Lighthouse's complete effective config settings.

The article measurements use a synthetic article in a separate local project copy. It has no public meaning. The production-mode Insights route in the main checkout contains no published articles.
