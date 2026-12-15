# DoorTrip

Door-to-door journey planning for India. You give a front door and a destination; DoorTrip plans
the whole trip (cab, flight, train, Mumbai local, the minutes of check-in in between) and sends you
to the real booking page. It never sells tickets. The full brief is in [PROJECT_SPEC.md](PROJECT_SPEC.md).

**Status: Phase 0.** The monorepo, the design system and two app shells exist. There are no real
features yet; every fare and time you see is sample data.

## Run it

Needs Node 22.12+ and pnpm 12 (`corepack enable` picks up the right one).

```powershell
pnpm install
pnpm dev            # web on http://localhost:3000
```

The design system, every component in light and dark, lives at **http://localhost:3000/design**.

| Command            | What it does                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `pnpm dev`         | Web app (Next.js)                                                                             |
| `pnpm dev:mobile`  | Mobile app (Expo). Press `w` for a browser, or scan with Expo Go.                             |
| `pnpm lint`        | ESLint, every package                                                                         |
| `pnpm typecheck`   | `tsc` (strict), every package                                                                 |
| `pnpm test`        | Vitest, every package                                                                         |
| `pnpm e2e`         | Builds the web app, then Playwright (design page, a11y/contrast)                              |
| `pnpm screenshots` | Screenshots into `docs/screenshots/`. Build web first, or set `BASE_URL` to a running server. |
| `pnpm tokens`      | Regenerate the CSS and JSON from `packages/tokens`                                            |
| `pnpm format`      | Prettier                                                                                      |

CI (`.github/workflows/ci.yml`) runs format check, lint, type-check and tests, then the e2e suite.

## Layout

```
apps/web         Next.js 16, Tailwind 4, Radix primitives, our own styling
apps/mobile      Expo (SDK 58), Expo Router, NativeWind 4
packages/tokens  Colour, type, spacing, radii, shadows. One source for both apps.
packages/types   Zod schemas and the types derived from them
packages/engine  Pure logic: timeline layout, durations, INR and IST formatting, sample data
packages/config  Buffer rules (check-in times, minimum connections)
packages/providers  Provider interface and the "always have a fallback" wrapper
packages/links   Allow-list for outbound booking links
```

Business logic lives in `packages/`, never in components. Both apps draw the same timeline from the
same `layoutTimeline()`.

### Design tokens

`packages/tokens/src` is the source of truth. `pnpm tokens` writes `generated/tokens.css` (web, as
CSS variables that switch under `data-theme`) and `generated/theme.json` (mobile, fed to
`tailwind.config.js`). A test fails if the generated files are out of date, and another checks the
text colours against WCAG contrast.

## Environment

Copy `.env.example` to `.env.local` and fill in what you have. Keys are read on the server only and
never committed. Nothing in Phase 0 needs a key.

## Things worth knowing

- **TypeScript is pinned to 6.0.x.** `typescript-eslint` and `eslint-config-next` do not accept 6.1
  or 7 yet. Bump it when they do.
- **Two Tailwind majors.** NativeWind 4 needs Tailwind 3, so mobile runs Tailwind 3 and web runs
  Tailwind 4. They share tokens, not config.
- **ESLint 10 peer warnings** from `eslint-plugin-react` and friends (pulled in by the Next and Expo
  configs). Lint passes; the mobile config pins the React version to skip a removed ESLint API.
- **App icon and splash screen** are not designed yet. The web favicon is a placeholder.
