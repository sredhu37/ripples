import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { MapHeader } from "./MapHeader";
import { ProfileForm } from "./ProfileForm";

// @ts-expect-error React test flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("map header and picture choices", () => {
  it("places the logo first and profile last without a progress pill", async () => {
    const el = document.createElement("div");
    const root = createRoot(el);
    await act(async () =>
      root.render(
        <MapHeader
          lang="en"
          name="Ava"
          avatar="Finn"
          muted={false}
          shells={0}
          earned={[]}
          badgeTotal={0}
          onLang={() => {}}
          onToggleMute={() => {}}
          onParents={() => {}}
          onTimeline={() => {}}
          onSwitchProfile={() => {}}
          onHome={() => {}}
        />,
      ),
    );
    const header = el.querySelector("header")!;
    expect(Array.from(header.children).map((child) => child.className)).toEqual([
      "map-logo",
      "map-pill map-shells",
      "map-icons",
      "profile-btn",
    ]);
    await act(async () => root.unmount());
  });
  it("shows picture choices without visible names while retaining accessible names", async () => {
    const el = document.createElement("div");
    const root = createRoot(el);
    await act(async () =>
      root.render(
        <ProfileForm
          lang="en"
          variant="parent"
          name="Edit"
          initial={{ nickname: "", avatar: "Finn" }}
          submitLabel="Save"
          onSubmit={() => {}}
        />,
      ),
    );
    const buttons = el.querySelectorAll<HTMLButtonElement>(".picture-grid button");
    expect(buttons.length).toBeGreaterThan(0);
    for (const button of buttons) {
      expect(button.getAttribute("aria-label")).toBeTruthy();
      expect(button.querySelector(".kid-name")).toBeNull();
    }
    await act(async () => root.unmount());
  });
});
