import { formatINR, summarize } from "@doortrip/engine";
import type { OptionKind, TimelineBlock } from "@doortrip/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { DepartureTime } from "./DepartureTime";
import { Duration } from "./Duration";
import { JourneyTimeline } from "./JourneyTimeline";
import { RouteCodes } from "./RouteCodes";
import { TicketCard, type TicketTone } from "./TicketCard";

const OPTIONS: Record<OptionKind, { label: string; note: string; tone: TicketTone }> = {
  "premium-express": { label: "Premium Express", note: "Fastest", tone: "ink" },
  "smart-hybrid": { label: "Smart Hybrid", note: "Balanced", tone: "railway" },
  "budget-backpacker": { label: "Budget Backpacker", note: "Cheapest", tone: "accent" },
};

export interface OptionTicketProps {
  kind: OptionKind;
  /** "01", "02", "03". */
  index: string;
  serial: string;
  from: { code: string; name: string };
  to: { code: string; name: string };
  /** When to leave home. */
  leaveAt: string;
  blocks: readonly TimelineBlock[];
  className?: string;
}

/** One of the three options we always show, drawn as a tear-off ticket. */
export function OptionTicket({
  kind,
  index,
  serial,
  from,
  to,
  leaveAt,
  blocks,
  className,
}: OptionTicketProps) {
  const option = OPTIONS[kind];
  const summary = summarize(blocks);

  return (
    <TicketCard
      label={option.label}
      tone={option.tone}
      index={index}
      serial={serial}
      className={className}
    >
      <div className="@container flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <RouteCodes
            from={from.code}
            to={to.code}
            fromName={from.name}
            toName={to.name}
            size="sm"
            className="w-full max-w-72"
          />
          <div className="flex items-center gap-2">
            <Badge>{option.note}</Badge>
            {summary.hasApprox ? <Badge tone="approx">≈ approx</Badge> : null}
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-5 @xl:grid-cols-[auto_auto_1fr] @xl:items-end">
          <div>
            <p className="label-caps mb-2 text-ink-2">Door to door</p>
            <Duration minutes={summary.totalMinutes} size="xl" />
          </div>
          <div>
            <p className="label-caps mb-2 text-ink-2">Leave home by</p>
            <DepartureTime at={leaveAt} size="md" />
          </div>
          <div className="@xl:text-right">
            <p className="label-caps mb-2 text-ink-2">All fares and fees</p>
            <p className="figures text-4xl leading-none font-medium">
              {formatINR(summary.costInr)}
            </p>
          </div>
        </div>

        <JourneyTimeline blocks={blocks} departAt={leaveAt} legend="none" />

        <div className="flex flex-wrap items-center gap-3 border-t-[1.5px] border-ink pt-4">
          <Button>Book this</Button>
          <Button variant="ghost">Every step</Button>
        </div>
      </div>
    </TicketCard>
  );
}
