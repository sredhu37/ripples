import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #489: the Rebuilding Europe bridge toy. Countries that keep coal and steel apart connect
// nothing. Sharing lets three bridge parts fit and the train cross. The widget question can be
// retried after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("rebuilding toy: sharing builds the bridge, widget can be retried", async ({ page }) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["rebuilding"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".rebuilding-wrap");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const status = page.locator(".rebuilding-message");
  const addPart = page.getByRole("button", { name: "Add a bridge part", exact: true });
  await expect(status).toContainText("cannot finish the bridge");
  await addPart.click();
  await expect(status).toContainText("cannot finish the bridge");

  await page.getByRole("button", { name: "Share coal and steel", exact: true }).click();
  await expect(status).toContainText("first bridge part");
  await addPart.click();
  await expect(status).toContainText("1 of 3");
  await addPart.click();
  await addPart.click();
  await expect(status).toContainText("The bridge is finished");
  await expect(addPart).toBeDisabled();

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();
  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Share coal and steel", exact: true }).click();
  for (let i = 0; i < 3; i += 1) await addPart.click();
  await check.click();
  await expect(next).toBeVisible();
});
