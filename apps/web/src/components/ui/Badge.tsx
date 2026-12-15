import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "confirmed" | "watch" | "risk" | "approx";

const tones: Record<BadgeTone, string> = {
  neutral: "border-ink text-ink",
  // Green: seat is yours.
  confirmed: "border-railway bg-railway text-on-railway",
  // Yellow: could go either way (RAC).
  watch: "border-on-accent bg-accent text-on-accent",
  // Red: do not count on it (long waitlist).
  risk: "border-alert text-alert",
  // Dashed: an estimate, not live data. Always say so.
  approx: "border-dashed border-ink-3 text-ink-2",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

/** A rubber-stamp status label. Mono, capitals, square. */
export function Badge({ tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "figures inline-flex min-h-6 items-center gap-1.5 rounded-xs border-[1.5px] px-2 text-[0.6875rem] font-medium leading-none tracking-[0.08em] whitespace-nowrap uppercase",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
