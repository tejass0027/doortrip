import { useId } from "react";
import { cn } from "@/lib/cn";

/** A line of punched holes, like the tear-off edge of a ticket. */
export function Perforation({
  orientation = "horizontal",
  className,
  gap = 8,
  radius = 1.25,
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
  gap?: number;
  radius?: number;
}) {
  const id = useId();
  const horizontal = orientation === "horizontal";
  const cross = 8;
  return (
    <svg
      aria-hidden
      className={cn(horizontal ? "h-2 w-full" : "h-full w-2", "text-ink-3", className)}
    >
      <defs>
        <pattern
          id={id}
          patternUnits="userSpaceOnUse"
          width={horizontal ? gap : cross}
          height={horizontal ? cross : gap}
        >
          <circle
            cx={horizontal ? gap / 2 : cross / 2}
            cy={horizontal ? cross / 2 : gap / 2}
            r={radius}
            fill="currentColor"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
