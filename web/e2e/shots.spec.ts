import { test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, LABEL, type Lang } from "./evidence";
const OUT = "../../.evidence";
const cases: [string, Lang, number, number][] = [
  ["tab-en", "en", 1194, 834],
  ["phone-en", "en", 390, 844],
  ["tab-de", "de", 1194, 834],
  ["phone-pl", "pl", 390, 844],
];
for (const [name, lang, w, h] of cases) {
  test(`shots ${name}`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h });
    await fakeFamily(page, { kids: [{ lang, badges: ["marketing"], muted: true }] });
    await openTrail(page);
    await openLessonFromMap(page);
    const next = page.getByRole("button", { name: LABEL.next[lang], exact: true });
    const toy = page.locator(".lesson-body .stage-wrap").first();
    let i = 0;
    while ((await toy.count()) === 0 && i < 40) {
      await page.waitForTimeout(700);
      await page.screenshot({ path: `${OUT}/${name}-story-${String(i).padStart(2, "0")}.png` });
      await next.click();
      i++;
    }
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/${name}-toy-0.png` });
    const btns = page.locator(".marketing-buttons .btn-toy");
    for (let b = 0; b < (await btns.count()); b++) {
      await btns.nth(b).click();
      await page.waitForTimeout(300);
    }
    await page.screenshot({ path: `${OUT}/${name}-toy-all.png` });
    await btns.nth(2).click();
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${name}-toy-two.png` });
    await btns.nth(2).click();
    const nav = page.locator(".lesson-body .row.nav .btn:not(.btn-toy)").first();
    await nav.click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${OUT}/${name}-q1.png` });
    const opts = page.locator(".lesson-body .choice");
    await opts.nth(0).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${name}-q1-wrong.png` });
    await opts.nth(1).click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${name}-q1-right.png` });
  });
}
