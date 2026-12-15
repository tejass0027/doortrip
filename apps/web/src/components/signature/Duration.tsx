import { splitDuration } from "@doortrip/engine";
import { cn } from "@/lib/cn";

type Size = "md" | "lg" | "xl";

const numerals: Record<Size, string> = {
  md: "text-4xl",
  lg: "text-5xl",
  xl: "text-5xl sm:text-6xl",
};

const units: Record<Size, string> = {
  md: "text-xl",
  lg: "text-2xl",
  xl: "text-2xl sm:text-3xl",
};

/** The number you actually want: total door-to-door time, set huge. "9h 40m". */
export function Duration({
  minutes,
  size = "xl",
  className,
}: {
  minutes: number;
  size?: Size;
  className?: string;
}) {
  const parts = splitDuration(minutes);
  const spoken = [
    parts.hours > 0 ? `${parts.hours} hours` : null,
    parts.minutes > 0 || parts.hours === 0 ? `${parts.minutes} minutes` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      role="img"
      aria-label={spoken}
      className={cn(
        "font-headline inline-flex items-baseline gap-x-1 leading-none [font-variant-numeric:lining-nums_tabular-nums]",
        className,
      )}
    >
      {parts.hours > 0 ? (
        <>
          <span aria-hidden className={numerals[size]}>
            {parts.hours}
          </span>
          <span aria-hidden className={cn("mr-2 text-ink-2 italic", units[size])}>
            h
          </span>
        </>
      ) : null}
      {parts.minutes > 0 || parts.hours === 0 ? (
        <>
          <span aria-hidden className={numerals[size]}>
            {parts.minutes}
          </span>
          <span aria-hidden className={cn("text-ink-2 italic", units[size])}>
            m
          </span>
        </>
      ) : null}
    </span>
  );
}
