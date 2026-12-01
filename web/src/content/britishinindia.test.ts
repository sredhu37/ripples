import { describe, expect, it } from "vitest";
import { tradeScene } from "./britishinindia.logic";

describe("British in India trade toy", () => {
  it("shows one-sided rules hurting the weaver first", () => {
    expect(tradeScene("one-sided")).toMatchObject({
      weaverRule: "high",
      millRule: "none",
      weaverState: "quiet",
      millState: "busy",
    });
  });

  it("shows equal rules giving both workshops the same rule", () => {
    expect(tradeScene("equal")).toMatchObject({
      weaverRule: "none",
      millRule: "none",
      weaverState: "busy",
      millState: "busy",
    });
  });
});
