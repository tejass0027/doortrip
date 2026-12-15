import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Perforation } from "@/components/ui/Perforation";

export type TicketTone = "ink" | "railway" | "accent" | "paper";

const stubTones: Record<TicketTone, string> = {
  ink: "bg-ink text-paper",
  railway: "bg-railway text-on-railway",
  accent: "bg-accent text-on-accent",
  paper: "bg-paper-2 text-ink",
};

export interface TicketCardProps {
  /** Printed up the stub, e.g. "Premium Express". */
  label: string;
  tone?: TicketTone;
  /** A small number at the top of the stub, e.g. "01". */
  index?: string;
  /** Tiny serial at the foot of the stub, e.g. "No. 0412". */
  serial?: string;
  className?: string;
  children: ReactNode;
}

/** A semicircle bitten out of the edge where the stub tears off. */
function Notch({ edge }: { edge: "top" | "bottom" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute left-[calc(var(--stub)+4px)] size-[18px] -translate-x-1/2 rounded-full border-[1.5px] border-ink bg-[var(--ticket-notch,var(--dt-paper))]",
        edge === "top"
          ? "-top-[1.5px] -translate-y-1/2 [clip-path:inset(50%_0_0_0)]"
          : "-bottom-[1.5px] translate-y-1/2 [clip-path:inset(0_0_50%_0)]",
      )}
    />
  );
}

/**
 * A tear-off ticket: coloured stub on the left, perforation, main body on the right,
 * with a notch bitten out of the top and bottom edge where it tears.
 * Set `--ticket-notch` if the card sits on something other than the page paper.
 */
export function TicketCard({
  label,
  tone = "ink",
  index,
  serial,
  className,
  children,
}: TicketCardProps) {
  return (
    <article
      aria-label={label}
      className={cn(
        "relative flex rounded-xs border-[1.5px] border-ink bg-paper [--stub:4.25rem] sm:[--stub:6rem]",
        className,
      )}
    >
      <div
        className={cn(
          "flex w-(--stub) shrink-0 flex-col items-center justify-between gap-4 px-1 py-4",
          stubTones[tone],
        )}
      >
        <span aria-hidden className="figures text-xs font-medium">
          {index}
        </span>
        <span className="label-caps rotate-180 text-[0.8125rem] tracking-[0.2em] whitespace-nowrap [writing-mode:vertical-rl]">
          {label}
        </span>
        <span
          aria-hidden
          className="figures rotate-180 text-[0.625rem] tracking-[0.1em] whitespace-nowrap uppercase [writing-mode:vertical-rl]"
        >
          {serial}
        </span>
      </div>
      <div aria-hidden className="relative w-2 shrink-0">
        <Perforation orientation="vertical" className="absolute inset-0" />
      </div>
      <div className="min-w-0 flex-1 p-4 sm:p-6">{children}</div>
      <Notch edge="top" />
      <Notch edge="bottom" />
    </article>
  );
}
