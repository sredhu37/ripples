import { expect, test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

// Issue #497: the Lamp Street toy. Electric lamps end the lamplighter job, each learned skill opens
// one new job, and the widget question never locks after a wrong answer.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

test("jobs toy: electric lamps end one job, skills open three, widget can be retried", async ({
  page,
}) => {
  await fakeFamily(page, { kids: [{ lang: "en", badges: ["jobs"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: "Next", exact: true });
  const toy = page.locator(".jobs-toy");
  for (let i = 0; i < 40 && (await toy.count()) === 0; i += 1) await next.click();

  const state = (job: string) => toy.locator(`.jobs-card[data-job="${job}"]`);
  await expect(state("lamplighter")).toHaveAttribute("data-state", "open");
  await expect(state("app")).toHaveAttribute("data-state", "notyet");

  await toy.getByRole("button", { name: "Switch on electric lamps" }).click();
  await expect(state("lamplighter")).toHaveAttribute("data-state", "gone");
  await expect(state("electrician")).toHaveAttribute("data-state", "locked");

  const slider = toy.locator("input[type=range]");
  await slider.fill("2");
  await expect(state("electrician")).toHaveAttribute("data-state", "open");
  await expect(state("turbine")).toHaveAttribute("data-state", "open");
  await expect(state("app")).toHaveAttribute("data-state", "locked");
  await slider.fill("3");
  await expect(state("app")).toHaveAttribute("data-state", "open");
  await expect(toy.locator(".action-prompt-text")).toContainText("Three new jobs are open");

  await page.getByRole("button", { name: "I'm ready for questions" }).click();
  await page.locator(".choices .choice").nth(1).click();
  await next.click();
  await page.locator(".choices .choice").nth(2).click();
  await next.click();

  const check = page.getByRole("button", { name: "Check", exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await page.getByRole("button", { name: "Switch on electric lamps" }).click();
  await page.locator("input[type=range]").fill("3");
  await check.click();
  await expect(next).toBeVisible();
});
