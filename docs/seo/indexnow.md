# SEBS Labs IndexNow implementation and release guide

Local verification completed on 22 December 2026. Awaiting owner approval. No commit, push, deployment, workflow activation or live IndexNow submission was performed.

## What changed

The website generates a production sitemap from core routes, the service repository and published Insights records. Insights are version-controlled MDX files with approval and publication checks at build time. There is no live CMS publication callback. A production-success job therefore covers publication, revision and removal without adding a public submission API, contacting search engines during a build or introducing another hosting service.

The implementation uses the [official IndexNow protocol](https://www.indexnow.org/documentation), [Vercel GitHub deployment events](https://vercel.com/docs/git/vercel-for-github) and [Vercel system variables](https://vercel.com/docs/environment-variables/system-environment-variables). It needs no Vercel Pro feature, external database, paid webhook or private IndexNow credential. The workflow uses the repository's existing GitHub Actions allowance. Keep paid overages disabled if the repository has a usage limit.

### File inventory

| File | Purpose |
| --- | --- |
| `public/bb8571ca0b0f3351e5a8c29de9bfd4bc.txt` | Exact 32-byte UTF-8 verification key generated from 16 random bytes |
| `src/config/indexnow.mjs` | Public key and root path shared by Next.js and the submission job |
| `next.config.ts` | Adds a deployment revision and no-store only to the key response on eligible builds with a Vercel Git SHA |
| `scripts/indexnow/inventory.mjs` | Canonical route filtering, sitemap parsing and content fingerprints |
| `scripts/indexnow/client.mjs` | Server-side submission utility, live checks, change selection, batching, retries and logging |
| `scripts/indexnow/submit.mjs` | Guarded command and atomic local snapshot update |
| `.github/workflows/indexnow.yml` | Serialized production notifications and manual dispatch, read-only repository permissions and snapshot retention |
| `package.json`, `package-lock.json` | Register the command and pin parse5 8.0.0 as a development dependency with its transitive dependency entities |
| `.gitignore` | Ignore local working snapshots under `.indexnow/` |
| `tests/indexnow.test.mjs` | Eight offline regression tests with mocked transport |
| `docs/seo/indexnow.md` | Audit, release instructions and recovery procedure |

The 26 pre-existing working-tree entries remain separate. They include the prior SEO environment, page metadata, structured data, service copy, tests and audit documents. The IndexNow work did not edit those files. Review and stage only approved paths. The local build includes the existing changes, so repeat the checks against the exact release commit if those changes are excluded.

## How it works

1. GitHub receives `vercel.deployment.success` via repository dispatch. The job requires a production event for the current main commit, or an authorized manual dispatch on main. The repository variable `INDEXNOW_ENABLED` must be exactly `true`. Preview deployments, local commands, development and unrelated workflows never submit.
2. The client verifies the exact key body and the `X-IndexNow-Revision` header on the production hostname against the workflow commit. It repeats this check before each POST. It rejects redirects and never uses a URL supplied by the webhook as a network destination.
3. The job reads the live canonical sitemap. It only considers approved core routes, service details, Insights posts and categories. A candidate must have a canonical HTTPS URL on `www.sebslabs.com`, a direct 200 response, matching canonical link, main content, and no blocking HTML or HTTP robots directive. APIs, private routes, developer pages, drafts, fragments, duplicate URLs and query variants are excluded.
4. SHA-256 fingerprints cover the main content, link targets, image references, title, description, social metadata, JSON-LD and sitemap modification date. The job ignores hydration code and generated styling identifiers. A changed image file at an unchanged URL requires a manual full run if nothing else changed.
5. A new or edited article changes its own fingerprint and may also change its listing, category and related pages. A removed URL must appear in the previous accepted inventory, disappear from the sitemap and return 404 or 410 before it is submitted as a deletion. A still-accessible, redirected or noindex page is not reported as deleted. An uncertain response stops the run.
6. The utility accepts a single canonical URL or an array through the `urls` option of `submitIndexNow`. Both use JSON POST to `https://api.indexnow.org/indexnow` with `host`, `key`, `keyLocation` and a deduplicated `urlList`. The maximum batch is 10,000. A single submission uses a one-item list. The CLI persists state only for complete inventory runs.
7. HTTP 200 and 202 indicate receipt. A 202 has pending key validation. Neither guarantees indexing. The job logs counts, accepted URLs and response status without logging the key or request body. Requests have a 20-second timeout and up to three retries for transient network errors, 408, 429 and 5xx. A Retry-After longer than 60 seconds defers the run rather than retrying too early.
8. After success the workflow saves an artifact named `indexnow-production` containing only public URLs and hashes. A repeated deployment with identical content sends nothing. The first run, or a run after all snapshots expire, seeds all eligible URLs. The job cannot infer removals from before that baseline. See [GitHub artifact retention](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/download-workflow-artifacts).

## Local validation

| Check | Result |
| --- | --- |
| Key file | 32 lowercase hexadecimal characters. Filename, bytes and response matched exactly, without BOM or newline |
| Local production server | Key returned HTTP 200 and text/plain with UTF-8 and the simulated revision. BingSiteAuth.xml returned 200 and matched its original bytes |
| SEO regression checks | Sitemap and robots returned 200. XML parsed with 20 unique public pages. All 20 returned 200, allowed indexing and had matching production canonicals. Intentional exclusions stayed excluded |
| End-to-end simulation | Production URLs mapped to localhost for reads. All API POSTs intercepted in memory. First crawl selected 20, unchanged repeat selected zero, targeted request selected one |
| Mocked tests | Single, full and partial lists, 10,001 URLs split into 10,000 and 1, duplicate handling, deployment guards, invalid URLs, robots, missing keys, stale revisions, publication changes, deletions, retries and failures |
| Automated suite | 72 passed including eight IndexNow tests. No failures |
| ESLint and TypeScript | No errors. Four existing unused-variable warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`. Changed files passed targeted lint |
| Production build | Passed with simulated Vercel production variables. The build generated 48 static outputs including special and intentionally non-indexable routes |
| Workflow | YAML parsed and npm CI installation dry-run passed. Existing ESLint peer dependency warnings remain. GitHub-hosted execution and public key serving have not been tested |

## Activation after owner approval

1. Keep `INDEXNOW_ENABLED` unset while reviewing and releasing the approved changes. Confirm the GitHub repository is `achintharandev5-boop/sebs`, the default and Vercel production branch is `main`, and GitHub Actions and Vercel's GitHub integration are enabled. Keep Vercel system variables enabled. The job uses `VERCEL_ENV` at build time and checks `VERCEL_GIT_COMMIT_SHA` through the key response.
2. After approval, commit the reviewed files and deploy through the existing production Git integration. Wait for the production domain to point to the release.
3. Check the [production key URL](https://www.sebslabs.com/bb8571ca0b0f3351e5a8c29de9bfd4bc.txt). It must return 200 without a redirect, the same text as the filename stem, and an X-IndexNow-Revision header equal to the deployed main SHA. Also check [sitemap.xml](https://www.sebslabs.com/sitemap.xml), [robots.txt](https://www.sebslabs.com/robots.txt) and [Bing verification](https://www.sebslabs.com/BingSiteAuth.xml).
4. After approval to submit, create the **GitHub Actions repository variable** `INDEXNOW_ENABLED=true`. It is a switch, not a secret or a Vercel custom environment. In GitHub Actions choose **IndexNow → Run workflow → main → all** to seed the current public inventory. The existing site has 20 eligible URLs. The command run by the authorized job is `npm run indexnow:submit -- --all`. With no arguments, `npm run indexnow:submit` also selects all URLs inside that job. Local execution exits before any requests.
5. Confirm HTTP 200 or 202, the URL count and saved artifact. Future successful production events run `npm run indexnow:submit -- --changed`. Use the manual **changed** option to reconcile a missed event or retry after a deployment delay. Scheduled articles require a build after the publication date because content is static.

## Troubleshooting and rollback

- A revision mismatch indicates that the production alias is stale, the deployment is not the current main commit, or Git metadata is missing. Check the public key response and deployment SHA before retrying. A failed or newer main commit can suppress an older deployment event.
- For 400, 403 or 422 inspect the key, URL ownership, canonical host and request format. For 429 or service failures observe the logged retry delay. A failed job does not advance its snapshot. A retry after a timeout, partial batch or artifact upload failure can repeat an accepted notification.
- If an artifact is missing or expired, the next run starts with all currently eligible pages. Keep snapshots available across infrequent releases if historical deletions matter. The workflow expects the existing single Next.js XML sitemap format. Update the parser and path policy before introducing a sitemap index or new public route family.
- Disable future submissions immediately by removing the repository variable or changing it to `false`. Cancel an in-flight job separately if needed. This does not affect the website. To rotate the public key, generate another random hex string, update the configuration and matching file together, then verify the new deployment before re-enabling.
