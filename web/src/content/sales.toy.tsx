import { useEffect, useRef, useState } from "react";
import { CAST, CastPerson } from "../components/cast";
import { DiagramCanvas, Pop, clientToDiagram } from "../components/diagram";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { sfx } from "../sound";
import { Obj } from "./money.kit";
import { CoinBox, Crate, DOCK_Y, Harbor } from "./sales.diagrams";
import "./sales.css";

export function calcSales(customers: number, pricePerFish = 3) {
  return customers * pricePerFish;
}

const PRICE = 3;
const GOAL = 4;

const CUSTOMERS: { name: keyof typeof CAST }[] = [
  { name: "Pip" },
  { name: "Sam" },
  { name: "Bea" },
  { name: "Pim" },
];

/** Where a fish counts as given to the customer: the whole right side of the picture. */
const DROP = { x1: 400, x2: 650, y1: 0, y2: 270 };

function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

export function SalesHarbor({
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [custIndex, setCustIndex] = useState(0);
  const [servedCount, setServedCount] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [fishDelivered, setFishDelivered] = useState(false);

  const totalSales = calcSales(servedCount, PRICE);
  const cust = CUSTOMERS[custIndex % CUSTOMERS.length];
  const done = servedCount >= GOAL;

  const handlePointerDown = (e: React.PointerEvent) => {
    if (fishDelivered) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const stopDrag = () => {
    setDragging(false);
    setDragPos(null);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    stopDrag();
    if (!containerRef.current) return;
    const at = clientToDiagram(containerRef.current, e.clientX, e.clientY);
    if (!at) return;
    if (at.x >= DROP.x1 && at.x <= DROP.x2 && at.y >= DROP.y1 && at.y <= DROP.y2) {
      sfx.tap();
      setFishDelivered(true);
      setServedCount((n) => n + 1);
    }
  };

  const handleNextCustomer = () => {
    sfx.tap();
    setFishDelivered(false);
    setCustIndex((i) => i + 1);
  };

  useEffect(() => {
    if (!isWidget && done) onDone?.();
  }, [done, onDone, isWidget]);

  const stageLabel = txt("Finn's fish stand", "Finns Fischstand", "Stoisko rybne Finna", lang);
  const canvasLabel = txt(
    "Finn sells fish to customers",
    "Finn verkauft Fisch an Kundschaft",
    "Finn sprzedaje ryby klientom",
    lang,
  );
  const dragFish = txt("Drag fish", "Fisch ziehen", "Przeciągnij rybę", lang);
  const paidText = txt("Paid 3 coins!", "3 Münzen bezahlt!", "Zapłacono 3 monety!", lang);
  const dropHereText = txt("Drop fish here", "Hier ablegen", "Upuść rybę tutaj", lang);
  const custServedLabel = txt("Customers served", "Bediente Kundschaft", "Obsłużeni klienci", lang);
  const totalSalesLabel = txt("Total sales", "Gesamtumsatz", "Łączny przychód", lang);
  const coinsUnit = txt("coins", "Münzen", "monet", lang);
  const nextCustButton = txt("Next customer", "Nächste Kundschaft", "Następny klient", lang);

  const promptText = !fishDelivered
    ? txt(
        `Drag the fish from Finn's crate to ${cust.name} to make a sale!`,
        `Ziehe den Fisch aus Finns Kiste zu ${cust.name}, um einen Verkauf zu machen!`,
        `Przeciągnij rybę ze skrzynki Finna do ${cust.name}, aby dokonać sprzedaży!`,
        lang,
      )
    : !done
      ? txt(
          "Sale made! Tap below to welcome the next customer.",
          "Verkauf geglückt! Tippe unten für die nächste Kundschaft.",
          "Sprzedaż udana! Dotknij poniżej, aby przywitać kolejnego klienta.",
          lang,
        )
      : txt(
          "Excellent! You served 4 customers and reached 12 coins in sales!",
          "Großartig! Du hast 4 Kundinnen und Kunden bedient und 12 Münzen Umsatz erzielt!",
          "Wspaniale! Obsłużono 4 klientów i jest 12 monet przychodu ze sprzedaży!",
          lang,
        );

  return (
    <div
      className="sales-wrap"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={stopDrag}
    >
      <Stage label={stageLabel}>
        <DiagramCanvas label={canvasLabel}>
          <Harbor />
          <Pop x={0} y={46}>
            <CastPerson who="Finn" size={160} />
            <text className="diagram-name" x={80} y={188} textAnchor="middle">
              Finn
            </text>
          </Pop>

          <CoinBox x={150} coins={totalSales} total={totalSales} />
          <Crate x={285} fish={0} />

          {/* Customer and the forgiving drop area */}
          <rect
            x={430}
            y={10}
            width={200}
            height={242}
            rx={18}
            className={dragging ? "sales-drop sales-drop-hot" : "sales-drop"}
          />
          <CastPerson who={cust.name} size={160} x={450} y={46} />
          <text className="diagram-name" x={448} y={44}>
            {cust.name}
          </text>
          <Obj name="coin" x={540} y={20} w={26} />
          <Obj name="coin" x={570} y={20} w={26} />
          <Obj name="coin" x={600} y={20} w={26} />
          {fishDelivered && <Obj name="fish" x={438} y={166} w={64} />}
          <text className="sales-drop-text" x={530} y={242} textAnchor="middle">
            {fishDelivered ? paidText : dropHereText}
          </text>

          {/* The fish to drag, resting on Finn's crate */}
          {!fishDelivered && (
            <g
              onPointerDown={handlePointerDown}
              style={{ cursor: "grab", touchAction: "none" }}
              transform={`translate(285 ${DOCK_Y - 132})`}
            >
              <rect x="-10" y="-14" width="144" height="76" rx="14" className="sales-fish-handle" />
              <Obj name="fish" x={8} y={0} w={92} />
              <text
                className="sales-fish-label"
                x={67}
                y={64}
                textAnchor="middle"
                aria-hidden="true"
              >
                {dragFish}
              </text>
            </g>
          )}
        </DiagramCanvas>

        {dragging && dragPos && (
          <div
            className="sales-drag-preview"
            style={{ left: dragPos.x - 42, top: dragPos.y - 22 }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 84 44" width="84" height="44">
              <Obj name="fish" w={84} />
            </svg>
          </div>
        )}
      </Stage>

      <div className="sales-controls">
        <div className="sales-status-bar">
          <div className="sales-metric">
            <span className="sales-metric-label">{custServedLabel}:</span>
            <span className="sales-metric-val">{servedCount}</span>
          </div>
          <div className="sales-metric">
            <span className="sales-metric-label">{totalSalesLabel}:</span>
            <span className="sales-metric-val">
              {totalSales} {coinsUnit}
            </span>
          </div>
        </div>

        {!isWidget && (
          <>
            <ActionPrompt lang={lang}>{promptText}</ActionPrompt>
            <div className="row nav">
              {fishDelivered && !done && (
                <ToyButton onClick={handleNextCustomer}>{nextCustButton}</ToyButton>
              )}
            </div>
          </>
        )}

        {isWidget && onWidgetAnswer && (
          <div className="row nav">
            <CheckButton lang={lang} onClick={() => onWidgetAnswer(fishDelivered)} />
          </div>
        )}
      </div>
    </div>
  );
}
