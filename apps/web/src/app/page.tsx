import { sampleJourneys, sampleRoute } from "@doortrip/engine";
import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { OptionTicket } from "@/components/signature/OptionTicket";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { buttonClasses } from "@/components/ui/Button";

const steps = [
  {
    title: "Start at your door",
    body: "Not the airport. Not the station. The cab, the auto, the bus to Silk Board all count.",
  },
  {
    title: "We pad what is real",
    body: "Check-in, baggage belts, the walk through CSMT. Hatched on the strip, so you can see the waiting.",
  },
  {
    title: "Three honest options",
    body: "Fastest, balanced, cheapest. Every fare says whether it is live or approx.",
  },
];

export default function Home() {
  const ticket = sampleJourneys[0];
  if (!ticket) throw new Error("Sample journeys are missing");

  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      <header className="flex items-center justify-between gap-4 py-5">
        <Wordmark />
        <ThemeToggle />
      </header>

      <main>
        <div className="grid gap-12 border-t-[3px] border-ink pt-10 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14 lg:pt-14">
          <div>
            <p className="figures text-sm text-ink-2">India · door to door</p>
            <h1 className="font-headline mt-3 text-5xl leading-[1.02] text-balance sm:text-6xl">
              Leave by 5:40&nbsp;am. Silk Board won&apos;t wait for you.
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink-2">
              DoorTrip plans the whole journey, from your front door to theirs: cab, flight, local
              train and the minutes in between. We never sell tickets. Every Book button sends you
              to the real thing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/design" className={buttonClasses("primary", "lg")}>
                See the design system
              </Link>
              <p className="figures text-sm text-ink-3">Phase 0 of 8</p>
            </div>
          </div>

          <OptionTicket
            kind={ticket.kind}
            index={ticket.index}
            serial={ticket.serial}
            from={sampleRoute.from}
            to={sampleRoute.to}
            leaveAt={ticket.leaveAt}
            blocks={ticket.blocks}
          />
        </div>

        <ol className="grid gap-px border-y-[1.5px] border-ink bg-ink sm:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="bg-paper p-6">
              <p className="figures text-sm text-ink-2">0{index + 1}</p>
              <h2 className="font-headline mt-2 text-2xl">{step.title}</h2>
              <p className="mt-2 text-ink-2">{step.body}</p>
            </li>
          ))}
        </ol>
      </main>

      <footer className="py-8 text-sm text-ink-3">
        <p>The fares and times on this page are sample data. Real ones arrive in Phase 2.</p>
      </footer>
    </div>
  );
}
