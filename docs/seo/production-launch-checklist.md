# SEBS Labs production launch checklist

All launch and live activation steps require owner approval. The current work is local.

## Domain and deployment

- [ ] Fix TLS hostname coverage for both apex and WWW and verify the complete chain from two networks. See [domain diagnostics](domain-ssl-diagnostics.md).
- [ ] Confirm canonical `https://www.sebslabs.com`, path and query-preserving redirects, stable HTTPS and expected caching.
- [ ] Confirm Vercel supplies its built-in `VERCEL_ENV=production` during the production build. No custom SEO settings are required. Verify preview and development responses retain noindex.
- [ ] Confirm deployment health checks and review security headers, especially HSTS after trusted HTTPS is established, CSP, Referrer-Policy, content-type protection and API no-store responses. Verify approval for any site-wide header additions.
- [ ] Review branch permissions, access roles and secret rotation. Record the authorized deployment artifact and the last working production release.

## Business integrations

- [ ] Confirm approved company contact channels, Calendly, privacy and terms links. Verify consultation behavior with and without Calendly.
- [ ] Apply approved contact and chat usage migrations. Configure Supabase URL, server-only secret, rate limiting secret and trusted proxy headers where appropriate.
- [ ] Test valid enquiries, spam handling, rate limits, deduplication, attachment privacy when enabled, and customer-facing failure messages.
- [ ] Set up Resend API key, sender domain and contact notification recipient. Confirm verified delivery to the team and customer, including SPF, DKIM and DMARC.
- [ ] Configure the approved AI provider, model and fallback, server-only key, timeouts and quotas. Verify streaming, continuity, language support, human handoff and consent for lead capture.
- [ ] Test existing product and service links, navigation, footer links, keyboard controls and mobile presentation.

## Privacy, analytics and indexing

- [ ] Approve the privacy and cookie disclosures and consent categories. Confirm vendor accounts, processing terms, retention and any regional restrictions.
- [ ] Configure the GA4, GTM, Clarity, Meta and LinkedIn values that the owner authorizes. Validate consent and withdrawal in a production-like browser with controlled QA data. Avoid automatic collection and duplicate conversion rules. Read the [tracking plan](analytics-tracking-plan.md).
- [ ] Confirm Search Console and Bing Webmaster Tools ownership with verified tokens. Verify the public HTML tags and chosen properties.
- [ ] Review robots, sitemap, LLMS.txt, sitemap versus canonical parity, structured data, redirects, internal links and social previews on the production host.
- [ ] Confirm all 15 service routes, empty categories and preview status. Confirm draft articles are inaccessible and absent from public feeds. Preserve model-training crawler exclusions.
- [ ] Only after approval and validated HTTPS, submit the production sitemap. Monitor coverage, canonical selection, crawl errors and indexing drift after release.

## Observability, backups and rollback

- [ ] Set up privacy-reviewed error monitoring. Exclude enquiry payloads, contact details, chat text, credentials and sensitive URLs. Set alerts for HTTP errors, provider failures, unusual rate-limit spikes and certificate expiry.
- [ ] Export or snapshot authorized database schema and data according to the existing privacy and retention policy. Back up application configuration and verify restoration in a safe environment.
- [ ] Keep the approved previous deployment, Git checkpoint and schema compatibility notes at hand. Rehearse reverting the app and disabling tracking without touching data. Coordinate schema rollbacks with the database owner.
- [ ] Review Core Web Vitals after deployment when field traffic is available. Measure p75 INP, LCP and CLS and compare with local laboratory baselines. Monitor enquiry delivery, chatbot failures and search coverage in the first day, week and month.
