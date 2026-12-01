import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #491: the tools lesson. The mill turns at a speed that depends on the power source and
// the season, and the widget question never locks after a wrong answer. Set EVIDENCE_DIR to save
// screenshots of every step.
test.use({ launchOptions: { slowMo: 0 }, video: "off" });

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
const WORDS: Record<Lang, Record<string, string>> = {
  en: {
    steam: "Steam engine",
    winter: "Winter",
    coal: "Coal",
    water: "Water",
    wheel: "Waterwheel",
  },
  de: {
    steam: "Dampfmaschine",
    winter: "Winter",
    coal: "Kohle",
    water: "Wasser",
    wheel: "Wasserrad",
  },
  pl: {
    steam: "Maszyna parowa",
    winter: "Zima",
    coal: "Węgiel",
    water: "Woda",
    wheel: "Koło wodne",
  },
};

async function shot(page: Page, tag: string, name: string) {
  const dir = process.env.EVIDENCE_DIR;
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`) });
}

async function walk(page: Page, lang: Lang, tag: string) {
  const w = WORDS[lang];
  await fakeFamily(page, { kids: [{ lang, badges: ["tools"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: NEXT[lang], exact: true });
  const toy = page.locator(".tools-toy");
  let k = 0;
  for (let i = 0; i < 60 && (await toy.count()) === 0; i += 1) {
    await shot(page, tag, `story-${String(k).padStart(2, "0")}`);
    k += 1;
    await next.click();
  }

  // Toy: muscles are slow, a waterwheel stops in winter, steam needs coal and water.
  const meter = page.getByRole("meter");
  await expect(meter).toHaveAttribute("aria-valuenow", "1");
  await shot(page, tag, "toy-start");
  await page.getByRole("button", { name: w.wheel, exact: true }).click();
  await expect(meter).toHaveAttribute("aria-valuenow", "2");
  await page.getByRole("button", { name: w.winter, exact: true }).click();
  await expect(meter).toHaveAttribute("aria-valuenow", "0");
  await shot(page, tag, "toy-frozen");
  await page.getByRole("button", { name: w.steam, exact: true }).click();
  await expect(meter).toHaveAttribute("aria-valuenow", "0");
  await page.getByRole("button", { name: w.coal, exact: true }).click();
  await expect(meter).toHaveAttribute("aria-valuenow", "0");
  await shot(page, tag, "toy-coal-only");
  await page.getByRole("button", { name: w.water, exact: true }).click();
  await expect(meter).toHaveAttribute("aria-valuenow", "3");
  await shot(page, tag, "toy-steam-winter");

  await page.getByRole("button", { name: READY[lang] }).click();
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

  // Widget: a wrong answer keeps every control open.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await shot(page, tag, "question-3");
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await expect(page.getByRole("button", { name: w.steam, exact: true })).toBeEnabled();
  await shot(page, tag, "question-3-wrong");
  await page.getByRole("button", { name: w.winter, exact: true }).click();
  await page.getByRole("button", { name: w.steam, exact: true }).click();
  await page.getByRole("button", { name: w.coal, exact: true }).click();
  await page.getByRole("button", { name: w.water, exact: true }).click();
  await shot(page, tag, "question-3-ready");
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

test("tools lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("tools lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("tools lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("tools lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
