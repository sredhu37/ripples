import { describe, expect, it } from "vitest";
import { coinsText } from "./ticketsize.diagrams";
import {
  calcRequiredVolume,
  calcTicketRevenue,
  TOY_GOAL,
  TOY_PRICES,
  widgetIsCorrect,
} from "./ticketsize.toy";

describe("ticketsize calculations", () => {
  it("calculates total revenue from price and volume", () => {
    expect(calcTicketRevenue(1, 30)).toBe(30);
    expect(calcTicketRevenue(30, 1)).toBe(30);
    expect(calcTicketRevenue(6, 4)).toBe(24);
  });

  it("calculates required customer volume for a target revenue", () => {
    expect(calcRequiredVolume(24, 1)).toBe(24);
    expect(calcRequiredVolume(24, 6)).toBe(4);
    expect(calcRequiredVolume(24, 12)).toBe(2);
  });

  it("offers only toy prices that reach the goal exactly", () => {
    for (const price of TOY_PRICES) {
      expect(calcTicketRevenue(price, calcRequiredVolume(TOY_GOAL, price))).toBe(TOY_GOAL);
    }
  });

  it("accepts only 6 coins for 3 pairs and 18 coins", () => {
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(widgetIsCorrect)).toEqual([6]);
  });
});

describe("coinsText", () => {
  it("uses the right word form in each language", () => {
    expect(coinsText(1, "en")).toBe("1 coin");
    expect(coinsText(24, "en")).toBe("24 coins");
    expect(coinsText(1, "de")).toBe("1 Münze");
    expect(coinsText(30, "de")).toBe("30 Münzen");
    expect(coinsText(1, "pl")).toBe("1 moneta");
    expect(coinsText(3, "pl")).toBe("3 monety");
    expect(coinsText(24, "pl")).toBe("24 monety");
    expect(coinsText(12, "pl")).toBe("12 monet");
    expect(coinsText(30, "pl")).toBe("30 monet");
  });
});
