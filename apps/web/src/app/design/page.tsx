import { sampleJourneys, sampleRoute } from "@doortrip/engine";
import { modeColors, modeNames, themeColors, type ThemeName } from "@doortrip/tokens";
import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Caption, Section, Specimen } from "@/components/design/Specimen";
import { ChipsDemo, FormDemo, SheetDemo, TabsDemo, ToastDemo } from "@/components/design/demos";
import { DepartureTime } from "@/components/signature/DepartureTime";
import { Duration } from "@/components/signature/Duration";
import { JourneyTimeline } from "@/components/signature/JourneyTimeline";
import { MODE_LABEL, ModeIcon, ModeMark } from "@/components/signature/ModeIcon";
import { OptionTicket } from "@/components/signature/OptionTicket";
import { RouteCodes } from "@/components/signature/RouteCodes";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SkeletonTicket } from "@/components/ui/Skeleton";
import type { Mode } from "@doortrip/types";

export const metadata: Metadata = {
  title: "Design system",
  description: "Every DoorTrip component, in light and in dark.",
};

const sections = [
  ["colour", "01", "Colour and type"],
  ["buttons", "02", "Buttons"],
  ["forms", "03", "Form fields"],
  ["tabs", "04", "Tabs"],
  ["chips", "05", "Chips and badges"],
  ["loading", "06", "Loading"],
  ["toast", "07", "Toast"],
  ["sheet", "08", "Bottom sheet"],
  ["modes", "09", "Mode icons"],
  ["routes", "10", "Route codes"],
  ["times", "11", "Departure time"],
  ["timeline", "12", "Journey timeline"],
  ["tickets", "13", "Option tickets"],
] as const;

const allModes: Mode[] = ["flight", "train", "local", "cab", "auto", "metro", "bus", "walk"];

function Swatch({ name, token, hex }: { name: string; token: string; hex: string }) {
  return (
    <li className="flex items-center gap-3">
      <span
        aria-hidden
        className="size-11 shrink-0 rounded-xs border-[1.5px] border-ink"
        style={{ background: `var(${token})` }}
      />
      <span className="min-w-0 leading-tight">
        <span className="block text-sm font-medium">{name}</span>
        <span className="figures block text-xs text-ink-2">{hex}</span>
      </span>
    </li>
  );
}

const colourNames: [keyof (typeof themeColors)["light"], string, string][] = [
  ["paper", "Paper", "--dt-paper"],
  ["paper2", "Paper 2", "--dt-paper-2"],
  ["ink", "Ink", "--dt-ink"],
  ["ink2", "Ink 2", "--dt-ink-2"],
  ["ink3", "Ink 3", "--dt-ink-3"],
  ["rule", "Rule", "--dt-rule"],
  ["accent", "Rickshaw yellow", "--dt-accent"],
  ["railway", "Railway green", "--dt-railway"],
  ["alert", "Alert", "--dt-alert"],
  ["board", "Board", "--dt-board"],
];

function Palette({ theme }: { theme: ThemeName }) {
  return (
    <div className="space-y-6">
      <div>
        <Caption>Paper, ink and the loud one</Caption>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {colourNames.map(([key, name, token]) => (
            <Swatch key={key} name={name} token={token} hex={themeColors[theme][key]} />
          ))}
        </ul>
      </div>
      <div>
        <Caption>Mode colours</Caption>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
          {modeNames.map((mode) => (
            <Swatch
              key={mode}
              name={MODE_LABEL[mode]}
              token={`--dt-mode-${mode}`}
              hex={modeColors[theme][mode].fill}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

function TypeSpecimen() {
  return (
    <div className="space-y-6">
      <div>
        <Caption>Fraunces: headings and the big number</Caption>
        <p className="font-headline text-4xl leading-[1.05]">Your whole trip, door to door.</p>
        <Duration minutes={580} size="xl" className="mt-4" />
      </div>
      <div>
        <Caption>IBM Plex Sans: everything you read</Caption>
        <p className="max-w-prose text-base">
          Leave by 5:40 am. Silk Board won&apos;t wait for you. The cab is booked on Uber, the
          flight on IndiGo, and we only point you at both.
        </p>
        <p className="mt-2 text-sm text-ink-2">Secondary text sits one step lighter than ink.</p>
      </div>
      <div>
        <Caption>IBM Plex Mono: times, prices, codes</Caption>
        <p className="figures text-xl leading-relaxed">
          BLR → BOM · 5:40 am · ₹1,23,450
          <br />
          WL 45 · 3A · GN · 12627
        </p>
      </div>
      <div>
        <Caption>Shape: sharp corners, one stamp</Caption>
        <div className="flex flex-wrap items-center gap-4">
          {(["xs", "sm", "md", "lg"] as const).map((radius) => (
            <span
              key={radius}
              className="figures grid size-14 place-items-center border-[1.5px] border-ink text-xs"
              style={{ borderRadius: `var(--radius-${radius})` }}
            >
              {radius}
            </span>
          ))}
          <span className="figures grid size-14 place-items-center border-[1.5px] border-ink bg-accent text-xs text-on-accent shadow-stamp">
            stamp
          </span>
        </div>
      </div>
    </div>
  );
}

export default function DesignPage() {
  const [premium, hybrid, budget] = sampleJourneys;
  if (!premium || !hybrid || !budget) throw new Error("Sample journeys are missing");

  return (
    <div className="mx-auto w-full max-w-[88rem] px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <Link href="/" aria-label="DoorTrip home" className="rounded-xs">
          <Wordmark />
        </Link>
        <ThemeToggle />
      </header>

      <main>
        <div className="border-t-[3px] border-ink pt-10 pb-12">
          <p className="figures text-sm text-ink-2">Phase 0 · Design system</p>
          <h1 className="font-headline mt-3 max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
            Warm paper, black ink, one loud yellow.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink-2">
            Every piece below is shown twice, light and then dark. The page itself follows your
            device; the toggle up top overrides it.
          </p>
          <nav aria-label="Sections" className="mt-8">
            <ol className="figures flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {sections.map(([id, number, title]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="underline decoration-1 underline-offset-4 hover:bg-accent hover:text-on-accent"
                  >
                    {number} {title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <Section
          id="colour"
          number="01"
          title="Colour and type"
          note="Paper and ink do the work. Yellow is for the one thing you want pressed. Mode colours are muted, and lift in dark so they still read on charcoal."
        >
          <Specimen>
            {(theme) => (
              <div className="space-y-8">
                <Palette theme={theme} />
                <TypeSpecimen />
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="buttons"
          number="02"
          title="Buttons"
          note="Primary is the only yellow on a screen. It sits on a hard ink stamp and presses flat."
        >
          <Specimen>
            {() => (
              <div className="space-y-6">
                <div>
                  <Caption>Primary, secondary, ghost</Caption>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button>Book on IndiGo</Button>
                    <Button variant="secondary">Save trip</Button>
                    <Button variant="ghost">Every step</Button>
                  </div>
                </div>
                <div>
                  <Caption>Large, and disabled</Caption>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button size="lg">Find my way</Button>
                    <Button size="lg" variant="secondary">
                      Change dates
                    </Button>
                    <Button disabled>Sold out</Button>
                  </div>
                </div>
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="forms"
          number="03"
          title="Form fields"
          note="Labels are signage: small capitals above the box. Errors say what to do next. Toggles are slide switches with ON and OFF stamped in."
        >
          <Specimen>{() => <FormDemo />}</Specimen>
        </Section>

        <Section
          id="tabs"
          number="04"
          title="Tabs"
          note="Train classes as tabs. The active one gets a heavy bar on the rule. Waitlists say plainly how it will go."
        >
          <Specimen>{() => <TabsDemo />}</Specimen>
        </Section>

        <Section
          id="chips"
          number="05"
          title="Chips and badges"
          note="Chips are filters you switch on. Badges are rubber stamps: green is yours, yellow could go either way, red do not count on it, dashed is an estimate."
        >
          <Specimen>
            {() => (
              <div className="space-y-6">
                <div>
                  <Caption>Chips</Caption>
                  <ChipsDemo />
                </div>
                <div>
                  <Caption>Badges</Caption>
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="confirmed">CNF</Badge>
                    <Badge tone="watch">RAC 8</Badge>
                    <Badge tone="risk">WL 45 — unlikely to confirm</Badge>
                    <Badge tone="approx">≈ approx</Badge>
                    <Badge>Fastest</Badge>
                  </div>
                </div>
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="loading"
          number="06"
          title="Loading"
          note="Never a spinner. A ticket-shaped placeholder, hatched like a buffer, breathing slowly."
        >
          <Specimen layout="stack">{() => <SkeletonTicket />}</Specimen>
        </Section>

        <Section
          id="toast"
          number="07"
          title="Toast"
          note="Short, human, dismissible. On a phone it rises from the bottom edge; on a laptop it sits bottom right. Here it is held inside the frame."
        >
          <Specimen>{() => <ToastDemo />}</Specimen>
        </Section>

        <Section
          id="sheet"
          number="08"
          title="Bottom sheet"
          note="Details live in a sheet, not a new page. Drag the punch slot down, tap the scrim, or press Esc."
        >
          <Specimen>
            {() => (
              <SheetDemo>
                <JourneyTimeline
                  variant="detail"
                  blocks={premium.blocks}
                  departAt={premium.leaveAt}
                />
              </SheetDemo>
            )}
          </Specimen>
        </Section>

        <Section
          id="modes"
          number="09"
          title="Mode icons"
          note="One line-icon set at one stroke width. Lucide for most; the auto-rickshaw and the Mumbai local are drawn by us."
        >
          <Specimen>
            {() => (
              <div className="space-y-6">
                <ul className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
                  {allModes.map((mode) => (
                    <li key={mode} className="flex flex-col items-start gap-2">
                      <ModeMark mode={mode} size={44} />
                      <span className="text-sm font-medium">{MODE_LABEL[mode]}</span>
                    </li>
                  ))}
                </ul>
                <div>
                  <Caption>Drawn by us, at 96 px</Caption>
                  <div className="flex items-center gap-8">
                    <ModeIcon mode="auto" size={96} strokeWidth={1.25} label="Auto-rickshaw" />
                    <ModeIcon mode="local" size={96} strokeWidth={1.25} label="Mumbai local" />
                  </div>
                </div>
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="routes"
          number="10"
          title="Route codes"
          note="Station and airport codes in big mono letters, like the board at the end of the platform."
        >
          <Specimen>
            {() => (
              <div className="space-y-8">
                <RouteCodes
                  size="lg"
                  from={sampleRoute.from.code}
                  to={sampleRoute.to.code}
                  fromName={sampleRoute.from.name}
                  toName={sampleRoute.to.name}
                />
                <RouteCodes
                  size="md"
                  from="SBC"
                  to="CSMT"
                  fromName="KSR Bengaluru"
                  toName="Mumbai CSMT"
                />
                <RouteCodes size="sm" from="MAS" to="NDLS" />
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="times"
          number="11"
          title="Departure time"
          note="Amber digits on black cells, like a station board. They flip into place once when the page loads, and sit still if you prefer reduced motion."
        >
          <Specimen>
            {() => (
              <div className="space-y-6">
                <DepartureTime at="2026-12-18T00:10:00Z" size="lg" />
                <DepartureTime at="2026-12-18T09:50:00Z" size="md" />
                <DepartureTime at="2026-12-17T23:50:00Z" size="sm" />
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="timeline"
          number="12"
          title="Journey timeline"
          note="A ticket strip. Mode-coloured bars, hatched blocks for the waiting you cannot skip, a punched hole at each hand-over."
        >
          <Specimen layout="stack">
            {() => (
              <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
                <div className="space-y-6">
                  <Caption>Strip: smart hybrid</Caption>
                  <JourneyTimeline blocks={hybrid.blocks} departAt={hybrid.leaveAt} />
                  <Caption>Strip: budget backpacker</Caption>
                  <JourneyTimeline blocks={budget.blocks} departAt={budget.leaveAt} />
                </div>
                <div>
                  <Caption>Step by step: premium express</Caption>
                  <JourneyTimeline
                    variant="detail"
                    blocks={premium.blocks}
                    departAt={premium.leaveAt}
                  />
                </div>
              </div>
            )}
          </Specimen>
        </Section>

        <Section
          id="tickets"
          number="13"
          title="Option tickets"
          note="The three options we always show, as tear-off tickets. The stub carries the name; the body carries the number you care about."
        >
          <Specimen layout="stack">
            {() => (
              <div className="space-y-8">
                {sampleJourneys.map((journey) => (
                  <OptionTicket
                    key={journey.kind}
                    kind={journey.kind}
                    index={journey.index}
                    serial={journey.serial}
                    from={sampleRoute.from}
                    to={sampleRoute.to}
                    leaveAt={journey.leaveAt}
                    blocks={journey.blocks}
                  />
                ))}
              </div>
            )}
          </Specimen>
        </Section>
      </main>

      <footer className="border-t-[3px] border-ink py-8 text-sm text-ink-2">
        <p>
          DoorTrip. Your whole trip, door to door. We never sell tickets: every Book button sends
          you to the real thing.
        </p>
      </footer>
    </div>
  );
}
