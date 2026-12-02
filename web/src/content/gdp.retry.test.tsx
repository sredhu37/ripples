import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { lesson } from "./gdp";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("lets the child fix the bar and check again after a wrong check", async () => {
  const question = lesson.questions[2];
  if (question.kind !== "widget") throw new Error("Expected widget");
  const container = document.createElement("div");
  const root = createRoot(container);
  const answer = vi.fn();
  await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));

  const check = async () => {
    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Check",
    );
    expect(button).toBeDefined();
    expect(button!.disabled).toBe(false);
    await act(async () => button!.click());
  };
  const give = async () => {
    const button = Array.from(container.querySelectorAll("button")).find((b) =>
      /bread/i.test(b.textContent ?? ""),
    );
    expect(button).toBeDefined();
    await act(async () => button!.click());
  };
  const setFish = async (value: number) => {
    const input = container.querySelectorAll<HTMLInputElement>('input[type="range"]')[0];
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    await act(async () => {
      setter.call(input, String(value));
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
  };

  // Start: 1 fish, 3 loaves sold: 8 coins, but the bread is sold. Wrong.
  expect(container.textContent).toContain("GDP of the town: 8 coins");
  await check();
  expect(answer).toHaveBeenLastCalledWith(false);

  // Give the bread away only: 2 coins. Wrong again, nothing is locked.
  await give();
  await check();
  expect(answer).toHaveBeenLastCalledWith(false);

  // 4 fish and the bread given away: 8 coins. Right.
  await setFish(4);
  expect(container.textContent).toContain("GDP of the town: 8 coins");
  await check();
  expect(answer).toHaveBeenLastCalledWith(true);
  await act(async () => root.unmount());
});
