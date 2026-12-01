import { useEffect, useState } from "react";
import { CastPerson, Counter } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import { ActionPrompt, CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Obj } from "./money.kit";

export function calcOutcome(price: number, cost: number) {
  const difference = price - cost;
  return { revenue: price, cost, profit: Math.max(0, difference), loss: Math.max(0, -difference) };
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Bea's bakery",
    price: "Bread price",
    left: "1 coin",
    right: "5 coins",
    costs: "Costs",
    sales: "Sales",
    profit: "Profit",
    loss: "Loss",
    bake: "Bake and sell",
    first: "Set a low price. Bake once and see Bea's loss.",
    second: "Now raise the price. Bake once and see Bea's profit.",
    done: "You saw both outcomes. Try another price or move on.",
  },
  de: {
    stage: "Beas Bäckerei",
    price: "Brotpreis",
    left: "1 Münze",
    right: "5 Münzen",
    costs: "Kosten",
    sales: "Umsatz",
    profit: "Gewinn",
    loss: "Verlust",
    bake: "Backen und verkaufen",
    first: "Wähle einen niedrigen Preis. Backe einmal und sieh Beas Verlust.",
    second: "Erhöhe jetzt den Preis. Backe einmal und sieh Beas Gewinn.",
    done: "Du hast beide Folgen gesehen. Probiere weiter oder gehe weiter.",
  },
  pl: {
    stage: "Piekarnia Bei",
    price: "Cena chleba",
    left: "1 moneta",
    right: "5 monet",
    costs: "Koszty",
    sales: "Sprzedaż",
    profit: "Zysk",
    loss: "Strata",
    bake: "Upiecz i sprzedaj",
    first: "Ustaw niską cenę. Upiecz raz i zobacz stratę Bei.",
    second: "Podnieś teraz cenę. Upiecz raz i zobacz zysk Bei.",
    done: "Widzisz oba wyniki. Spróbuj innej ceny lub idź dalej.",
  },
};

export function ProfitKitchen({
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
  const [price, setPrice] = useState(3);
  const [seenProfit, setSeenProfit] = useState(false);
  const [seenLoss, setSeenLoss] = useState(false);
  const [lastOutcome, setLastOutcome] = useState<ReturnType<typeof calcOutcome> | null>(null);
  const text = copy[lang];
  const cost = 3;
  const outcome = calcOutcome(price, cost);

  useEffect(() => {
    if (!isWidget && seenProfit && seenLoss) onDone?.();
  }, [isWidget, onDone, seenLoss, seenProfit]);

  const bake = () => {
    const next = calcOutcome(price, cost);
    setLastOutcome(next);
    if (next.profit > 0) setSeenProfit(true);
    if (next.loss > 0) setSeenLoss(true);
  };

  const status = lastOutcome
    ? lastOutcome.profit > 0
      ? `${text.profit}: +${lastOutcome.profit}`
      : lastOutcome.loss > 0
        ? `${text.loss}: -${lastOutcome.loss}`
        : `${text.profit}: 0`
    : "";
  const prompt = !seenLoss ? text.first : !seenProfit ? text.second : text.done;

  return (
    <div className="profit-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <CastPerson
            who="Bea"
            x={32}
            y={88}
            size={135}
            mood={lastOutcome?.loss ? "sad" : "happy"}
          />
          <Counter x={215} goods={<Obj name="bread" x={60} y={160} w={65} />} />
          {Array.from({ length: price }, (_, index) => (
            <Obj key={index} name="coin" x={250 + index * 40} y={60} w={40} />
          ))}
          <g className="profit-result">
            <rect x="468" y="68" width="150" height="130" rx="22" />
            <text x="543" y="104" textAnchor="middle">
              {text.sales}: {price}
            </text>
            <text x="543" y="135" textAnchor="middle">
              {text.costs}: {cost}
            </text>
            <text
              x="543"
              y="172"
              textAnchor="middle"
              className={lastOutcome?.loss ? "profit-negative" : "profit-positive"}
            >
              {status}
            </text>
          </g>
        </DiagramCanvas>
      </Stage>
      <div className="profit-controls">
        <Slider
          label={text.price}
          value={price}
          min={1}
          max={5}
          onChange={setPrice}
          left={text.left}
          right={text.right}
        />
        {isWidget ? (
          <div className="row nav">
            <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(outcome.profit >= 2)} />
          </div>
        ) : (
          <>
            <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
            <div className="row nav">
              <ToyButton onClick={bake}>{text.bake}</ToyButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
