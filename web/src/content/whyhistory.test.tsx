import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { lesson } from "./whyhistory";
import { isSortCorrect } from "./whyhistory.toy";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function buttonByText(container: HTMLElement, label: string) {
  const button = Array.from(container.querySelectorAll("button")).find((candidate) =>
    candidate.textContent?.trim().startsWith(label),
  );
  expect(button, label).toBeDefined();
  return button as HTMLButtonElement;
}

it("accepts only the clues made at the time", () => {
  expect(isSortCorrect(new Set(["diary", "shoe"]))).toBe(true);
  expect(isSortCorrect(new Set(["diary"]))).toBe(false);
  expect(isSortCorrect(new Set(["diary", "shoe", "book"]))).toBe(false);
  expect(isSortCorrect(new Set())).toBe(false);
});

it("lets a child retry the sorting question after a wrong check", async () => {
  const question = lesson.questions[2];
  if (question.kind !== "widget") throw new Error("Expected widget question");

  const container = document.createElement("div");
  const root = createRoot(container);
  const answer = vi.fn();
  await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));

  const click = async (label: string) => {
    const button = buttonByText(container, label);
    expect(button.disabled, label).toBe(false);
    await act(async () => button.click());
  };

  await click("Film");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);
  expect(container.textContent).toContain("Look again");

  await click("Film");
  await click("Diary");
  await click("Old shoe");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(true);
  expect(answer).toHaveBeenCalledTimes(2);

  await act(async () => root.unmount());
});

it("matches clues in the toy, rejects a wrong pair and finishes after four", async () => {
  const container = document.createElement("div");
  const root = createRoot(container);
  const done = vi.fn();
  await act(async () => root.render(<lesson.Toy lang="en" onDone={done} />));

  const click = async (label: string) => {
    await act(async () => buttonByText(container, label).click());
  };

  await click("Diary");
  await click("Where people went");
  expect(container.textContent).toContain("Not this one");
  expect(container.textContent).toContain("0 of 4 matched");

  await click("What someone felt");
  expect(container.textContent).toContain("1 of 4 matched");
  expect(done).not.toHaveBeenCalled();

  const pairs: [string, string][] = [
    ["Map", "Where people went"],
    ["Seal", "Who made a promise"],
    ["Old shoe", "What people wore"],
  ];
  for (const [clue, target] of pairs) {
    await click(clue);
    await click(target);
  }
  expect(container.textContent).toContain("4 of 4 matched");
  expect(done).toHaveBeenCalledTimes(1);

  await act(async () => root.unmount());
});
