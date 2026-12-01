import { useState } from "react";
import { CastPerson, Counter } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import { CheckButton, Slider, Stage } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Crowd, FishRow, PriceTag } from "./supplydemand.diagrams";
import "./supplydemand.css";

export type MarketStatus = "shortage" | "surplus" | "equilibrium";

/** Buyers who want a fish at this price. The quiz market has 4 fish, the toy market 6. */
export function demandAt(price: number, quiz: boolean): number {
  return Math.max(1, Math.round(quiz ? 10 - 2 * price : 18 - 3 * price));
}

export function marketStatus(demand: number, supply: number): MarketStatus {
  return demand > supply ? "shortage" : demand < supply ? "surplus" : "equilibrium";
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Finn's fish stall",
    price: "Price of one fish",
    left: "1 coin",
    right: "8 coins",
    supply: "Fish",
    demand: "Buyers",
    shortage: "Not enough fish",
    surplus: "Fish left over",
    equilibrium: "Perfect match",
    up: "Slide the price up. See what happens to the fish.",
    find: "Find the price where every fish is sold.",
    done: "Every fish is sold. That is the market price.",
  },
  de: {
    stage: "Finns Fischstand",
    price: "Preis für einen Fisch",
    left: "1 Münze",
    right: "8 Münzen",
    supply: "Fische",
    demand: "Käufer",
    shortage: "Nicht genug Fisch",
    surplus: "Fisch bleibt übrig",
    equilibrium: "Genau passend",
    up: "Schiebe den Preis nach oben. Schau, was mit den Fischen passiert.",
    find: "Finde den Preis, bei dem jeder Fisch verkauft wird.",
    done: "Jeder Fisch ist verkauft. Das ist der Marktpreis.",
  },
  pl: {
    stage: "Stoisko Finna z rybami",
    price: "Cena jednej ryby",
    left: "1 moneta",
    right: "8 monet",
    supply: "Ryby",
    demand: "Kupcy",
    shortage: "Za mało ryb",
    surplus: "Ryby zostały",
    equilibrium: "Idealnie",
    up: "Przesuń cenę w górę. Zobacz, co dzieje się z rybami.",
    find: "Znajdź cenę, przy której każda ryba się sprzedaje.",
    done: "Każda ryba sprzedana. To cena rynkowa.",
  },
};

export function SupplyDemandToy({
  lang,
  mode = "toy",
  onDone,
  onWidgetAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const quiz = mode === "quiz";
  const supply = quiz ? 4 : 6;
  const [price, setPrice] = useState(quiz ? 1 : 2);
  const [seenSurplus, setSeenSurplus] = useState(false);
  const [seenShortage, setSeenShortage] = useState(!quiz);
  const text = copy[lang];
  const demand = demandAt(price, quiz);
  const status = marketStatus(demand, supply);
  const sold = Math.min(demand, supply);

  const change = (next: number) => {
    setPrice(next);
    const nextStatus = marketStatus(demandAt(next, quiz), supply);
    const surplus = seenSurplus || nextStatus === "surplus";
    const shortage = seenShortage || nextStatus === "shortage";
    setSeenSurplus(surplus);
    setSeenShortage(shortage);
    if (!quiz && nextStatus === "equilibrium" && surplus && shortage) onDone?.();
  };

  const prompt = !seenSurplus ? text.up : status === "equilibrium" ? text.done : text.find;

  return (
    <div className="supplydemand-toy">
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <CastPerson
            who="Finn"
            x={6}
            y={95}
            size={130}
            mood={status === "equilibrium" ? "happy" : "think"}
          />
          <Counter x={130} goods={<FishRow supply={supply} sold={sold} />} />
          <PriceTag x={336} y={60} price={price} />
          <Crowd x={430} y={20} count={Math.min(demand, 15)} served={sold} />
          <text className="sd-count" x="225" y="262" textAnchor="middle">
            {text.supply}: {supply}
          </text>
          <text className="sd-count" x="530" y="262" textAnchor="middle">
            {text.demand}: {demand}
          </text>
        </DiagramCanvas>
      </Stage>
      <div className="supplydemand-controls">
        <Slider
          label={text.price}
          value={price}
          min={1}
          max={8}
          onChange={change}
          left={text.left}
          right={text.right}
        />
        {quiz ? (
          <div className="row nav">
            <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(demand === supply)} />
          </div>
        ) : (
          <>
            <div className="supplydemand-feedback">
              <div className={`supplydemand-status ${status}`} role="status">
                {text[status]}
              </div>
              <p className="supplydemand-prompt">{prompt}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Kept for `markets.test.ts`: the toy market with a given supply (6 fish by default). */
export function calcSupplyDemand(price: number, supplyCount = 6) {
  const demandCount = demandAt(price, false);
  return { demandCount, supplyCount, status: marketStatus(demandCount, supplyCount) };
}
