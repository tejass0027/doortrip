import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * Diagonal hatching, drawn as an SVG pattern (not a gradient). Fills its nearest
 * positioned parent and takes its colour from `currentColor`.
 * Used for buffers on the timeline and for skeleton placeholders.
 */
export function Hatch({
  className,
  gap = 6,
  strokeWidth = 1.5,
  angle = 45,
}: {
  className?: string;
  gap?: number;
  strokeWidth?: number;
  angle?: number;
}) {
  const id = useId();
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 size-full", className)}>
      <defs>
        <pattern
          id={id}
          width={gap}
          height={gap}
          patternUnits="userSpaceOnUse"
          patternTransform={`rotate(${angle})`}
        >
          <line x1="0" y1="0" x2="0" y2={gap} stroke="currentColor" strokeWidth={strokeWidth} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
