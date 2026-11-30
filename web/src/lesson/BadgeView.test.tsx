import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { LESSONS } from "../lessons";
import { BadgeView } from "./LessonRunner";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("shows the saved best score when a replay earns fewer shells", async () => {
  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <BadgeView
        meta={LESSONS[0]}
        lang="en"
        again
        shellScore={1}
        bestShellScore={3}
        onBadge={vi.fn()}
        onPlayAgain={vi.fn()}

        onExit={vi.fn()}
      />,
    );
  });
  expect(container.querySelectorAll(".shell-slot-filled")).toHaveLength(3);
  expect(container.textContent).toContain("Lesson complete!");
  expect(container.querySelector(".celebration-reward")).not.toBeNull();
  await act(async () => root.unmount());
});

it.each([
  ["en", "1 of 3 shells"],
  ["de", "1 von 3 Muscheln"],
  ["pl", "1 z 3 muszli"],
] as const)("labels the reward in %s", async (lang, label) => {
  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () =>
    root.render(
      <BadgeView
        meta={LESSONS[0]}
        lang={lang}
        again={false}
        shellScore={1}
        bestShellScore={0}
        onBadge={vi.fn()}
        onPlayAgain={vi.fn()}
        onExit={vi.fn()}
      />,
    ),
  );
  expect(container.querySelector(".shell-slots")?.getAttribute("aria-label")).toBe(label);
  expect(container.querySelector(".shell-slots")?.getAttribute("role")).toBe("img");
  await act(async () => root.unmount());
});
