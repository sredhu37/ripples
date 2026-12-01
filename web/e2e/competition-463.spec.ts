import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #463: the competition lesson. The toy moves buyers between the bakeries, and the widget
// question never locks after a wrong answer. Set EVIDENCE_DIR to save screenshots of every step.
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
];

const TITLE: Record<Lang, string> = {
  en: "Friendly competition",
  de: "Wettbewerb",
  pl: "Uczciwa konkurencja",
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
  const toyButton = page.locator(".competition-controls .choice-btn").first();
  let k = 0;
  for (let i = 0; i < 40 && (await toyButton.count()) === 0; i += 1) {
    await shot(page, tag, `story-${String(k).padStart(2, "0")}`);
    k += 1;
    await next.click();
  }

  // Toy: the starting split is 3 for Bea and 7 for Luca. Honey bread moves buyers to Bea.
  const svg = page.locator("svg.diagram").first();
  await expect(svg).toHaveAttribute("aria-label", /3.*7/);
  await shot(page, tag, "toy-start");
  await toyButton.click();
  await expect(svg).toHaveAttribute("aria-label", /5.*5/);
  await page.locator(".competition-prices .choice-btn").first().click();
  await expect(svg).toHaveAttribute("aria-label", /6.*4/);
  await shot(page, tag, "toy-after");

  await ready.click();
  const choices = page.locator(".choices .choice");
  await shot(page, tag, "question-1");
  await choices.nth(0).click();
  await shot(page, tag, "question-1-wrong");
  await choices.nth(1).click();
  await next.click();
  await shot(page, tag, "question-2");
  await choices.nth(2).click();
  await next.click();

  // Widget: a wrong answer keeps both choices open.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await shot(page, tag, "question-3");
  await page.locator(".competition-controls .choice-btn").first().click();
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await shot(page, tag, "question-3-wrong");
  await page.locator(".competition-controls .choice-btn").nth(1).click();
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

test("competition lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("competition lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("competition lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("competition lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
