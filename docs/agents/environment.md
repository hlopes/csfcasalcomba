# Environment

## Contact form setup

The contact form needs a local `.env.local` (gitignored via `*.env*`):

- `RESEND_API_KEY` — Resend API key (https://resend.com)
- `RESEND_TO` — recipient address for the contact form
- `RESEND_FROM` — optional sender in `"Name <email>"` format; falls back to the Resend sandbox address when unset. Verify a production domain in Resend before using it.

The build succeeds without these variables; only sending fails at runtime.

## Mail implementation

- Vocabulary (contact submission, contact message, visitor/sender/recipient address) is defined in `GLOSSARY.md`.
- `src/lib/contact/submission.ts` (`submitContact`) holds the whole policy and returns one outcome: `sent`, `discarded`, `invalid`, `throttled` or `failed`. Order: honeypot → validation (`schema.ts`) → rate limit → delivery. Delivery and the rate limiter are passed in, so tests use fakes instead of module mocks.
- `src/app/contato/actions.ts` is the thin `'use server'` adapter: it reads the client IP from headers and wires Resend (`src/lib/contact/resend-delivery.ts`) and env config. It reports a discarded submission as `sent`.
- The form (`email-form.tsx`) owns all outcome copy; field error messages live in the schema.
- Bot defense: honeypot field (`website`) plus in-memory per-IP rate limiting (3 valid messages/minute; invalid submissions don't count). The limiter is per function instance, which is accepted for this traffic.
- Missing `RESEND_TO` falls back to the institution's public email (`src/data/institution-data.ts`) and logs a warning. Missing `RESEND_API_KEY` makes every submission `failed`, logged by variable name. Message content is never logged.
- Delivered messages set `replyTo` to the visitor address.
- Email templates live in `src/components/mail-template/`; preview them with `npm run email:dev` at http://localhost:4000.

## Hosting

Deployed on Vercel, with `@vercel/analytics` and `@vercel/speed-insights` mounted in the root layout. New external scripts/styles must pass the CSP allowlist (see [architecture.md](./architecture.md)).
