import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { lesson } from "./ww2";
import { NO_PILLARS, countUp, isNewsOnly, isProtected, pillarTop } from "./ww2.toy";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

it("counts pillars and only calls the monument protected with all three", () => {
  expect(countUp(NO_PILLARS)).toBe(0);
  expect(isProtected({ news: true, equal: true, courage: false })).toBe(false);
  expect(isProtected({ news: true, equal: true, courage: true })).toBe(true);
});

it("accepts only the free news pillar as the quiz answer", () => {
  expect(isNewsOnly({ news: true, equal: false, courage: false })).toBe(true);
  expect(isNewsOnly({ news: true, equal: true, courage: false })).toBe(false);
  expect(isNewsOnly(NO_PILLARS)).toBe(false);
});

it("puts the top of a standing pillar higher than a lowered one", () => {
  expect(pillarTop(true)).toBeLessThan(pillarTop(false));
});

it("lets a child retry the pillar question after a wrong check", async () => {
  const question = lesson.questions[2];
  if (question.kind !== "widget") throw new Error("Expected widget question");

  const container = document.createElement("div");
  const root = createRoot(container);
  const answer = vi.fn();
  await act(async () => root.render(<question.Widget lang="en" onAnswer={answer} />));

  const click = async (label: string) => {
    const button = Array.from(container.querySelectorAll("button")).find((candidate) =>
      candidate.textContent?.trim().startsWith(label),
    );
    expect(button, label).toBeDefined();
    expect(button!.disabled, label).toBe(false);
    await act(async () => button!.click());
  };

  // nothing raised yet: wrong, and every control still works
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);

  // the wrong pillar: wrong again
  await click("Equal rights");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);

  // fix it: lower that one, raise free news
  await click("Equal rights");
  await click("Free news");
  await click("Check");
  expect(answer).toHaveBeenLastCalledWith(true);

  await act(async () => root.unmount());
});

it("calls onDone in the toy once all three pillars stand", async () => {
  const Toy = lesson.Toy;
  const container = document.createElement("div");
  const root = createRoot(container);
  const done = vi.fn();
  await act(async () => root.render(<Toy lang="en" onDone={done} />));
  const buttons = Array.from(container.querySelectorAll("button"));
  expect(buttons).toHaveLength(3);
  for (const b of buttons.slice(0, 2)) await act(async () => b.click());
  expect(done).not.toHaveBeenCalled();
  await act(async () => buttons[2].click());
  expect(done).toHaveBeenCalled();
  await act(async () => root.unmount());
});
