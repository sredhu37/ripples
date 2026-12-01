import fs from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail, type Lang } from "./evidence";

test.use({ launchOptions: { slowMo: 0 }, video: "off" });

const NEXT: Record<Lang, string> = { en: "Next", de: "Weiter", pl: "Dalej" };
const READY: Record<Lang, string> = {
  en: "I'm ready for questions",
  de: "Ich bin bereit für Fragen",
  pl: "Mogę odpowiadać na pytania",
};
const CHECK: Record<Lang, string> = { en: "Check", de: "Prüfen", pl: "Sprawdź" };
const BADGE: Record<Lang, string> = {
  en: "Get my badge",
  de: "Abzeichen holen",
  pl: "Odbierz odznakę",
};

async function capture(page: Page, tag: string, name: string) {
  const dir = process.env.EVIDENCE_DIR;
  if (!dir) return;
  fs.mkdirSync(dir, { recursive: true });
  await page.screenshot({ path: path.join(dir, `${tag}-${name}.png`), fullPage: false });
}

async function openAiLesson(page: Page, lang: Lang) {
  await fakeFamily(page, { kids: [{ lang, badges: ["ai"], muted: true }] });
  await openTrail(page);
  await openLessonFromMap(
    page,
    { en: "Artificial Intelligence", de: "Künstliche Intelligenz", pl: "Sztuczna inteligencja" }[
      lang
    ],
  );
}

async function walkAiLesson(page: Page, lang: Lang, tag: string) {
  await openAiLesson(page, lang);

  const next = page.getByRole("button", { name: NEXT[lang], exact: true });
  const toy = page.locator(".ai-toy").first();
  await capture(page, tag, "story-start");
  await next.click();
  await next.click();
  await capture(page, tag, "story-reveal");
  for (let i = 0; i < 48 && (await toy.count()) === 0; i += 1) await next.click();

  const ready = page.getByRole("button", { name: READY[lang], exact: true });
  await expect(toy).toBeVisible();
  await expect(ready).toBeDisabled();
  await capture(page, tag, "toy");
  await toy
    .getByRole("button", { name: /^(2|5|10) / })
    .last()
    .click();
  await expect(toy.locator("[role=meter]")).toHaveAttribute("aria-valuenow", "98");
  await expect(ready).toBeEnabled();

  await ready.click();
  await capture(page, tag, "question");
  const choices = page.locator(".choices .choice");
  await choices.nth(0).click();
  await next.click();
  await choices.nth(1).click();
  await next.click();

  const widget = page.locator(".ai-toy").first();
  const check = page.getByRole("button", { name: CHECK[lang], exact: true });
  await check.click();
  await expect(page.locator(".try-again")).toBeVisible();
  await capture(page, tag, "widget-hint");
  await widget.getByRole("button", { name: /right|richtige|dobre/i }).click();
  await widget
    .getByRole("button", { name: /^(2|5|10) / })
    .last()
    .click();
  await check.click();
  await expect(next).toBeVisible();

  const badge = page.getByRole("button", { name: BADGE[lang], exact: true });
  for (let i = 0; i < 8 && (await badge.count()) === 0; i += 1) await next.click();
  await expect(badge).toBeVisible();
  await badge.click();
  await expect(page.locator(".celebration-takeaway")).toBeVisible();
  await capture(page, tag, "lesson-complete");
}

test("ai toy: clean examples unlock questions and the widget can retry", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walkAiLesson(page, "en", "en-tablet");
});

test("ai lesson fits English on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await walkAiLesson(page, "en", "en-phone");
  const widths = await page.evaluate(() => [
    document.documentElement.scrollWidth,
    window.innerWidth,
  ]);
  expect(widths[0]).toBe(widths[1]);
});

test("ai lesson fits German on a tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walkAiLesson(page, "de", "de-tablet");
});

test("ai lesson fits Polish on a tablet", async ({ page }) => {
  await page.setViewportSize({ width: 1194, height: 834 });
  await walkAiLesson(page, "pl", "pl-tablet");
});
