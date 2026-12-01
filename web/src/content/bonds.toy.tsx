import { useState } from "react";
import { KitIcon } from "../components/KitIcon";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import "./bonds.css";

export function calcBondPrice(interestRate: number) {
  return { price: Math.max(70, Math.min(130, Math.round(100 - (interestRate - 5) * 5))) };
}

type BondsToyProps = { lang: Lang; mode?: "toy" | "quiz"; onDone?: (correct?: boolean) => void };
const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Sam's bond",
    coupon: "Collect 5 coins",
    collected: "Interest collected",
    rate: "Town Bank rate",
    low: "lower",
    high: "higher",
    price: "Bond price",
    check: "Try the rate",
    prompt: "Collect one payment. Then change the rate.",
    yes: "The old bond now costs less.",
    no: "Raise the rate to seven or more.",
  },
  de: {
    stage: "Sams Anleihe",
    coupon: "5 Münzen holen",
    collected: "Zinsen gesammelt",
    rate: "Zins der Stadtbank",
    low: "niedriger",
    high: "höher",
    price: "Anleihepreis",
    check: "Zins prüfen",
    prompt: "Hole eine Zahlung. Dann ändere den Zins.",
    yes: "Die alte Anleihe kostet jetzt weniger.",
    no: "Erhöhe den Zins auf sieben oder mehr.",
  },
  pl: {
    stage: "Obligacja Sama",
    coupon: "Odbierz 5 monet",
    collected: "Zebrane odsetki",
    rate: "Stopa Banku Miejskiego",
    low: "niższa",
    high: "wyższa",
    price: "Cena obligacji",
    check: "Sprawdź stopę",
    prompt: "Odbierz jedną wypłatę. Potem zmień stopę.",
    yes: "Stara obligacja kosztuje teraz mniej.",
    no: "Podnieś stopę do siedmiu lub więcej.",
  },
};

export function BondsToy({ lang, mode = "toy", onDone }: BondsToyProps) {
  const [bankRate, setBankRate] = useState(mode === "quiz" ? 4 : 5);
  const [collected, setCollected] = useState(0);
  const [changedRate, setChangedRate] = useState(false);
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);
  const words = copy[lang];
  const { price } = calcBondPrice(bankRate);
  const collect = () => {
    setCollected(5);
    if (changedRate) onDone?.(true);
  };
  const changeRate = (rate: number) => {
    setBankRate(rate);
    setChangedRate(rate !== 5);
    setFeedback(null);
    if (collected && rate !== 5 && mode === "toy") onDone?.(true);
  };
  const check = () => {
    const correct = bankRate >= 7 && price < 100;
    setFeedback(correct ? "yes" : "no");
    onDone?.(correct);
  };
  return (
    <Stage label={words.stage}>
      <div className="bonds-toy">
        <div className="bonds-card">
          <KitIcon name="timeline" size={38} />
          <strong>{words.collected}</strong>
          <span className="bonds-value">{collected} coins</span>
          <ToyButton onClick={collect} disabled={collected > 0}>
            {words.coupon}
          </ToyButton>
        </div>
        <div className="bonds-card bonds-price-card">
          <div className="bonds-price-row">
            <span>{words.rate}</span>
            <strong>{bankRate}%</strong>
          </div>
          <div className="bonds-beam" style={{ transform: `rotate(${(bankRate - 5) * 4}deg)` }}>
            <span>{bankRate}%</span>
            <span>{price}</span>
          </div>
          <div className="bonds-fulcrum" />
          <strong>
            {words.price}: {price} coins
          </strong>
          <Slider
            label={words.rate}
            min={1}
            max={8}
            value={bankRate}
            onChange={changeRate}
            left={words.low}
            right={words.high}
          />
        </div>
      </div>
      <div className="bonds-prompt">{mode === "toy" ? words.prompt : words.check}</div>
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={check} />
        </div>
      )}
      {feedback && (
        <p className="bonds-feedback" role="status">
          {feedback === "yes" ? words.yes : words.no}
        </p>
      )}
    </Stage>
  );
}
