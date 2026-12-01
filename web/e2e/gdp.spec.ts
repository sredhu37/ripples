import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { CURRICULUM_ORDER } from "../src/lessons";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #505: the GDP lesson. Selling moves the bar, bread given away leaves it still, the toy
// asks for each step in turn, and a wrong widget answer never locks anything. Set EVIDENCE_DIR to
// save screenshots of every step.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

const BEFORE = CURRICULUM_ORDER.slice(0, CURRICULUM_ORDER.indexOf("gdp"));

const TITLE: Record<Lang, string> = { en: "GDP", de: "Bruttoinlandsprodukt", pl: "PKB" };
const NEXT: Record<Lang, string> = { en: "Next", de: "Weiter", pl: "Dalej" };
const READY: Record<Lang, string> = {
  en: "I'm ready for questions",
  de: "Ich bin bereit für Fragen",
  pl: "Mogę odpowiadać na pytania",
};
const BADGE: Record<Lang, string> = {
  en: "Get my badge",
  de: "Abzeichen holen",
  pl: "Odbierz odznakę",
};
const CHECK: Record<Lang, string> = { en: "Check", de: "Prüfen", pl: "Sprawdź" };
const GIVE: Record<Lang, string> = {
  en: "Give the bread away",
  de: "Brot verschenken",
  pl: "Rozdaj chleb",
};

async function shot(page: Page, tag: string, name: string) {
  const dir = process.env.EVIDENCE_DIR;
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`) });
}

async function walk(page: Page, lang: Lang, tag: string) {
  await fakeFamily(page, { kids: [{ lang, badges: BEFORE, muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page, TITLE[lang]);
  const next = page.getByRole("button", { name: NEXT[lang], exact: true });
  const toyStage = page.locator(".gdp");

  // Story: every tap shows the next line and the next part of the picture.
  let taps = 0;
  for (; taps < 60 && (await toyStage.count()) === 0; taps += 1) {
    await shot(page, tag, `story-${String(taps).padStart(2, "0")}`);
    await next.click();
  }
  expect(taps).toBeGreaterThan(10);

  // Toy: 2 fish and 2 loaves, all sold, 8 coins.
  const total = page.locator(".gdp-total");
  const status = page.locator(".gdp-status");
  const bar = page.locator("svg.diagram").first();
  const sliders = page.locator('.gdp-controls input[type="range"]');
  const give = page.locator(".gdp-controls .btn-toy");
  await expect(give).toHaveText(GIVE[lang]);
  const nav = page.locator(".lesson-body .row.nav .btn");
  await expect(total).toContainText("8");
  await expect(nav).toBeDisabled();
  await shot(page, tag, "toy-start");

  await sliders.nth(0).fill("5");
  await expect(total).toContainText("14");
  await expect(bar).toHaveAttribute("aria-label", /14/);
  await expect(nav).toBeDisabled();
  await shot(page, tag, "toy-fish");

  await give.click();
  await expect(total).toContainText("10");
  await expect(give).toHaveAttribute("aria-pressed", "true");
  await shot(page, tag, "toy-given");

  // More bread given away: the bar stays where it was, and the toy is done.
  await sliders.nth(1).fill("9");
  await expect(total).toContainText("10");
  await expect(status).toBeVisible();
  await expect(nav).toBeEnabled();
  await shot(page, tag, "toy-done");

  await page.getByRole("button", { name: READY[lang] }).click();
  const choices = page.locator(".choices .choice");
  await shot(page, tag, "question-1");
  await choices.nth(0).click();
  await shot(page, tag, "question-1-wrong");
  await expect(choices.nth(1)).toBeEnabled();
  await expect(choices.nth(2)).toBeEnabled();
  await choices.nth(2).click();
  await next.click();
  await shot(page, tag, "question-2");
  await choices.nth(0).click();
  await next.click();

  // Widget: a wrong check keeps everything open. 4 fish with the bread given away make 8.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await expect(page.locator(".gdp-total")).toContainText("8");
  await shot(page, tag, "question-3");
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await shot(page, tag, "question-3-wrong");
  await expect(sliders.nth(0)).toBeEnabled();
  await sliders.nth(0).fill("4");
  await give.click();
  await expect(page.locator(".gdp-total")).toContainText("8");
  await check.click();
  await expect(next).toBeVisible();
  await shot(page, tag, "question-3-right");
  await next.click();
  await shot(page, tag, "after-questions");
  for (let i = 0; i < 4; i += 1) {
    if ((await next.count()) === 0) break;
    await next.click();
    await shot(page, tag, `end-${i}`);
  }
  await page.getByRole("button", { name: BADGE[lang] }).click();
  await shot(page, tag, "lesson-complete");
  await expect(page.locator(".celebration-takeaway")).toBeVisible();
}

test("gdp lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("gdp lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("gdp lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("gdp lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
