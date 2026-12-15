import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const schemes = ["light", "dark"] as const;

for (const scheme of schemes) {
  test.describe(`/design (${scheme})`, () => {
    test.use({ colorScheme: scheme });

    test("renders every section and has no console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      page.on("pageerror", (error) => errors.push(error.message));

      await page.goto("/design");
      await expect(page).toHaveTitle(/Design system/);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Warm paper");

      for (const title of [
        "Colour and type",
        "Buttons",
        "Form fields",
        "Tabs",
        "Chips and badges",
        "Loading",
        "Toast",
        "Bottom sheet",
        "Mode icons",
        "Route codes",
        "Departure time",
        "Journey timeline",
        "Option tickets",
      ]) {
        await expect(page.getByRole("heading", { level: 2, name: title })).toBeVisible();
      }
      expect(errors).toEqual([]);
    });

    test("meets WCAG AA contrast and has no serious a11y violations", async ({ page }) => {
      await page.goto("/design");
      // Let the on-load flip and draw-in animations settle.
      await page.waitForTimeout(1500);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === "serious" || violation.impact === "critical",
      );
      expect(
        serious.map((violation) => ({
          id: violation.id,
          nodes: violation.nodes.slice(0, 4).map((node) => node.target.join(" ")),
        })),
      ).toEqual([]);
    });
  });
}

test("the bottom sheet opens, traps focus and closes on Escape", async ({ page }) => {
  await page.goto("/design");
  // Let the demo toasts mount first. Radix closes the topmost layer on Escape, so a toast that
  // arrived after the sheet would (correctly) take the first Escape.
  await expect(page.getByText("Silk Board is moving.")).toHaveCount(2);
  const opener = page.getByRole("button", { name: "Open every step" }).first();
  await opener.click();
  const sheet = page.getByRole("dialog", { name: "Every step, door to door" });
  await expect(sheet).toBeVisible();
  // Focus moves into the sheet in the same effect flush that registers the Escape handler,
  // so wait for it. Pressing Escape the instant the sheet paints can beat the handler.
  await expect(sheet.getByRole("button", { name: "Close" })).toBeFocused();

  // Focus is trapped: a few Tabs never leave the dialog.
  for (let i = 0; i < 4; i += 1) {
    await page.keyboard.press("Tab");
    expect(
      await page.evaluate(() => document.activeElement?.closest("[role=dialog]") !== null),
    ).toBe(true);
  }

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  // Focus goes back to the button that opened it.
  await expect(opener).toBeFocused();
});

test("the theme toggle switches the page theme", async ({ page }) => {
  await page.goto("/design");
  await page.getByRole("button", { name: "Dark", exact: true }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Light", exact: true }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
