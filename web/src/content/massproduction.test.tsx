import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { lesson } from "./massproduction";
import {
  bikesPerDay,
  lineIsFull,
  MAX_STATIONS,
  pipCanBuy,
  priceOfBike,
  promptStage,
} from "./massproduction.logic";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("massproduction logic", () => {
  it("makes one bike by hand at the full price", () => {
    expect(bikesPerDay("hand", 3)).toBe(1);
    expect(priceOfBike(1)).toBe(500);
    expect(pipCanBuy(500)).toBe(false);
  });

  it("adds three bikes for each working station and caps at ten", () => {
    expect(bikesPerDay("line", 0)).toBe(1);
    expect(bikesPerDay("line", 1)).toBe(4);
    expect(bikesPerDay("line", 2)).toBe(7);
    expect(bikesPerDay("line", MAX_STATIONS)).toBe(10);
    expect(bikesPerDay("line", 9)).toBe(10);
  });

  it("shares one day of cost over the bikes", () => {
    expect(priceOfBike(4)).toBe(125);
    expect(priceOfBike(7)).toBe(71);
    expect(priceOfBike(10)).toBe(50);
  });

  it("lets Pip buy only when the full line runs", () => {
    expect(pipCanBuy(priceOfBike(bikesPerDay("line", 2)))).toBe(false);
    expect(pipCanBuy(priceOfBike(bikesPerDay("line", 3)))).toBe(true);
  });

  it("moves the prompt on from hand to line to full line", () => {
    expect(promptStage("hand", 0)).toBe(0);
    expect(promptStage("line", 1)).toBe(1);
    expect(promptStage("line", 3)).toBe(2);
    expect(lineIsFull("hand", 3)).toBe(false);
  });
});

describe("massproduction widget", () => {
  it("can be retried after a wrong check and answers true once the full line runs", async () => {
    const question = lesson.questions[2];
    if (question.kind !== "widget") throw new Error("Expected widget");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const answer = vi.fn();
    await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));
    const press = async (label: string) => {
      const button = Array.from(container.querySelectorAll("button")).find(
        (b) => b.textContent?.trim() === label,
      );
      expect(button, label).toBeDefined();
      expect(button!.disabled).toBe(false);
      await act(async () => button!.click());
    };
    await press("Check");
    expect(answer).toHaveBeenLastCalledWith(false);
    await press("Assembly line");
    await press("Check");
    expect(answer).toHaveBeenLastCalledWith(false);
    const slider = container.querySelector("input[type=range]") as HTMLInputElement;
    expect(slider).not.toBeNull();
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    await act(async () => {
      set.call(slider, "3");
      slider.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await press("Check");
    expect(answer).toHaveBeenLastCalledWith(true);
    await press("By hand");
    await press("Check");
    expect(answer).toHaveBeenLastCalledWith(false);
    await act(async () => root.unmount());
    container.remove();
  });
});

describe("massproduction lesson", () => {
  it("has a takeaway in three languages and three questions with a widget", () => {
    expect(lesson.id).toBe("massproduction");
    for (const lang of ["en", "de", "pl"] as const) {
      expect(lesson.takeaway?.[lang].length).toBeGreaterThan(20);
    }
    expect(lesson.questions).toHaveLength(3);
    expect(lesson.questions.some((q) => q.kind === "widget")).toBe(true);
  });
});
