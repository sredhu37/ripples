import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { DeficitToy } from "./deficit.toy";
import { lesson } from "./deficit";

// @ts-expect-error React test environment flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function mount(node: React.ReactElement) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => root.render(node));
  const button = (label: string | RegExp) => {
    const found = Array.from(container.querySelectorAll("button")).find((b) =>
      typeof label === "string"
        ? b.getAttribute("aria-label") === label || b.textContent?.trim() === label
        : label.test(b.textContent ?? "") ||
          label.test(b.querySelector("[aria-label]")?.getAttribute("aria-label") ?? ""),
    );
    expect(found, String(label)).toBeDefined();
    return found as HTMLButtonElement;
  };
  const click = async (label: string | RegExp) => {
    const b = button(label);
    expect(b.disabled).toBe(false);
    await act(async () => b.click());
  };
  return { container, click, unmount: () => act(async () => root.unmount()) };
}

it("allows retrying the widget question after a wrong check", async () => {
  const q = lesson.questions[2];
  if (q.kind !== "widget") throw new Error("Expected widget");
  const answer = vi.fn();
  const view = await mount(<q.Widget lang="en" onAnswer={answer} />);
  await view.click(/School \(3\)/);
  await view.click(/Road \(3\)/);
  await view.click(/Harbour wall \(4\)/);
  await view.click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);
  await view.click(/Harbour wall \(4\)/);
  await view.click("Check");
  expect(answer).toHaveBeenLastCalledWith(true);
  await view.unmount();
});

it("does not count the widget as right without the school and the road", async () => {
  const answer = vi.fn();
  const view = await mount(<DeficitToy lang="en" mode="quiz" onAnswer={answer} />);
  await view.click(/School \(3\)/);
  await view.click("Check");
  expect(answer).toHaveBeenLastCalledWith(false);
  await view.unmount();
});

it("calls onDone only when a balanced year had something built", async () => {
  const done = vi.fn();
  const view = await mount(<DeficitToy lang="en" onDone={done} />);
  await view.click("Close the year");
  expect(done).not.toHaveBeenCalled();
  await view.click(/School \(3\)/);
  await view.click("Close the year");
  expect(done).toHaveBeenCalledTimes(1);
  await view.unmount();
});

it("has a takeaway in every language that comes from the story", () => {
  expect(lesson.takeaway?.en).toContain("deficit");
  expect(lesson.takeaway?.de).toContain("Defizit");
  expect(lesson.takeaway?.pl).toContain("Deficyt");
});
