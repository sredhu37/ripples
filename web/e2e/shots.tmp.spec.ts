import { test } from "@playwright/test";
import fs from "node:fs";
import { LABEL, fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

const OUT = "../../.evidence/hiring";
fs.mkdirSync(OUT, { recursive: true });
for (const [sn, vp] of Object.entries({
  tablet: { width: 1194, height: 834 },
  phone: { width: 390, height: 844 },
})) {
  for (const lang of ["en", "pl"] as Lang[]) {
    if (sn === "phone" && lang !== "en") continue;
    test(`flow ${sn} ${lang}`, async ({ page }) => {
      await page.setViewportSize(vp);
      await fakeFamily(page, { kids: [{ lang, badges: ["hiring"], muted: true }] });
      await openTrail(page);
      await openLessonFromMap(page);
      const next = page.getByRole("button", { name: LABEL.next[lang], exact: true });
      const toy = page.locator(".lesson-body .stage-wrap").first();
      while ((await toy.count()) === 0) await next.click();
      const btns = page.locator(".hiring-buttons button");
      await btns.nth(1).click();
      await btns.nth(3).click();
      await btns.nth(2).click();
      await btns.nth(3).click();
      await page.locator(".lesson-body .row.nav .btn:not(.btn-toy)").first().click();
      const shot = async (n: string) => {
        await page.waitForTimeout(500);
        await page.screenshot({ path: `${OUT}/${sn}-${lang}-${n}.png` });
      };
      const choices = page.locator(".choices button, .choice");
      // Q1: wrong (option 1) then right (option 2)
      await choices.nth(0).click();
      await shot("q1-wrong");
      await choices.nth(1).click();
      await shot("q1-right");
      await next.click();
      await choices.nth(0).click();
      await choices.nth(1).click();
      await shot("q2-wrong");
      await choices.nth(2).click();
      await shot("q2-right");
      await next.click();
      await shot("q3-start");
      await page.locator(".lesson-body .row.nav .btn").first().click();
      await shot("q3-wrong");
      await page.locator('input[type="range"]').fill("1");
      await shot("q3-set");
      await page.locator(".lesson-body .row.nav .btn").first().click();
      await shot("q3-right");
      fs.writeFileSync(`${OUT}/${sn}-${lang}-buttons.txt`, await page.locator("body").innerText());
      await next.click();
      await shot("done-1");
      await next.click().catch(() => {});
      await shot("done-2");
      fs.writeFileSync(`${OUT}/${sn}-${lang}-buttons2.txt`, await page.locator("body").innerText());
    });
  }
}
