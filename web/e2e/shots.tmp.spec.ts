import { test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";
const sizes = [
  [1194, 834, "tab"],
  [390, 844, "ph"],
] as const;
for (const [w, h, tag] of sizes)
  for (const lang of ["en", "de", "pl"] as Lang[]) {
    if (tag === "ph" && lang !== "en") continue;
    test(`shots ${tag} ${lang}`, async ({ page }) => {
      test.setTimeout(300000);
      await page.setViewportSize({ width: w, height: h });
      await fakeFamily(page, { kids: [{ lang, badges: ["rates"], muted: true }] });
      await openTrail(page);
      await openLessonFromMap(page);
      const dir = "../../.evidence/";
      const next = page.locator(".lesson-body .btn:not(.btn-toy)").last();
      let i = 0;
      for (; i < 40 && (await page.locator(".rates-toy").count()) === 0; i++) {
        await page.waitForTimeout(700);
        await page.screenshot({
          path: `${dir}${tag}-${lang}-story-${String(i).padStart(2, "0")}.png`,
        });
        await page.getByRole("button", { name: /^(Next|Weiter|Dalej)$/ }).click();
      }
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${dir}${tag}-${lang}-toy.png` });
      await page.locator('.rates-toy input[type="range"]').focus();
      for (let k = 0; k < 4; k++) await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `${dir}${tag}-${lang}-toy-moved.png` });
      await page
        .getByRole("button", {
          name: /^(I'm ready for questions|Ich bin bereit für Fragen|Jestem gotowy.*|Jestem gotowa.*)$/,
        })
        .click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q1.png` });
      await page.locator(".choice").first().click();
      await page.waitForTimeout(600);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q1-wrong.png` });
      await page.locator(".choice:not(:disabled)").nth(0).click();
      await page.waitForTimeout(500);
      await page
        .locator(".choice:not(:disabled)")
        .first()
        .click()
        .catch(() => {});
      await page.screenshot({ path: `${dir}${tag}-${lang}-q1-right.png` });
      await page.locator(".lesson-body .row.nav .btn").last().click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q2.png` });
      await page.locator('input[type="range"]').focus();
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(9000);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q2-set.png` });
      await page.locator(".lesson-body .row.nav .btn").last().click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q2-result.png` });
      await page
        .locator(".lesson-body .row.nav .btn")
        .last()
        .click()
        .catch(() => {});
      await page.waitForTimeout(800);
      await page.screenshot({ path: `${dir}${tag}-${lang}-q3.png` });
    });
  }
