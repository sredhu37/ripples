import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

test("lesson settings keep rare controls in a keyboard accessible sheet", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const gear = page.getByRole("button", { name: "Settings", exact: true });
  await expect(gear).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await gear.click();
  const dialog = page.getByRole("dialog", { name: "Settings" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("button", { name: "Start over", exact: true })).toBeEnabled();
  await expect(dialog.getByRole("button", { name: "Sound on", exact: true })).toBeVisible();
  await expect(dialog.getByRole("button", { name: "EN", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(gear).toBeFocused();
});

for (const [name, width, height] of [
  ["phone", 390, 844],
  ["tablet-portrait", 834, 1194],
  ["tablet-landscape", 1194, 834],
  ["desktop", 1440, 900],
] as const) {
  test(`settings fits ${name}`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height });
    await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], muted: true }] });
    await openTrail(page);
    await openLessonFromMap(page);
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Settings", exact: true }).click();
    await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`) });
  });
}
