import { describe, expect, it } from "vitest";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { lesson, priceTenths, scoopsFor } from "./inflation";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("inflation toy maths", () => {
  it("no rise or no time keeps 10 coins at 10 scoops", () => {
    expect(scoopsFor(0, 0)).toBe(10);
    expect(scoopsFor(0, 20)).toBe(10);
    expect(scoopsFor(10, 0)).toBe(10);
  });

  it("the toy opening setting (3 years, 5 percent) buys 8 scoops", () => {
    expect(priceTenths(3, 5)).toBe(12);
    expect(scoopsFor(3, 5)).toBe(8);
  });

  it("a doubled price halves the scoops", () => {
    expect(priceTenths(5, 15)).toBe(20);
    expect(scoopsFor(5, 15)).toBe(5);
  });

  it("the highest settings still buy at least one scoop or none, never a negative", () => {
    expect(scoopsFor(10, 20)).toBe(1);
    for (let y = 0; y <= 10; y++)
      for (let p = 0; p <= 20; p++) expect(scoopsFor(y, p)).toBeGreaterThanOrEqual(0);
  });
});

describe("inflation lesson", () => {
  it("has a takeaway in all three languages", () => {
    expect(lesson.takeaway?.en).toBeTruthy();
    expect(lesson.takeaway?.de).toBeTruthy();
    expect(lesson.takeaway?.pl).toBeTruthy();
  });

  it("widget starts at 10 scoops, wrong answer can be retried, right answer is 5 scoops", async () => {
    const question = lesson.questions[1];
    if (question.kind !== "widget") throw new Error("Expected widget");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const answers: boolean[] = [];
    await act(async () =>
      root.render(<question.Widget lang="en" onAnswer={(ok) => answers.push(ok)} />),
    );
    const check = () =>
      Array.from(container.querySelectorAll("button")).find(
        (b) => b.textContent?.trim() === "Check",
      )!;
    const setSlider = async (i: number, value: number) => {
      const input = container.querySelectorAll<HTMLInputElement>("input[type=range]")[i];
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
      await act(async () => {
        setter.call(input, String(value));
        input.dispatchEvent(new Event("input", { bubbles: true }));
      });
    };
    // opens at 10 scoops: Check is wrong
    await act(async () => check().click());
    expect(answers).toEqual([false]);
    expect(check().disabled).toBe(false);
    // 5 years at 15 percent doubles the price: 5 scoops
    await setSlider(0, 5);
    await setSlider(1, 15);
    await act(async () => check().click());
    expect(answers).toEqual([false, true]);
    await act(async () => root.unmount());
    container.remove();
  });
});
