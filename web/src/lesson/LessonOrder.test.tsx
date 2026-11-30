import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { LESSONS } from "../lessons";
import { LessonRunner } from "./LessonRunner";
import * as speech from "../speech";
import type { Lesson, Text } from "./types";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const text = (s: string): Text => ({ en: s, de: s, pl: s });
const lesson: Lesson = {
  id: "money",
  story: [{ text: text("Story") }],
  toyIntro: text("Toy"),
  Toy: ({ onDone }) => <button onClick={onDone}>Finish toy</button>,
  questions: [
    {
      kind: "choice",
      prompt: text("Question"),
      hint: text("Try"),
      options: [{ text: text("Correct"), correct: true }],
    },
  ],
  realLife: { title: text("Real life"), body: text("Real example") },
  askDad: text("Ask a parent"),
  factCard: { claims: [], simplified: [] },
};
it("shows real life and Ask Dad before lesson complete", async () => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  const award = vi.fn();
  const shells = vi.fn();
  await act(async () =>
    root.render(
      <LessonRunner
        lesson={lesson}
        meta={LESSONS[0]}
        lang="en"
        alreadyDone={false}
        bestShellScore={0}
        onBadge={award}
        onShells={shells}
        onExit={vi.fn()}
      />,
    ),
  );
  const click = async (label: string) => {
    const button = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === label,
    );
    expect(button, label).toBeDefined();
    await act(async () => button!.click());
  };
  await click("Next");
  await click("Finish toy");
  await click("I'm ready for questions");
  await click("Correct");
  await click("Next");
  expect(container.textContent).toContain("Real example");
  expect(container.textContent).not.toContain("Lesson complete!");
  expect(award).not.toHaveBeenCalled();
  expect(shells).not.toHaveBeenCalled();
  const speak = vi.spyOn(speech, "speak").mockImplementation(() => {});
  await click("Read to me");
  expect(speak).toHaveBeenLastCalledWith("Real example", "en");
  await click("Next");
  expect(container.textContent).toContain("Ask a parent");
  await click("Read to me");
  expect(speak).toHaveBeenLastCalledWith("Ask a parent", "en");
  await click("Get my badge");
  expect(
    (
      Array.from(container.querySelectorAll("button")).find((b) =>
        b.textContent?.includes("Read to me"),
      ) as HTMLButtonElement
    ).disabled,
  ).toBe(true);
  speak.mockRestore();
  expect(container.textContent).toContain("Lesson complete!");
  expect(award).toHaveBeenCalledOnce();
  expect(shells).toHaveBeenCalledExactlyOnceWith(1);
  await act(async () => root.unmount());
  container.remove();
});
