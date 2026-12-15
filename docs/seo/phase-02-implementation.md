# SEBS Labs SEO foundation · Phase 02

## Scope and recovery

Implemented on the existing project after approval of the [Phase 01 audit](phase-01-audit.md). No deployment, DNS, hosting or visual changes. The recovery branch `recovery/pre-seo-20261212` points to `77e0bad` and includes the pre-SEO worktree snapshot.

## Production origin and deployment modes

All SEO URLs use `https://www.sebslabs.com`. Application request-origin checks still use the environment configured for that deployment.

| Build configuration | Indexing |
| --- | --- |
| `NODE_ENV=production`, `SEO_DEPLOYMENT_ENV=production`, `NEXT_PUBLIC_SITE_URL=https://www.sebslabs.com`, with compatible hosting context | Enabled for eligible pages |
| `SEO_DEPLOYMENT_ENV=preview` or `staging` | Noindex/nofollow metadata and HTTP header, empty sitemap |
| Next.js development mode or missing, invalid or mismatched configuration | Noindex/nofollow metadata and HTTP header, empty sitemap |
| Hosting context reports a nonproduction Vercel environment or Netlify context | Noindex/nofollow even if the SEO variables request production |

Set the variables before building the artifact so prerendered metadata, sitemap and headers agree. Keep staging access restrictions in the hosting layer if content must be private.

## Metadata and sitemap

| Output | Before | After |
| --- | --- | --- |
| Homepage title | Enterprise Technology Partner | SEBS Labs &#124; Enterprise Software, AI & IT Solutions |
| Homepage description | We deliver intelligent software, AI solutions and reliable technology infrastructure that help businesses transform, operate and scale. | SEBS Labs delivers custom software, AI automation, cloud infrastructure and enterprise IT solutions for businesses in Sri Lanka and worldwide. |
| Homepage canonical | Missing | `https://www.sebslabs.com/` |
| About and Contact canonicals | Localhost fallback when unset | Canonical production URLs ending in `/about` and `/contact` |
| Social preview | No default OG image or Twitter image | Absolute URL for the 1200 × 630 branded Geist image, plus Twitter summary large image cards. Published article metadata continues to use its own image. |
| XML sitemap and RSS | Localhost fallback when unset | Absolute production canonical URLs. Real publication and update dates are used when available. |

The production sitemap currently contains `/`, `/about` and `/contact`. Insights remains reachable and self-canonical with noindex/follow until it has a published article. Published articles and their nonempty categories are then included automatically from the content repository. The sitemap excludes empty categories, drafts, empty Careers, the lab, APIs and private or redirected paths. This static content repository requires a build after publication. An empty Insights RSS channel stays accessible with its canonical production link.

Next.js metadata normalizes bare origins without a terminal slash. The homepage emits its single canonical through React's hoisted link element to preserve the exact approved root URL. Other pages use the Next.js Metadata API for canonical links.

## Crawler and AI discovery policy

- Production robots output uses shared technical-path restrictions for the wildcard group and explicitly named Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Applebot and ChatGPT-User. Combining the agents in one group avoids an explicit group accidentally dropping the technical restrictions. The technical prefixes are `/api`, `/admin`, `/auth`, `/dashboard` and `/private`.
- ChatGPT-User is listed as user-initiated retrieval. It is separate from GPTBot's training purpose, and the vendor notes that robots directives may not apply to user-initiated actions. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)
- GPTBot, Applebot-Extended, Google-Extended, ClaudeBot and CCBot are disallowed pending owner approval. Keep this list under review as vendor identifiers change. [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots) · [Applebot guidance](https://support.apple.com/en-us/119829)
- Production robots links to the canonical sitemap. Nonproduction responses omit the sitemap reference and emit noindex/nofollow headers. Paths with page-level noindex remain crawlable so search engines can read the directives. Robots controls discovery. Authentication controls private access. [Google noindex guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- The experimental `/llms.txt` route serves public company information, the four service categories, a factual technology ecosystem overview, market positioning, canonical navigation links and a dynamic published-resources list. It directs enquiries through Contact. It contains no draft text, unsupported partnerships or unconfigured contact details.

## Structured data inventory

| Route | Types |
| --- | --- |
| Homepage | Organization, WebSite, WebPage |
| About | Organization, WebSite, AboutPage |
| Contact | Organization, WebSite, ContactPage |
| Insights | Organization, WebSite, WebPage |
| Published article | Article and BreadcrumbList. Organization publisher references the shared entity ID. |

All Organization nodes use `https://www.sebslabs.com/#organization`. Shared JSON-LD serialization escapes markup. Logo artwork uses the existing wordmark treatment. Approved configured social profiles, email and telephone are eligible after validation. No office address, review, rating or partnership claim was added.

## Files

- Configuration and SEO helpers — `next.config.ts`, `src/config/site.ts`, `src/config/seo-origin.mjs`, `src/lib/seo/metadata.ts`, `src/lib/seo/policy.mjs` and `src/lib/seo/structured-data.tsx`.
- Metadata and route integration — `src/app/layout.tsx`, homepage, About, Contact, Careers, Typography Lab, Insights listing, category and article pages, and the Insights RSS route.
- Discovery — `src/app/sitemap.ts`, `src/app/robots.ts` and `src/app/llms.txt/route.ts`.
- Assets and tests — `public/images/seo/sebs-labs-social.png`, `public/images/seo/sebs-labs-brand.png` and `tests/seo-foundation.test.mjs`.

## Verification

- ESLint, TypeScript and all 41 automated tests passed. Separate preview and production Next.js builds completed successfully.
- Local production and preview HTTP checks inspected raw HTML metadata on 15 routes per mode. They validated canonical uniqueness and the homepage's literal trailing slash, indexing directives and header, robots groups, structured data parsing and Organization identity, and both image endpoints and dimensions. Production and preview sitemaps parsed successfully as XML. The production run checked 44 distinct internal URLs and fragment targets.
- A representative unpublished article and an invalid category returned HTTP 404. RSS and the website overview did not expose the draft. A published article path was covered by sitemap fixtures and source inspection. A live published article HTTP check remains pending until approved content is published.
- Local results establish the behavior of this build. They do not establish public index coverage or validate search-engine rendering on the deployed domain.

## Production TLS diagnostic checklist

A fresh validated HTTPS check on 12 December 2026 reported `SEC_E_WRONG_PRINCIPAL` for both `www.sebslabs.com` and `sebslabs.com`. From the audit environment, DNS returned a www CNAME to the apex and apex IPv4 `66.29.153.202`. No certificate checks were bypassed. Production HTTPS, redirects and public crawler access remain unverified.

1. Compare authoritative DNS, including apex A/AAAA and www CNAME, with the hosting provider's required records. Check for conflicting IPv6 or proxy records and verify from a second resolver.
2. Confirm the apex and www are both attached to the intended hosting project. Identify which service terminates TLS for each hostname, including any proxy or CDN.
3. Inspect the certificates served with the respective SNI names. Verify the trust chain, validity window and SAN coverage for both names. Both hosts need valid TLS before HTTPS redirects can work.
4. With validation enabled, check HTTP and HTTPS requests to both hosts. Confirm a single redirect from alternate origins to `https://www.sebslabs.com`, preserving path and query, and verify the final status.
5. After an authorized production release, fetch the public sitemap, robots, LLMS resource and social assets. Confirm indexing directives and canonical links from the actual host before starting Search Console submissions.

No settings were changed. Phase 03 remains pending owner approval.

