import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import { Newspaper, Rose, Scales, Shield } from "./ww2.diagrams";
import "./ww2.css";

export type Pillars = { news: boolean; equal: boolean; courage: boolean };
export type PillarKey = keyof Pillars;

export const NO_PILLARS: Pillars = { news: false, equal: false, courage: false };

export function countUp(p: Pillars): number {
  return (p.news ? 1 : 0) + (p.equal ? 1 : 0) + (p.courage ? 1 : 0);
}

/** The roof is level and the shield glows only when all three pillars stand. */
export function isProtected(p: Pillars): boolean {
  return countUp(p) === 3;
}

/** Kept for the shared history mechanics test (history.test.ts): a score for the pillars that stand. */
export function calcHumanRightsDefense(speech: boolean, equalRights: boolean, courage: boolean) {
  const count = countUp({ news: speech, equal: equalRights, courage });
  return { libertyScore: Math.round((count / 3) * 100), isFullyDefended: count === 3 };
}

/** The quiz: the rulers closed the free newspapers, so only the free news pillar should stand. */
export function isNewsOnly(p: Pillars): boolean {
  return p.news && !p.equal && !p.courage;
}

const UP_HEIGHT = 104;
const DOWN_HEIGHT = 40;
const GROUND = 176;
const PILLAR_X: Record<PillarKey, number> = { news: 62, equal: 170, courage: 278 };
const ORDER: PillarKey[] = ["news", "equal", "courage"];

/** Top edge of a pillar: the roof beam rests on it. */
export function pillarTop(up: boolean): number {
  return GROUND - (up ? UP_HEIGHT : DOWN_HEIGHT);
}

const words = {
  en: {
    stage: "Pillars that protect human dignity",
    news: "Free news",
    equal: "Equal rights",
    courage: "Civil courage",
    count: (n: number) => `Pillars standing: ${n} of 3`,
    protectedMsg: "The roof is level and the shield glows. Dignity is protected.",
    partial: "The roof sags where a pillar is missing.",
    toyPrompt: "Tap a pillar to raise or lower it. Watch the roof.",
    quizPrompt: "Raise the right pillar, then press Check.",
    up: "up",
    down: "down",
  },
  de: {
    stage: "Säulen, die die Menschenwürde schützen",
    news: "Freie Presse",
    equal: "Gleiche Rechte",
    courage: "Zivilcourage",
    count: (n: number) => `Säulen, die stehen: ${n} von 3`,
    protectedMsg: "Das Dach ist gerade und der Schild leuchtet. Die Würde ist geschützt.",
    partial: "Das Dach hängt durch, wo eine Säule fehlt.",
    toyPrompt: "Tippe auf eine Säule, um sie zu heben oder zu senken. Schau auf das Dach.",
    quizPrompt: "Stelle die richtige Säule auf und drücke dann auf Prüfen.",
    up: "oben",
    down: "unten",
  },
  pl: {
    stage: "Filary chroniące godność człowieka",
    news: "Wolna prasa",
    equal: "Równe prawa",
    courage: "Odwaga cywilna",
    count: (n: number) => `Stojące filary: ${n} z 3`,
    protectedMsg: "Dach jest równy, a tarcza świeci. Godność jest chroniona.",
    partial: "Dach się zapada tam, gdzie brakuje filaru.",
    toyPrompt: "Dotknij filaru, żeby go podnieść lub opuścić. Patrz na dach.",
    quizPrompt: "Podnieś właściwy filar, a potem naciśnij Sprawdź.",
    up: "w górze",
    down: "na dole",
  },
} as const;

function PillarIcon({
  which,
  x,
  y,
  size,
}: {
  which: PillarKey;
  x: number;
  y: number;
  size: number;
}) {
  if (which === "news") return <Newspaper x={x} y={y} size={size} />;
  if (which === "equal") return <Scales x={x} y={y} size={size} />;
  return <Rose x={x} y={y} size={size} />;
}

export function Monument({ pillars, label }: { pillars: Pillars; label: string }) {
  const top = (k: PillarKey) => pillarTop(pillars[k]);
  const beam = `M${PILLAR_X.news - 34} ${top("news")} L${PILLAR_X.equal} ${top("equal")} L${PILLAR_X.courage + 34} ${top("courage")}`;
  const done = isProtected(pillars);
  return (
    <svg className="ww2-monument" viewBox="0 0 340 200" role="img" aria-label={label}>
      <rect className="ww2-sky" width="340" height="200" rx="20" />
      <rect className="ww2-ground" y={GROUND} width="340" height="24" />
      {ORDER.map((k) => {
        const h = pillars[k] ? UP_HEIGHT : DOWN_HEIGHT;
        return (
          <g key={k}>
            <rect
              className={pillars[k] ? "ww2-pillar ww2-pillar-up" : "ww2-pillar"}
              x={PILLAR_X[k] - 25}
              y={GROUND - h}
              width="50"
              height={h}
              rx="6"
            />
            <PillarIcon which={k} x={PILLAR_X[k] - 17} y={GROUND - h + 6} size={34} />
          </g>
        );
      })}
      <path className="ww2-beam" d={beam} />
      <Shield x={170 - 24} y={top("equal") - 52} size={48} glow={done} />
    </svg>
  );
}

export function Ww2Toy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}) {
  const [pillars, setPillars] = useState<Pillars>(NO_PILLARS);
  const w = words[lang];
  const n = countUp(pillars);
  const done = isProtected(pillars);

  useEffect(() => {
    if (mode === "toy" && done) onDone?.();
  }, [mode, done, onDone]);

  const flip = (k: PillarKey) => setPillars((p) => ({ ...p, [k]: !p[k] }));

  return (
    <Stage label={w.stage}>
      <div className="ww2-toy">
        <Monument pillars={pillars} label={w.stage} />
        <div className="ww2-controls">
          <strong className="ww2-count" aria-live="polite">
            {w.count(n)}
          </strong>
          <div className="ww2-buttons">
            {ORDER.map((k) => (
              <ToyButton key={k} onClick={() => flip(k)} pressed={pillars[k]}>
                {w[k]}
                <span className="ww2-state">: {pillars[k] ? w.up : w.down}</span>
              </ToyButton>
            ))}
          </div>
          <p className={done ? "ww2-status ww2-status-done" : "ww2-status"}>
            {mode === "quiz"
              ? w.quizPrompt
              : done
                ? w.protectedMsg
                : n === 0
                  ? w.toyPrompt
                  : w.partial}
          </p>
        </div>
      </div>
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer?.(isNewsOnly(pillars))} />
        </div>
      )}
    </Stage>
  );
}
