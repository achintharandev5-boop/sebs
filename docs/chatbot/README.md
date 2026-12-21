# SEBS AI integration report

Local checkpoint `checkpoint/pre-openrouter-678202e` points to the clean starting commit. No deployment, database changes or push were made.

## Live connection repair

The Next.js development server loaded the key, but POST /api/chat returned 503 before inference because no shared quota credentials were present. A direct non-streaming Hello returned HTTP 200 from openrouter/free via nvidia/nemotron-3.5-super-vl:free. The same request with the production routing policy returned HTTP 429. The model catalogue and zero-retention list were checked separately. The original strict route had very limited free capacity.

Local development now uses recursive/flint-v1.1:free with low reasoning effort, a 2,200-token allowance including reasoning and a 30-request process-wide limit per ten minutes. Set CHATBOT_LOCAL_DEV=1 and CHATBOT_DEV_ALLOW_NON_ZDR=1 only in .env.local for synthetic development testing. The first flag enables the in-process quota when both Supabase URL and key are absent. The second allows free endpoints without a zero-retention guarantee while retaining the data collection deny policy. Restarting the process resets these counters. Neither option applies to a production build. Keep customer information out of local tests.

The browser sent alternating messages to POST /api/chat and received HTTP 200 NDJSON streams. Live tests covered [greeting and company knowledge](live-1.png), [service discovery](live-2.png), AI agent scoping and [Cal.com booking](live-4.png). The agent question needed a retry after a timeout. The model initially called Cal.com Calendly. Adding the provider name to the reference corrected the reply. The local Next.js development overlay also reported a hydration mismatch on staggered list attributes outside chat.

Files changed for the repair include .env.local (ignored), src/lib/chatbot/{handler,provider,usage,instructions}.mjs, src/lib/chatbot/knowledge.ts, src/components/chatbot/ChatbotConversation.tsx, tests/chatbot.test.mjs and this report with screenshots. Diagnostics log only predefined categories, status codes and configuration presence. The upstream HTTP status remains server-side. Provider failures return a safe 503 or 429, and interrupted streams return an error frame.

Sinhala and Tamil both produced real streamed answers. A Sinhala-to-Tamil follow-up initially recalled the bakery but used Sinhala. After strengthening the language instruction, the browser sent five messages and the assistant replied in Tamil but missed the business type. [See that live exchange](live-6.png). Treat multilingual recall as unreliable. Free capacity also varied during testing and some requests required retries.

ESLint, TypeScript, the production build and all 61 standard tests passed. An extra sandboxed test invocation without process isolation failed in the editorial subprocess check. The normal npm test command completed successfully with worker permissions. No paid model was used and no changes were deployed or pushed.

## Production configuration

1. Copy [the environment template](../../.env.example) to the ignored `.env.local` if it does not already exist. Set `NEXT_PUBLIC_SITE_URL` to the exact browser origin, including the port locally. In production use the hosting platform's secret settings.
2. Set `OPENROUTER_API_KEY`. The default model is `openrouter/free`. Set `OPENROUTER_MODEL` to switch models. The site URL and app name supply attribution headers. The existing provider policy requires zero data retention, denied data collection and parameter support. If no eligible endpoint is available, select a compatible model. Check any legacy `AI_FALLBACK_MODEL` setting for unintended paid fallback.
3. Apply [the existing chat quota migration](../../database/migrations/20261212_chat_usage.sql) once in the intended Supabase project. Set `SUPABASE_URL`, `SUPABASE_SECRET_KEY` and a random `CHATBOT_RATE_LIMIT_SECRET` of at least 32 characters. The production route fails closed when the quota service or provider is missing.
4. Configure `CHATBOT_TRUSTED_IP_HEADER` only for a single IP header overwritten by the hosting proxy. Otherwise the contact proxy setting is inherited. Without a trusted IP, visitors share one anonymous bucket of 36 requests per ten minutes by default. Known visitors get 12 each per ten minutes. The site cap is 300 reservations per UTC day. Reservations include failed provider calls. Adjust the AI limits in the template and schedule cleanup of expired quota rows according to your retention policy.
5. Populate only approved public contact fields. Restart with `npm run dev` or rebuild and run `npm start`. Before release, verify real streaming, multi-turn replies in English, Sinhala and Tamil, and shared quota enforcement across instances. Use synthetic customer scenarios and a separate test database. Check the provider's usage dashboard and confirm the model respects the product disclosures.

## Implementation

The existing POST route validates the origin and conversation, strips common contact and credential patterns, reserves quota and converts OpenRouter SSE into newline-delimited JSON. Redaction and prompt instructions cannot guarantee removal of every secret or prevent every model mistake. The assistant has no tools or booking authority. Input limits are 1,800 characters per visitor message and 10,000 characters across up to 12 context messages. Output defaults to 450 tokens with a 6,000 character ceiling. Provider timeouts are 55 seconds in production and 90 seconds in development.

The server knowledge base reads all 15 published service pages, three additional catalogue capabilities, technology groups, portfolio records, product disclosures and relevant articles. CCTV is unconfirmed. InsuBuddy and WhatsFlow AI both have unconfirmed development and public availability. Contact details are environment-dependent. The previous in-chat enquiry flow is disconnected in favor of the Contact page and [direct consultation booking](https://cal.com/sebslabs/30min).

The shared layout retains recent conversation state in memory during client navigation. A full reload clears it. The panel loads on first open and uses local Poppins without changing the site's global Geist font. Markdown skips HTML and permits only approved link destinations.

## Verification

- ESLint, TypeScript, all 61 Node tests and the production build passed. The browser bundle scan found no OpenRouter key pattern or server key variable names. Git ignores `.env.local`.
- Real local POST requests returned 503 for missing configuration and 403 for a mismatched origin. Automated fixtures covered SSE parsing, context, cancellation, quota denial, provider failures and interrupted streams.
- Headless Chromium with simulated replies passed the three AI quick actions, booking URL check, no request on open, language selection, conversation history across service navigation, keyboard submission, Shift+Enter, copy, regeneration, stop, retry, reset, minimize and reopen. Unsafe Markdown links were suppressed. No booking was submitted.
- [Desktop](desktop.png) and [expanded desktop](expanded.png) were captured at 1440 × 900. [Mobile](mobile.png) filled the emulated 390 × 844 viewport.
- Production shared quota enforcement remains unverified without Supabase credentials.

### Lighthouse 13.8 mobile homepage

| Local build | Performance | FCP | LCP | Blocking time | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| Existing build before edits | 99 | 1.1 s | 1.1 s | 130 ms | 0 | 1.2 s |
| Rebuilt | 99 | 1.1 s | 1.1 s | 100 ms | 0 | 1.8 s |
| Rebuilt repeat | 100 | 1.1 s | 1.1 s | 30 ms | 0 | 1.4 s |

The closed-widget performance score held steady or improved. Speed Index was slower in both runs. The sample is too small to establish a cause.
