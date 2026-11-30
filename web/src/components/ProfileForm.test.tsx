import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { VILLAGERS } from "../avatar";
import { ProfileForm } from "./ProfileForm";

// @ts-expect-error test flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

afterEach(() => {
  document.body.innerHTML = "";
});

function typeInto(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

async function mount(props: { lang?: "en" | "de" | "pl"; failed?: boolean; avatar?: string } = {}) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const onSubmit = vi.fn();
  await act(async () => {
    createRoot(container).render(
      <ProfileForm
        lang={props.lang ?? "en"}
        variant="child"
        name="Add a kid"
        initial={{ nickname: "", avatar: props.avatar ?? "Finn" }}
        submitLabel="Go"
        failed={props.failed}
        onSubmit={onSubmit}
      />,
    );
  });
  return { container, onSubmit };
}

describe("ProfileForm", () => {
  it("offers the 11 people and no Otto, named Picture n of 11, with no names as text", async () => {
    const { container } = await mount();
    const pictures = Array.from(container.querySelectorAll<HTMLButtonElement>(".picture"));
    expect(pictures).toHaveLength(VILLAGERS.length);
    expect(VILLAGERS).toHaveLength(11);
    expect(pictures.map((b) => b.getAttribute("aria-label"))).toEqual(
      VILLAGERS.map((_, i) => `Picture ${i + 1} of 11`),
    );
    expect(container.querySelector(".picture-grid")!.textContent).toBe("");
    expect(container.innerHTML).not.toContain("otto");
  });

  it("names the pictures in German and Polish", async () => {
    const de = await mount({ lang: "de" });
    expect(de.container.querySelector(".picture")!.getAttribute("aria-label")).toBe(
      "Bild 1 von 11",
    );
    document.body.innerHTML = "";
    const pl = await mount({ lang: "pl" });
    expect(pl.container.querySelector(".picture")!.getAttribute("aria-label")).toBe(
      "Obrazek 1 z 11",
    );
  });

  it("marks one picture with a tick and sends the stored villager name", async () => {
    const { container, onSubmit } = await mount();
    const pictures = container.querySelectorAll<HTMLButtonElement>(".picture");
    expect(container.querySelectorAll(".picture-tick")).toHaveLength(1);
    await act(async () => pictures[4].click());
    expect(pictures[4].getAttribute("aria-pressed")).toBe("true");
    expect(pictures[0].getAttribute("aria-pressed")).toBe("false");
    expect(container.querySelectorAll(".picture-tick")).toHaveLength(1);
    await act(async () => typeInto(container.querySelector("input")!, "  Skye "));
    await act(async () => {
      container
        .querySelector("form")!
        .dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });
    expect(onSubmit).toHaveBeenCalledWith("Skye", "Moss");
  });

  it("keeps the button disabled until a nickname is typed, and counts characters", async () => {
    const { container } = await mount();
    const submit = container.querySelector<HTMLButtonElement>("button[type=submit]")!;
    expect(submit.disabled).toBe(true);
    expect(container.querySelector(".profile-count")!.textContent).toBe("0 / 20");
    await act(async () => typeInto(container.querySelector("input")!, "Bo"));
    expect(submit.disabled).toBe(false);
    expect(container.querySelector(".profile-count")!.textContent).toBe("2 / 20");
  });

  it("shows the save-failed panel as an alert only when asked", async () => {
    const calm = await mount();
    expect(calm.container.querySelector("[role=alert]")).toBeNull();
    document.body.innerHTML = "";
    const failed = await mount({ failed: true });
    expect(failed.container.querySelector("[role=alert]")!.textContent).toBe(
      "That did not save. Try again in a minute.",
    );
  });

  it("shows a stored value the app cannot draw as the first picture", async () => {
    const { container } = await mount({ avatar: "Unknown" });
    const preview = container.querySelector(".profile-preview .kid-face")!;
    expect(preview.getAttribute("data-avatar")).toBe("Finn");
  });
});
