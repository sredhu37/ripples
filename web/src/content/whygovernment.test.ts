import { describe, expect, it } from "vitest";
import { BALANCED, RULES_MAX, RULES_MIN, isBalanced, town } from "./whygovernment.logic";

describe("whygovernment toy", () => {
  it("is balanced at exactly one setting", () => {
    const ok = Array.from({ length: RULES_MAX - RULES_MIN + 1 }, (_, i) => i).filter(isBalanced);
    expect(ok).toEqual([BALANCED]);
  });

  it("crashes and a muddy well with no rules", () => {
    expect(town(0)).toMatchObject({
      crash: true,
      muddy: true,
      jam: false,
      signs: 0,
    });
  });

  it("a jam of carts with rules for everything", () => {
    expect(town(RULES_MAX)).toMatchObject({
      crash: false,
      jam: true,
      muddy: false,
    });
    expect(town(RULES_MAX).signs).toBeGreaterThan(town(BALANCED).signs);
  });

  it("the mason works only in the balanced town", () => {
    expect(town(BALANCED).mending).toBe(true);
    expect(town(1).mending).toBe(false);
    expect(town(3).mending).toBe(false);
  });
});
