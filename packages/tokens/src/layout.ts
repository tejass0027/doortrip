/** Corners stay tight: this is a printed ticket, not a pill-shaped app. */
export const radii = {
  none: 0,
  xs: 2,
  sm: 3,
  md: 6,
  lg: 10,
} as const;

/** Rules are 1.5px so they read as ink on paper. */
export const borderWidths = {
  hairline: 1,
  rule: 1.5,
  heavy: 3,
} as const;

/**
 * Almost no shadow. The one exception is a hard, un-blurred offset for pressable
 * things, like an ink stamp. `var(--dt-ink)` follows the theme.
 */
export const shadows = {
  stamp: "2px 2px 0 0 var(--dt-ink)",
  stampLg: "4px 4px 0 0 var(--dt-ink)",
  rule: "0 1px 0 0 var(--dt-rule)",
} as const;

/** Quick and purposeful: 150-250 ms, no bounce. */
export const motion = {
  durationMs: { fast: 150, base: 200, slow: 250 },
  /** Fast start, soft landing. */
  easing: [0.2, 0, 0, 1],
} as const;

/** Tap targets are never smaller than this. */
export const minTapTarget = 44;
