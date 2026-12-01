import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import "./dictatorship.css";

export const MAX_DAYS = 7;

/** How full the cellars are (0 to 100) after some days. A crack that nobody reports keeps growing. */
export function cellarWater(days: number, speaksUp: boolean): number {
  if (speaksUp) return Math.min(days, 1) * 10;
  return Math.min(days * 15, 100);
}

/** The pipe is mended the day after Sam speaks up. */
export function pipeFixed(days: number, speaksUp: boolean): boolean {
  return speaksUp && days >= 1;
}

/** The question is solved when six days have passed and the cellar is almost dry. */
export function isSolved(days: number, speaksUp: boolean): boolean {
  return days === 6 && cellarWater(days, speaksUp) <= 20;
}

const words: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Cracked pipe toy",
    quiet: "Sam stays quiet",
    speak: "Sam speaks up",
    days: "Days",
    water: "Water in the cellars",
    cracked: "Pipe: cracked",
    fixed: "Pipe: fixed",
    quizPrompt: "Make the cellars almost dry after six days. Then press Check.",
    toyPrompt: "Try both: Sam quiet and Sam speaking up.",
  },
  de: {
    stage: "Spielzeug zum Rohrbruch",
    quiet: "Sam schweigt",
    speak: "Sam meldet sich",
    days: "Tage",
    water: "Wasser in den Kellern",
    cracked: "Rohr: gesprungen",
    fixed: "Rohr: repariert",
    quizPrompt: "Mach die Keller nach sechs Tagen fast trocken. Drücke dann auf Prüfen.",
    toyPrompt: "Probiere beides: Sam schweigt und Sam meldet sich.",
  },
  pl: {
    stage: "Zabawa z pękniętą rurą",
    quiet: "Sam milczy",
    speak: "Sam się odzywa",
    days: "Dni",
    water: "Woda w piwnicach",
    cracked: "Rura: pęknięta",
    fixed: "Rura: naprawiona",
    quizPrompt: "Zrób tak, by po sześciu dniach piwnice były prawie suche. Potem naciśnij Sprawdź.",
    toyPrompt: "Wypróbuj oba sposoby: Sam milczy i Sam się odzywa.",
  },
};

export function DictatorshipToy({
  lang,
  mode = "toy",
  onDone,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: (correct?: boolean) => void;
}) {
  const [days, setDays] = useState(mode === "quiz" ? 3 : 0);
  const [speaksUp, setSpeaksUp] = useState(false);
  const [seen, setSeen] = useState({ quiet: false, speak: false });
  const w = words[lang];
  const water = cellarWater(days, speaksUp);
  const fixed = pipeFixed(days, speaksUp);

  // Toy: done once the child has watched three or more days pass in both towns.
  useEffect(() => {
    if (days < 3) return;
    const key = speaksUp ? "speak" : "quiet";
    if (!seen[key]) setSeen({ ...seen, [key]: true });
  }, [days, speaksUp, seen]);
  useEffect(() => {
    if (mode === "toy" && seen.quiet && seen.speak) onDone?.();
  }, [mode, seen, onDone]);

  return (
    <Stage label={w.stage}>
      <div className="dict-toy">
        <div className="dict-cellar" role="img" aria-label={`${w.water}: ${water}%`}>
          <div className="dict-street">
            <span className={fixed ? "dict-pipe dict-pipe-fixed" : "dict-pipe"}>
              {fixed ? w.fixed : w.cracked}
            </span>
          </div>
          <div className="dict-hole">
            <div className="dict-water" style={{ height: `${water}%` }} />
          </div>
        </div>
        <div className="dict-controls">
          <strong className="dict-readout">
            {w.water}: {water}%
          </strong>
          <div className="dict-toggle">
            <ToyButton onClick={() => setSpeaksUp(false)} pressed={!speaksUp}>
              {w.quiet}
            </ToyButton>
            <ToyButton onClick={() => setSpeaksUp(true)} pressed={speaksUp}>
              {w.speak}
            </ToyButton>
          </div>
          <Slider label={w.days} value={days} min={0} max={MAX_DAYS} onChange={setDays} />
        </div>
      </div>
      <div className="dict-prompt">{mode === "toy" ? w.toyPrompt : w.quizPrompt}</div>
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onDone?.(isSolved(days, speaksUp))} />
        </div>
      )}
    </Stage>
  );
}
