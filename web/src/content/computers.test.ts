import { describe, expect, it } from "vitest";
import {
  calcBinaryLogic,
  nextOrder,
  SWITCH_VALUES,
  TOY_ORDERS,
  WIDGET_ORDER,
} from "./computers.toy";

describe("computers switches", () => {
  it("adds only the switches that are on", () => {
    expect(calcBinaryLogic(false, true, false, true).decimal).toBe(5);
    expect(calcBinaryLogic(true, false, true, false).decimal).toBe(10);
    expect(calcBinaryLogic(true, true, true, true).decimal).toBe(15);
    expect(calcBinaryLogic(false, false, false, false).decimal).toBe(0);
  });

  it("matches the order only when the sum is exact", () => {
    expect(calcBinaryLogic(false, true, false, true, 5).isMatch).toBe(true);
    expect(calcBinaryLogic(false, true, true, true, 5).isMatch).toBe(false);
    expect(calcBinaryLogic(true, false, true, false, WIDGET_ORDER).isMatch).toBe(true);
  });

  it("writes the switches as a binary string", () => {
    expect(calcBinaryLogic(true, false, true, false).binary).toBe("1010");
  });

  it("uses the values 8, 4, 2 and 1", () => {
    expect([...SWITCH_VALUES]).toEqual([8, 4, 2, 1]);
  });

  it("only asks for orders that four switches can make", () => {
    for (const order of [...TOY_ORDERS, WIDGET_ORDER]) {
      expect(order).toBeGreaterThan(0);
      expect(order).toBeLessThanOrEqual(15);
    }
  });

  it("cycles the toy orders and starts again after the last", () => {
    expect(nextOrder(5)).toBe(9);
    expect(nextOrder(TOY_ORDERS[TOY_ORDERS.length - 1])).toBe(TOY_ORDERS[0]);
    expect(nextOrder(99)).toBe(TOY_ORDERS[0]);
  });
});
