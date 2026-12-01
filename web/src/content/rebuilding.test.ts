import { describe, expect, it } from "vitest";
import { getLesson } from "./index";
import { calcRebuildingProgress } from "./rebuilding.toy";

describe("rebuilding", () => {
  it("never connects more than three bridge parts", () => {
    expect(calcRebuildingProgress(true, 7).partsConnected).toBe(3);
    expect(calcRebuildingProgress(true, -1).partsConnected).toBe(0);
  });

  it("connects nothing while the countries keep coal and steel apart", () => {
    expect(calcRebuildingProgress(false, 0)).toEqual({
      partsConnected: 0,
      bridgeReady: false,
      status: "apart",
    });
  });

  it("has a takeaway in all three languages", () => {
    const t = getLesson("rebuilding")?.takeaway;
    expect(t?.en && t.de && t.pl).toBeTruthy();
  });

  it("has three questions and one widget question", () => {
    const questions = getLesson("rebuilding")?.questions ?? [];
    expect(questions).toHaveLength(3);
    expect(questions.filter((q) => q.kind === "widget")).toHaveLength(1);
  });
});
