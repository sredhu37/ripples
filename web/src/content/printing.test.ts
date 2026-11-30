import { describe, expect, it } from "vitest";
import { loafPrice, priceUnchanged, START_LOAVES, START_PRICE } from "./printing.toy";

describe("printing toy rules", () => {
  it("raises the bread price when new coins chase unchanged bread", () => {
    expect(loafPrice(0, START_LOAVES)).toBe(START_PRICE);
    expect(loafPrice(20, START_LOAVES)).toBe(4);
  });

  it("keeps the price when the town adds matching bread", () => {
    expect(priceUnchanged(20, 20)).toBe(true);
    expect(priceUnchanged(10, 15)).toBe(true);
    expect(priceUnchanged(20, START_LOAVES)).toBe(false);
  });
});
