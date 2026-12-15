# Editorial guidelines and publishing workflow

1. **Draft** — Write in `src/content/insights`. Open with an answer or executive summary. Use plain-text unique H2 labels for the contents and H3s for supporting questions. Add usable examples, a comparison where helpful, and descriptive text for all links and images.
2. **In review** — Review scope, sources, accessibility, duplication, internal service mapping and accuracy. Verify each vendor claim against current official documentation. Treat all example workflows as illustrative. Pricing and timelines must be scoped against inputs unless supported by a reliable current source.
3. **Approved** — Record the actual approval date in `approvedAt` after the owner approves the content. Keep `publishedAt` null. Do not use a proposed calendar date as evidence of publication.
4. **Published** — After separate publication authorization, use `status: 'published'` and an actual UTC date in `publishedAt`. An approval date must precede or match publication. If updating published content, only record the actual modification date. An invalid, missing or future date suppresses discovery at build time.
5. **Archived** — Set `status: 'archived'` to withdraw the article. Preserve authentic dates in the record where known. Archived content is unavailable from the public article route and discovery outputs.

The build configuration pins a UTC date across sitemap, RSS, public listing, proxy and LLMS. Rebuild after a valid publication transition. Advancing the calendar alone does not publish an article from a deployed artifact. Never use a public environment flag to expose drafts. Local development preview requires `INSIGHTS_DRAFT_PREVIEW=1` and still emits nonproduction indexing directives.

Use **SEBS Labs** as the organizational byline for this editorial set. Add a personal author only after verifying their identity and contribution. Use sources that support the specific statement, and distinguish company services from explanatory vendor examples. Verify rights and accessibility for cover assets. Do not promise rankings, AI citations or commercial results.

Run `npm run insights:sync` after editing MDX. Review the generated word counts and H2 list. Reading time rounds up at 220 words per minute. Run the test suite and preview draft output before local approval. Real draft publication requires owner approval and a separately authorized release.
