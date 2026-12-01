import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #478: the Castle Island toy. A careless ruler cracks the roads only when one ruler decides;
// the widget question never locks after a wrong Check.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("monarchy toy: council keeps roads smooth, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["monarchy"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const roads = page.locator(".monarchy-pill").nth(2);
  for (let i = 0; i < 40 && (await roads.count()) === 0; i += 1) await next.click();

  await expect(roads).toHaveText("Roads: smooth");
  await page.getByRole("button", { name: "Next ruler" }).click();
  await expect(roads).toHaveText("Roads: cracked");
  await page.getByRole("button", { name: "Council decides" }).click();
  await expect(roads).toHaveText("Roads: smooth");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Council decides" }).click();
  await check.click();
  await expect(next).toBeVisible();
});
