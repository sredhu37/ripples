import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Stage } from "../lesson/toolkit";
import { Figure, SUBJECT_ROBE, SubjectIcon, type Subject } from "./mughals.diagrams";
import "./mughals.css";

export function calcImperialHarmony(scholarCount: number, listensToAll: boolean) {
  if (!listensToAll) {
    return {
      harmony: 20,
      prosperity: 30,
      arts: 30,
      status: "conflict" as const,
    };
  }
  const harmony = Math.min(100, scholarCount * 25);
  const prosperity = 20 + scholarCount * 20;
  const arts = 20 + scholarCount * 20;
  const status = (harmony >= 100 ? "harmony" : "growing") as "harmony" | "growing";
  return { harmony, prosperity, arts, status };
}

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const SUBJECTS: { id: Subject; en: string; de: string; pl: string }[] = [
  { id: "philosophy", en: "Philosophy", de: "Philosophie", pl: "Filozofia" },
  { id: "astronomy", en: "Astronomy", de: "Astronomie", pl: "Astronomia" },
  { id: "farming", en: "Farming", de: "Landbau", pl: "Rolnictwo" },
  { id: "trade", en: "Trade", de: "Handel", pl: "Handel" },
];

/** Seat spots around the round table, left to right. */
const SEATS = [
  { x: 20, y: 24 },
  { x: 112, y: 8 },
  { x: 204, y: 8 },
  { x: 296, y: 24 },
];

const METERS = [
  {
    key: "harmony",
    en: "Harmony",
    de: "Eintracht",
    pl: "Zgoda",
    color: "var(--color-teal)",
  },
  {
    key: "prosperity",
    en: "Wealth",
    de: "Wohlstand",
    pl: "Dobrobyt",
    color: "var(--color-sun)",
  },
  {
    key: "arts",
    en: "Arts",
    de: "Kunst",
    pl: "Sztuka",
    color: "var(--color-accent)",
  },
] as const;

interface MughalsToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

export function MughalsToy({ lang, mode = "toy", onDone, onAnswer }: MughalsToyProps) {
  const [seated, setSeated] = useState<Subject[]>(mode === "quiz" ? ["astronomy"] : []);
  const [listens, setListens] = useState(mode !== "quiz");

  const result = calcImperialHarmony(seated.length, listens);
  const isCorrect = seated.length === 4 && listens;

  useEffect(() => {
    if (mode === "toy" && isCorrect) onDone?.();
  }, [mode, isCorrect, onDone]);

  const toggle = (id: Subject) => {
    setSeated((list) => (list.includes(id) ? list.filter((s) => s !== id) : [...list, id]));
  };

  const message = !listens
    ? txt(
        "When a ruler only commands, the wise people stay silent and trade slows down.",
        "Wenn ein Herrscher nur befiehlt, schweigen die Gelehrten und der Handel stockt.",
        "Gdy władca tylko rozkazuje, mądrzy milczą, a handel zwalnia.",
        lang,
      )
    : isCorrect
      ? txt(
          "Everyone shares what they know. Harmony grows.",
          "Alle teilen, was sie wissen. Die Eintracht wächst.",
          "Wszyscy dzielą się wiedzą. Zgoda rośnie.",
          lang,
        )
      : txt(
          `Invite all four wise people. ${seated.length} of 4 are at the table.`,
          `Lade alle vier Gelehrten ein. ${seated.length} von 4 sind am Tisch.`,
          `Zaproś wszystkich czworo mądrych. ${seated.length} z 4 jest przy stole.`,
          lang,
        );

  return (
    <div className="mughals-wrap">
      <Stage label={txt("The council table", "Der Beratungstisch", "Stół rady", lang)}>
        <svg viewBox="0 0 400 170" width="100%" aria-hidden="true">
          {SUBJECTS.map((s, i) => {
            const spot = SEATS[i];
            return seated.includes(s.id) ? (
              <g key={s.id}>
                <Figure
                  x={spot.x}
                  y={spot.y + 20}
                  size={78}
                  robe={SUBJECT_ROBE[s.id]}
                  muted={!listens}
                />
                {listens && <SubjectIcon kind={s.id} x={spot.x + 24} y={spot.y - 6} size={30} />}
              </g>
            ) : (
              <ellipse
                key={s.id}
                cx={spot.x + 39}
                cy={spot.y + 96}
                rx={30}
                ry={10}
                fill="none"
                stroke="var(--color-ink-subtle)"
                strokeWidth={3}
                strokeDasharray="6 5"
              />
            );
          })}
          <ellipse
            cx={200}
            cy={136}
            rx={185}
            ry={28}
            fill={
              result.status === "conflict" ? "var(--color-accent-tint)" : "var(--color-sun-tint)"
            }
            stroke="var(--color-ink)"
            strokeWidth={4}
          />
        </svg>
        <div className="mughals-meters">
          {METERS.map((m) => (
            <div key={m.key} className="mughals-meter">
              <span className="mughals-meter-label">{txt(m.en, m.de, m.pl, lang)}</span>
              <div className="mughals-bar">
                <div
                  className="mughals-fill"
                  style={{
                    width: `${Math.max(6, result[m.key])}%`,
                    background: m.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </Stage>

      <div
        className="mughals-row"
        role="group"
        aria-label={txt(
          "Who sits at the table",
          "Wer am Tisch sitzt",
          "Kto siedzi przy stole",
          lang,
        )}
      >
        {SUBJECTS.map((s) => {
          const on = seated.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              className={`choice-btn${on ? " selected" : ""}`}
              aria-pressed={on}
              onClick={() => toggle(s.id)}
            >
              <svg viewBox="0 0 30 30" width={26} height={26} aria-hidden="true">
                <SubjectIcon kind={s.id} x={0} y={0} size={30} />
              </svg>
              {txt(s.en, s.de, s.pl, lang)}
            </button>
          );
        })}
      </div>

      <div
        className="mughals-row"
        role="group"
        aria-label={txt("How Akbar leads", "Wie Akbar führt", "Jak Akbar rządzi", lang)}
      >
        <button
          type="button"
          className={`choice-btn${listens ? " selected" : ""}`}
          aria-pressed={listens}
          onClick={() => {
            setListens(true);
          }}
        >
          {txt(
            "Listen and Learn Together",
            "Zuhören und gemeinsam lernen",
            "Słuchaj i ucz się wspólnie",
            lang,
          )}
        </button>
        <button
          type="button"
          className={`choice-btn${!listens ? " selected" : ""}`}
          aria-pressed={!listens}
          onClick={() => {
            setListens(false);
          }}
        >
          {txt("Rule by Command Only", "Nur Befehle geben", "Rządź samymi rozkazami", lang)}
        </button>
      </div>

      <p className="mughals-message" role="status">
        {message}
      </p>

      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton
            lang={lang}
            onClick={() => {
              onAnswer?.(isCorrect);
            }}
          />
        </div>
      )}
    </div>
  );
}
