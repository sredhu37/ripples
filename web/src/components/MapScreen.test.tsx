import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import { MapScreen } from "./MapScreen";
import { NameScreen } from "./NameScreen";
import { emptyProgress, type Progress } from "../progress";
import { CURRICULUM_GROUPS, LESSONS } from "../lessons";

// Tell React it is in a test environment so act(...) warnings are suppressed
// @ts-expect-error test flag
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

function changeInput(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
  setter?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

async function renderMap(
  progress: Progress,
  paused?: ReadonlySet<string>,
  onOpenLesson: (id: string) => void = () => {},
) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  const onSwitchProfile = vi.fn();
  const onHome = vi.fn();
  await act(async () => {
    root.render(
      <MapScreen
        progress={progress}
        paused={paused}
        returning={false}
        onLang={() => {}}
        onToggleMute={() => {}}
        onOpenLesson={onOpenLesson}
        onParents={() => {}}
        onTimeline={() => {}}
        avatar="Finn"
        onSwitchProfile={onSwitchProfile}
        onHome={onHome}
      />,
    );
  });
  return {
    container,
    onSwitchProfile,
    onHome,
    done: () => {
      root.unmount();
      container.remove();
    },
  };
}

async function openSheet(container: HTMLElement, label: string) {
  await act(async () => {
    container.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!.click();
  });
}
const openMedals = (container: HTMLElement) => openSheet(container, "Medals");

describe("MapScreen with a Paused lesson", () => {
  it("leaves the lesson out but keeps its badge in progress", async () => {
    const earlier = ["money", "work", "savings", "business", "equity"];
    const progress: Progress = {
      ...emptyProgress(),
      name: "Child",
      badges: [...earlier, "loans"],
    };
    const { container, done } = await renderMap(progress, new Set(["loans"]));
    // The Paused badge is not on the shelf and not counted.
    await openMedals(container);
    expect(container.querySelectorAll(".medal-list .medal-on").length).toBe(5);
    expect(container.querySelector(".medal-count")?.textContent).toBe(`5 of ${LESSONS.length - 1}`);
    expect(container.textContent).not.toContain("Loans");
    // The paused lesson is omitted from the current map.
    expect(container.querySelectorAll(".map-stone").length).toBe(11);
    expect(container.querySelector('[aria-label*="Lesson 6: Banks"]')).toBeTruthy();
    expect(container.textContent).not.toContain("Loans");
    expect(progress.badges).toContain("loans");
    done();

    const again = await renderMap(progress);
    await openMedals(again.container);
    expect(again.container.querySelectorAll(".medal-list .medal-on").length).toBe(6);
    again.done();
  });
});

describe("MapScreen with disabled lessons", () => {
  it("hides disabled lessons from trail and renumbers remaining stops consecutively", async () => {
    const progress: Progress = { ...emptyProgress(), name: "Child", disabledLessons: ["work"] };
    const { container, done } = await renderMap(progress);
    const mapStones = container.querySelectorAll(".map-stone");
    expect(mapStones[0].getAttribute("aria-label")).toContain("Lesson 1: What is money?");
    expect(mapStones[1].getAttribute("aria-label")).toContain("Lesson 2: Savings");
    expect(container.textContent).not.toContain("Work and pay");
    await openMedals(container);
    expect(container.querySelector(".medal-count")?.textContent).toBe(`0 of ${LESSONS.length - 1}`);
    done();
  });

  it("skips disabled lessons for the continue button", async () => {
    const progress: Progress = { ...emptyProgress(), name: "Child", disabledLessons: ["money"] };
    const { container, done } = await renderMap(progress);
    expect(container.querySelector(".map-stone-card h2")?.textContent).toBe("Work and pay");
    done();
  });
});

describe("MapScreen order", () => {
  it("follows the curriculum groups and continues after the last badge of Group 1", async () => {
    const group1 = CURRICULUM_GROUPS[0].lessonIds;
    const progress: Progress = { ...emptyProgress(), name: "Child", badges: [...group1] };
    const { container, done } = await renderMap(progress);
    expect(container.querySelector(".map-group-switcher")?.textContent).toContain("Business");
    expect(container.querySelector(".map-stone-next")?.getAttribute("aria-label")).toContain(
      "Costs and profit",
    );
    done();
  });
});

describe("MapScreen fresh profile", () => {
  it("shows 0 of N, an empty Medal sheet, a heading per group and few locked stops", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Child" });
    await openMedals(container);
    expect(container.querySelector(".medal-count")?.textContent).toBe(`0 of ${LESSONS.length}`);
    expect(container.querySelector(".medal-empty")?.textContent).toBe(
      "Your first badge is waiting",
    );
    expect(container.querySelectorAll(".medal-list .medal").length).toBe(0);
    expect(container.querySelector(".map-group-switcher")?.textContent).toContain("Money and Work");
    expect(container.querySelectorAll(".map-stone-locked").length).toBe(11);
    expect(container.querySelectorAll(".map-stone-next").length).toBe(1);
    done();
  });

  it("leaves out a group whose lessons are all disabled", async () => {
    const progress: Progress = {
      ...emptyProgress(),
      name: "Child",
      disabledLessons: [...CURRICULUM_GROUPS[1].lessonIds],
    };
    const { container, done } = await renderMap(progress);
    expect(container.querySelector(".map-group-switcher")?.textContent).toContain("Money and Work");
    expect(container.textContent).not.toContain("Business");
    done();
  });
});

describe("MapScreen logo", () => {
  it("is a named button that calls onHome", async () => {
    const { container, onHome, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    const button = container.querySelector<HTMLButtonElement>(".map-logo button")!;
    expect(button.getAttribute("aria-label")).toBe("Ripples, back to the map");
    await act(async () => {
      button.click();
    });
    expect(onHome).toHaveBeenCalledTimes(1);
    done();
  });
});

describe("MapScreen kid switch", () => {
  it("shows the kid's villager and name as the profile switch", async () => {
    const { container, onSwitchProfile, done } = await renderMap({
      ...emptyProgress(),
      name: "Ava",
    });
    const button = container.querySelector<HTMLButtonElement>(".profile-btn")!;
    expect(button.textContent).toBe("Ava");
    expect(button.getAttribute("aria-label")).toBe("Switch profile: Ava");
    expect(button.querySelector(".profile-face")?.getAttribute("data-avatar")).toBe("Finn");
    const picture = button.querySelector(".profile-face image")!;
    expect(picture.getAttribute("href")).toMatch(/finn/i);
    await act(async () => {
      button.click();
    });
    expect(onSwitchProfile).toHaveBeenCalledTimes(1);
    expect(container.textContent).not.toContain("Change kid");
    done();
  });

  it("has the profile switch and three icon buttons in the header, and no shelf", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    const icons = Array.from(container.querySelectorAll(".map-icon-btn")).map((b) =>
      b.getAttribute("aria-label"),
    );
    expect(icons).toEqual(["World Timeline", "Medals", "Settings"]);
    // Language, sound and parents are behind the gear, not in the header.
    expect(container.querySelector(".map-header .seg")).toBeNull();
    expect(container.querySelector(".shelf")).toBeNull();
    done();
  });
});

describe("MapScreen shells", () => {
  it("shows the shell count without making it a control", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    expect(container.querySelector(".map-shells")?.textContent).toBe("0 shells");
    expect(container.querySelector(".map-shells button")).toBeNull();
    done();
  });
});

describe("MapScreen sheets", () => {
  it("opens the Settings sheet with language, sound and parents", async () => {
    const onLang = vi.fn();
    const onToggleMute = vi.fn();
    const onParents = vi.fn();
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <MapScreen
          progress={{ ...emptyProgress(), name: "Ava", muted: true }}
          returning={false}
          onLang={onLang}
          onToggleMute={onToggleMute}
          onOpenLesson={() => {}}
          onParents={onParents}
          onTimeline={() => {}}
          avatar="Finn"
          onSwitchProfile={() => {}}
          onHome={() => {}}
        />,
      );
    });
    expect(container.querySelector('[role="dialog"]')).toBeNull();
    await openSheet(container, "Settings");
    const dialog = container.querySelector('[role="dialog"]')!;
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    const names = Array.from(dialog.querySelectorAll("button")).map(
      (b) => b.getAttribute("aria-label") ?? b.textContent,
    );
    expect(names).toEqual(["Close", "EN", "DE", "PL", "Sound on", "For parents"]);
    await act(async () => {
      dialog.querySelectorAll("button")[2].click();
    });
    expect(onLang).toHaveBeenCalledWith("de");
    await act(async () => {
      Array.from(dialog.querySelectorAll("button"))
        .find((b) => b.textContent === "Sound on")!
        .click();
    });
    expect(onToggleMute).toHaveBeenCalledTimes(1);
    await act(async () => {
      Array.from(dialog.querySelectorAll("button"))
        .find((b) => b.textContent === "For parents")!
        .click();
    });
    expect(onParents).toHaveBeenCalledTimes(1);
    root.unmount();
    container.remove();
  });

  it("closes with Escape, the Close button and a tap outside", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    for (const label of ["Settings", "Medals"]) {
      for (const how of ["escape", "button", "outside"]) {
        await openSheet(container, label);
        expect(container.querySelector('[role="dialog"]')).not.toBeNull();
        await act(async () => {
          if (how === "escape") {
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
          } else if (how === "button") {
            container.querySelector<HTMLButtonElement>(".sheet-close")!.click();
          } else {
            container.querySelector<HTMLElement>(".sheet-backdrop")!.click();
          }
        });
        expect(container.querySelector('[role="dialog"]'), `${label} ${how}`).toBeNull();
        // Focus is back on the button that opened it.
        expect(document.activeElement?.getAttribute("aria-label")).toBe(label);
      }
    }
    done();
  });

  it("keeps Tab inside the open sheet", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    await openSheet(container, "Settings");
    const buttons = Array.from(container.querySelectorAll<HTMLElement>(".sheet button"));
    expect(document.activeElement).toBe(buttons[0]);
    buttons[buttons.length - 1].focus();
    const forward = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
    await act(async () => {
      document.dispatchEvent(forward);
    });
    expect(forward.defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(buttons[0]);
    const back = new KeyboardEvent("keydown", {
      key: "Tab",
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    });
    await act(async () => {
      document.dispatchEvent(back);
    });
    expect(document.activeElement).toBe(buttons[buttons.length - 1]);
    done();
  });
});

const stoneButton = (container: HTMLElement, n: number) =>
  container.querySelectorAll<HTMLButtonElement>(".map-stone")[n - 1];
const cardText = (container: HTMLElement) =>
  container.querySelector(".map-stone-card")?.textContent ?? "";

describe("MapScreen stone card", () => {
  it("shows the saved best shell score on a done stone", async () => {
    const progress: Progress = {
      ...emptyProgress(),
      name: "Ava",
      badges: ["money"],
      shells: { money: 2 },
    };
    const { container, done } = await renderMap(progress);
    await act(async () => stoneButton(container, 1).click());
    const slots = container.querySelectorAll(".map-stone-card .shell-slot");
    expect(slots).toHaveLength(3);
    expect(container.querySelectorAll(".map-stone-card .shell-slot-filled")).toHaveLength(2);
    done();
  });
  it("opens on the open stone with its number, title and a Start button", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    const card = container.querySelector(".map-stone-card")!;
    expect(card.querySelector(".map-card-count")?.textContent).toBe("Lesson 1 of 12");
    expect(card.querySelector("h2")?.textContent).toBe("What is money?");
    expect(card.querySelector("button")?.textContent).toBe("Start");
    // Only the number, the title and the action: no place name, no summary.
    expect(card.children).toHaveLength(3);
    expect(card.getAttribute("aria-live")).toBe("polite");
    done();
  });

  it("names the open lesson on a locked stone, whichever locked stone is tapped", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    for (const n of [2, 5]) {
      await act(async () => stoneButton(container, n).click());
      expect(cardText(container)).toContain(`Lesson ${n} of 12`);
      expect(cardText(container)).toContain("Finish lesson 1 first");
      expect(container.querySelector(".map-stone-card button")).toBeNull();
    }
    done();
  });

  it("points at the red stone, not the one before the tapped stone", async () => {
    const progress: Progress = { ...emptyProgress(), name: "Ava", badges: ["money", "work"] };
    const { container, done } = await renderMap(progress);
    await act(async () => stoneButton(container, 6).click());
    expect(cardText(container)).toContain("Finish lesson 3 first");
    done();
  });

  it("opens a done lesson only from the card button, not from the stone", async () => {
    const onOpenLesson = vi.fn();
    const progress: Progress = { ...emptyProgress(), name: "Ava", badges: ["money"] };
    const { container, done } = await renderMap(progress, undefined, onOpenLesson);
    await act(async () => stoneButton(container, 1).click());
    expect(onOpenLesson).not.toHaveBeenCalled();
    const button = container.querySelector<HTMLButtonElement>(".map-stone-card button")!;
    expect(button.textContent).toBe("Play again");
    await act(async () => button.click());
    expect(onOpenLesson).toHaveBeenCalledWith("money");
    done();
  });

  it("counts only the lessons left on the map", async () => {
    const progress: Progress = { ...emptyProgress(), name: "Ava", disabledLessons: ["work"] };
    const { container, done } = await renderMap(progress);
    await act(async () => stoneButton(container, 2).click());
    expect(cardText(container)).toContain("Lesson 2 of 11");
    expect(cardText(container)).toContain("Finish lesson 1 first");
    done();
  });

  it("speaks German and Polish", async () => {
    const de = await renderMap({ ...emptyProgress(), name: "Ava", lang: "de" });
    await act(async () => stoneButton(de.container, 2).click());
    expect(cardText(de.container)).toContain("Lektion 2 von 12");
    expect(cardText(de.container)).toContain("Schließe zuerst Lektion 1 ab");
    de.done();
    const pl = await renderMap({ ...emptyProgress(), name: "Ava", lang: "pl" });
    expect(pl.container.querySelector(".map-stone-card button")?.textContent).toBe("Zacznij");
    await act(async () => stoneButton(pl.container, 3).click());
    expect(cardText(pl.container)).toContain("Najpierw ukończ lekcję 1");
    pl.done();
  });
});

describe("MapScreen Otto", () => {
  it("is the only Otto, says what to tap and points while a stone is open", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    expect(container.querySelectorAll(".otto")).toHaveLength(1);
    expect(container.querySelector(".hello")).toBeNull();
    expect(container.querySelector(".map-otto .bubble")?.textContent).toBe(
      "Hi Ava! Tap the red stone to start.",
    );
    expect(container.querySelector(".otto")?.getAttribute("data-pose")).toBe("point");
    done();
  });

  it("welcomes a returning kid and waves when every lesson is done", async () => {
    const all = {
      ...emptyProgress(),
      name: "Ava",
      badges: CURRICULUM_GROUPS.flatMap((g) => g.lessonIds),
    };
    const { container, done } = await renderMap(all);
    expect(container.querySelector(".map-otto .bubble")?.textContent).toBe(
      "You earned every badge on this trail!",
    );
    expect(container.querySelector(".otto")?.getAttribute("data-pose")).toBe("wave");
    done();
  });
});

describe("MapScreen place names", () => {
  it("are plain text: no icon, not focusable", async () => {
    const { container, done } = await renderMap({ ...emptyProgress(), name: "Ava" });
    const labels = container.querySelectorAll<HTMLElement>(".map-place-label");
    expect(labels.length).toBeGreaterThan(5);
    for (const label of labels) {
      expect(label.querySelector("svg, img, button, .kit-icon")).toBeNull();
      expect(label.tabIndex).toBe(-1);
    }
    done();
  });
});

describe("NameScreen", () => {
  it("has no age choice and submits only the name", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    const onDone = vi.fn();

    await act(async () => {
      root.render(<NameScreen lang="en" onLang={() => {}} onDone={onDone} />);
    });

    const input = container.querySelector("input")!;
    expect(container.textContent).not.toMatch(/age group|junior|senior/i);

    await act(async () => {
      changeInput(input, "Alex");
      const form = container.querySelector("form")!;
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });

    expect(onDone).toHaveBeenCalledWith("Alex");

    root.unmount();
    container.remove();
  });
});
