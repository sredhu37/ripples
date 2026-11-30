import { CastPerson, Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import coinUrl from "../kit/objects/coin.svg";
import cartUrl from "../kit/objects/ice-cream-cart.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const ACCENT = "var(--color-accent)";
const SUN = "var(--color-sun)";
const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

function Coin({ x, y, size = 48 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={coinUrl} aria-hidden="true" />;
}
function Cart({ x, y, size = 150 }: { x: number; y: number; size?: number }) {
  return <image x={x} y={y} width={size} height={size} href={cartUrl} aria-hidden="true" />;
}
export function WafflePress({ x, y, size = 86 }: { x: number; y: number; size?: number }) {
  const s = size / 86;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="12" y="46" width="62" height="22" rx="7" fill={TEAL} stroke={INK} strokeWidth="5" />
      <path
        d="M16 46 L36 23 H66 L72 46 Z"
        fill={SUN}
        stroke={INK}
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path d="M54 23 L74 8" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M30 47 L39 29 M46 47 L53 29 M62 47 L67 37" stroke={INK} strokeWidth="3" />
    </g>
  );
}

export function CartWorksDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn owns an ice cream cart.",
        "Finn besitzt einen Eiswagen.",
        "Finn ma wózek z lodami.",
        lang,
      )}
    >
      <Villager who="Finn" x={32} y={90} />
      {step >= 2 && (
        <Pop>
          <Cart x={250} y={66} size={170} />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={382} y={18} w={180}>
          {alt("asset", "Vermögenswert", "majątek", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function LeoSellsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Leo sells ice cream while Finn is at school.",
        "Leo verkauft Eis, während Finn in der Schule ist.",
        "Leo sprzedaje lody, gdy Finn jest w szkole.",
        lang,
      )}
    >
      <Villager who="Finn" x={24} y={90} mood="happy" />
      {step >= 2 && (
        <>
          <Cart x={248} y={70} size={160} />
          <Villager who="Leo" x={445} y={88} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[440, 147]} to={[524, 147]} color={INK} />
          <Coin x={548} y={122} />
        </>
      )}
    </DiagramCanvas>
  );
}
export function WaffleNeedDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The cart needs a waffle press.",
        "Der Wagen braucht ein Waffeleisen.",
        "Wózek potrzebuje gofrownicy.",
        lang,
      )}
    >
      <Cart x={40} y={72} size={165} />
      {step >= 2 && (
        <>
          <Arrow from={[210, 144]} to={[304, 144]} color={INK} />
          <WafflePress x={326} y={86} size={110} />
        </>
      )}
      {step >= 3 && (
        <>
          <Coin x={472} y={110} />
          <text
            x="540"
            y="145"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 700 }}
          >
            10
          </text>
        </>
      )}
    </DiagramCanvas>
  );
}
export function MiraInvestsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Mira puts 10 coins into the cart.",
        "Mira gibt 10 Münzen für den Wagen.",
        "Mira daje 10 monet na wózek.",
        lang,
      )}
    >
      <Villager who="Mira" x={36} y={90} />
      {step >= 2 && (
        <>
          {[0, 1, 2].map((i) => (
            <Coin key={i} x={205 + i * 50} y={118} />
          ))}
          <Arrow from={[358, 144]} to={[438, 144]} color={INK} />
          <Cart x={444} y={72} size={150} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={215} y={20} w={210}>
          {alt("co-owner", "Mitinhaberin", "współwłaścicielka", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function ShareDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn and Mira each own half.",
        "Finn und Mira besitzen je die Hälfte.",
        "Finn i Mira mają po połowie.",
        lang,
      )}
    >
      <Villager who="Finn" x={42} y={90} />
      {step >= 2 && (
        <>
          <path d="M320 55 A85 85 0 0 0 320 225 Z" fill={TEAL} stroke={INK} strokeWidth="5" />
          <path d="M320 55 A85 85 0 0 1 320 225 Z" fill={ACCENT} stroke={INK} strokeWidth="5" />
          <text
            x="273"
            y="148"
            textAnchor="middle"
            style={{
              fill: PAPER,
              fontFamily: "var(--font-heading)",
              fontSize: 27,
              fontWeight: 700,
            }}
          >
            50%
          </text>
          <text
            x="367"
            y="148"
            textAnchor="middle"
            style={{
              fill: PAPER,
              fontFamily: "var(--font-heading)",
              fontSize: 27,
              fontWeight: 700,
            }}
          >
            50%
          </text>
        </>
      )}
      {step >= 3 && <Villager who="Mira" x={470} y={90} />}
      {step >= 4 && (
        <TermChip x={240} y={18} w={160}>
          {alt("equity", "Eigenkapital", "kapitał", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function BetterCartDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The press helps the cart sell more.",
        "Das Eisen hilft beim Verkaufen.",
        "Gofrownica pomaga sprzedawać.",
        lang,
      )}
    >
      <Cart x={55} y={76} size={160} />
      {step >= 2 && <WafflePress x={188} y={66} size={88} />}
      {step >= 3 && (
        <>
          <CastPerson who="Pip" x={360} y={110} size={105} />
          <CastPerson who="Clara" x={465} y={110} size={105} />
        </>
      )}
      {step >= 4 && (
        <Bubble x={380} y={28} w={145} h={62} tail="bottom-left">
          <text
            x="72"
            y="41"
            textAnchor="middle"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 20 }}
          >
            + coins
          </text>
        </Bubble>
      )}
    </DiagramCanvas>
  );
}
export function ProfitDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "They pay costs before sharing profit.",
        "Sie zahlen Kosten vor dem Gewinnteilen.",
        "Najpierw płacą koszty.",
        lang,
      )}
    >
      <Cart x={35} y={72} size={150} />
      {step >= 2 && (
        <>
          <Arrow from={[180, 142]} to={[275, 142]} color={INK} />
          <rect
            x="290"
            y="90"
            width="116"
            height="106"
            rx="16"
            fill={PAPER}
            stroke={INK}
            strokeWidth="5"
          />
          <text x="348" y="132" textAnchor="middle" className="diagram-name">
            {alt("costs", "Kosten", "koszty", lang)}
          </text>
          <text
            x="348"
            y="170"
            textAnchor="middle"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 700 }}
          >
            12
          </text>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[412, 142]} to={[488, 142]} color={INK} />
          <Coin x={505} y={115} size={58} />
          <text
            x="534"
            y="159"
            textAnchor="middle"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontSize: 23, fontWeight: 700 }}
          >
            20
          </text>
        </>
      )}
      {step >= 4 && (
        <TermChip x={240} y={18} w={170}>
          {alt("profit", "Gewinn", "zysk", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function SplitDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn and Mira split the profit.",
        "Finn und Mira teilen den Gewinn.",
        "Finn i Mira dzielą zysk.",
        lang,
      )}
    >
      <Coin x={275} y={85} size={86} />
      {step >= 2 && (
        <>
          <Arrow from={[285, 170]} to={[150, 200]} color={TEAL} />
          <Arrow from={[350, 170]} to={[492, 200]} color={ACCENT} />
          <Villager who="Finn" x={76} y={128} size={105} />
          <Villager who="Mira" x={445} y={128} size={105} />
        </>
      )}
      {step >= 3 && (
        <>
          <text
            x="128"
            y="252"
            textAnchor="middle"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontSize: 25, fontWeight: 700 }}
          >
            10
          </text>
          <text
            x="514"
            y="252"
            textAnchor="middle"
            style={{ fill: INK, fontFamily: "var(--font-heading)", fontSize: 25, fontWeight: 700 }}
          >
            10
          </text>
        </>
      )}
    </DiagramCanvas>
  );
}
