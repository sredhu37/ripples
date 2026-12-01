import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { lesson } from "./independence";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("lets a child retry the wheel question after checking too early", async () => {
  const question = lesson.questions[2];
  if (question.kind !== "widget") throw new Error("Expected widget question");

  const container = document.createElement("div");
  const root = createRoot(container);
  const answer = vi.fn();
  await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));

  const click = async (label: string) => {
    const button = Array.from(container.querySelectorAll("button")).find(
      (candidate) => candidate.textContent?.trim() === label,
    );
    expect(button, label).toBeDefined();
    expect(button!.disabled, label).toBe(false);
    await act(async () => button!.click());
  };

  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);

  await click("Turn the wheel");
  await click("Turn the wheel");
  await click("Turn the wheel");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(true);

  await act(async () => root.unmount());
});
