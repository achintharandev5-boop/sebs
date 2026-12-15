# Phase 03 AEO and GEO strategy

## Content and entity design

- The service hub answers what SEBS Labs does directly beneath its H1. Each detail begins with a self-contained definition and separates deliverables, business problems, implementation and benefits.
- FAQs, use cases and the AI Agents comparison are visible server-rendered content. Example use cases describe what a project could do. Benefits are framed as expected outcomes. No review data, customer claims, rankings or FAQ rich-result claims are made.
- The directory uses `CollectionPage`, an `OfferCatalog` (an `ItemList` subtype) and breadcrumbs. Each detail uses `WebPage`, `Service` and breadcrumbs. All providers reference the same `https://www.sebslabs.com/#organization`. Published Insights use `BlogPosting`, an `Article` subtype. FAQ schema is omitted. [Schema.org OfferCatalog](https://schema.org/OfferCatalog) · [Google Search documentation updates](https://developers.google.com/search/updates)
- The homepage links to each approved detail and the corresponding directory group. The About capability links point to relevant groups or details. Published articles link to public services by editorial category. Public service discovery in `/llms.txt` uses the same repository as the website and XML sitemap. The LLMS format is experimental.

## Crawler review · 12 December 2026

| Vendor | Discovery and retrieval | Training or other model-use policy |
| --- | --- | --- |
| [Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) | `Googlebot` retains access for Search, including eligibility for AI Overviews and AI Mode. | `Google-Extended` remains blocked. Its documented scope includes training and grounding in certain other Google products, including Gemini use cases. |
| [Microsoft Bing](https://www.bing.com/webmasters/help/help/which-crawlers-does-bing-use-8c184ec0) | `Bingbot` retains access for Bing discovery. Bing indexing and Copilot visibility remain subject to Microsoft's own rules. | The phase adds no permissions for Microsoft's training or reuse settings. |
| [OpenAI](https://developers.openai.com/api/docs/bots) | `OAI-SearchBot` retains search access. `ChatGPT-User` is user-initiated retrieval. | `GPTBot` remains blocked. |
| [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) | `PerplexityBot` has search access. `Perplexity-User` is user-initiated retrieval. | No additional training permissions are granted. |
| [Apple](https://support.apple.com/en-gb/119829) | `Applebot` retains search access. | `Applebot-Extended` remains blocked. |
| [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) | `Claude-SearchBot` and `Claude-User` are listed for search and retrieval respectively. | `ClaudeBot` remains blocked. |

Search and retrieval identities share the same technical path restrictions. CCBot also remains blocked. User-initiated fetchers may handle robots directives differently from automated crawlers. The robots file is a crawl policy and does not provide access control or guarantee discovery. No crawler submissions or public deployment occurred.
