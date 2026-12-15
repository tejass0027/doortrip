import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildThemeJson, buildTokensCss, hexToTriplet } from "./build";
import { modeColors, modeNames, themeColors, themeNames, type ThemeColors } from "./colors";

// --- WCAG contrast -----------------------------------------------------------------------

function luminance(hex: string): number {
  const [r, g, b] = hexToTriplet(hex)
    .split(" ")
    .map((channel) => {
      const value = Number(channel) / 255;
      return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

describe.each(themeNames)("%s theme contrast (WCAG AA)", (theme) => {
  const c = themeColors[theme];
  const text: [string, keyof ThemeColors, keyof ThemeColors][] = [
    ["ink on paper", "ink", "paper"],
    ["ink on paper-2", "ink", "paper2"],
    ["ink-2 on paper", "ink2", "paper"],
    ["ink-2 on paper-2", "ink2", "paper2"],
    ["ink-3 on paper", "ink3", "paper"],
    ["ink-3 on paper-2", "ink3", "paper2"],
    ["on-accent on accent", "onAccent", "accent"],
    ["on-railway on railway", "onRailway", "railway"],
    ["on-alert on alert", "onAlert", "alert"],
    ["on-board on board", "onBoard", "board"],
    ["alert on paper", "alert", "paper"],
    ["alert on paper-2", "alert", "paper2"],
  ];

  it.each(text)("%s is at least 4.5:1", (_label, foreground, background) => {
    expect(contrast(c[foreground], c[background])).toBeGreaterThanOrEqual(4.5);
  });

  it("keeps the focus ring visible (3:1) against paper", () => {
    expect(contrast(c.focus, c.paper)).toBeGreaterThanOrEqual(3);
  });

  it.each(modeNames)("%s mode: icon on its fill is at least 3:1", (mode) => {
    expect(
      contrast(modeColors[theme][mode].on, modeColors[theme][mode].fill),
    ).toBeGreaterThanOrEqual(3);
  });

  // Auto-rickshaw yellow is fixed by the brand and is only ~1.6:1 on warm paper. It is the one
  // mode colour that cannot stand alone, so every mode bar is drawn with an ink outline.
  it.each(modeNames.filter((mode) => !(theme === "light" && mode === "auto")))(
    "%s mode fill stands out (3:1) from paper",
    (mode) => {
      expect(contrast(modeColors[theme][mode].fill, c.paper)).toBeGreaterThanOrEqual(3);
    },
  );
});

// --- brand values from the spec ----------------------------------------------------------

describe("palette", () => {
  it("uses the exact brand hex values from the spec", () => {
    expect(themeColors.light.paper).toBe("#F5F0E6");
    expect(themeColors.light.ink).toBe("#16161A");
    expect(themeColors.light.accent).toBe("#F2B90C");
    expect(themeColors.light.railway).toBe("#1F4D3A");
    expect(themeColors.dark.paper).toBe("#121210");
    expect(modeColors.light.flight.fill).toBe("#2B5FA8");
    expect(modeColors.light.train.fill).toBe("#8A2E2A");
    expect(modeColors.light.cab.fill).toBe("#16161A");
    expect(modeColors.light.auto.fill).toBe("#F2B90C");
    expect(modeColors.light.metro.fill).toBe("#6B3FA0");
    expect(modeColors.light.bus.fill).toBe("#C2571B");
    expect(modeColors.light.walk.fill).toBe("#7A7A70");
  });
});

// --- generated files stay in sync --------------------------------------------------------

const read = (file: string): string =>
  readFileSync(new URL(`../generated/${file}`, import.meta.url), "utf8");

describe("generated files", () => {
  it("tokens.css matches the source (run `pnpm tokens` if this fails)", () => {
    expect(read("tokens.css")).toBe(buildTokensCss());
  });

  it("theme.json matches the source (run `pnpm tokens` if this fails)", () => {
    expect(read("theme.json")).toBe(buildThemeJson());
  });
});
