import { expect, test } from "@playwright/test";
import { fakeFamily, openTrail } from "./evidence";

test("phone map fills its frame after resizing from landscape", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], shells: { money: 2 } }] });
  await openTrail(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect
    .poll(async () => {
      const frame = await page.locator(".map-frame").boundingBox();
      const stage = await page.locator(".map-stage").boundingBox();
      return frame && stage ? Math.abs(frame.width - stage.width) : 999;
    })
    .toBeLessThan(2);
  await page.screenshot({ path: testInfo.outputPath("phone-resized.png") });
});

test("a fresh phone map fills its frame", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], shells: { money: 2 } }] });
  await openTrail(page);
  await expect
    .poll(async () => {
      const frame = await page.locator(".map-frame").boundingBox();
      const stage = await page.locator(".map-stage").boundingBox();
      return frame && stage ? Math.abs(frame.width - stage.width) : 999;
    })
    .toBeLessThan(2);
  await page.screenshot({ path: testInfo.outputPath("phone-fresh.png") });
});

test("a done stone shows its saved best shells and can be replayed", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["money"], shells: { money: 2 } }] });
  await openTrail(page);
  await page.locator(".map-stone-done").first().click();
  const card = page.locator(".map-stone-card");
  await expect(card.locator(".shell-slot")).toHaveCount(3);
  await expect(card.locator(".shell-slot-filled")).toHaveCount(2);
  for (const [name, width, height] of [
    ["phone", 390, 844],
    ["tablet-portrait", 834, 1194],
    ["tablet-landscape", 1194, 834],
    ["desktop", 1440, 900],
  ] as const) {
    await page.setViewportSize({ width, height });
    if (name === "phone") {
      await expect
        .poll(async () => {
          const frame = await page.locator(".map-frame").boundingBox();
          const stage = await page.locator(".map-stage").boundingBox();
          return frame && stage ? Math.abs(frame.width - stage.width) : 999;
        })
        .toBeLessThan(2);
    }
    await expect(card).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.screenshot({ path: testInfo.outputPath(`done-stone-${name}.png`), fullPage: true });
  }
  await card.getByRole("button", { name: "Play again" }).click();
  await expect(page.locator(".lesson-title")).toBeVisible();
});
