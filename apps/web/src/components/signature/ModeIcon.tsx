import { customIcons, type CustomIcon } from "@doortrip/tokens";
import { modeColorKey, type Mode } from "@doortrip/types";
import {
  BusFront,
  CarTaxiFront,
  Footprints,
  Plane,
  TrainFront,
  TrainFrontTunnel,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";

export const MODE_LABEL: Record<Mode, string> = {
  flight: "Flight",
  train: "Train",
  local: "Local train",
  cab: "Cab",
  auto: "Auto",
  metro: "Metro",
  bus: "Bus",
  walk: "Walk",
};

/** The mode's colour as a CSS value. Follows the theme. */
export function modeFill(mode: Mode): string {
  return `var(--dt-mode-${modeColorKey(mode)})`;
}

/** What sits on top of the mode's colour (an icon, say). */
export function modeOn(mode: Mode): string {
  return `var(--dt-on-mode-${modeColorKey(mode)})`;
}

const lucideIcons: Partial<Record<Mode, LucideIcon>> = {
  flight: Plane,
  train: TrainFront,
  cab: CarTaxiFront,
  metro: TrainFrontTunnel,
  bus: BusFront,
  walk: Footprints,
};

const drawnIcons: Partial<Record<Mode, CustomIcon>> = {
  auto: customIcons.autoRickshaw,
  local: customIcons.mumbaiLocal,
};

export interface ModeIconProps {
  mode: Mode;
  /** Pixels. */
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Give the icon an accessible name. Leave out when a text label sits next to it. */
  label?: string;
}

/**
 * One line-icon set at one stroke width. Lucide supplies most of them; the auto-rickshaw
 * and the Mumbai local are drawn by us (see packages/tokens/src/icons.ts).
 */
export function ModeIcon({ mode, size = 20, strokeWidth = 1.5, className, label }: ModeIconProps) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  const drawn = drawnIcons[mode];

  if (drawn) {
    return (
      <svg
        viewBox={drawn.viewBox}
        width={size}
        height={size}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("shrink-0", className)}
        {...a11y}
      >
        {drawn.paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }

  const Icon = lucideIcons[mode] ?? Footprints;
  return (
    <Icon size={size} strokeWidth={strokeWidth} className={cn("shrink-0", className)} {...a11y} />
  );
}

/** A mode icon on a swatch of the mode's own colour. Square, outlined in ink. */
export function ModeMark({
  mode,
  size = 32,
  className,
}: {
  mode: Mode;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-xs border-[1.5px] border-ink",
        className,
      )}
      style={{ width: size, height: size, background: modeFill(mode), color: modeOn(mode) }}
    >
      <ModeIcon mode={mode} size={Math.round(size * 0.62)} />
    </span>
  );
}
