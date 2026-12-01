import { describe, expect, it } from "vitest";
import { lesson } from "./money";
import { BREAD_PRICE, isExactPrice } from "./money.toy";

describe("money lesson", () => {
  it("accepts exactly the price and nothing else", () => {
    expect(BREAD_PRICE).toBe(2);
    expect(isExactPrice(2)).toBe(true);
    expect([0, 1, 3, 4, 5].some(isExactPrice)).toBe(false);
  });

  it("has a takeaway in all three languages", () => {
    expect(lesson.takeaway?.en).toBeTruthy();
    expect(lesson.takeaway?.de).toBeTruthy();
    expect(lesson.takeaway?.pl).toBeTruthy();
  });

  it("has three questions with one widget and varied correct positions", () => {
    expect(lesson.questions).toHaveLength(3);
    expect(lesson.questions.some((q) => q.kind === "widget")).toBe(true);
    const spots = lesson.questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(new Set(spots).size).toBe(spots.length);
  });
});
