import { describe, expect, it } from "vitest";
import { lesson } from "./centralbanks";
import { WHO, allAnswered, allRight, priceAfter, START_PRICE } from "./centralbanks.toy";

describe("centralbanks toy", () => {
  it("keeps the bread price when the child never prints", () => {
    expect(priceAfter(0)).toBe(START_PRICE);
  });

  it("raises the bread price for every printed batch", () => {
    expect(priceAfter(2)).toBeGreaterThan(priceAfter(1));
  });

  it("is right only when sound banks get coins and the drawing gets none", () => {
    expect(allRight({ bea: "lend", sam: "lend", pim: "refuse" })).toBe(true);
    expect(allRight({ bea: "lend", sam: "lend", pim: "lend" })).toBe(false);
    expect(allRight({ bea: "refuse", sam: "lend", pim: "refuse" })).toBe(false);
    expect(allRight({ bea: "lend", sam: "lend" })).toBe(false);
  });

  it("counts a round as answered only when every bank has a choice", () => {
    expect(allAnswered({ bea: "lend", sam: "refuse" })).toBe(false);
    expect(allAnswered({ bea: "lend", sam: "refuse", pim: "refuse" })).toBe(true);
    expect(WHO).toHaveLength(3);
  });
});

describe("centralbanks lesson", () => {
  it("has a takeaway in all three languages, from its own story", () => {
    const t = lesson.takeaway;
    expect(t).toBeDefined();
    for (const lang of ["en", "de", "pl"] as const) expect(t?.[lang].length).toBeGreaterThan(20);
  });

  it("has 7 animated story beats and 3 questions with a widget", () => {
    expect(lesson.story).toHaveLength(7);
    expect(lesson.story.every((b) => b.Diagram && (b.lines?.length ?? 0) >= 3)).toBe(true);
    expect(lesson.questions).toHaveLength(3);
    expect(lesson.questions.some((q) => q.kind === "widget")).toBe(true);
  });
});
