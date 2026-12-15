import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "@playwright/test";

// Run with: pnpm screenshots   (excluded from the normal e2e run)
// Writes docs/screenshots/<viewport>-<theme>.png at the repo root, plus a few close-ups.
const outDir =
  process.env.SCREENSHOT_DIR ?? resolve(__dirname, "..", "..", "..", "docs", "screenshots");
mkdirSync(outDir, { recursive: true });

// Only the tickets close-up is kept in the repo, to keep it light. SCREENSHOT_ALL=1 captures
// every section (for review).
const allSections = [
  "colour",
  "buttons",
  "forms",
  "tabs",
  "chips",
  "loading",
  "toast",
  "sheet",
  "modes",
  "routes",
  "times",
  "timeline",
  "tickets",
];
const sections = process.env.SCREENSHOT_ALL ? allSections : ["tickets"];

for (const scheme of ["light", "dark"] as const) {
  test.describe(`@screenshots ${scheme}`, () => {
    // 1x keeps the full-page PNGs (about 11,000 px tall) to a size worth committing.
    test.use({ colorScheme: scheme, deviceScaleFactor: 1 });

    test(`full page and sections (${scheme})`, async ({ page }, testInfo) => {
      test.setTimeout(120_000);
      const viewport = testInfo.project.name; // mobile-390 | desktop-1440
      await page.goto("/design");
      // Keep the Next.js dev badge out of the pictures.
      await page.addStyleTag({ content: "nextjs-portal { display: none !important; }" });
      // Let fonts load and the draw-in / split-flap animations finish.
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1800);

      await page.screenshot({
        path: resolve(outDir, `${viewport}-${scheme}.png`),
        fullPage: true,
      });

      // The sheet, open, as a phone would show it.
      await page.locator("#sheet").scrollIntoViewIfNeeded();
      // Each specimen has its own sheet: the first is the light one, the second the dark one.
      await page
        .getByRole("button", { name: "Open every step" })
        .nth(scheme === "light" ? 0 : 1)
        .click();
      await page.getByRole("dialog").waitFor();
      await page.waitForTimeout(700);
      await page.screenshot({ path: resolve(outDir, `${viewport}-${scheme}-sheet-open.png`) });
      await page.keyboard.press("Escape");
      await page.getByRole("dialog").waitFor({ state: "hidden" });

      for (const id of sections) {
        await page.locator(`#${id}`).screenshot({
          path: resolve(outDir, `${viewport}-${scheme}-${id}.png`),
        });
      }
    });
  });
}
