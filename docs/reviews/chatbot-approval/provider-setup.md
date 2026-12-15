# SEBS AI setup and owner review

SEBS AI is mounted in the shared layout. Guest conversations are held in page memory and reset on a full reload or when the visitor selects New conversation. Names, work email addresses and telephone numbers belong in the explicit enquiry form. The AI endpoint has no tools or submission permissions.

## Required to enable AI replies

- `OPENROUTER_API_KEY` — server-only key. Set a spending cap for the key in OpenRouter.
- `NEXT_PUBLIC_SITE_URL` — canonical deployment origin for same-origin request checks.
- `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`) — shared quota storage. Apply `database/migrations/20261212_chat_usage.sql`.
- `CHATBOT_RATE_LIMIT_SECRET` — at least 32 characters. The existing `CONTACT_RATE_LIMIT_SECRET` can serve as the fallback.
- `CHATBOT_TRUSTED_IP_HEADER` — optional header overwritten by a trusted hosting proxy. Falls back to `CONTACT_TRUSTED_IP_HEADER`. Otherwise all unidentified requests share a quota.

## Model and usage controls

- `AI_MODEL` defaults to `google/gemini-3.1-flash-lite`. Set `AI_FALLBACK_MODEL` to another approved OpenRouter model that supports the same routing and output options.
- `AI_MAX_OUTPUT_TOKENS` defaults to 450, with a supported range of 100–1,000.
- `AI_VISITOR_REQUEST_LIMIT` defaults to 12 per ten-minute window.
- `AI_DAILY_REQUEST_LIMIT` defaults to 300 requests per UTC day globally. Provider failures and cancelled requests still use a reservation. The counters contain no message text.
- OpenRouter routing denies provider data collection and requires a zero-data-retention endpoint. Verify eligibility for both configured models and review account data controls before launch. [OpenRouter data controls](https://openrouter.ai/blog/insights/zero-data-retention/)
- With the primary model’s listed prices, 1,000 turns averaging 2,500 input and 350 output tokens cost approximately US$1.15 in model usage. Long histories, fallback pricing and OpenRouter fees can change the total. [OpenRouter model pricing](https://openrouter.ai/google/gemini-3.1-flash-lite/)
- Schedule deletion of obsolete usage counters with the existing database maintenance job, for example after seven UTC days. Keep the current daily and visitor windows intact.

Project enquiries use the existing Contact endpoint and require the existing Contact migration and service credentials. Contacts are saved only after explicit consent and the visitor confirms the displayed summary. Calendly and WhatsApp are surfaced only when configured. With no configured Calendly, booking links to the Contact enquiry form.

Hosted OpenRouter and enquiry delivery require owner credentials. Verify an approved internal enquiry and one test conversation in English, Sinhala and Tamil after configuration.

