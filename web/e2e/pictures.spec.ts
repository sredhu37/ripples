import { expect, test } from "@playwright/test";
import { LABEL, fakeFamily, openLessonFromMap, openTrail, steps, type Lang } from "./evidence";

for (const lang of ["en", "de", "pl"] as Lang[]) {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1194, height: 834 },
  ]) {
    test(`loan cast in ${lang} at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      const step = await steps(page, `pictures-loans-${lang}-${viewport.width}`);
      await fakeFamily(page, { kids: [{ lang, badges: ["loans"], muted: true }] });
      await openTrail(page);
      await openLessonFromMap(page);
      const toy = page.locator(".lesson-body .stage-wrap").first();
      const next = page.getByRole("button", { name: LABEL.next[lang], exact: true });
      for (let i = 0; i < 80 && (await toy.count()) === 0; i += 1) await next.click();
      await expect(toy).toBeVisible();
      await expect(toy.locator('image[href*="pim-happy"]')).toHaveCount(1);
      await expect(toy.locator('image[href*="bea-"]')).toHaveCount(1);
      await expect(page.locator(".lesson-body .row.nav .btn:not(.btn-toy)")).toBeDisabled();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      await toy.scrollIntoViewIfNeeded();
      await step();
    });
  }
}
