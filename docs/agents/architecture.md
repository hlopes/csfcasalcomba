# Architecture

## Content is data, not markup

Pages import static TypeScript from `src/data/<section>/` (folder name mirrors the route section) and pass it into components. To edit a section's copy, find its data file under `src/data/` — copy inside components is resolved presentation, not source content.

## App Router layout

- File-system routes under `src/app/`, one folder per site section, each mirrored by `src/data/<section>/`.
- Types live next to what they describe: a data shape is exported from its data file (e.g. `Brand` from `brands-data.ts`), a prop shape from its component. There is no shared `src/types/` folder.
- Data files hold content in the exact shape the pages render; do not parse or reshape strings at runtime.
- Root layout wires `ThemeProvider` (next-themes, `defaultTheme: light`, `enableSystem`), `Header`/`Footer`, and `Toaster` (sonner).
- `IRSDialog` is deliberately commented out with a TODO ("re-enable when IRS campaign is active again") — re-enable it only when the TODO says so, never as cleanup.

## Components

- `src/components/` holds only components shared by more than one route, one folder per component type (e.g. `page/`, `respostas/`, `home/`, `mail-template/`); never pile components into a shared flat directory.
- A component used by a single route lives in that route folder, next to its `page.tsx` (e.g. `app/infancia/CatlEnrolment.tsx`, `app/organograma/diagram.tsx`, `app/contato/email-form.tsx`).
- shadcn/ui-style primitives live in `src/components/ui/` (see [styling.md](./styling.md)).
- Motion is CSS-first: the `rise-in` utility for page heroes and `ScrollReveal` (`src/components/scroll-reveal/`), which fades in section content below the fold. There is no animation library: use CSS transitions and keyframes, which the global reduced-motion rule already neutralises.

## Security headers

`next.config.ts` sets a strict `Content-Security-Policy` and `X-Frame-Options: DENY` for all routes. Any new external resource (analytics, fonts, embeds) must be added to the CSP `src` allowlist, or it is blocked in production.
