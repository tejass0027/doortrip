# DoorTrip — Project Spec

App name: DoorTrip (always written exactly like this: capital D, capital T, one word).
Tagline: "Your whole trip, door to door."
Use the name in the app header, page titles, PWA/app store name, app icon
wordmark, and the README. Repo / package name: doortrip.

## What we are building
A website + native iOS and Android apps (one shared TypeScript codebase) that plans a REAL door-to-door journey
anywhere in India: from the user's exact home address to their exact destination
address in another city.

Every itinerary has 3 segments:
1. FIRST MILE  – home → departure airport / railway station / bus stand
                 (cab, auto, metro, city bus)
2. MIDDLE MILE – the long-distance leg (flight, train, intercity bus)
3. LAST MILE   – arrival airport / station → final address
                 (cab, auto, metro, suburban/local train)

We do NOT sell tickets. Every "Book" button redirects the user to the right
external website/app (airline, IRCTC/ixigo, redBus, Uber, Ola, Rapido,
Namma Yatri, metro ticketing) with as many details pre-filled as possible.

## The 3 options we always show
- PREMIUM EXPRESS (fastest): cab → flight → cab
- SMART HYBRID (balanced): auto/metro → flight or fast train → metro/local
- BUDGET BACKPACKER (cheapest): metro/bus → train (sleeper) or sleeper bus → local train/bus
Each option shows: total door-to-door time, total cost (all segments + tolls/fees),
"Leave home by" time, and a segment-by-segment timeline.
The engine should actually compute the best combination for each category,
not just follow the template above blindly.

## Realistic buffers (dynamic, not fixed)
Base values:
- Flight: 120 min before departure (check-in + security)
- Train: 45 min before departure (boarding)
- Post-flight: 30 min (deboarding + baggage)
- Intercity bus: 20 min before departure
Adjust using:
- Airport size (big metro airports +15–30 min; small airports −30 min)
- Time of day / day of week (peak hours, Friday evening, festival dates)
- Cabin bag only toggle (−20 min flight buffer, −15 min post-flight)
- DigiYatra toggle (−15 min)
- Big railway terminals (e.g., SBC, CSMT, NDLS, HWH, MAS) +15 min
All buffer rules live in ONE config file so they're easy to tweak.
The UI must show buffers as their own visible blocks on the timeline.

## Data sources
| Need | Source | Notes |
|---|---|---|
| Address search, geocoding | Ola Maps API (primary), Google Maps (fallback) | Server-side only |
| Driving time + traffic | Ola Maps Directions / Distance Matrix | Use departure time for traffic |
| Transit (metro/bus) | Google Routes API transit mode where available | Fallback: estimate |
| Airports list | OurAirports open data (India, scheduled service) | Bundled JSON |
| Railway stations | datameet/railways open dataset | Bundled JSON |
| Flights (live) | SerpApi Google Flights engine | Paid per search → cache |
| Flights (cached, affiliate) | Travelpayouts / Aviasales Data API | Cached prices + affiliate links |
| Trains | `irctc-connect` npm OR RailRadar API | UNOFFICIAL → must have fallback |
| Cab / auto fares | Our own fare formula per city | No Uber/Ola price API (ToS) |
| Intercity buses | Estimate + deep link (redBus/AbhiBus) | No public API yet |

RULES:
- NEVER call Uber's price-estimate API (their terms ban price comparison).
  Uber/Ola/Rapido/Namma Yatri are deep links only.
- Every external data source sits behind a "provider" interface
  (e.g., FlightProvider, TrainProvider, RoutingProvider), so we can swap
  providers without touching the UI or engine.
- Every provider has a fallback. If live data fails, show an estimate
  labelled "approx" — the app must never show a blank screen or crash.
- All API keys live in `.env.local`, are read only on the server,
  and are never committed. Provide `.env.example`.
- Cache aggressively (flights 30–60 min, trains 10–15 min, routes 5–10 min).

## Tech stack (top of the line, TypeScript end to end)
Language: TypeScript (strict mode) everywhere — web, mobile, backend, engine.
One language means the routing engine is written once and shared by every app.
Always use the latest stable versions; check docs before using any API.

Monorepo:
- pnpm workspaces + Turborepo
- apps/web     → Next.js (App Router, React Server Components). Its route
                 handlers are also the backend API for the mobile app
                 (all API keys stay server-side here).
- apps/mobile  → Expo (React Native) native iOS + Android app, Expo Router
- packages/engine    → pure TS routing/buffer/fare engine (no UI, fully tested)
- packages/providers → data provider interfaces + implementations
- packages/config    → city fare configs, buffer rules, feature limits
- packages/links     → deep-link / booking-link builders
- packages/tokens    → design tokens (colors, type, spacing) shared by web + mobile
- packages/types     → shared types + Zod schemas

Web: Tailwind CSS with our own tokens (NOT default shadcn look), Radix UI
primitives (styled by us), Motion (Framer Motion) for subtle animation,
MapLibre GL with Ola Maps tiles, PWA support for saved trips offline.

Mobile: NativeWind (Tailwind for React Native) using the same tokens,
Reanimated + Gesture Handler for smooth 60fps motion and bottom sheets,
MapLibre React Native for maps, Expo Haptics for small tactile feedback,
MMKV for fast local storage of saved trips.

Data + backend: TanStack Query on both apps for fetching/caching,
Zod to validate every external API response, Upstash Redis for server-side
caching and rate limits, Postgres (Neon) + Drizzle ORM only when we need
accounts/saved trips in the cloud (later).

Quality: Vitest (engine + providers), Playwright (web UI screenshots),
Maestro or Detox (mobile UI flows), ESLint + Prettier, GitHub Actions CI
running lint, type-check and tests on every push.

Deploy: web + API on Vercel (or Railway); mobile builds via Expo EAS
(Play Store + App Store), over-the-air updates with EAS Update.

## Indian context — must get right
- Currency: ₹ with Indian grouping (₹1,23,450) via Intl `en-IN`
- Time: IST, 12-hour format with am/pm by default
- City-specific fares: auto and cab rates differ per city (config file per city:
  base fare, per-km, per-min, night charges, airport pickup fees, tolls)
- Train classes: SL, 3E, 3A, 2A, 1A, CC, EC, 2S; quotas GN, TQ
- Show waitlist / RAC status clearly with risk wording ("WL 45 — unlikely to confirm")
- Designed so Hindi / Kannada / Tamil etc. can be added later (i18n-ready strings)

## DESIGN DIRECTION — must NOT look AI-generated
Look and feel: an Indian transit ticket and a railway departure board
met a modern, editorial travel magazine. Warm, confident, tactile, a little bit
of Indian street-signage character. Think "beautifully printed ticket",
not "SaaS dashboard".

BANNED (these scream AI-generated):
- Purple/blue/pink gradients, glowing blobs, glassmorphism, neon
- Emojis as icons, ✨ sparkles, "magic" wording
- Every element in identical rounded-2xl white cards with soft shadows
- Generic hero ("Plan your journey seamlessly ✈️") with a centered gradient button
- Default shadcn/Tailwind gray look, Inter-everything
- Stock 3D illustrations, random abstract shapes
- Lorem-ipsum-ish copy, "Unlock", "Effortless", "Seamless", "Elevate"

DO THIS:
- Palette (warm paper + ink + one loud accent):
  - Paper background: #F5F0E6 (light), Ink: #16161A
  - Accent: auto-rickshaw yellow #F2B90C, used sparingly
  - Secondary: deep railway green #1F4D3A
  - Mode colors, muted and distinct: Flight #2B5FA8, Train #8A2E2A,
    Cab #16161A, Auto #F2B90C, Metro #6B3FA0, Bus #C2571B, Walk #7A7A70
  - A real dark mode (warm charcoal #121210, not pure black)
- Typography:
  - Display/headings: a characterful serif or grotesk with personality
    (e.g., "Instrument Serif" or "Fraunces" for big headings)
  - UI text: "IBM Plex Sans"
  - Times, prices, PNR-style codes: "IBM Plex Mono" with tabular numbers —
    like a departure board
  - Big, confident size contrast (e.g., total time shown huge: "9h 40m")
- Signature UI elements:
  - Journey timeline drawn like a ticket strip: perforated edges, punched
    circles between segments, mode-colored segment bars, buffers shown as
    hatched/striped blocks
  - Option cards look like tear-off tickets (stub on the left with the option
    name, main body with time/cost)
  - Departure-board style for times (split-flap feel on load, subtle)
  - Station/airport codes in big mono letters (BLR → BOM)
  - Thin rules, generous whitespace, clear grid, left-aligned editorial layout
- Icons: one consistent line-icon set (Lucide or Phosphor) with custom stroke
  width; custom-drawn icons for auto-rickshaw and Mumbai local if needed
- Motion: purposeful and quick (150–250 ms), timeline segments draw in left to
  right, no bouncy/floaty gimmicks. Respect prefers-reduced-motion.
- Mobile-first: one-thumb use, bottom sheets for details, sticky
  "Leave by 5:40 am" bar, tap targets ≥ 44px
- Copy: short, human, a bit witty, Indian English
  ("Leave by 5:40 am. Silk Board won't wait for you.")
- Empty, loading and error states are DESIGNED (skeleton tickets, friendly
  messages), never plain spinners or raw errors
- Accessibility: WCAG AA contrast, full keyboard use, screen-reader labels

## Code quality rules
- Small, readable files; follow the monorepo layout in the Tech stack section.
  Bundled datasets live in packages/engine/data/.
- Business logic NEVER lives inside UI components — it goes in packages/.
- The routing engine is pure TypeScript functions with unit tests
- No secrets in code. No `any` types without a comment explaining why.
- Each phase ends with: lint passes, type-check passes, tests pass, app runs.

## Git rules
- Commit after each meaningful step with clear messages
- Commits authored as: tejass0027 <tejass0027@gmail.com>
- Do NOT add "Co-Authored-By: Claude" or any Claude/session lines to commit messages
- Never commit .env.local or API keys
