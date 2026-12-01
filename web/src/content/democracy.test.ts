import { describe, expect, it } from "vitest";
import { calcShare } from "./democracy.toy";

describe("democracy coin sharing", () => {
  it("starts with a full chest and nobody happy", () => {
    const r = calcShare([0, 0, 0]);
    expect(r.left).toBe(10);
    expect(r.happy).toEqual([false, false, false]);
    expect(r.done).toBe(false);
  });

  it("is done when the chest is empty and everyone has at least two", () => {
    expect(calcShare([4, 3, 3]).done).toBe(true);
    expect(calcShare([2, 2, 6]).done).toBe(true);
  });

  it("is not done while someone has fewer than two", () => {
    expect(calcShare([1, 4, 5]).done).toBe(false);
    expect(calcShare([0, 5, 5]).happy).toEqual([false, true, true]);
  });

  it("is not done while coins are left in the chest", () => {
    expect(calcShare([2, 2, 2]).done).toBe(false);
  });
});
