import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MAX_PROFILES, type Profile } from "../api";
import { ProfilePicker } from "./ProfilePicker";

// @ts-expect-error test flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  document.body.innerHTML = "";
});

function profiles(n: number): Profile[] {
  return Array.from({ length: n }, (_, i) => ({
    id: `p${i}`,
    nickname: `Kid${i}`,
    avatar: "Finn",
    lang: "en",
    muted: false,
    badges: [],
    disabledLessons: [],
    shells: {},
  })) as Profile[];
}

async function mount(n: number) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const onAddKid = vi.fn();
  await act(async () => {
    createRoot(container).render(
      <ProfilePicker
        lang="en"
        profiles={profiles(n)}
        onLang={() => {}}
        onPick={() => {}}
        onParents={() => {}}
        onAddKid={onAddKid}
        onLegal={() => {}}
      />,
    );
  });
  return { container, onAddKid };
}

function addTile(container: HTMLElement) {
  return Array.from(container.querySelectorAll("button")).find(
    (b) => b.getAttribute("aria-label") === "Add a kid, a grown-up helps",
  );
}

describe("ProfilePicker", () => {
  it("shows the Add a kid tile below the profile limit and calls onAddKid", async () => {
    const { container, onAddKid } = await mount(MAX_PROFILES - 1);
    const tile = addTile(container)!;
    expect(tile).toBeDefined();
    await act(async () => tile.click());
    expect(onAddKid).toHaveBeenCalledTimes(1);
  });

  it("hides the Add a kid tile at the profile limit", async () => {
    const { container } = await mount(MAX_PROFILES);
    expect(addTile(container)).toBeUndefined();
  });

  it("words the parent button for children, with a lock, and keeps one tile per kid", async () => {
    const { container } = await mount(3);
    const names = Array.from(container.querySelectorAll("button")).map((b) => b.textContent);
    expect(names).toContain("Grown-ups");
    expect(names).not.toContain("For parents");
    expect(container.querySelectorAll(".picker-grid .kid-tile")).toHaveLength(4);
    expect(addTile(container)!.querySelector(".kid-add-lock")).not.toBeNull();
  });
});
