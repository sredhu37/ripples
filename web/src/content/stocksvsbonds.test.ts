import { describe, expect, it } from "vitest";
import { BEA_PROMISE, MAX_COINS, splitVoyage } from "./stocksvsbonds.toy";

describe("stocksvsbonds payout", () => {
  it("pays Bea first, up to her promise, and Finn the rest", () => {
    expect(splitVoyage(30)).toEqual({ bea: 12, finn: 18 });
    expect(splitVoyage(BEA_PROMISE)).toEqual({ bea: 12, finn: 0 });
    expect(splitVoyage(8)).toEqual({ bea: 8, finn: 0 });
  });

  it("never pays out more than the boat brought home", () => {
    for (let n = 0; n <= MAX_COINS; n++) {
      const { bea, finn } = splitVoyage(n);
      expect(bea + finn).toBe(n);
      expect(bea).toBeLessThanOrEqual(BEA_PROMISE);
      expect(finn).toBeGreaterThanOrEqual(0);
    }
  });
});
