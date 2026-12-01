import { describe, expect, it } from "vitest";
import { blockTilts, calcAllianceCascade, TOY_BLOCKS } from "./ww1.toy";
import { lesson } from "./ww1";

describe("ww1 crisis chain", () => {
  it("leans no block while calm", () => {
    expect(blockTilts(calcAllianceCascade(false, false).fallenDominoes)).toEqual(
      Array(TOY_BLOCKS).fill(0),
    );
  });

  it("leans every block when a crisis starts without a talk table", () => {
    const tilts = blockTilts(calcAllianceCascade(false, true).fallenDominoes);
    expect(tilts).toHaveLength(TOY_BLOCKS);
    expect(tilts.every((t) => t > 0)).toBe(true);
  });

  it("leans no block when the talk table is open", () => {
    expect(blockTilts(calcAllianceCascade(true, true).fallenDominoes).every((t) => t === 0)).toBe(
      true,
    );
  });
});

describe("ww1 lesson", () => {
  it("has a takeaway in three languages", () => {
    expect(lesson.takeaway?.en).toBeTruthy();
    expect(lesson.takeaway?.de).toBeTruthy();
    expect(lesson.takeaway?.pl).toBeTruthy();
  });

  it("varies the position of the correct choice", () => {
    const positions = lesson.questions.flatMap((q) =>
      q.kind === "choice" ? [q.options.findIndex((o) => o.correct)] : [],
    );
    expect(new Set(positions).size).toBeGreaterThan(1);
  });
});
