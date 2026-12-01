import { test } from "@playwright/test";
import { fakeFamily, openLessonFromMap, openTrail } from "./evidence";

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
];
const SIZES = { tablet: { width: 1194, height: 834 }, phone: { width: 390, height: 844 } } as const;
const TITLE = {
  en: "Small and big prices",
  de: "Kleine und große Preise",
  pl: "Małe i duże ceny",
} as const;
const NEXT = { en: "Next", de: "Weiter", pl: "Dalej" } as const;

for (const [size, vp] of Object.entries(SIZES)) {
  for (const lang of ["en", "de", "pl"] as const) {
    if (size === "phone" && lang !== "en") continue;
    test(`shots ${size} ${lang}`, async ({ page }) => {
      await page.setViewportSize(vp);
      await fakeFamily(page, { kids: [{ lang, badges: BEFORE, muted: true }] });
      await openTrail(page);
      await openLessonFromMap(page, TITLE[lang]);
      const dir = "../../.evidence/ticketsize";
      const next = page.getByRole("button", { name: NEXT[lang], exact: true });
      let n = 0;
      const shot = async (name: string) => {
        await page.waitForTimeout(700);
        await page.screenshot({ path: `${dir}/${size}-${lang}-${name}.png` });
      };
      await shot("beat00");
      for (let i = 1; i <= 21; i += 1) {
        await next.click();
        n = i;
        if (i % 3 === 2) await shot(`beat${String(i).padStart(2, "0")}`);
      }
      console.log("clicks", n);
      await shot("toy");
      const higher = page.locator(".ticketsize-steppers .btn").nth(1);
      const lower = page.locator(".ticketsize-steppers .btn").nth(0);
      for (let k = 0; k < 8; k += 1) if (await higher.isEnabled()) await higher.click();
      await shot("toy-high");
      for (let k = 0; k < 8; k += 1) if (await lower.isEnabled()) await lower.click();
      await shot("toy-low");
      const ready = page.locator(".nav .btn").last();
      await ready.click();
      await page.locator(".choices .choice").first().click();
      await shot("q1-wrong");
      await page.locator(".choices .choice").nth(1).click();
      await shot("q1-right");
      await next.click();
      await page.locator(".choices .choice").nth(1).click();
      await shot("q2-wrong");
      await page.locator(".choices .choice").nth(0).click();
      await next.click();
      await shot("widget");
      const check = page.locator(".ticketsize-wrap .nav .btn");
      await check.click();
      await shot("widget-wrong");
      await page.locator("input[type=range]").evaluate((el: HTMLInputElement) => {
        const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
        set.call(el, "6");
        el.dispatchEvent(new Event("input", { bubbles: true }));
      });
      await shot("widget-six");
      await check.click();
      for (let k = 1; k <= 4; k += 1) {
        if ((await next.count()) === 0) break;
        await next.click();
        await shot(`after${k}`);
      }
      await page.waitForTimeout(2000);
      await shot("after-final");
    });
  }
}
