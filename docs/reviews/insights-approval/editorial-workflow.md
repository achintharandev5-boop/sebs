# Insights editorial workflow

Run the local development server with `INSIGHTS_DRAFT_PREVIEW=1` to review drafts. The switch only affects development, and drafts carry a visible editorial label. Production listings, article routes, the public sitemap and RSS use the publication state.

- Article text lives in `src/content/insights/*.mdx`. Add or edit the typed entry in `src/lib/insights/editorial-index.ts`, including accessible cover text and section labels used by the table of contents. Register the matching MDX import in `src/lib/insights/repository.ts`.
- For publication after owner approval, set the entry to `published`, give it an ISO publication date, and rebuild. Use `archived` to withdraw an article. Use plain-text, unique level-two headings for table of contents links.
- MDX is trusted repository content. Use standard Markdown for prose and code fences. Use HTML table elements for tables, the supplied `Figure` component for captioned Next.js images and `Video` with a caption track for videos.
- Set `NEXT_PUBLIC_SITE_URL` to the public site origin before deployment so canonical, sitemap and RSS URLs use the correct domain.

## Newsletter enablement

The form stays hidden by default. Enable it only after confirming the Contact database's rate-limit migration, server credentials and a dedicated Resend newsletter segment are working.

- Set `RESEND_API_KEY` with Contacts and Segments access, `RESEND_NEWSLETTER_SEGMENT_ID`, then `INSIGHTS_NEWSLETTER_ENABLED=1` at build time.
- The route also uses `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (or the legacy service role key), `CONTACT_RATE_LIMIT_SECRET` and optionally `CONTACT_TRUSTED_IP_HEADER`. The trusted header must be overwritten by the hosting proxy.
- Use the dedicated segment for broadcasts and add Resend's managed unsubscribe link to every broadcast. The signup handler preserves existing global opt-outs.
- Run an end-to-end signup and unsubscribe using an approved internal address before enabling the public form.

