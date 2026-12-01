import { useState, type ReactNode } from "react";
import type { Lang } from "../progress";
import { CheckButton } from "../lesson/toolkit";
import { Shoe } from "../components/icons";
import {
  BookPicture,
  DiaryPicture,
  FilmPicture,
  MapPicture,
  SealPicture,
  TickPicture,
} from "./whyhistory.diagrams";
import "./whyhistory.css";

type L3 = { en: string; de: string; pl: string };

/** What each clue helps us learn. Used by the toy and by the tests. */
export const CLUES = [
  { id: "diary", target: "feeling" },
  { id: "map", target: "route" },
  { id: "seal", target: "promise" },
  { id: "shoe", target: "wore" },
] as const;

/** Shown in this order, which is not the clue order, so the pairs are not side by side. */
export const TARGET_ORDER = ["promise", "wore", "feeling", "route"] as const;

type ClueId = (typeof CLUES)[number]["id"];
type TargetId = (typeof CLUES)[number]["target"];

export function calcHistoryInsights(matches: Record<string, string>) {
  const correctCount = CLUES.filter((clue) => matches[clue.id] === clue.target).length;
  return {
    correctCount,
    insightsScore: correctCount * 25,
    isFullyDecoded: correctCount === CLUES.length,
  };
}

/** The question widget: the clues that were made at the time are the right ones. */
export const SORT_ITEMS = [
  { id: "diary", madeThen: true },
  { id: "film", madeThen: false },
  { id: "shoe", madeThen: true },
  { id: "book", madeThen: false },
] as const;

export function isSortCorrect(selected: ReadonlySet<string>) {
  return SORT_ITEMS.every((item) => selected.has(item.id) === item.madeThen);
}

const names: Record<string, L3> = {
  diary: { en: "Diary", de: "Tagebuch", pl: "Pamiętnik" },
  map: { en: "Map", de: "Karte", pl: "Mapa" },
  seal: { en: "Seal", de: "Siegel", pl: "Pieczęć" },
  shoe: { en: "Old shoe", de: "Alter Schuh", pl: "Stary but" },
  film: { en: "Film", de: "Film", pl: "Film" },
  book: { en: "Book", de: "Buch", pl: "Książka" },
};

const targets: Record<TargetId, L3> = {
  feeling: {
    en: "What someone felt",
    de: "Was jemand fühlte",
    pl: "Co ktoś czuł",
  },
  route: {
    en: "Where people went",
    de: "Wohin Menschen gingen",
    pl: "Dokąd ludzie szli",
  },
  promise: {
    en: "Who made a promise",
    de: "Wer ein Versprechen gab",
    pl: "Kto złożył obietnicę",
  },
  wore: {
    en: "What people wore",
    de: "Was Menschen trugen",
    pl: "Co ludzie nosili",
  },
};

const explain: Record<ClueId, L3> = {
  diary: {
    en: "A diary shows what someone felt that day.",
    de: "Ein Tagebuch zeigt, was jemand an dem Tag fühlte.",
    pl: "Pamiętnik pokazuje, co ktoś czuł danego dnia.",
  },
  map: {
    en: "A map shows where people went.",
    de: "Eine Karte zeigt, wohin Menschen gingen.",
    pl: "Mapa pokazuje, dokąd ludzie szli.",
  },
  seal: {
    en: "A seal shows who agreed to a promise.",
    de: "Ein Siegel zeigt, wer einem Versprechen zugestimmt hat.",
    pl: "Pieczęć pokazuje, kto zgodził się na obietnicę.",
  },
  shoe: {
    en: "A shoe shows what people wore.",
    de: "Ein Schuh zeigt, was Menschen trugen.",
    pl: "But pokazuje, co ludzie nosili.",
  },
};

const tags = {
  past: { en: "from long ago", de: "von früher", pl: "sprzed wielu lat" },
  present: {
    en: "made this year",
    de: "in diesem Jahr gemacht",
    pl: "z tego roku",
  },
} as const;

const words = {
  en: {
    start: "Tap a clue, then tap what it tells us.",
    pickTarget: "Now tap what it tells us.",
    tryAnother: "Not this one. Try another.",
    pickClueFirst: "Tap a clue first.",
    matched: (n: number) => `${n} of 4 matched`,
    allDone: "All four clues matched.",
    clues: "Clues",
    meanings: "What they tell us",
    sortDone: "Yes. These were made at the time.",
    sortAgain: "Look again. Which clues were made at the time?",
    sortStart: "Tap every clue made at the time.",
  },
  de: {
    start: "Tippe auf eine Spur, dann darauf, was sie uns zeigt.",
    pickTarget: "Tippe jetzt darauf, was sie uns zeigt.",
    tryAnother: "Die passt nicht. Probier eine andere.",
    pickClueFirst: "Tippe zuerst auf eine Spur.",
    matched: (n: number) => `${n} von 4 zugeordnet`,
    allDone: "Alle vier Spuren sind zugeordnet.",
    clues: "Spuren",
    meanings: "Was sie uns zeigen",
    sortDone: "Ja. Diese sind zu der Zeit entstanden.",
    sortAgain: "Schau noch mal. Welche Spuren sind zu der Zeit entstanden?",
    sortStart: "Tippe jede Spur an, die zu der Zeit entstanden ist.",
  },
  pl: {
    start: "Dotknij śladu, potem tego, co nam pokazuje.",
    pickTarget: "Teraz dotknij tego, co nam pokazuje.",
    tryAnother: "To nie to. Spróbuj innego.",
    pickClueFirst: "Najpierw dotknij śladu.",
    matched: (n: number) => `${n} z 4 dopasowane`,
    allDone: "Wszystkie cztery ślady dopasowane.",
    clues: "Ślady",
    meanings: "Co nam pokazują",
    sortDone: "Tak. Te powstały w tamtych czasach.",
    sortAgain: "Spójrz jeszcze raz. Które ślady powstały w tamtych czasach?",
    sortStart: "Dotknij każdego śladu z tamtych czasów.",
  },
} as const;

function Picture({ id }: { id: string }) {
  let art: ReactNode;
  if (id === "diary") art = <DiaryPicture size={100} />;
  else if (id === "map") art = <MapPicture size={100} />;
  else if (id === "seal") art = <SealPicture size={100} />;
  else if (id === "shoe") art = <Shoe size={100} />;
  else if (id === "film") art = <FilmPicture size={100} />;
  else art = <BookPicture size={100} />;
  return (
    <svg className="whyhistory-picture" viewBox="0 0 100 100" aria-hidden="true">
      {art}
    </svg>
  );
}

interface WhyHistoryToyProps {
  lang: Lang;
  onDone?: () => void;
}

/** Free-play toy: match each clue from the museum box to what it tells us. */
export function WhyHistoryToy({ lang, onDone }: WhyHistoryToyProps) {
  const [selected, setSelected] = useState<ClueId | null>(null);
  const [found, setFound] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const w = words[lang];
  const foundCount = Object.keys(found).length;
  const allFound = foundCount === CLUES.length;
  const takenTargets = new Set(Object.values(found));

  function pickClue(id: ClueId) {
    if (found[id]) {
      setMessage(explain[id][lang]);
      return;
    }
    setSelected(selected === id ? null : id);
    setMessage(selected === id ? null : w.pickTarget);
  }

  function pickTarget(target: TargetId) {
    if (takenTargets.has(target)) return;
    if (!selected) {
      setMessage(w.pickClueFirst);
      return;
    }
    const clue = CLUES.find((c) => c.id === selected);
    if (clue && clue.target === target) {
      const next = { ...found, [clue.id]: target };
      setFound(next);
      setSelected(null);
      if (Object.keys(next).length === CLUES.length) {
        setMessage(w.allDone);
        onDone?.();
      } else {
        setMessage(explain[clue.id][lang]);
      }
    } else {
      setMessage(w.tryAnother);
    }
  }

  return (
    <div className="whyhistory-wrap">
      <div className="whyhistory-toy-head">
        <strong>{w.matched(foundCount)}</strong>
      </div>
      <div className="whyhistory-columns">
        <div className="whyhistory-column" role="group" aria-label={w.clues}>
          {CLUES.map((clue) => {
            const done = Boolean(found[clue.id]);
            const cls = [
              "whyhistory-card",
              "whyhistory-clue",
              selected === clue.id ? "is-selected" : "",
              done ? "is-found" : "",
            ]
              .join(" ")
              .trim();
            return (
              <button
                key={clue.id}
                type="button"
                className={cls}
                aria-pressed={selected === clue.id}
                onClick={() => pickClue(clue.id)}
              >
                <Picture id={clue.id} />
                <span className="whyhistory-card-text">{names[clue.id][lang]}</span>
                {done && (
                  <svg className="whyhistory-tick" viewBox="0 0 100 100" aria-hidden="true">
                    <TickPicture size={100} />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
        <div className="whyhistory-column" role="group" aria-label={w.meanings}>
          {TARGET_ORDER.map((target) => {
            const done = takenTargets.has(target);
            return (
              <button
                key={target}
                type="button"
                className={
                  done
                    ? "whyhistory-card whyhistory-target is-found"
                    : "whyhistory-card whyhistory-target"
                }
                aria-disabled={done}
                onClick={() => pickTarget(target)}
              >
                <span className="whyhistory-card-text">{targets[target][lang]}</span>
                {done && (
                  <svg className="whyhistory-tick" viewBox="0 0 100 100" aria-hidden="true">
                    <TickPicture size={100} />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>
      <p
        className={allFound ? "whyhistory-note is-ready" : "whyhistory-note"}
        role="status"
        aria-live="polite"
      >
        {message ?? w.start}
      </p>
    </div>
  );
}

interface SourceSortProps {
  lang: Lang;
  onAnswer: (correct: boolean) => void;
}

/** Question widget: tap the clues made at the time, then press Check. Retry is always possible. */
export function SourceSort({ lang, onAnswer }: SourceSortProps) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [result, setResult] = useState<"right" | "again" | null>(null);
  const w = words[lang];

  function toggle(id: string) {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelected(next);
    setResult(null);
  }

  function check() {
    const correct = isSortCorrect(selected);
    setResult(correct ? "right" : "again");
    onAnswer(correct);
  }

  return (
    <div className="whyhistory-wrap whyhistory-sort">
      <div className="whyhistory-sort-grid">
        {SORT_ITEMS.map((item) => {
          const on = selected.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              className={
                on
                  ? "whyhistory-card whyhistory-pick is-selected"
                  : "whyhistory-card whyhistory-pick"
              }
              aria-pressed={on}
              onClick={() => toggle(item.id)}
            >
              <Picture id={item.id} />
              <span className="whyhistory-card-text">
                {names[item.id][lang]}
                <small>{(item.madeThen ? tags.past : tags.present)[lang]}</small>
              </span>
              {on && (
                <svg className="whyhistory-tick" viewBox="0 0 100 100" aria-hidden="true">
                  <TickPicture size={100} />
                </svg>
              )}
            </button>
          );
        })}
      </div>
      <CheckButton lang={lang} onClick={check} />
      <p
        className={result === "right" ? "whyhistory-note is-ready" : "whyhistory-note"}
        role="status"
        aria-live="polite"
      >
        {result === "right" ? w.sortDone : result === "again" ? w.sortAgain : w.sortStart}
      </p>
    </div>
  );
}
