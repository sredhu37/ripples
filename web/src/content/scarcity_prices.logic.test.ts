import { describe, expect, it } from "vitest";
import { coinWord, isHighPay, marketMood, priceFor, promptStage } from "./scarcity_prices.logic";

describe("scarcity prices toy", () => {
  it("raises the price when more people want fewer things", () => {
    expect(priceFor(8, 1)).toBe(1);
    expect(priceFor(1, 4)).toBe(16);
    expect(isHighPay(1, 4)).toBe(true);
  });

  it("shows no price when nobody wants the thing", () => {
    expect(priceFor(1, 0)).toBe(0);
    expect(marketMood(1, 0)).toBe("nobody");
  });

  it("guides a child through both sliders", () => {
    expect(promptStage(false, false)).toBe(0);
    expect(promptStage(true, false)).toBe(1);
    expect(promptStage(true, true)).toBe(2);
  });

  it("uses the right coin word in each language", () => {
    expect(coinWord("en", 1)).toBe("coin");
    expect(coinWord("de", 2)).toBe("Münzen");
    expect(coinWord("pl", 2)).toBe("monety");
    expect(coinWord("pl", 5)).toBe("monet");
  });
});
