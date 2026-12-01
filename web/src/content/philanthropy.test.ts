import { describe, expect, it } from "vitest";
import { lesson } from "./philanthropy";
import { calcEndowmentDistribution } from "./philanthropy.toy";

describe("philanthropy toy", () => {
  it("accepts a split that uses exactly the forty coins of interest", () => {
    const res = calcEndowmentDistribution(20, 20, 0);
    expect(res.totalAllocated).toBe(40);
    expect(res.isSustainable).toBe(true);
  });

  it("flags a split that spends more than the interest", () => {
    const res = calcEndowmentDistribution(20, 20, 10);
    expect(res.totalAllocated).toBe(50);
    expect(res.isSustainable).toBe(false);
  });
});

describe("philanthropy lesson", () => {
  it("has a takeaway in all three languages", () => {
    expect(lesson.takeaway?.en).toBeTruthy();
    expect(lesson.takeaway?.de).toBeTruthy();
    expect(lesson.takeaway?.pl).toBeTruthy();
  });

  it("varies which choice is correct", () => {
    const positions = lesson.questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(new Set(positions).size).toBe(positions.length);
  });
});
