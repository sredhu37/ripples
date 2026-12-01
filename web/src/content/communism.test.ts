import { describe, expect, it } from "vitest";
import { coatStatus, isPlanRight } from "./communism.toy";

describe("communism toy", () => {
  it("reports short, extra and match", () => {
    expect(coatStatus(4, 6)).toEqual({ state: "short", diff: 2 });
    expect(coatStatus(4, 2)).toEqual({ state: "extra", diff: 2 });
    expect(coatStatus(2, 2)).toEqual({ state: "match", diff: 0 });
  });
  it("accepts the plan only after asking and with six and two coats", () => {
    expect(isPlanRight(6, true)).toBe(true);
    expect(isPlanRight(6, false)).toBe(false);
    expect(isPlanRight(4, true)).toBe(false);
  });
});
