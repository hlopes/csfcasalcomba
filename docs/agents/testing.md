# Testing

Two layers, both wired into CI (`.github/workflows/ci.yml`):

- **Unit / integration** — Vitest + React Testing Library, jsdom.
- **End-to-end** — Playwright smoke tests against a production build.

## Unit and integration tests

- Config: `vitest.config.mts`; setup: `vitest.setup.ts` (jest-dom matchers + RTL cleanup).
- Tests are colocated with the code: `*.test.ts` / `*.test.tsx` next to the module under test.
- Run `npm run test` once, or `npm run test:watch` while developing.
- The contact flow is tested through `submitContact` (`src/lib/contact/submission.test.ts`) with a fake delivery and a rate limiter on a fake clock: no module mocks. `rate-limiter.test.ts`, `schema.test.ts` and `resend-delivery.test.ts` cover the pieces; the `'use server'` adapter (`src/app/contato/actions.ts`) is thin wiring and has no unit test.
- Mock Next.js runtime pieces per test file: `next/navigation` (`usePathname`, `useRouter`, `useSearchParams`), `next-themes` (`useTheme`), and server actions (`@/app/contato/actions`).
- Contact types and the schema live in `src/lib/contact/`, outside the action, because `'use server'` modules may only export async functions.

## End-to-end smoke tests

- Config: `playwright.config.ts`; tests: `e2e/`.
- `npm run test:e2e` builds and starts the app automatically (`webServer`), so it exercises production output.
- First local run needs browsers: `npx playwright install chromium`.
- The suite checks every primary route returns HTTP 200, that same-origin links found on those pages resolve, and that their `#fragment` anchors exist. External document links (Google Drive) are not fetched.
- When adding a primary route, add it to `primaryRoutes` in `e2e/smoke.spec.ts`.

## CI

- `quality` job: the verification sequence from [AGENTS.md](../../AGENTS.md) — lint, typecheck, test, build.
- `e2e` job: installs Chromium and runs `npm run test:e2e`.
- Runs on every pull request and on pushes to `main`.
