import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import "./marketshare.css";

/** Colours of the two apple stalls. Green for Finn, red for Clara. */
export const GREEN_APPLE = "#6FA765";
export const RED_APPLE = "#D2453A";
const SKIN = "#F1D0A8";
const COUNTER = "#C98B4E";
const COUNTER_TOP = "#A86B32";
const WOOD = "#8A5A3B";

export const TOTAL = 10;
/** A shopper picked a stall (f = Finn, c = Clara) or has not chosen yet (n). */
export type Choice = "f" | "c" | "n";

const FINN_X = 20;
const CLARA_X = 470;
const STALL_W = 150;
const COLS = 5;
const COL_GAP = 30;
const FEET_Y = [236, 272];

function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Who has chosen what: the first `finn` shoppers go to Finn, the next `clara` go to Clara. */
export function choices(finn: number, clara: number): Choice[] {
  return Array.from({ length: TOTAL }, (_, i) => (i < finn ? "f" : i < finn + clara ? "c" : "n"));
}

/** Where a shopper stands (feet, centre). Pure, so it can be tested. */
export function shopperSpot(i: number, list: Choice[], stalls: boolean): { x: number; y: number } {
  if (!stalls) return { x: 66 + i * 56, y: 200 };
  const mine = list[i];
  const before = list.slice(0, i).filter((c) => c === mine).length;
  const col = before % COLS;
  const row = Math.floor(before / COLS);
  const y = FEET_Y[Math.min(row, FEET_Y.length - 1)];
  if (mine === "f") return { x: FINN_X + 15 + col * COL_GAP, y };
  if (mine === "c") return { x: CLARA_X + 15 + col * COL_GAP, y };
  return { x: 254 + col * 33, y };
}

function choiceColor(c: Choice): string {
  return c === "f" ? GREEN_APPLE : c === "c" ? RED_APPLE : "var(--color-stone-locked-shadow)";
}

function Shopper({ x, y, choice }: { x: number; y: number; choice: Choice }) {
  return (
    <g className="ms-shopper" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <g className="pop">
        <path
          d="M-11 0 V-13 Q-11 -22 0 -22 Q11 -22 11 -13 V0 Z"
          style={{ fill: choiceColor(choice) }}
          className="ms-fill"
          stroke="var(--color-ink)"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="0" cy="-29" r="8" fill={SKIN} stroke="var(--color-ink)" strokeWidth="2" />
      </g>
    </g>
  );
}

function Apple({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="10" fill={color} stroke="var(--color-ink)" strokeWidth="2" />
      <path
        d={`M${x} ${y - 9} C${x + 1} ${y - 15} ${x + 5} ${y - 16} ${x + 8} ${y - 14}`}
        stroke="var(--color-ink)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx={x - 4} cy={y - 2} rx="2" ry="3.5" fill="#fff" opacity="0.4" />
    </g>
  );
}

function Stall({
  x,
  who,
  color,
  tag,
  tagColor,
}: {
  x: number;
  who: "Finn" | "Clara";
  color: string;
  tag: string | null;
  tagColor: string;
}) {
  return (
    <g>
      <Pop x={x} y={0}>
        <rect x="4" y="56" width="6" height="68" rx="3" fill={WOOD} />
        <rect x={STALL_W - 10} y="56" width="6" height="68" rx="3" fill={WOOD} />
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x={i * 25}
            y="36"
            width="25.5"
            height="20"
            fill={i % 2 === 0 ? color : "var(--color-surface)"}
            stroke="var(--color-ink)"
            strokeWidth="1.5"
          />
        ))}
        <rect x="0" y="116" width={STALL_W} height="8" rx="4" fill={COUNTER_TOP} />
        <rect x="4" y="124" width={STALL_W - 8} height="34" rx="6" fill={COUNTER} />
        {[0, 1, 2, 3, 4].map((k) => (
          <Apple key={k} x={22 + k * 26} y={108} color={color} />
        ))}
        <CastPerson who={who} x={27} y={30} size={96} />
        <text className="diagram-name" x={STALL_W / 2} y="184" textAnchor="middle">
          {who}
        </text>
      </Pop>
      {tag && (
        <Pop x={x + STALL_W / 2 - 46} y={2}>
          <rect
            width="92"
            height="30"
            rx="15"
            fill={tagColor}
            stroke="var(--color-ink)"
            strokeWidth="2"
          />
          <text className="ms-tag" x="46" y="21" textAnchor="middle">
            {tag}
          </text>
        </Pop>
      )}
    </g>
  );
}

function Pie({ finn, clara }: { finn: number; clara: number }) {
  const cx = 320;
  const cy = 92;
  const r = 54;
  const slice = (2 * Math.PI) / TOTAL;
  return (
    <Pop x={0} y={0}>
      {choices(finn, clara).map((c, j) => {
        const a0 = -Math.PI / 2 + j * slice;
        const a1 = a0 + slice;
        const d = `M ${cx} ${cy} L ${cx + r * Math.cos(a0)} ${cy + r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${cx + r * Math.cos(a1)} ${cy + r * Math.sin(a1)} Z`;
        return (
          <path
            key={j}
            d={d}
            className="ms-fill"
            style={{ fill: choiceColor(c) }}
            stroke="var(--color-surface)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--color-ink)" strokeWidth="3" />
    </Pop>
  );
}

export interface MarketSceneProps {
  /** Shoppers at Finn. Shoppers at Clara are the next `clara`. Everyone else stands in the middle. */
  finn: number;
  clara: number;
  stalls?: { finn?: boolean; clara?: boolean };
  pie?: boolean;
  finnTag?: string | null;
  claraTag?: string | null;
  lang: Lang;
  children?: ReactNode;
}

/** One picture for the whole lesson: two apple stalls, ten shoppers, a pie. */
export function MarketScene({
  lang,
  finn,
  clara,
  stalls = {},
  pie = false,
  finnTag = null,
  claraTag = null,
  children,
}: MarketSceneProps) {
  const list = choices(finn, clara);
  const anyStall = !!(stalls.finn || stalls.clara);
  const label = txt(
    "Ten shoppers choose between two apple stalls",
    "Zehn Kunden wählen zwischen zwei Apfelständen",
    "Dziesięciu klientów wybiera między dwoma straganami",
    lang,
  );
  return (
    <DiagramCanvas label={label}>
      {stalls.finn && (
        <Stall
          x={FINN_X}
          who="Finn"
          color={GREEN_APPLE}
          tag={finnTag}
          tagColor="var(--color-meadow)"
        />
      )}
      {stalls.clara && (
        <Stall
          x={CLARA_X}
          who="Clara"
          color={RED_APPLE}
          tag={claraTag}
          tagColor="var(--color-accent-tint)"
        />
      )}
      {pie && <Pie finn={finn} clara={clara} />}
      {list.map((c, i) => {
        const spot = shopperSpot(i, list, anyStall);
        return <Shopper key={i} x={spot.x} y={spot.y} choice={c} />;
      })}
      {children}
    </DiagramCanvas>
  );
}

export const pct = (n: number) => `${n * 10}%`;
const ofTen = (lang: Lang, n: number) => txt(`${n} of 10`, `${n} von 10`, `${n} z 10`, lang);

export function MarketIntroDiagram({ lang, step }: DiagramProps) {
  return (
    <MarketScene lang={lang} finn={0} clara={0}>
      {step >= 2 && (
        <g>
          <TermChip x={200} y={56} w={240}>
            {txt("market", "Markt", "rynek", lang)}
          </TermChip>
          <Pop x={0} y={0}>
            <path
              d="M56 152 V142 H584 V152"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Pop>
        </g>
      )}
    </MarketScene>
  );
}

export function FinnSellsDiagram({ lang, step }: DiagramProps) {
  return (
    <MarketScene
      lang={lang}
      finn={step >= 2 ? 7 : 0}
      clara={0}
      stalls={{ finn: true }}
      finnTag={step >= 3 ? ofTen(lang, 7) : null}
    />
  );
}

export function ClaraSellsDiagram({ lang, step }: DiagramProps) {
  return (
    <MarketScene
      lang={lang}
      finn={7}
      clara={step >= 2 ? 3 : 0}
      stalls={{ finn: true, clara: true }}
      finnTag={ofTen(lang, 7)}
      claraTag={step >= 3 ? ofTen(lang, 3) : null}
    />
  );
}

export function PieDiagram({ lang, step }: DiagramProps) {
  return (
    <MarketScene
      lang={lang}
      finn={7}
      clara={3}
      stalls={{ finn: true, clara: true }}
      pie={step >= 1}
      finnTag={step >= 3 ? pct(7) : null}
      claraTag={step >= 3 ? pct(3) : null}
    >
      {step >= 2 && (
        <TermChip x={195} y={176} w={250}>
          {txt("market share", "Marktanteil", "udział w rynku", lang)}
        </TermChip>
      )}
    </MarketScene>
  );
}

function HoneyPlate() {
  return (
    <Pop x={CLARA_X + 24} y={112}>
      <ellipse
        cx="50"
        cy="22"
        rx="42"
        ry="9"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      {[0, 1, 2, 3].map((k) => (
        <path
          key={k}
          d={`M${22 + k * 18} 20 Q${30 + k * 18} 4 ${38 + k * 18} 20 Z`}
          fill="var(--color-amber)"
          stroke="var(--color-ink)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ))}
    </Pop>
  );
}

export function HoneyDiagram({ lang, step }: DiagramProps) {
  const switched = step >= 2;
  return (
    <MarketScene
      lang={lang}
      finn={switched ? 5 : 7}
      clara={switched ? 5 : 3}
      stalls={{ finn: true, clara: true }}
      pie
      finnTag={step === 1 ? pct(7) : step >= 3 ? pct(5) : null}
      claraTag={step === 1 ? pct(3) : step >= 3 ? pct(5) : null}
    >
      {step >= 1 && <HoneyPlate />}
    </MarketScene>
  );
}

export function SwitchDiagram({ lang, step }: DiagramProps) {
  const moved = step >= 3;
  return (
    <MarketScene
      lang={lang}
      finn={moved ? 4 : 5}
      clara={moved ? 6 : 5}
      stalls={{ finn: true, clara: true }}
      pie
      finnTag={pct(moved ? 4 : 5)}
      claraTag={pct(moved ? 6 : 5)}
    >
      {step >= 2 && (
        <g>
          <Arrow from={[222, 210]} to={[410, 210]} color="var(--color-ink)" width={5} head={14} />
          <Arrow from={[418, 240]} to={[230, 240]} color="var(--color-ink)" width={5} head={14} />
        </g>
      )}
    </MarketScene>
  );
}
