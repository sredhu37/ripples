import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { lesson } from "./supply_demand";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
it("allows retrying the apple question after an incorrect check", async () => {
  const question = lesson.questions[2];
  if (question.kind !== "widget") throw new Error("Expected widget");
  const container = document.createElement("div");
  const root = createRoot(container);
  const answer = vi.fn();
  await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));
  const click = async (label: string) => {
    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === label,
    );
    expect(button, label).toBeDefined();
    expect(button!.disabled).toBe(false);
    await act(async () => button!.click());
  };
  await click("It goes down");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);
  await click("It goes up");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(true);
  await act(async () => root.unmount());
});
