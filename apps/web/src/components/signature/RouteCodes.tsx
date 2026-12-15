import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg";

const codeSizes: Record<Size, string> = {
  sm: "text-2xl",
  md: "text-4xl",
  lg: "text-5xl sm:text-6xl",
};

export interface RouteCodesProps {
  /** Airport or station code, e.g. "BLR". */
  from: string;
  to: string;
  /** City or station names, shown small under each code. */
  fromName?: string;
  toName?: string;
  size?: Size;
  className?: string;
}

/** Big mono letters, departure-board style: BLR → BOM. */
export function RouteCodes({
  from,
  to,
  fromName,
  toName,
  size = "md",
  className,
}: RouteCodesProps) {
  return (
    <div
      role="group"
      aria-label={`From ${fromName ?? from} to ${toName ?? to}`}
      className={cn(
        "grid grid-cols-[auto_minmax(1.5rem,1fr)_auto] items-center gap-x-3",
        className,
      )}
    >
      <span className={cn("figures font-medium leading-none tracking-[-0.03em]", codeSizes[size])}>
        {from}
      </span>
      <Arrow />
      <span className={cn("figures font-medium leading-none tracking-[-0.03em]", codeSizes[size])}>
        {to}
      </span>
      {fromName || toName ? (
        <>
          <span className="label-caps mt-2 text-ink-2">{fromName}</span>
          <span aria-hidden />
          <span className="label-caps mt-2 text-right text-ink-2">{toName}</span>
        </>
      ) : null}
    </div>
  );
}

/** A long thin arrow: a rule with a small origin dot and an open arrowhead. */
function Arrow() {
  return (
    <svg aria-hidden className="h-4 w-full text-ink" preserveAspectRatio="none">
      <circle cx="3" cy="8" r="2.5" fill="currentColor" />
      <line x1="3" y1="8" x2="100%" y2="8" stroke="currentColor" strokeWidth="1.5" />
      <svg x="100%" y="0" overflow="visible" width="1" height="16">
        <path
          d="M-9 2.5 L-1.5 8 L-9 13.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </svg>
  );
}
