import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

// Issue #502: the currencies lesson. The slider changes how many shops take the note, the gold swap
// button changes the vault, and the widget question never locks after a wrong answer. Set
// EVIDENCE_DIR to save screenshots of every step.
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

async function shot(page: Page, tag: string, name: string) {
  const dir = process.env.EVIDENCE_DIR;
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`) });
}

async function setShops(page: Page, value: number) {
  await page.locator("input[type=range]").evaluate((el: HTMLInputElement, v) => {
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    set.call(el, String(v));
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
}

async function walk(page: Page, lang: Lang, tag: string) {
  await fakeFamily(page, { kids: [{ lang, badges: ["currencies"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(page);
  const next = page.getByRole("button", { name: NEXT[lang], exact: true });
  const ready = page.getByRole("button", { name: READY[lang] });
  const status = page.locator(".cur-status");
  let k = 0;
  for (let i = 0; i < 60 && (await status.count()) === 0; i += 1) {
    await shot(page, tag, `story-${String(k).padStart(2, "0")}`);
    k += 1;
    await next.click();
  }

  // Toy: gold swap on and one shop takes the note. The swap does not change what Finn buys.
  const svg = page.locator("svg.diagram").first();
  const toggle = page.locator(".cur-controls .btn");
  await expect(status).toBeVisible();
  await shot(page, tag, "toy-start");
  if (lang === "en") {
    await expect(status).toHaveText("Gold swap: on. Shops that take the note: 1. Finn buys: 1.");
    await toggle.click();
    await expect(status).toHaveText("Gold swap: off. Shops that take the note: 1. Finn buys: 1.");
    await setShops(page, 3);
    await expect(status).toHaveText("Gold swap: off. Shops that take the note: 3. Finn buys: 3.");
    await expect(svg).toHaveAttribute("aria-label", /no\..*3 of 3/);
    await setShops(page, 0);
    await expect(status).toHaveText("Gold swap: off. Shops that take the note: 0. Finn buys: 0.");
  } else {
    await toggle.click();
  }
  await setShops(page, 3);
  await shot(page, tag, "toy-after");

  await ready.click();
  const choices = page.locator(".choices .choice");
  await shot(page, tag, "question-1");
  await choices.nth(0).click();
  await shot(page, tag, "question-1-wrong");
  await choices.nth(2).click();
  await next.click();

  // Widget: a wrong answer keeps the controls and Check open.
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await shot(page, tag, "question-2");
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await shot(page, tag, "question-2-wrong");
  await page.locator(".cur-controls .btn").click();
  await setShops(page, 3);
  await check.click();
  await expect(next).toBeVisible();
  await shot(page, tag, "question-2-right");
  await next.click();

  await shot(page, tag, "question-3");
  await choices.nth(0).click();
  await shot(page, tag, "question-3-wrong");
  await choices.nth(1).click();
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

test("currencies lesson, English, tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "en", "en-tablet");
});

test("currencies lesson, English, phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walk(page, "en", "en-phone");
});

test("currencies lesson, German", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "de", "de-tablet");
});

test("currencies lesson, Polish", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walk(page, "pl", "pl-tablet");
});
