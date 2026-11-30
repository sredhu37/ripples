import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { LESSONS } from "../lessons";
import { BadgeView } from "./LessonRunner";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("shows the translated takeaway once and the real unlocked lesson", async () => {
  const container = document.createElement("div");
  const root = createRoot(container);
  await act(async () =>
    root.render(
      <BadgeView
        meta={LESSONS[0]}
        lang="de"
        again={false}
        shellScore={2}
        bestShellScore={0}
        onBadge={vi.fn()}
        onPlayAgain={vi.fn()}
        onExit={vi.fn()}
        takeaway={{ en: "One", de: "Ein Gedanke", pl: "Jedna myśl" }}
        unlocked={{ id: LESSONS[1].id, number: 2 }}
      />,
    ),
  );
  expect(container.textContent?.match(/Ein Gedanke/g)).toHaveLength(1);
  expect(container.textContent).toContain(LESSONS[1].title.de);
  expect(container.textContent).toContain("2");
  await act(async () => root.unmount());
});
