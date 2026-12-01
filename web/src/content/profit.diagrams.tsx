import { CastPerson, Counter, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

function Coins({ x, y, count }: { x: number; y: number; count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <Pop key={index}>
          <Obj name="coin" x={x + index * 38} y={y} w={42} />
        </Pop>
      ))}
    </>
  );
}

function Loaves() {
  return (
    <>
      {[0, 1, 2].map((index) => (
        <Obj key={index} name="bread" x={12 + index * 55} y={170} w={52} />
      ))}
    </>
  );
}

const stroke = { stroke: "var(--color-ink)", strokeWidth: 3, strokeLinejoin: "round" } as const;

/** Flat cost pictures drawn for this lesson only: flour sack, oven flame, shop front. */
function CostIcon({ kind, x, y }: { kind: "flour" | "heat" | "shop"; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === "flour" && (
        <>
          <path
            d="M10 18 L52 18 Q58 40 56 62 Q55 70 46 70 L16 70 Q7 70 6 62 Q4 40 10 18 Z"
            fill="var(--canvas)"
            {...stroke}
          />
          <path d="M10 18 Q31 4 52 18 Z" fill="var(--color-accent-tint)" {...stroke} />
          <circle cx="31" cy="46" r="10" fill="var(--color-sun)" {...stroke} />
        </>
      )}
      {kind === "heat" && (
        <>
          <path
            d="M31 4 Q50 26 48 46 Q46 68 31 68 Q16 68 14 46 Q14 34 22 26 Q24 38 31 38 Q38 28 31 4 Z"
            fill="var(--color-accent)"
            {...stroke}
          />
          <path
            d="M31 40 Q42 50 38 60 Q35 66 31 66 Q25 66 23 58 Q22 50 31 40 Z"
            fill="var(--color-sun)"
          />
        </>
      )}
      {kind === "shop" && (
        <>
          <rect x="6" y="30" width="50" height="38" fill="var(--canvas)" {...stroke} />
          <path d="M2 30 L8 8 L54 8 L60 30 Z" fill="var(--color-accent)" {...stroke} />
          <rect x="24" y="44" width="14" height="24" fill="var(--color-teal)" {...stroke} />
        </>
      )}
    </g>
  );
}

export function BakeryDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea bakes bread for Ripple Town.",
        "Bea backt Brot für Ripple Town.",
        "Bea piecze chleb dla Ripple Town.",
      )}
    >
      {step >= 1 && <Villager who="Bea" x={48} mood="happy" />}
      {step >= 2 && <Counter x={225} goods={<Loaves />} />}
      {step >= 3 && <Obj name="bread" x={474} y={90} w={112} />}
    </DiagramCanvas>
  );
}

export function SaleDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Pip buys bread from Bea for five coins.",
        "Pip kauft Brot von Bea für fünf Münzen.",
        "Pip kupuje chleb od Bei za pięć monet.",
      )}
    >
      <Villager who="Pip" x={35} mood="happy" />
      <Villager who="Bea" x={475} mood="happy" />
      {step >= 1 && <Obj name="bread" x={276} y={152} w={76} />}
      {step >= 2 && <Arrow from={[170, 190]} to={[458, 190]} color="var(--color-teal)" />}
      {step >= 2 && <Coins x={260} y={160} count={5} />}
      {step >= 3 && (
        <TermChip x={245} y={20} w={150}>
          {txt(lang, "sales", "Umsatz", "sprzedaż")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CostsDiagram({ lang, step }: DiagramProps) {
  const labels = [
    txt(lang, "Flour", "Mehl", "Mąka"),
    txt(lang, "Oven heat", "Ofenwärme", "Ciepło pieca"),
    txt(lang, "Shop rent", "Ladenmiete", "Czynsz"),
  ];
  const kinds = ["flour", "heat", "shop"] as const;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Bea pays three costs for one loaf.",
        "Bea bezahlt drei Kosten für einen Laib.",
        "Bea płaci trzy koszty za jeden bochenek.",
      )}
    >
      {labels.map((label, index) =>
        step >= index + 1 ? (
          <Pop key={label} x={45 + index * 190} y={55}>
            <rect
              width="150"
              height="150"
              rx="22"
              fill="var(--canvas)"
              stroke="var(--color-choice-border)"
              strokeWidth="3"
            />
            <CostIcon kind={kinds[index]} x={44} y={14} />
            <text className="diagram-name" x="75" y="108" textAnchor="middle">
              {label}
            </text>
            <Obj name="coin" x={53} y={112} w={42} />
          </Pop>
        ) : null,
      )}
      {step >= 4 && (
        <TermChip x={235} y={225} w={170}>
          {txt(lang, "costs", "Kosten", "koszty")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ProfitDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Five sales coins pay three costs and leave two profit coins.",
        "Fünf Umsatzmünzen zahlen drei Kosten und lassen zwei Gewinnmünzen.",
        "Pięć monet ze sprzedaży płaci trzy koszty i zostawia dwie monety zysku.",
      )}
    >
      {step >= 1 && <Coins x={42} y={105} count={5} />}
      {step >= 2 && <Arrow from={[235, 125]} to={[345, 125]} color="var(--color-accent-shadow)" />}
      {step >= 2 && <Coins x={370} y={60} count={3} />}
      {step >= 3 && <Coins x={410} y={165} count={2} />}
      {step >= 4 && (
        <TermChip x={390} y={220} w={150}>
          {txt(lang, "profit", "Gewinn", "zysk")}
        </TermChip>
      )}
      {step >= 5 && <CastPerson who="Bea" x={510} y={78} size={110} mood="happy" />}
    </DiagramCanvas>
  );
}

export function LossDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Two sales coins cannot pay three costs.",
        "Zwei Umsatzmünzen können drei Kosten nicht bezahlen.",
        "Dwie monety ze sprzedaży nie pokryją trzech kosztów.",
      )}
    >
      {step >= 1 && <Coins x={82} y={110} count={2} />}
      {step >= 2 && <Coins x={320} y={110} count={3} />}
      {step >= 3 && <CastPerson who="Bea" x={500} y={80} size={120} mood="sad" />}
      {step >= 4 && (
        <TermChip x={435} y={215} w={150}>
          {txt(lang, "loss", "Verlust", "strata")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function KeepOpenDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Profit helps Bea pay costs and keep baking.",
        "Gewinn hilft Bea, Kosten zu zahlen und weiter zu backen.",
        "Zysk pomaga Bei płacić koszty i dalej piec.",
      )}
    >
      {step >= 1 && <Villager who="Bea" x={45} mood="happy" />}
      {step >= 2 && <Counter x={235} goods={<Loaves />} />}
      {step >= 3 && <Coins x={470} y={95} count={2} />}
      {step >= 4 && (
        <TermChip x={430} y={205} w={165}>
          {txt(lang, "keep baking", "weiterbacken", "piec dalej")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
