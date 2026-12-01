import type { ReactNode } from "react";
import { Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import coin from "../kit/objects/coin.svg";
import coinGone from "../kit/objects/coin-gone.svg";
import coins from "../kit/objects/coins.svg";
import piggy from "../kit/objects/piggy-bank.svg";

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const INK = "var(--color-ink)";
const TEAL = "var(--color-teal)";

/** Warm backdrop with the sea in the middle. */
export function Harbor({ children, sea = true }: { children?: ReactNode; sea?: boolean }) {
  return (
    <>
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-sun-tint)" />
      {sea && (
        <>
          <rect x="225" y="176" width="190" height="52" rx="26" fill="var(--color-river-light)" />
          <path
            d="M243 200 q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
            fill="none"
            stroke="var(--color-sea)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}
      {children}
    </>
  );
}

/** Sam's little boat: flat shapes with the kit's ink outline. */
export function Boat({ pop = true }: { pop?: boolean }) {
  const body = (
    <g>
      <line x1="290" y1="88" x2="290" y2="152" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <polygon
        points="296,92 346,128 296,128"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M255 150 H385 L362 196 H278 Z"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M262 164 H378"
        stroke="var(--color-accent-shadow)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
  return pop ? <Pop>{body}</Pop> : body;
}

function Count({ x, y, n }: { x: number; y: number; n: number | string }) {
  return (
    <text className="diagram-name" x={x} y={y} textAnchor="middle">
      {n}
    </text>
  );
}

/** A little heap of coins with a number under it. `x` is its centre. */
function Heap({ x, y = 96, n, big = false }: { x: number; y?: number; n: number; big?: boolean }) {
  const w = big ? 92 : 72;
  return (
    <Pop>
      <image href={coins} x={x - w / 2} y={y} width={w} height={w * 0.75} />
      <Count x={x} y={y + w * 0.75 + 26} n={n} />
    </Pop>
  );
}

function One({
  x,
  y = 110,
  n,
  gone = false,
}: {
  x: number;
  y?: number;
  n: number;
  gone?: boolean;
}) {
  return (
    <Pop>
      <image href={gone ? coinGone : coin} x={x - 22} y={y} width="44" height="44" />
      <Count x={x} y={y + 76} n={n} />
    </Pop>
  );
}

const LEFT_GAP = 212;
const RIGHT_GAP = 428;

export function BoatDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Sam and his boat", "Sam und sein Boot", "Sam i jego łódź")}>
      <Harbor>
        {step >= 1 && <Boat />}
        {step >= 1 && <Villager who="Sam" x={25} y={50} size={150} mood="think" />}
        {step >= 2 && (
          <Pop x={LEFT_GAP - 36} y={86}>
            <image href={coins} width="72" height="54" />
            <text className="diagram-name" x="36" y="90" textAnchor="middle">
              ?
            </text>
          </Pop>
        )}
        {step >= 3 && <Villager who="Finn" x={415} y={80} size={120} />}
        {step >= 3 && <Villager who="Bea" x={500} y={80} size={120} />}
      </Harbor>
    </DiagramCanvas>
  );
}

export function StockDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "Finn owns a part", "Finn besitzt einen Teil", "Finn ma część")}
    >
      <Harbor>
        <Boat pop={false} />
        <Villager who="Finn" x={25} y={50} size={150} />
        {step >= 1 && step <= 2 && (
          <>
            <Heap x={LEFT_GAP} n={10} />
            <Arrow from={[172, 200]} to={[246, 200]} color={TEAL} />
          </>
        )}
        {step >= 2 && (
          <TermChip x={245} y={26} w={150}>
            {text(lang, "stock", "Aktie", "akcja")}
          </TermChip>
        )}
        {step === 3 && (
          <>
            <Heap x={LEFT_GAP} n={20} big />
            <Arrow from={[246, 200]} to={[172, 200]} color={TEAL} />
          </>
        )}
        {step >= 4 && (
          <>
            <One x={LEFT_GAP} n={3} />
            <Arrow from={[246, 200]} to={[172, 200]} color={TEAL} width={3} />
          </>
        )}
      </Harbor>
    </DiagramCanvas>
  );
}

function Equals({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="34" height="8" rx="4" fill={TEAL} />
      <rect y="16" width="34" height="8" rx="4" fill={TEAL} />
    </Pop>
  );
}

export function BondDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Bea lends coins", "Bea leiht Münzen", "Bea pożycza monety")}>
      <Harbor>
        <Boat pop={false} />
        <Villager who="Bea" x={465} y={50} size={150} />
        {step === 1 && (
          <>
            <Heap x={RIGHT_GAP} n={10} />
            <Arrow from={[466, 200]} to={[392, 200]} color={TEAL} />
          </>
        )}
        {step >= 2 && (
          <>
            <Heap x={RIGHT_GAP} n={12} />
            <Arrow from={[392, 200]} to={[466, 200]} color={TEAL} />
          </>
        )}
        {step >= 3 && (
          <TermChip x={245} y={26} w={150}>
            {text(lang, "bond", "Anleihe", "obligacja")}
          </TermChip>
        )}
        {step >= 4 && <Equals x={RIGHT_GAP + 52} y={120} />}
      </Harbor>
    </DiagramCanvas>
  );
}

function Storm() {
  return (
    <Pop y={-14}>
      <path
        d="M250 92 C232 92 230 68 248 64 C250 42 280 38 290 54 C300 38 332 42 334 62 C354 60 360 90 340 92 Z"
        fill="var(--color-stone-locked-shadow)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {[262, 292, 322].map((x) => (
        <path
          key={x}
          d={`M${x} 104 l-6 16`}
          stroke="var(--color-sea)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
    </Pop>
  );
}

export function GoodTripDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "A good trip", "Eine gute Fahrt", "Dobry rejs")}>
      <Harbor>
        <Boat pop={false} />
        <Villager who="Finn" x={25} y={50} size={150} mood={step >= 4 ? "happy" : "think"} />
        <Villager who="Bea" x={465} y={50} size={150} />
        {step >= 1 && (
          <Pop x={324} y={116}>
            <image href={coins} width="64" height="48" />
            <text className="diagram-name" x="40" y="-8" textAnchor="middle">
              30
            </text>
          </Pop>
        )}
        {step >= 2 && (
          <>
            <Heap x={RIGHT_GAP} n={12} />
            <Arrow from={[392, 200]} to={[466, 200]} color={TEAL} />
          </>
        )}
        {step >= 3 && (
          <>
            <Heap x={LEFT_GAP} n={18} big />
            <Arrow from={[246, 200]} to={[172, 200]} color={TEAL} />
          </>
        )}
      </Harbor>
    </DiagramCanvas>
  );
}

export function StormTripDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "A stormy trip", "Eine stürmische Fahrt", "Burzliwy rejs")}>
      <Harbor>
        <Boat pop={false} />
        <Villager who="Finn" x={25} y={50} size={150} mood={step >= 3 ? "sad" : "think"} />
        <Villager who="Bea" x={465} y={50} size={150} mood={step >= 4 ? "sad" : "happy"} />
        {step >= 1 && <Storm />}
        {step >= 1 && (
          <Pop x={348} y={116}>
            <image href={coin} width="36" height="36" />
            <text className="diagram-name" x="18" y="-8" textAnchor="middle">
              5
            </text>
          </Pop>
        )}
        {step >= 2 && (
          <>
            <Heap x={RIGHT_GAP} n={5} />
            <Arrow from={[392, 200]} to={[466, 200]} color={TEAL} />
          </>
        )}
        {step >= 3 && <One x={LEFT_GAP} n={0} gone />}
      </Harbor>
    </DiagramCanvas>
  );
}

function Wobble({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <Arrow from={[0, 70]} to={[0, 0]} color="var(--color-accent)" />
      <Arrow from={[44, 0]} to={[44, 70]} color={TEAL} />
    </Pop>
  );
}

export function MixDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Stock and bond", "Aktie und Anleihe", "Akcja i obligacja")}>
      <Harbor sea={false}>
        <Villager who="Finn" x={25} y={50} size={150} />
        <Villager who="Bea" x={465} y={50} size={150} />
        {step >= 1 && (
          <>
            <TermChip x={25} y={0} w={150}>
              {text(lang, "stock", "Aktie", "akcja")}
            </TermChip>
            <Wobble x={206} y={92} />
          </>
        )}
        {step >= 2 && (
          <>
            <TermChip x={465} y={0} w={150}>
              {text(lang, "bond", "Anleihe", "obligacja")}
            </TermChip>
            <Pop x={392} y={128}>
              <Arrow from={[0, 0]} to={[60, 0]} color={TEAL} />
            </Pop>
          </>
        )}
        {step >= 3 && (
          <Pop x={282} y={110}>
            <image href={piggy} width="110" height="84" />
          </Pop>
        )}
      </Harbor>
    </DiagramCanvas>
  );
}
