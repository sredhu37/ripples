import { useEffect, useState } from "react";
import { CastPerson } from "../components/cast";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";
import "./computers.css";

export function calcBinaryLogic(b3: boolean, b2: boolean, b1: boolean, b0: boolean, target = 5) {
  const val8 = b3 ? 8 : 0;
  const val4 = b2 ? 4 : 0;
  const val2 = b1 ? 2 : 0;
  const val1 = b0 ? 1 : 0;
  const decimal = val8 + val4 + val2 + val1;
  const binary = `${b3 ? 1 : 0}${b2 ? 1 : 0}${b1 ? 1 : 0}${b0 ? 1 : 0}`;
  const isMatch = decimal === target;

  return {
    val8,
    val4,
    val2,
    val1,
    decimal,
    binary,
    target,
    isMatch,
  };
}

/** The values of the four switches, left to right. */
export const SWITCH_VALUES = [8, 4, 2, 1] as const;

/** Bea's orders in the toy, in turn. The question asks for ten. */
export const TOY_ORDERS = [5, 9, 12, 7] as const;
export const WIDGET_ORDER = 10;

/** The order after this one. Unknown numbers start again at the first order. */
export function nextOrder(current: number): number {
  const i = TOY_ORDERS.indexOf(current as (typeof TOY_ORDERS)[number]);
  return TOY_ORDERS[(i + 1) % TOY_ORDERS.length];
}

type Bits = [boolean, boolean, boolean, boolean];
const ALL_OFF: Bits = [false, false, false, false];

const copy: Record<
  Lang,
  {
    stage: string;
    switchName: string;
    first: string;
    have: (n: number, target: number) => string;
    tooMany: (n: number, target: number) => string;
    done: (target: number) => string;
    next: string;
  }
> = {
  en: {
    stage: "Bea's bread order and four switches",
    switchName: "Switch",
    first: "Flip a switch. Each switch that is on adds loaves: 8, 4, 2 or 1.",
    have: (n, t) => `You have ${n} loaves. Bea needs ${t}.`,
    tooMany: (n, t) => `You have ${n} loaves. That is too many. Bea needs ${t}.`,
    done: (t) => `Yes! That is ${t} loaves. Four switches can make any number from 0 to 15.`,
    next: "New order",
  },
  de: {
    stage: "Beas Brotbestellung und vier Schalter",
    switchName: "Schalter",
    first:
      "Schalte einen Schalter um. Jeder Schalter, der an ist, zählt Brote dazu: 8, 4, 2 oder 1.",
    have: (n, t) => `Du hast ${n} Brote. Bea braucht ${t}.`,
    tooMany: (n, t) => `Du hast ${n} Brote. Das sind zu viele. Bea braucht ${t}.`,
    done: (t) =>
      `Ja! Das sind ${t} Brote. Mit vier Schaltern kannst du jede Zahl von 0 bis 15 machen.`,
    next: "Neue Bestellung",
  },
  pl: {
    stage: "Zamówienie Bei na chleb i cztery przełączniki",
    switchName: "Przełącznik",
    first: "Przestaw przełącznik. Każdy włączony dodaje bochenki: 8, 4, 2 albo 1.",
    have: (n, t) => `Masz teraz ${n}. Bea potrzebuje ${t}.`,
    tooMany: (n, t) => `Masz teraz ${n}. To za dużo. Bea potrzebuje ${t}.`,
    done: (t) => `Tak! To ${t}. Cztery przełączniki mogą pokazać każdą liczbę od 0 do 15.`,
    next: "Nowe zamówienie",
  },
};

const stateWord: Record<Lang, { on: string; off: string }> = {
  en: { on: "On", off: "Off" },
  de: { on: "An", off: "Aus" },
  pl: { on: "Wł.", off: "Wył." },
};

const GROUP_X = [190, 285, 380, 475];
const LOAF_W = 38;
const LOAF_STEP = 27;

function Loaves({ bits }: { bits: Bits }) {
  return (
    <>
      {SWITCH_VALUES.map((value, g) =>
        bits[g]
          ? Array.from({ length: value }, (_, i) => (
              <Obj
                key={`${value}-${i}`}
                name="bread"
                x={GROUP_X[g] - LOAF_W - 2 + (i % 2) * (LOAF_W + 4)}
                y={176 - (Math.floor(i / 2) + 1) * LOAF_STEP}
                w={LOAF_W}
              />
            ))
          : null,
      )}
    </>
  );
}

export function ComputersToy({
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
  const [bits, setBits] = useState<Bits>(ALL_OFF);
  const [target, setTarget] = useState<number>(isWidget ? WIDGET_ORDER : TOY_ORDERS[0]);
  const text = copy[lang];
  const { decimal, isMatch } = calcBinaryLogic(bits[0], bits[1], bits[2], bits[3], target);

  useEffect(() => {
    if (!isWidget && isMatch) onDone?.();
  }, [isWidget, isMatch, onDone]);

  const flip = (index: number) =>
    setBits((current) => current.map((b, i) => (i === index ? !b : b)) as Bits);

  const prompt = isMatch
    ? text.done(target)
    : decimal === 0
      ? text.first
      : decimal > target
        ? text.tooMany(decimal, target)
        : text.have(decimal, target);

  return (
    <div className="computers-toy">
      <Stage label={text.stage}>
        <svg className="diagram" viewBox="0 0 640 240" role="img" aria-label={text.stage}>
          <CastPerson who="Bea" x={-6} y={46} size={192} mood={isMatch ? "happy" : "think"} />
          <g>
            <rect
              x="14"
              y="8"
              width="132"
              height="52"
              rx="26"
              fill="var(--color-sun-tint)"
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
            <Obj name="bread" x={26} y={20} w={44} />
            <text className="computers-count" x="116" y="46" textAnchor="middle">
              {target}
            </text>
          </g>
          <Loaves bits={bits} />
          {SWITCH_VALUES.map((value, i) => (
            <g key={value}>
              <circle
                cx={GROUP_X[i]}
                cy="208"
                r="22"
                fill={bits[i] ? "var(--color-sun)" : "var(--color-surface-sunken)"}
                stroke="var(--color-ink)"
                strokeWidth="3"
              />
              <text className="computers-tag" x={GROUP_X[i]} y="217" textAnchor="middle">
                {value}
              </text>
            </g>
          ))}
          <g>
            <rect
              x="522"
              y="184"
              width="108"
              height="48"
              rx="24"
              fill={isMatch ? "var(--color-teal-tint)" : "var(--color-surface)"}
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
            <text className="computers-count" x="576" y="219" textAnchor="middle">
              {`= ${decimal}`}
            </text>
          </g>
        </svg>
      </Stage>
      <div className="computers-switches">
        {SWITCH_VALUES.map((value, i) => (
          <button
            key={value}
            type="button"
            className="computers-switch"
            aria-pressed={bits[i]}
            aria-label={`${text.switchName} ${value}`}
            onClick={() => flip(i)}
          >
            <span className="computers-switch-value">{value}</span>
            <span className="computers-switch-track" aria-hidden="true">
              <span className="computers-switch-knob" />
            </span>
            <span className="computers-switch-state">
              {bits[i] ? "1" : "0"} {bits[i] ? stateWord[lang].on : stateWord[lang].off}
            </span>
          </button>
        ))}
      </div>
      {isWidget ? (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(isMatch)} />
        </div>
      ) : (
        <div className="computers-prompt-row">
          <div className="computers-prompt">
            <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
          </div>
          {isMatch && (
            <ToyButton
              onClick={() => {
                setTarget(nextOrder(target));
                setBits(ALL_OFF);
              }}
            >
              {text.next}
            </ToyButton>
          )}
        </div>
      )}
    </div>
  );
}
