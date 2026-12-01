import { describe, expect, it } from "vitest";
import { cellarWater, isSolved, pipeFixed } from "./dictatorship.toy";

describe("dictatorship toy", () => {
  it("floods the cellars more each day when nobody speaks up", () => {
    expect(cellarWater(1, false)).toBeLessThan(cellarWater(4, false));
    expect(cellarWater(7, false)).toBe(100);
  });
  it("keeps the cellars almost dry when Sam speaks up", () => {
    expect(cellarWater(0, true)).toBe(0);
    expect(cellarWater(6, true)).toBeLessThanOrEqual(20);
  });
  it("mends the pipe only after Sam speaks up", () => {
    expect(pipeFixed(5, false)).toBe(false);
    expect(pipeFixed(0, true)).toBe(false);
    expect(pipeFixed(2, true)).toBe(true);
  });
  it("is solved only at six days with a dry cellar", () => {
    expect(isSolved(6, true)).toBe(true);
    expect(isSolved(6, false)).toBe(false);
    expect(isSolved(3, true)).toBe(false);
  });
});
