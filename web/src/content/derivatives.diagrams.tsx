import type { ReactNode } from "react";
import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";

/** Animated diagrams for the Contracts and risk hedging lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";
const MUTED = "var(--color-ink-muted)";
const WOOD = "#A86F3C";
export const GROUND_Y = 232;

export function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** Meadow strip that people and sacks stand on. Static, so it is there from the first tap. */
export function Meadow() {
  return (
    <g>
      <rect x="0" y={GROUND_Y} width="640" height="48" fill="var(--color-meadow)" />
      <rect
        x="0"
        y={GROUND_Y}
        width="640"
        height="5"
        fill="var(--color-sun-shadow)"
        opacity="0.35"
      />
    </g>
  );
}

/** A flat sack of wheat. `w` is the width. Drawn here because only this lesson needs it. */
export function Sack({ x = 0, y = 0, w = 64 }: { x?: number; y?: number; w?: number }) {
  const s = w / 64;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M10 22 C2 34 0 52 6 64 C20 70 44 70 58 64 C64 52 62 34 54 22 Z"
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 22 L18 8 C26 12 38 12 46 8 L50 22 Z"
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="14" y="19" width="36" height="6" rx="3" fill="var(--color-accent)" />
      <path
        d="M32 62 V38 M32 46 l-8 -6 M32 46 l8 -6 M32 54 l-8 -6 M32 54 l8 -6"
        stroke="var(--color-sun-shadow)"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/** Wheat stalks growing in a field patch. `n` stalks. */
export function Wheat({ x = 0, y = GROUND_Y, n = 6 }: { x?: number; y?: number; n?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 16} ${(i % 2) * 4})`}>
          <path
            d="M0 0 V-44"
            stroke="var(--color-sun-shadow)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <ellipse
            cx="0"
            cy="-52"
            rx="6"
            ry="12"
            fill="var(--color-sun)"
            stroke={INK}
            strokeWidth="2.5"
          />
          <path
            d="M0 -22 q-9 -4 -12 -12 M0 -22 q9 -4 12 -12"
            stroke="var(--color-sun-shadow)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

/** A price tag: a coin and a number. `tone` colours the border. `label` sits above it. */
export function PriceTag({
  x = 0,
  y = 0,
  price,
  tone = "plain",
  label,
}: {
  x?: number;
  y?: number;
  price: number;
  tone?: "plain" | "good" | "bad";
  label?: string;
}) {
  const stroke =
    tone === "bad" ? "var(--color-accent)" : tone === "good" ? "var(--color-teal)" : INK;
  const fill =
    tone === "bad"
      ? "var(--color-accent-tint)"
      : tone === "good"
        ? "var(--color-teal-tint)"
        : "var(--color-surface)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="116" height="70" rx="16" fill={fill} stroke={stroke} strokeWidth="4" />
      <Obj name="coin" x={10} y={10} w={34} />
      <text
        x="80"
        y="48"
        textAnchor="middle"
        className="diagram-name"
        style={{ fontSize: 36 }}
        fill={INK}
      >
        {price}
      </text>
      {label && (
        <text className="diagram-name" x="58" y="-10" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

/** Round arrow badge. Up is a warning colour, down is calm. */
export function Trend({ x = 0, y = 0, dir }: { x?: number; y?: number; dir: "up" | "down" }) {
  const color = dir === "up" ? "var(--color-accent)" : "var(--color-teal)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle
        r="22"
        fill={dir === "up" ? "var(--color-accent-tint)" : "var(--color-teal-tint)"}
        stroke={color}
        strokeWidth="4"
      />
      <path
        d={dir === "up" ? "M0 11 V-11 M-9 -2 l9 -10 9 10" : "M0 -11 V11 M-9 2 l9 10 9 -10"}
        stroke={color}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A bright sun with rays. */
export function Sun({ x = 0, y = 0, r = 26 }: { x?: number; y?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <line
          key={i}
          x1="0"
          y1={-r - 8}
          x2="0"
          y2={-r - 18}
          stroke="var(--color-sun-shadow)"
          strokeWidth="5"
          strokeLinecap="round"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r={r} fill="var(--color-sun)" stroke={INK} strokeWidth="4" />
    </g>
  );
}

/** A rain cloud with drops. */
export function RainCloud({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M14 44 C-6 44 -8 18 12 14 C14 -6 44 -10 52 8 C70 0 90 16 82 32 C92 38 88 44 76 44 Z"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {[22, 44, 66].map((dx, i) => (
        <path
          key={dx}
          d={`M${dx} ${56 + (i % 2) * 6} l-5 14`}
          stroke="var(--color-river)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

/** The signed paper, with a coin price written on it. */
export function Contract({ x = 0, y = 0, price = 4 }: { x?: number; y?: number; price?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="96"
        height="120"
        rx="10"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      {[22, 38, 54].map((ly) => (
        <line
          key={ly}
          x1="16"
          y1={ly}
          x2="80"
          y2={ly}
          stroke="var(--color-choice-shadow)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <Obj name="coin" x={14} y={66} w={34} />
      <text
        x="72"
        y="92"
        textAnchor="middle"
        className="diagram-name"
        style={{ fontSize: 30 }}
        fill={INK}
      >
        {price}
      </text>
      <path
        d="M16 110 q10 -14 20 0 t20 0"
        stroke="var(--color-accent)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

/** A shield with a check mark, the sign for a price that is safe. */
export function SafeShield({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 -26 L24 -18 V4 C24 18 12 26 0 32 C-12 26 -24 18 -24 4 V-18 Z"
        fill="var(--color-teal-tint)"
        stroke="var(--color-teal)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M-10 2 l8 8 l14 -16"
        stroke="var(--color-teal)"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A small plane, for the airline example. */
export function Plane({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
      <path d="M0 22 L-14 6 L-4 6 L8 18 Z" fill="var(--color-teal-tint)" />
      <ellipse cx="34" cy="26" rx="40" ry="11" fill="var(--color-surface)" />
      <path d="M26 26 L44 -2 L56 -2 L48 26 Z" fill="var(--color-teal)" />
      <path d="M26 26 L44 54 L56 54 L48 26 Z" fill="var(--color-teal)" />
      <circle cx="58" cy="24" r="3" fill={INK} stroke="none" />
    </g>
  );
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <DiagramCanvas label={label}>
      <Meadow />
      {children}
    </DiagramCanvas>
  );
}

/** Beat 1: Maya plants wheat, a sack costs three coins, autumn might bring a cheap price. */
export function MayaWorryDiagram({ lang, step }: DiagramProps) {
  const label = txt("Maya grows wheat", "Maya baut Weizen an", "Maya uprawia pszenicę", lang);
  return (
    <Frame label={label}>
      <Villager who="Maya" x={30} y={38} size={190} mood={step >= 3 ? "sad" : "happy"} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Wheat x={230} n={7} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Sack x={372} y={GROUND_Y - 68} w={64} />
          <Arrow from={[448, 190]} to={[486, 190]} color={MUTED} width={5} head={12} />
          <PriceTag x={500} y={156} price={3} label={txt("Cost", "Kosten", "Koszt", lang)} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <PriceTag
            x={500}
            y={40}
            price={1}
            tone="bad"
            label={txt("Autumn?", "Herbst?", "Jesień?", lang)}
          />
          <Trend x={480} y={110} dir="down" />
        </Pop>
      )}
    </Frame>
  );
}

/** Beat 2: Bea needs wheat for flour, a high price could stop her baking. */
export function BeaWorryDiagram({ lang, step }: DiagramProps) {
  const label = txt("Bea bakes bread", "Bea backt Brot", "Bea piecze chleb", lang);
  return (
    <Frame label={label}>
      <Villager who="Bea" x={30} y={38} size={190} mood={step >= 3 ? "sad" : "happy"} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Obj name="bread" x={210} y={GROUND_Y - 62} w={80} />
          <Obj name="bread" x={296} y={GROUND_Y - 62} w={80} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Sack x={400} y={GROUND_Y - 68} w={64} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <PriceTag
            x={500}
            y={40}
            price={8}
            tone="bad"
            label={txt("Autumn?", "Herbst?", "Jesień?", lang)}
          />
          <Trend x={480} y={110} dir="up" />
        </Pop>
      )}
    </Frame>
  );
}

/** Beat 3: the promise. Maya and Bea at one table, sacks, four coins each, the new word. */
export function PromiseDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Maya and Bea make a promise",
    "Maya und Bea geben sich ein Versprechen",
    "Maya i Bea składają obietnicę",
    lang,
  );
  return (
    <Frame label={label}>
      <Villager who="Maya" x={0} y={58} size={170} />
      <Villager who="Bea" x={470} y={58} size={170} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <rect
            x="170"
            y="168"
            width="300"
            height="14"
            rx="7"
            fill={WOOD}
            stroke={INK}
            strokeWidth="3"
          />
          <rect x="190" y="182" width="10" height="50" fill={WOOD} stroke={INK} strokeWidth="3" />
          <rect x="440" y="182" width="10" height="50" fill={WOOD} stroke={INK} strokeWidth="3" />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <Sack x={178} y={110} w={52} />
          <Sack x={214} y={118} w={44} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <Contract x={272} y={34} price={4} />
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={170} y={224} w={300}>
          {txt("Derivative", "Derivat", "Instrument pochodny", lang)}
        </TermChip>
      )}
      {step >= 5 && (
        <Pop x={0} y={0}>
          <Sack x={398} y={100} w={52} />
        </Pop>
      )}
    </Frame>
  );
}

/** Beat 4: drought. The market price shoots up, other bakers stop, Bea pays four. */
export function DroughtDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Drought: wheat gets expensive",
    "Dürre: Weizen wird teuer",
    "Susza: pszenica drożeje",
    lang,
  );
  return (
    <Frame label={label}>
      {step >= 1 && (
        <Pop x={0} y={0}>
          <Sun x={90} y={70} />
          <Wheat x={40} n={5} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <PriceTag
            x={200}
            y={50}
            price={8}
            tone="bad"
            label={txt("Market", "Markt", "Rynek", lang)}
          />
          <Trend x={178} y={90} dir="up" />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <g opacity="0.6">
            <CastPerson who="Luca" x={310} y={78} size={150} mood="sad" />
          </g>
          <g transform="translate(436 150)">
            <circle
              r="20"
              fill="var(--color-accent-tint)"
              stroke="var(--color-accent)"
              strokeWidth="4"
            />
            <path
              d="M-8 -8 L8 8 M8 -8 L-8 8"
              stroke="var(--color-accent)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Villager who="Bea" x={470} y={46} size={180} />
          <Contract x={380} y={16} price={4} />
          <SafeShield x={470} y={36} />
        </Pop>
      )}
    </Frame>
  );
}

/** Beat 5: big harvest. Market price falls to one, Maya still gets four. */
export function FloodDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Big harvest: wheat gets cheap",
    "Große Ernte: Weizen wird billig",
    "Wielkie zbiory: pszenica tanieje",
    lang,
  );
  return (
    <Frame label={label}>
      {step >= 1 && (
        <Pop x={0} y={0}>
          <RainCloud x={50} y={10} />
          <Sack x={20} y={GROUND_Y - 68} w={58} />
          <Sack x={66} y={GROUND_Y - 68} w={58} />
          <Sack x={112} y={GROUND_Y - 68} w={58} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <PriceTag
            x={210}
            y={40}
            price={1}
            tone="bad"
            label={txt("Market", "Markt", "Rynek", lang)}
          />
          <Trend x={188} y={80} dir="down" />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <PriceTag x={210} y={150} price={3} label={txt("Cost", "Kosten", "Koszt", lang)} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Villager who="Maya" x={470} y={46} size={180} />
          <Contract x={380} y={16} price={4} />
          <SafeShield x={470} y={36} />
        </Pop>
      )}
    </Frame>
  );
}

/** Beat 6: hedging. Both knew their price in spring; airlines do it too. */
export function HedgingDiagram({ lang, step }: DiagramProps) {
  const label = txt(
    "Hedging makes prices safe",
    "Absichern macht Preise sicher",
    "Zabezpieczenie daje stałą cenę",
    lang,
  );
  return (
    <Frame label={label}>
      <Villager who="Maya" x={10} y={68} size={160} />
      <Villager who="Bea" x={470} y={68} size={160} />
      {step >= 1 && (
        <Pop x={0} y={0}>
          <PriceTag x={190} y={40} price={8} label={txt("Drought", "Dürre", "Susza", lang)} />
          <PriceTag
            x={334}
            y={40}
            price={1}
            label={txt("Big harvest", "Große Ernte", "Wielkie zbiory", lang)}
          />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <PriceTag
            x={262}
            y={136}
            price={4}
            tone="good"
            label={txt("Spring promise", "Frühlingsversprechen", "Wiosenna obietnica", lang)}
          />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={170} y={224} w={300}>
          {txt("Hedging", "Hedging", "Hedging", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={0} y={0}>
          <Plane x={540} y={10} />
        </Pop>
      )}
    </Frame>
  );
}
