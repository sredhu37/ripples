import { useState } from "react";
import { KitIcon } from "../components/KitIcon";
import type { Lang } from "../progress";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import "./stocks.css";

export type HarvestYield = "frost" | "normal" | "bumper";
export function calcStockDividends(harvest: HarvestYield) {
  if (harvest === "frost") return { totalProfit: 0, dividendPerShare: 0, sharePrice: 6 };
  if (harvest === "bumper") return { totalProfit: 50, dividendPerShare: 5, sharePrice: 16 };
  return { totalProfit: 20, dividendPerShare: 2, sharePrice: 10 };
}

interface StocksToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
}
const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Maya's mill",
    prompt: "Choose a harvest, then collect the dividend.",
    frost: "Frost",
    normal: "Normal",
    bumper: "Big harvest",
    profit: "Mill profit",
    dividend: "Dividend per share",
    shares: "Your shares",
    wallet: "Coins collected",
    price: "Share price",
    collect: "Collect dividend",
    sell: "Sell one share",
    ready: "Collect the dividend, then check.",
  },
  de: {
    stage: "Mayas Mühle",
    prompt: "Wähle eine Ernte und hole dann die Dividende.",
    frost: "Frost",
    normal: "Normal",
    bumper: "Große Ernte",
    profit: "Mühlengewinn",
    dividend: "Dividende je Aktie",
    shares: "Deine Aktien",
    wallet: "Gesammelte Münzen",
    price: "Aktienkurs",
    collect: "Dividende holen",
    sell: "Eine Aktie verkaufen",
    ready: "Hole die Dividende und prüfe dann.",
  },
  pl: {
    stage: "Tłocznia Mai",
    prompt: "Wybierz zbiory, a potem odbierz dywidendę.",
    frost: "Mróz",
    normal: "Zwykłe",
    bumper: "Wielkie zbiory",
    profit: "Zysk tłoczni",
    dividend: "Dywidenda za akcję",
    shares: "Twoje akcje",
    wallet: "Zebrane monety",
    price: "Cena akcji",
    collect: "Odbierz dywidendę",
    sell: "Sprzedaj jedną akcję",
    ready: "Odbierz dywidendę, potem sprawdź.",
  },
};

export function StocksToy({ lang, mode = "toy", onDone }: StocksToyProps) {
  const [harvest, setHarvest] = useState<HarvestYield>("normal");
  const [shares, setShares] = useState(2);
  const [wallet, setWallet] = useState(0);
  const [checked, setChecked] = useState(false);
  const words = copy[lang];
  const result =
    mode === "quiz"
      ? { totalProfit: 40, dividendPerShare: 4, sharePrice: 14 }
      : calcStockDividends(harvest);
  const collect = () => {
    setWallet((current) => current + shares * result.dividendPerShare);
    onDone?.();
  };
  const sell = () => {
    if (shares) {
      setShares((current) => current - 1);
      setWallet((current) => current + result.sharePrice);
      onDone?.();
    }
  };
  const check = () => {
    setChecked(true);
    if (mode === "quiz" && wallet >= 8) onDone?.();
  };
  const correct = wallet >= (mode === "quiz" ? 8 : 1);

  return (
    <Stage label={words.stage}>
      <div className="stocks-toy">
        <div className="stocks-prompt">
          <strong>{lang === "en" ? "Try it" : lang === "de" ? "Probier es" : "Spróbuj"}</strong>
          <span>{mode === "quiz" ? words.ready : words.prompt}</span>
        </div>
        <div className="stocks-scene">
          <div className="stocks-mill">
            <span>{result.totalProfit}</span>
            <small>{words.profit}</small>
          </div>
          <div className="stocks-arrow">
            <KitIcon name="arrow-right" size={36} />
          </div>
          <div className="stocks-dividend">
            <strong>{result.dividendPerShare}</strong>
            <span>{words.dividend}</span>
          </div>
        </div>
        {mode === "toy" && (
          <div className="stocks-harvests">
            {(["frost", "normal", "bumper"] as HarvestYield[]).map((name) => (
              <ToyButton
                key={name}
                onClick={() => {
                  setHarvest(name);
                  onDone?.();
                }}
                pressed={harvest === name}
              >
                {words[name]}
              </ToyButton>
            ))}
          </div>
        )}
        <div className="stocks-summary">
          <div>
            <strong>{shares}</strong>
            <span>{words.shares}</span>
          </div>
          <div>
            <strong>{wallet}</strong>
            <span>{words.wallet}</span>
          </div>
          <div>
            <strong>{result.sharePrice}</strong>
            <span>{words.price}</span>
          </div>
        </div>
        <div className="stocks-actions">
          <ToyButton onClick={collect} hint={!wallet}>
            {words.collect}
          </ToyButton>
          {mode === "toy" && (
            <ToyButton onClick={sell} disabled={!shares}>
              {words.sell}
            </ToyButton>
          )}
          {mode === "quiz" && <CheckButton lang={lang} onClick={check} />}
        </div>
        {checked && (
          <p className="stocks-feedback">
            {correct
              ? lang === "de"
                ? "Die Dividende kommt aus dem Gewinn der Mühle."
                : lang === "pl"
                  ? "Dywidenda pochodzi z zysku tłoczni."
                  : "The dividend comes from the mill's profit."
              : words.ready}
          </p>
        )}
      </div>
    </Stage>
  );
}
