import type { ModeColorKey } from "@doortrip/types";

export const themeNames = ["light", "dark"] as const;
export type ThemeName = (typeof themeNames)[number];

/** The four colours the whole brand is built from. */
export const brand = {
  paper: "#F5F0E6",
  ink: "#16161A",
  rickshawYellow: "#F2B90C",
  railwayGreen: "#1F4D3A",
  charcoal: "#121210",
} as const;

/**
 * Semantic colours. Components use these names, never raw hex, so a theme is just
 * a different set of values. Every colour is a 6-digit hex (alpha is applied by
 * utilities such as `bg-scrim/55`).
 *
 * Rules of thumb:
 *   ink       text and the heavy 1.5px rules. Flips to warm paper in dark mode.
 *   ink-2/3   secondary / tertiary text. Both pass WCAG AA on paper and paper-2.
 *   rule      hairlines between things. Never used for text.
 *   accent    auto-rickshaw yellow. Used sparingly: one loud thing per screen.
 */
export interface ThemeColors {
  paper: string;
  paper2: string;
  paper3: string;
  ink: string;
  ink2: string;
  ink3: string;
  rule: string;
  accent: string;
  onAccent: string;
  railway: string;
  onRailway: string;
  alert: string;
  onAlert: string;
  /** Departure-board cell and its amber digits (Indian station boards are yellow on black). */
  board: string;
  onBoard: string;
  scrim: string;
  focus: string;
}

export const themeColors: Record<ThemeName, ThemeColors> = {
  light: {
    paper: "#F5F0E6",
    paper2: "#ECE5D4",
    paper3: "#E0D7C1",
    ink: "#16161A",
    ink2: "#46433B",
    ink3: "#67635A",
    rule: "#CFC6B0",
    accent: "#F2B90C",
    onAccent: "#16161A",
    railway: "#1F4D3A",
    onRailway: "#F5F0E6",
    alert: "#8A2E2A",
    onAlert: "#F5F0E6",
    board: "#16161A",
    onBoard: "#F2B90C",
    scrim: "#16161A",
    focus: "#16161A",
  },
  dark: {
    paper: "#121210",
    paper2: "#1B1B18",
    paper3: "#262622",
    ink: "#F1EBDC",
    ink2: "#BFB9A9",
    ink3: "#948F81",
    rule: "#3B3A34",
    accent: "#F2B90C",
    onAccent: "#16161A",
    railway: "#2E6F55",
    onRailway: "#F5F0E6",
    alert: "#E27D74",
    onAlert: "#121210",
    board: "#262622",
    onBoard: "#F2B90C",
    scrim: "#000000",
    focus: "#F2B90C",
  },
};

/** `fill` colours a bar or an icon; `on` is what sits on top of that fill. */
export interface ModeColor {
  fill: string;
  on: string;
}

export const modeNames = [
  "flight",
  "train",
  "cab",
  "auto",
  "metro",
  "bus",
  "walk",
] as const satisfies readonly ModeColorKey[];

/** Muted and distinct. Dark mode lifts each one so it still reads on charcoal. */
export const modeColors: Record<ThemeName, Record<ModeColorKey, ModeColor>> = {
  light: {
    flight: { fill: "#2B5FA8", on: "#F5F0E6" },
    train: { fill: "#8A2E2A", on: "#F5F0E6" },
    cab: { fill: "#16161A", on: "#F5F0E6" },
    auto: { fill: "#F2B90C", on: "#16161A" },
    metro: { fill: "#6B3FA0", on: "#F5F0E6" },
    bus: { fill: "#C2571B", on: "#F5F0E6" },
    walk: { fill: "#7A7A70", on: "#F5F0E6" },
  },
  dark: {
    flight: { fill: "#6EA1EA", on: "#121210" },
    train: { fill: "#DA6C63", on: "#121210" },
    cab: { fill: "#F1EBDC", on: "#121210" },
    auto: { fill: "#F2B90C", on: "#16161A" },
    metro: { fill: "#AB8CDD", on: "#121210" },
    bus: { fill: "#EA8A4B", on: "#121210" },
    walk: { fill: "#A5A397", on: "#121210" },
  },
};
