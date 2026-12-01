import { useEffect, useState } from "react";
import { KitIcon } from "../components/KitIcon";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { MarketScene, txt } from "./ticketsize.diagrams";
import "./ticketsize.css";

/** The toy goal in coins. Its prices are the numbers that divide it exactly. */
export const TOY_GOAL = 24;
export const TOY_PRICES = [1, 2, 3, 4, 6, 8, 12, 24];
/** The widget question: 3 pairs of boots must bring 18 coins. */
export const WIDGET_GOAL = 18;
export const WIDGET_BUYERS = 3;

export function calcTicketRevenue(price: number, quantity: number) {
  return price * quantity;
}

export function calcRequiredVolume(targetRevenue: number, price: number) {
  if (price <= 0) return 0;
  return Math.round(targetRevenue / price);
}

export function widgetIsCorrect(price: number) {
  return calcTicketRevenue(price, WIDGET_BUYERS) === WIDGET_GOAL;
}

/** Toy: pick a price, see how many buyers the shop needs to bring the same coins. */
function PriceToy({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [at, setAt] = useState(1);
  const [sawCheap, setSawCheap] = useState(false);
  const [sawDear, setSawDear] = useState(false);
  const price = TOY_PRICES[at];
  const buyers = calcRequiredVolume(TOY_GOAL, price);

  useEffect(() => {
    if (price <= 2) setSawCheap(true);
    if (price >= 8) setSawDear(true);
  }, [price]);

  useEffect(() => {
    if (sawCheap && sawDear) onDone?.();
  }, [sawCheap, sawDear, onDone]);

  return (
    <div className="ticketsize-wrap">
      <Stage label={txt("Price and buyers", "Preis und Käufer", "Cena i kupujący", lang)}>
        <MarketScene
          lang={lang}
          price={price}
          buyers={buyers}
          goal={TOY_GOAL}
          item={price <= 4 ? "bread" : "shoe"}
        />
      </Stage>
      <p className="ticketsize-sum" aria-live="polite">
        {price} × {buyers} = {calcTicketRevenue(price, buyers)}
      </p>
      <div className="ticketsize-steppers">
        <ToyButton onClick={() => setAt(at - 1)} disabled={at === 0}>
          <KitIcon name="minus" size={22} /> {txt("Lower price", "Billiger", "Taniej", lang)}
        </ToyButton>
        <ToyButton onClick={() => setAt(at + 1)} disabled={at === TOY_PRICES.length - 1}>
          <KitIcon name="plus" size={22} /> {txt("Higher price", "Teurer", "Drożej", lang)}
        </ToyButton>
      </div>
    </div>
  );
}

/** Widget question: set the price so that 3 pairs of boots bring 18 coins. */
function PriceWidget({ lang, onAnswer }: { lang: Lang; onAnswer: (correct: boolean) => void }) {
  const [price, setPrice] = useState(2);
  return (
    <div className="ticketsize-wrap">
      <Stage label={txt("Price of one pair", "Preis eines Paars", "Cena jednej pary", lang)}>
        <MarketScene
          lang={lang}
          price={price}
          buyers={WIDGET_BUYERS}
          goal={WIDGET_GOAL}
          item="shoe"
        />
      </Stage>
      <Slider
        label={txt(
          "Price of one pair (coins)",
          "Preis pro Paar (Münzen)",
          "Cena pary (monety)",
          lang,
        )}
        min={1}
        max={10}
        step={1}
        value={price}
        onChange={setPrice}
      />
      <div className="row nav">
        <CheckButton lang={lang} onClick={() => onAnswer(widgetIsCorrect(price))} />
      </div>
    </div>
  );
}

export function TicketBalanceToy({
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
  if (isWidget && onWidgetAnswer) return <PriceWidget lang={lang} onAnswer={onWidgetAnswer} />;
  return <PriceToy lang={lang} onDone={onDone} />;
}
