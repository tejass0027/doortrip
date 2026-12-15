/**
 * Three voices:
 *   display  Fraunces. Big headings and the huge "9h 40m". Has personality.
 *   sans     IBM Plex Sans. All UI text.
 *   mono     IBM Plex Mono with tabular numbers. Times, prices, codes: a departure board.
 */
export const fontFamilies = {
  display: ['"Fraunces Variable"', "Fraunces", "Georgia", '"Times New Roman"', "serif"],
  sans: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
  mono: ['"IBM Plex Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
} as const;

/**
 * Family names as registered by expo-font on iOS/Android (from @expo-google-fonts).
 * React Native picks a weight by family name, so each weight is its own entry.
 */
export const nativeFontFamilies = {
  display: "Fraunces_600SemiBold",
  "display-bold": "Fraunces_700Bold",
  sans: "IBMPlexSans_400Regular",
  "sans-medium": "IBMPlexSans_500Medium",
  "sans-semibold": "IBMPlexSans_600SemiBold",
  mono: "IBMPlexMono_400Regular",
  "mono-medium": "IBMPlexMono_500Medium",
} as const;

/** Type scale as [size px, line-height px]. Big, confident contrast between steps. */
export const fontSizes = {
  micro: [11, 14],
  xs: [12, 16],
  sm: [14, 20],
  base: [16, 24],
  lg: [18, 26],
  xl: [22, 28],
  "2xl": [28, 34],
  "3xl": [36, 40],
  "4xl": [48, 50],
  "5xl": [64, 64],
  "6xl": [88, 84],
} as const satisfies Record<string, readonly [number, number]>;

export const letterSpacing = {
  /** Display type is set tight. */
  tight: "-0.02em",
  /** Signage-style small caps labels. */
  caps: "0.12em",
  wide: "0.06em",
} as const;
