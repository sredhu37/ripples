import { useEffect, useState } from "react";
import { CheckButton, Slider, Stage } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { CORNERS, cornerName, TownScene, type Corner } from "./powertriangle.diagrams";
import "./powertriangle.css";

export type Power = Record<Corner, number>;

/** A corner is in the balanced zone when its power is from LOW to HIGH. */
export const LOW = 35;
export const HIGH = 65;

export type TownState = "balanced" | `${Corner}-high` | `${Corner}-low`;

export function isBalanced(p: Power): boolean {
  return CORNERS.every((c) => p[c] >= LOW && p[c] <= HIGH);
}

/** What is wrong with the town. The corner with the most say is named first, then the smallest one. */
export function townState(p: Power): TownState {
  if (isBalanced(p)) return "balanced";
  const biggest = [...CORNERS].sort((a, b) => p[b] - p[a])[0];
  if (p[biggest] > HIGH) return `${biggest}-high`;
  const smallest = [...CORNERS].sort((a, b) => p[a] - p[b])[0];
  return `${smallest}-low`;
}

function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

export function stateMessage(state: TownState, lang: Lang): string {
  switch (state) {
    case "balanced":
      return txt(
        "Everyone has a say and checks the others. The town is steady.",
        "Alle haben etwas zu sagen und achten auf die anderen. Die Stadt steht stabil.",
        "Każdy ma głos i pilnuje pozostałych. Miasteczko stoi stabilnie.",
        lang,
      );
    case "gov-high":
      return txt(
        "Government has too much say. Pip and Bea cannot try their own ideas.",
        "Der Staat hat zu viel Macht. Pip und Bea können ihre Ideen nicht ausprobieren.",
        "Państwo ma za dużo władzy. Pip i Bea nie mogą wypróbować własnych pomysłów.",
        lang,
      );
    case "biz-high":
      return txt(
        "Business has too much say. Nobody checks that work is safe and the river is clean.",
        "Die Unternehmen haben zu viel Macht. Niemand prüft, ob Arbeit sicher und der Fluss sauber ist.",
        "Firma ma za dużo władzy. Nikt nie pilnuje bezpiecznej pracy i czystej rzeki.",
        lang,
      );
    case "cit-high":
      return txt(
        "Citizens want everything free. Nobody pays taxes, so the roads crumble.",
        "Die Bürger wollen alles umsonst. Niemand zahlt Steuern, die Straßen zerfallen.",
        "Obywatele chcą wszystkiego za darmo. Nikt nie płaci podatków, więc drogi się psują.",
        lang,
      );
    case "gov-low":
      return txt(
        "Government has too little say. Nobody looks after the roads and wells.",
        "Der Staat hat zu wenig Macht. Niemand kümmert sich um Straßen und Brunnen.",
        "Państwo ma za mało władzy. Nikt nie dba o drogi i studnie.",
        lang,
      );
    case "biz-low":
      return txt(
        "Business has too little say. There are few jobs and little bread.",
        "Die Unternehmen haben zu wenig Macht. Es gibt wenig Arbeit und wenig Brot.",
        "Firma ma za mało władzy. Jest mało pracy i mało chleba.",
        lang,
      );
    case "cit-low":
      return txt(
        "Citizens have too little say. Nobody speaks up for the people.",
        "Die Bürger haben zu wenig Macht. Niemand spricht für die Menschen.",
        "Obywatele mają za mało władzy. Nikt nie mówi w imieniu ludzi.",
        lang,
      );
  }
}

const FILL = {
  balanced: "var(--color-meadow)",
  off: "var(--color-surface-sunken)",
} as const;

export function PowerTriangleToy({
  lang,
  onDone,
  isWidget,
  onWidgetAnswer,
}: {
  lang: Lang;
  onDone?: () => void;
  isWidget?: boolean;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  // The toy starts balanced, like the end of the story. The question starts with Government far too big.
  const [power, setPower] = useState<Power>(
    isWidget ? { gov: 90, cit: 50, biz: 50 } : { gov: 50, cit: 50, biz: 50 },
  );
  const [sawTip, setSawTip] = useState(false);
  const state = townState(power);
  const balanced = state === "balanced";

  useEffect(() => {
    if (!balanced) setSawTip(true);
  }, [balanced]);

  useEffect(() => {
    if (!isWidget && sawTip && balanced) onDone?.();
  }, [sawTip, balanced, onDone, isWidget]);

  const set = (c: Corner) => (v: number) => setPower((p) => ({ ...p, [c]: v }));

  return (
    <div className="pt-toy">
      <Stage
        label={txt(
          "Power Triangle simulator",
          "Macht-Dreieck-Simulator",
          "Symulator Trójkąta Władzy",
          lang,
        )}
      >
        <TownScene lang={lang} power={power} fill={balanced ? FILL.balanced : FILL.off} />
      </Stage>
      <p className={balanced ? "pt-status is-balanced" : "pt-status"} aria-live="polite">
        {stateMessage(state, lang)}
      </p>
      <div className="pt-sliders">
        {CORNERS.map((c) => (
          <Slider
            key={c}
            label={cornerName(c, lang)}
            value={power[c]}
            min={10}
            max={100}
            step={5}
            onChange={set(c)}
          />
        ))}
      </div>
      {isWidget && onWidgetAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer(balanced)} />
        </div>
      )}
    </div>
  );
}
