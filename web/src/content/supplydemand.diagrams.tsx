import { CastPerson, Counter, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";
import fishGoneUrl from "../kit/objects/fish-gone.svg?url";
import "./supplydemand.css";

export const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = { stroke: "var(--color-ink)", strokeWidth: 2.5, strokeLinejoin: "round" } as const;

/** One hungry villager, drawn for this lesson only. `served` is false when no fish is left for them. */
export function Buyer({ x, y, served = true }: { x: number; y: number; served?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={served ? 1 : 0.4}>
      <path d="M2 38 Q2 22 15 22 Q28 22 28 38 Z" fill="var(--color-teal)" {...stroke} />
      <circle cx="15" cy="11" r="9" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A crowd of buyers in rows of five. The first `served` of them get a fish. */
export function Crowd({
  x,
  y,
  count,
  served,
  pop = false,
}: {
  x: number;
  y: number;
  count: number;
  served: number;
  pop?: boolean;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const buyer = (
          <Buyer key={i} x={x + (i % 5) * 40} y={y + Math.floor(i / 5) * 48} served={i < served} />
        );
        return pop ? <Pop key={i}>{buyer}</Pop> : buyer;
      })}
    </>
  );
}

/** Fish on the counter. A sold fish leaves a dotted outline, an unsold one stays (dim when it spoils). */
export function FishRow({
  supply,
  sold,
  spoil = false,
}: {
  supply: number;
  sold: number;
  spoil?: boolean;
}) {
  return (
    <>
      {Array.from({ length: supply }, (_, i) => {
        const fx = 10 + (i % 3) * 58;
        const fy = 150 + Math.floor(i / 3) * 32;
        return i < sold ? (
          <image
            key={i}
            x={fx}
            y={fy}
            width={52}
            height={27.4}
            href={fishGoneUrl}
            aria-hidden="true"
          />
        ) : (
          <g key={i} opacity={spoil ? 0.45 : 1}>
            <Obj name="fish" x={fx} y={fy} w={52} />
          </g>
        );
      })}
    </>
  );
}

/** The price tag with a coin and the number of coins. */
export function PriceTag({ x, y, price }: { x: number; y: number; price: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="76"
        height="92"
        rx="16"
        fill="var(--canvas)"
        stroke="var(--color-choice-border)"
        strokeWidth="3"
      />
      <Obj name="coin" x={19} y={8} w={38} />
      <text className="sd-price-num" x="38" y="76" textAnchor="middle">
        {price}
      </text>
    </Pop>
  );
}

function Stall({ supply, sold, spoil }: { supply: number; sold: number; spoil?: boolean }) {
  return <Counter x={130} goods={<FishRow supply={supply} sold={sold} spoil={spoil} />} />;
}

export function SupplyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Finn has six fresh fish.",
        "Finn hat sechs frische Fische.",
        "Finn ma sześć świeżych ryb.",
      )}
    >
      {step >= 1 && <Villager who="Finn" x={6} mood="happy" />}
      {step >= 2 && <Stall supply={6} sold={0} />}
      {step >= 3 && (
        <TermChip x={150} y={30} w={150}>
          {txt(lang, "supply", "Angebot", "podaż")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function DemandDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Six hungry villagers would pay four coins.",
        "Sechs hungrige Dorfbewohner würden vier Münzen zahlen.",
        "Sześciu głodnych mieszkańców zapłaci cztery monety.",
      )}
    >
      <CastPerson who="Finn" x={6} y={95} size={130} />
      <Stall supply={6} sold={0} />
      {step >= 1 && <Crowd x={430} y={75} count={6} served={6} pop />}
      {step >= 2 && <PriceTag x={336} y={60} price={4} />}
      {step >= 3 && (
        <TermChip x={440} y={10} w={160}>
          {txt(lang, "demand", "Nachfrage", "popyt")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function HighPriceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "At eight coins only one villager buys.",
        "Bei acht Münzen kauft nur ein Dorfbewohner.",
        "Przy ośmiu monetach kupuje tylko jeden mieszkaniec.",
      )}
    >
      <CastPerson who="Finn" x={6} y={95} size={130} mood={step >= 3 ? "sad" : "happy"} />
      <Stall supply={6} sold={step >= 2 ? 1 : 0} spoil={step >= 3} />
      {step >= 1 && <PriceTag x={336} y={60} price={8} />}
      {step >= 2 && <Crowd x={430} y={75} count={1} served={1} pop />}
      {step >= 4 && (
        <TermChip x={410} y={190} w={200}>
          {txt(lang, "Price too high", "Preis zu hoch", "Cena za wysoka")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function LowPriceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "At one coin fifteen villagers want a fish.",
        "Bei einer Münze wollen fünfzehn Dorfbewohner einen Fisch.",
        "Przy jednej monecie piętnastu mieszkańców chce rybę.",
      )}
    >
      <CastPerson who="Finn" x={6} y={95} size={130} mood={step >= 3 ? "think" : "happy"} />
      <Stall supply={6} sold={step >= 3 ? 6 : 0} />
      {step >= 1 && <PriceTag x={336} y={60} price={1} />}
      {step >= 2 && <Crowd x={430} y={20} count={15} served={step >= 3 ? 6 : 15} pop />}
      {step >= 4 && (
        <TermChip x={380} y={200} w={220}>
          {txt(lang, "Price too low", "Preis zu niedrig", "Cena za niska")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function BalanceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "At four coins all six fish are sold.",
        "Bei vier Münzen sind alle sechs Fische verkauft.",
        "Przy czterech monetach sprzedaje się wszystkie sześć ryb.",
      )}
    >
      <CastPerson who="Finn" x={6} y={95} size={130} mood="happy" />
      <Stall supply={6} sold={step >= 3 ? 6 : 0} />
      {step >= 1 && <PriceTag x={336} y={60} price={4} />}
      {step >= 2 && <Crowd x={430} y={75} count={6} served={6} pop />}
      {step >= 3 && (
        <Pop x={356} y={170}>
          <circle cx="18" cy="18" r="18" fill="var(--color-teal)" {...stroke} />
          <path
            d="M9 19 L16 26 L28 11"
            fill="none"
            stroke="var(--canvas)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={410} y={200} w={215}>
          {txt(lang, "market price", "Marktpreis", "cena rynkowa")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function SignalDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Many buyers push the price up. Many fish push it down.",
        "Viele Käufer treiben den Preis hoch. Viele Fische drücken ihn.",
        "Wielu kupujących podnosi cenę. Dużo ryb ją obniża.",
      )}
    >
      {step >= 1 && <PriceTag x={282} y={70} price={4} />}
      {step >= 2 && (
        <>
          <Crowd x={430} y={50} count={10} served={10} pop />
          <Pop>
            <Arrow from={[420, 170]} to={[420, 90]} color="var(--color-teal)" />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <Pop key={i}>
              <Obj name="fish" x={30 + (i % 3) * 62} y={60 + Math.floor(i / 3) * 40} w={56} />
            </Pop>
          ))}
          <Pop>
            <Arrow from={[250, 90]} to={[250, 170]} color="var(--color-accent-shadow)" />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
