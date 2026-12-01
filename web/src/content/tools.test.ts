import { describe, expect, it } from "vitest";
import { calcMill } from "./tools.toy";

describe("tools mill power", () => {
  it("turns slowly on muscle power, in any season", () => {
    expect(calcMill("muscle", false, false, false)).toEqual({
      level: 1,
      steady: false,
      frozen: false,
    });
    expect(calcMill("muscle", true, false, false).level).toBe(1);
  });

  it("turns a waterwheel in summer and stops it when the river freezes", () => {
    expect(calcMill("waterwheel", false, false, false)).toEqual({
      level: 2,
      steady: false,
      frozen: false,
    });
    expect(calcMill("waterwheel", true, false, false)).toEqual({
      level: 0,
      steady: false,
      frozen: true,
    });
  });

  it("needs both coal and water for steam", () => {
    expect(calcMill("steam", false, false, false).level).toBe(0);
    expect(calcMill("steam", false, true, false).level).toBe(0);
    expect(calcMill("steam", false, false, true).level).toBe(0);
  });

  it("runs steam at full power and steady in summer and winter", () => {
    expect(calcMill("steam", false, true, true)).toEqual({ level: 3, steady: true, frozen: false });
    expect(calcMill("steam", true, true, true)).toEqual({ level: 3, steady: true, frozen: false });
  });
});
