import { useEffect, useState } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import { KitIcon } from "../components/KitIcon";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";
import { Chest, WishIcon, type WishKind } from "./democracy.diagrams";
import "./democracy.css";

export const TOTAL_COINS = 10;
export const MIN_SHARE = 2;

/** The chest holds ten coins. Everyone needs at least two, and the chest must be empty. */
export function calcShare(shares: number[]) {
  const left = TOTAL_COINS - shares.reduce((sum, n) => sum + n, 0);
  const happy = shares.map((n) => n >= MIN_SHARE);
  return { left, happy, done: left === 0 && happy.every(Boolean) };
}

const WHO = ["Finn", "Bea", "Pip"] as const;
const KINDS: WishKind[] = ["lamp", "grain", "park"];

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "The town chest and three wishes",
    lamp: "Finn: lighthouse lamp",
    grain: "Bea: grain store",
    park: "Pip: safe park",
    more: "More coins for",
    fewer: "Fewer coins for",
    first: "Press plus to give a coin from the chest. Everyone needs at least two.",
    keep: "Keep going until the chest is empty and everyone smiles.",
    stuck: "The chest is empty. Take a coin back from one person and give it to someone sad.",
    done: "Everyone has at least two coins. That is a compromise.",
  },
  de: {
    stage: "Die Dorftruhe und drei Wünsche",
    lamp: "Finn: Leuchtturmlampe",
    grain: "Bea: Kornspeicher",
    park: "Pip: sicherer Park",
    more: "Mehr Münzen für",
    fewer: "Weniger Münzen für",
    first: "Tippe auf Plus, um eine Münze aus der Truhe zu geben. Jeder braucht mindestens zwei.",
    keep: "Mach weiter, bis die Truhe leer ist und alle lächeln.",
    stuck:
      "Die Truhe ist leer. Nimm einer Person eine Münze weg und gib sie jemandem, der traurig ist.",
    done: "Alle haben mindestens zwei Münzen. Das ist ein Kompromiss.",
  },
  pl: {
    stage: "Skrzynia miasteczka i trzy życzenia",
    lamp: "Finn: lampa latarni",
    grain: "Bea: spichlerz",
    park: "Pip: bezpieczny park",
    more: "Więcej monet dla",
    fewer: "Mniej monet dla",
    first: "Naciśnij plus, żeby dać monetę ze skrzyni. Każdy potrzebuje co najmniej dwóch.",
    keep: "Rób tak dalej, aż skrzynia będzie pusta, a wszyscy się uśmiechną.",
    stuck: "Skrzynia jest pusta. Zabierz monetę jednej osobie i daj ją komuś smutnemu.",
    done: "Każdy ma co najmniej dwie monety. To jest kompromis.",
  },
};

function Pile({ x, count }: { x: number; count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Obj key={i} name="coin" x={x + (i % 4) * 37} y={236 - Math.floor(i / 4) * 36} w={34} />
      ))}
    </>
  );
}

export function DemocracyToy({
  lang,
  onDone,
  isWidget = false,
  onWidgetAnswer,
}: {
  lang: Lang;
  onDone?: () => void;
  isWidget?: boolean;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const [shares, setShares] = useState([0, 0, 0]);
  const text = copy[lang];
  const result = calcShare(shares);

  useEffect(() => {
    if (!isWidget && result.done) onDone?.();
  }, [isWidget, onDone, result.done]);

  const change = (index: number, delta: number) =>
    setShares((current) => current.map((n, i) => (i === index ? n + delta : n)));

  const prompt = result.done
    ? text.done
    : result.left === 0
      ? text.stuck
      : shares.some((n) => n > 0)
        ? text.keep
        : text.first;

  return (
    <div className="democracy-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <g transform="translate(6 96) scale(1.2)">
            <Chest />
          </g>
          {Array.from({ length: result.left }, (_, i) => (
            <Obj key={i} name="coin" x={10 + (i % 4) * 26} y={74 - Math.floor(i / 4) * 28} w={26} />
          ))}
          <text className="democracy-count" x={65} y={222} textAnchor="middle">
            {result.left}
          </text>
          {WHO.map((who, i) => {
            const x0 = 170 + i * 155;
            return (
              <g key={who}>
                <g transform={`translate(${x0 + 36} 0) scale(1.05)`}>
                  <WishIcon kind={KINDS[i]} />
                </g>
                <CastPerson
                  who={who}
                  x={x0 + 17}
                  y={74}
                  size={125}
                  mood={result.happy[i] ? "happy" : "sad"}
                />
                <Pile x={x0 + 7} count={shares[i]} />
              </g>
            );
          })}
        </DiagramCanvas>
      </Stage>
      <div className="democracy-controls">
        {WHO.map((who, i) => (
          <div key={who} className="democracy-card" data-happy={result.happy[i]}>
            <span className="democracy-card-name">{text[KINDS[i]]}</span>
            <div className="democracy-card-row">
              <ToyButton onClick={() => change(i, -1)} disabled={shares[i] === 0}>
                <KitIcon name="minus" label={`${text.fewer} ${who}`} />
              </ToyButton>
              <span className="democracy-card-count">{shares[i]}</span>
              <ToyButton onClick={() => change(i, 1)} disabled={result.left === 0}>
                <KitIcon name="plus" label={`${text.more} ${who}`} />
              </ToyButton>
            </div>
          </div>
        ))}
      </div>
      {isWidget ? (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(result.done)} />
        </div>
      ) : (
        <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      )}
    </div>
  );
}
