import { useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, ToyButton } from "../lesson/toolkit";
import { CharkhaWheel } from "./independence.diagrams";
import "./independence.css";

export function calcThreadProgress(turns: number) {
  const spools = Math.min(3, turns);
  return { spools, ready: spools === 3 };
}

/** Kept for the Group 5 mechanics test while the toy uses the clearer thread progress state. */
export function calcSatyagrahaSpool(spools: number) {
  const progress = calcThreadProgress(spools);
  return { solidarity: Math.round((progress.spools / 3) * 100), isFree: progress.ready };
}

interface IndependenceToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

const copy = {
  en: {
    turn: "Turn the wheel",
    progress: "Thread on the spools",
    ready: "All three spools have thread.",
    tryMore: "Keep turning until every spool has thread.",
    checkedReady: "The thread is ready for cloth.",
  },
  de: {
    turn: "Drehe das Rad",
    progress: "Garn auf den Spulen",
    ready: "Alle drei Spulen haben Garn.",
    tryMore: "Drehe weiter, bis jede Spule Garn hat.",
    checkedReady: "Das Garn ist bereit für Stoff.",
  },
  pl: {
    turn: "Obróć koło",
    progress: "Nić na szpulkach",
    ready: "Wszystkie trzy szpulki mają nić.",
    tryMore: "Obracaj dalej, aż każda szpulka ma nić.",
    checkedReady: "Nić jest gotowa na materiał.",
  },
} as const;

function Spool({ filled }: { filled: boolean }) {
  return (
    <span
      className={filled ? "independence-spool independence-spool-filled" : "independence-spool"}
    >
      <span className="independence-spool-thread" />
    </span>
  );
}

export function IndependenceToy({ lang, mode = "toy", onDone, onAnswer }: IndependenceToyProps) {
  const [turns, setTurns] = useState(0);
  const [checked, setChecked] = useState<"ready" | "more" | null>(null);
  const { spools, ready } = calcThreadProgress(turns);
  const words = copy[lang];

  function turnWheel() {
    const next = Math.min(3, turns + 1);
    setTurns(next);
    if (mode === "toy" && next === 3) onDone?.();
    setChecked(null);
  }

  function check() {
    const correct = ready;
    setChecked(correct ? "ready" : "more");
    if (mode === "quiz") onAnswer?.(correct);
  }

  return (
    <div className="independence-toy">
      <div className="independence-toy-stage" aria-label={words.progress}>
        <svg viewBox="0 0 340 180" role="img" aria-label={words.progress}>
          <path d="M0 136 C92 120 218 150 340 124 V180 H0 Z" fill="var(--color-ground)" />
          <CharkhaWheel x={24} y={34} size={140} turns={turns} />
          <path
            className={
              turns > 0 ? "independence-thread independence-thread-visible" : "independence-thread"
            }
            d="M150 91 C182 64 205 114 228 91"
          />
          <g transform="translate(218 72)">
            {[0, 1, 2].map((index) => (
              <g key={index} transform={`translate(${index * 35} 0)`}>
                <rect
                  width="18"
                  height="58"
                  rx="8"
                  fill="var(--color-surface)"
                  stroke="var(--color-ink)"
                  strokeWidth="3"
                />
                {index < spools && (
                  <rect x="4" y="8" width="10" height="42" rx="5" fill="var(--color-teal)" />
                )}
              </g>
            ))}
          </g>
        </svg>
        <div className="independence-toy-progress" aria-live="polite">
          <strong>{words.progress}</strong>
          <span className="independence-spools" aria-label={`${spools} of 3`}>
            <Spool filled={spools >= 1} />
            <Spool filled={spools >= 2} />
            <Spool filled={spools >= 3} />
          </span>
        </div>
      </div>

      <ToyButton onClick={turnWheel} disabled={ready} hint={!ready}>
        {words.turn}
      </ToyButton>

      <p
        className={ready ? "independence-status independence-status-ready" : "independence-status"}
      >
        {ready ? words.ready : words.tryMore}
      </p>

      {mode === "quiz" && (
        <div className="independence-check">
          <CheckButton lang={lang} onClick={check} />
          {checked && (
            <p
              className={
                checked === "ready"
                  ? "independence-feedback independence-feedback-ready"
                  : "independence-feedback"
              }
              role="status"
            >
              {checked === "ready" ? words.checkedReady : words.tryMore}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
