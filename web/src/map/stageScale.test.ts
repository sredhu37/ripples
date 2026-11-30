import { describe, expect, it } from "vitest";
import { modeForWidth, STAGE_LANDSCAPE, stageScale, stoneSize } from "./stageScale";

describe("map mode by viewport width", () => {
  it("follows the kit breakpoints", () => {
    expect(modeForWidth(360)).toBe("phone");
    expect(modeForWidth(599)).toBe("phone");
    expect(modeForWidth(600)).toBe("tablet");
    expect(modeForWidth(834)).toBe("tablet");
    expect(modeForWidth(1023)).toBe("tablet");
    expect(modeForWidth(1024)).toBe("landscape");
    expect(modeForWidth(1728)).toBe("landscape");
  });
});

describe("stage scale", () => {
  const stage = STAGE_LANDSCAPE;

  it("is 1 until the frame is measured", () => {
    expect(stageScale({ mode: "landscape", frameWidth: 0, availableHeight: 500, stage })).toBe(1);
  });

  it("fills the width on phone and tablet portrait, whatever the height", () => {
    const phone = { width: 390, height: 2240 };
    expect(stageScale({ mode: "phone", frameWidth: 360, availableHeight: 100, stage: phone })).toBe(
      360 / 390,
    );
    expect(
      stageScale({ mode: "tablet", frameWidth: 762, availableHeight: 100, stage }),
    ).toBeCloseTo(762 / 1194);
  });

  it("fits the whole landscape map into the width and the height", () => {
    const wide = stageScale({ mode: "landscape", frameWidth: 1000, availableHeight: 800, stage });
    expect(wide).toBeCloseTo(1000 / 1194);
    const short = stageScale({ mode: "landscape", frameWidth: 1000, availableHeight: 514, stage });
    expect(short).toBeCloseTo(514 / 834);
    expect(1194 * short).toBeLessThanOrEqual(1000);
    expect(834 * short).toBeLessThanOrEqual(514);
  });

  it("keeps a readable map in a very short window", () => {
    expect(stageScale({ mode: "landscape", frameWidth: 1000, availableHeight: 50, stage })).toBe(
      320 / 834,
    );
  });
});

describe("stone size", () => {
  it("is the kit size at scale 1 and never under 44 px on screen", () => {
    expect(stoneSize("landscape", 1)).toBe(64);
    expect(stoneSize("phone", 1)).toBe(56);
    expect(stoneSize("landscape", 0.5) * 0.5).toBeGreaterThanOrEqual(44);
    expect(stoneSize("landscape", 0.84) * 0.84).toBeGreaterThanOrEqual(44);
    expect(stoneSize("phone", 0.9) * 0.9).toBeGreaterThanOrEqual(44);
  });
});
