import { useState } from "react";
import { CheckButton, Slider, Stage } from "../lesson/toolkit";
import type { Lang } from "../progress";
import cartUrl from "../kit/objects/ice-cream-cart.svg";
import { WafflePress } from "./equity.diagrams";

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

export function calculateSplit(cones: number) {
  const sales = cones;
  const costs = Math.round(cones / 4) + 4;
  const profit = Math.max(0, sales - costs);
  const finn = Math.floor(profit / 2);
  const mira = Math.floor(profit / 2);
  return { sales, costs, profit, finn, mira };
}

export function EquityPartnerToy({
  lang,
  onDone,
  isWidget,
  onWidgetAnswer,
}: {
  lang: Lang;
  onDone?: () => void;
  isWidget?: boolean;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const [cones, setCones] = useState(24);
  const split = calculateSplit(cones);
  const change = (value: number) => {
    setCones(value);
    onDone?.();
  };
  return (
    <div className="equity-toy">
      <Stage
        label={txt("Finn and Mira's cart", "Finns und Miras Wagen", "Wózek Finna i Miry", lang)}
      >
        <svg viewBox="0 0 560 190" width="100%" height="190" aria-hidden="true">
          <image x="110" y="28" width="165" height="165" href={cartUrl} />
          <WafflePress x={255} y={42} size={88} />
          <text x="330" y="162" textAnchor="middle" className="equity-toy-number">
            {cones}
          </text>
          <text x="330" y="184" textAnchor="middle" className="equity-toy-label">
            {txt("cones sold", "Waffeln verkauft", "sprzedane gofry", lang)}
          </text>
        </svg>
      </Stage>
      <Slider
        label={txt("Cones sold", "Verkaufte Waffeln", "Sprzedane gofry", lang)}
        min={0}
        max={40}
        step={2}
        value={cones}
        onChange={change}
        left={txt("few", "wenige", "mało", lang)}
        right={txt("many", "viele", "dużo", lang)}
      />
      <div className="equity-ledger">
        <div className="equity-line">
          <span>{txt("Sales", "Einnahmen", "Sprzedaż", lang)}</span>
          <strong>{split.sales}</strong>
        </div>
        <div className="equity-line">
          <span>{txt("Costs", "Kosten", "Koszty", lang)}</span>
          <strong>{split.costs}</strong>
        </div>
        <div className="equity-line equity-profit">
          <span>{txt("Profit", "Gewinn", "Zysk", lang)}</span>
          <strong>{split.profit}</strong>
        </div>
        <div className="equity-shares">
          <div>
            <span>Finn 50%</span>
            <strong>
              {split.finn} {txt("coins", "Münzen", "monet", lang)}
            </strong>
          </div>
          <div>
            <span>Mira 50%</span>
            <strong>
              {split.mira} {txt("coins", "Münzen", "monet", lang)}
            </strong>
          </div>
        </div>
      </div>
      {isWidget && (
        <div className="row nav">
          <CheckButton
            lang={lang}
            onClick={() => onWidgetAnswer?.(split.profit >= 20 && split.mira >= 10)}
          />
        </div>
      )}
    </div>
  );
}
