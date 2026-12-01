import { useEffect, useState } from "react";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Boot, Coin, Factory, Sheet } from "./scale.diagrams";

export const DISCOUNT_FROM = 20;

export function calcLeatherUnitCost(sheets: number) {
  return sheets >= DISCOUNT_FROM ? 1 : 2;
}

export function calcTotalMaterialCost(sheets: number) {
  const unitCost = calcLeatherUnitCost(sheets);
  return {
    unitCost,
    totalCost: sheets * unitCost,
    discountActive: sheets >= DISCOUNT_FROM,
  };
}

export type Order = "plain" | "special";
export type Maker = "sam" | "factory";

/** Who should make an order: the factory for many plain boots, Sam for a special pair. */
export function bestMaker(order: Order): Maker {
  return order === "plain" ? "factory" : "sam";
}

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

export function ScaleToy({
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
  const [sheets, setSheets] = useState(1);
  const [testedDiscount, setTestedDiscount] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [seen, setSeen] = useState<Order[]>([]);
  const [maker, setMaker] = useState<Maker | null>(null);

  const material = calcTotalMaterialCost(sheets);

  const changeSheets = (value: number) => {
    setSheets(value);
    if (value >= DISCOUNT_FROM) setTestedDiscount(true);
  };

  const pickOrder = (next: Order) => {
    setOrder(next);
    setSeen((list) => (list.includes(next) ? list : [...list, next]));
  };

  useEffect(() => {
    if (!isWidget && testedDiscount && seen.length === 2) onDone?.();
  }, [isWidget, testedDiscount, seen, onDone]);

  if (isWidget) {
    return (
      <div className="scale-wrap">
        <Stage
          label={txt(
            "Mayor Moss wants special boots",
            "Bürgermeister Moss will besondere Stiefel",
            "Burmistrz Moss chce wyjątkowych butów",
            lang,
          )}
        >
          <svg viewBox="0 0 560 120" width="100%" height="120" aria-hidden="true">
            <Boot x={235} y={30} w={90} />
            <rect x={289} y={29} width={18} height={14} rx={3} fill="var(--color-sun)" />
          </svg>
        </Stage>
        <div className="scale-makers">
          <MakerButton
            lang={lang}
            maker="sam"
            selected={maker === "sam"}
            onPick={() => setMaker("sam")}
          />
          <MakerButton
            lang={lang}
            maker="factory"
            selected={maker === "factory"}
            onPick={() => setMaker("factory")}
          />
        </div>
        {maker !== null && (
          <div className="row nav">
            <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(maker === "sam")} />
          </div>
        )}
      </div>
    );
  }

  const hint = !testedDiscount
    ? txt(
        "Slide the order up to 20 sheets or more.",
        "Schiebe die Bestellung auf 20 Stück oder mehr.",
        "Przesuń zamówienie na 20 płatów lub więcej.",
        lang,
      )
    : seen.length < 2
      ? txt(
          "Now try both boot orders.",
          "Probiere jetzt beide Stiefelaufträge aus.",
          "Teraz sprawdź oba zamówienia na buty.",
          lang,
        )
      : txt(
          "Big orders suit the factory. One of a kind suits Sam.",
          "Große Mengen passen zur Fabrik. Ein Unikat passt zu Sam.",
          "Duże zamówienia pasują do fabryki. Unikat pasuje do Sama.",
          lang,
        );

  const shown = Math.min(sheets, 40);

  return (
    <div className="scale-wrap">
      <Stage label={txt("Leather order", "Lederbestellung", "Zamówienie na skórę", lang)}>
        <svg viewBox="0 0 560 132" width="100%" aria-hidden="true">
          {Array.from({ length: shown }, (_, i) => (
            <Sheet key={i} x={14 + (i % 10) * 31} y={8 + Math.floor(i / 10) * 26} w={27} />
          ))}
          <Coin x={352} y={6} size={material.discountActive ? 50 : 62} />
          <text x={436} y={58} className="scale-number">
            {material.unitCost}
          </text>
          <text x={352} y={90} className="scale-label">
            {txt("coins per sheet", "Münzen pro Stück", "monet za płat", lang)}
          </text>
          <text x={352} y={122} className="scale-label">
            {txt("Total", "Gesamt", "Razem", lang)}: {material.totalCost}{" "}
            {txt("coins", "Münzen", "monet", lang)}
          </text>
        </svg>
      </Stage>
      <Slider
        label={txt("Sheets of leather", "Lederstücke", "Płaty skóry", lang)}
        min={1}
        max={40}
        value={sheets}
        onChange={changeSheets}
      />
      <div className="scale-orders">
        <ToyButton onClick={() => pickOrder("plain")} pressed={order === "plain"}>
          {txt(
            "Maya: 40 plain boots",
            "Maya: 40 einfache Stiefel",
            "Maya: 40 zwykłych butów",
            lang,
          )}
        </ToyButton>
        <ToyButton onClick={() => pickOrder("special")} pressed={order === "special"}>
          {txt(
            "Moss: one special pair",
            "Moss: ein besonderes Paar",
            "Moss: jedna wyjątkowa para",
            lang,
          )}
        </ToyButton>
      </div>
      {order !== null && (
        <div className="scale-verdict" role="status">
          <MakerPicture maker={bestMaker(order)} width={64} />
          <span>
            {order === "plain"
              ? txt(
                  "The factory is faster and cheaper.",
                  "Die Fabrik ist schneller und günstiger.",
                  "Fabryka jest szybsza i tańsza.",
                  lang,
                )
              : txt(
                  "Only Sam can make a one of a kind pair.",
                  "Nur Sam kann ein Unikat machen.",
                  "Tylko Sam zrobi unikatową parę.",
                  lang,
                )}
          </span>
        </div>
      )}
      <p className="scale-hint" role="status">
        {hint}
      </p>
    </div>
  );
}

function MakerButton({
  lang,
  maker,
  selected,
  onPick,
}: {
  lang: Lang;
  maker: Maker;
  selected: boolean;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      className={`choice-btn${selected ? " selected" : ""}`}
      aria-pressed={selected}
      onClick={onPick}
    >
      <MakerPicture maker={maker} width={72} />
      {maker === "sam"
        ? txt("Sam's workshop", "Sams Werkstatt", "Warsztat Sama", lang)
        : txt("The factory", "Die Fabrik", "Fabryka", lang)}
    </button>
  );
}

/** Sam's boot or the factory, each in a box that fits it exactly. */
function MakerPicture({ maker, width }: { maker: Maker; width: number }) {
  return maker === "sam" ? (
    <svg viewBox="0 0 80 52" width={width} aria-hidden="true">
      <Boot x={0} y={0} w={80} />
    </svg>
  ) : (
    <svg viewBox="0 0 190 170" width={width} aria-hidden="true">
      <Factory x={0} y={0} size={190} />
    </svg>
  );
}
