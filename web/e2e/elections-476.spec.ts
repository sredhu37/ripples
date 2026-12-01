import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #476: the elections lesson. The toy changes votes and the count follows at once, and the
// widget question never locks after a wrong answer. Set EVIDENCE_DIR to save screenshots of every step.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

const BEFORE = [
  "money",
  "work",
  "savings",
  "business",
  "equity",
  "loans",
  "banks",
  "interest",
  "taxes",
  "inflation",
  "printing",
  "rates",
  "profit",
  "sales",
  "ticketsize",
  "marketshare",
  "competition",
  "marketing",
  "hiring",
  "scale",
  "supplydemand",
  "commodities",
  "gold",
  "currencies",
  "fx",
  "stocks",
  "bonds",
  "stocksvsbonds",
  "derivatives",
  "philanthropy",
  "supply_demand",
  "scarcity_prices",
  "whygovernment",
];

const TITLE: Record<Lang, string> = {
  en: "How Leaders are Chosen",
  de: "Wie Anführer gewählt werden",
  pl: "Jak wybieramy przywódców",
};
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
  const ready = page.getByRole("button", { name: READY[lang] });
  const toy = page.locator(".elections-toy");
  let k = 0;
  for (let i = 0; i < 60 && (await toy.count()) === 0; i += 1) {
    await shot(page, tag, `story-${String(k).padStart(2, "0")}`);
    k += 1;
    await next.click();
  }

  // Toy: the story result is 3 to 2 for the pier. One changed vote turns it around.
  const pier = page.getByTestId("count-pier");
  const pavilion = page.getByTestId("count-pavilion");
  await expect(pier).toContainText("3");
  await expect(pavilion).toContainText("2");
  await shot(page, tag, "toy-start");
  await page.locator(".elections-voter").first().click();
  await expect(pier).toContainText("2");
  await expect(pavilion).toContainText("3");
  await shot(page, tag, "toy-after");
  await page.locator(".elections-voter").nth(1).click();
  await expect(pier).toContainText("3");

  await ready.click();
  const choices = page.locator(".choices .choice");
  await shot(page, tag, "question-1");
  await choices.nth(0).click();
  await shot(page, tag, "question-1-wrong");
  await choices.nth(1).click();
  await next.click();
  await shot(page, tag, "question-2");
  await choices.nth(0).click();
  await choices.nth(2).click();
  await next.click();

  // Widget: a wrong answer keeps every vote button open.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await shot(page, tag, "question-3");
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(page.locator(".elections-feedback")).toBeVisible();
  await expect(page.locator(".elections-voter").first()).toBeEnabled();
  await shot(page, tag, "question-3-wrong");
  await page.locator(".elections-voter").first().click();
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

test("elections lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("elections lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("elections lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("elections lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
