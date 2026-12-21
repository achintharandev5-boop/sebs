# SEBS Labs sitemap audit

22 December 2026 · Local changes only

## Live findings before deployment

The public [sitemap](https://www.sebslabs.com/sitemap.xml) returned HTTP 200 with an XML document containing zero URLs. The [robots file](https://www.sebslabs.com/robots.txt) returned HTTP 200 without a sitemap declaration. Both responses and the homepage carried `X-Robots-Tag: noindex, nofollow`. The apex sitemap redirected once with HTTP 308 to the HTTPS www URL.

The application produced this combination when its deployment check failed. The previous check required both a custom production flag and the exact www origin. The live responses establish the empty sitemap and site-wide indexing restriction. They do not reveal the deployed environment values or Google's historical fetch response. No authentication challenge appeared during the public checks. The application proxy matches service and Insights detail paths and skips the metadata endpoints. No conflicting static sitemap, robots file or application redirect was found.

## Local result

The production build used `VERCEL_ENV=production` with both custom SEO settings absent. Next.js now uses that signal for missing defaults. Explicit preview or staging settings, nonproduction hosting contexts and unrelated origins still prevent indexing. Local development and unconfigured standalone builds remain protected.

| Check | Result |
| --- | --- |
| Sitemap | HTTP 200, application/xml, parsed sitemap namespace, 20 distinct URLs |
| Robots | HTTP 200, text/plain, Googlebot allowed on public paths, canonical sitemap declared |
| Listed pages | 20 direct HTTP 200 responses, one matching canonical each, no noindex headers or tags |
| Automated checks | 62 tests passed, TypeScript and production build passed, lint passed with four existing warnings in guardModernizeDelegation.mjs |

The sitemap covers Home, About, Contact, Insights, Services and all 15 service details. Portfolio is part of the homepage at `/#work`. Published articles and populated categories enter the sitemap through the editorial repository. Draft articles, empty categories, the empty careers page, legal review drafts, the typography lab, APIs and private paths are excluded. The public Insights landing page is eligible independently of draft publication.

## Release checks after approval

1. Confirm the production build settings in Vercel. Prefer `SEO_DEPLOYMENT_ENV=production` and `NEXT_PUBLIC_SITE_URL=https://www.sebslabs.com`. Remove any staging overrides from production. Keep preview settings separate.
2. Build a fresh production artifact. The sitemap, robots file, page metadata and headers are generated at build time.
3. Repeat the HTTP checks against the live www host. Verify the cached sitemap contains the expected URLs and the public pages no longer carry noindex.
4. Resubmit the canonical sitemap in Search Console and inspect the next fetch. If it still fails, compare the fetch timestamp with Vercel request and firewall logs. Local Googlebot user-agent checks cannot establish reachability from Google's network.
