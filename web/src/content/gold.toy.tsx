import { useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, ToyButton } from "../lesson/toolkit";
import { KitIcon } from "../components/KitIcon";
import coin from "../kit/objects/coin.svg";
import "./gold.css";

export type ClimateMode = "calm" | "storm";
export function calcGoldPrice(climate: ClimateMode, vaultedCoins: number) {
  return {
    price: (climate === "storm" ? 14 : 10) + vaultedCoins,
    businessProfit: climate === "storm" ? -2 : 4,
  };
}
const words: Record<Lang, Record<string, string>> = {
  en: {
    prompt: "Try this",
    calm: "Calm day",
    storm: "Start storm",
    vault: "Harbor vault",
    bakery: "Bea's bakery",
    coins: "coins saved",
    place: "Place one coin",
    check: "Secure three coins during a storm.",
  },
  de: {
    prompt: "Probiere das",
    calm: "Ruhiger Tag",
    storm: "Sturm starten",
    vault: "Hafentresor",
    bakery: "Beas Bäckerei",
    coins: "Münzen gesichert",
    place: "Eine Münze sichern",
    check: "Sichere drei Münzen im Sturm.",
  },
  pl: {
    prompt: "Spróbuj teraz",
    calm: "Spokojny dzień",
    storm: "Rozpocznij burzę",
    vault: "Skarbiec portowy",
    bakery: "Piekarnia Bei",
    coins: "monet zabezpieczonych",
    place: "Zabezpiecz monetę",
    check: "Podczas burzy zabezpiecz trzy monety.",
  },
};
export function GoldToy({
  lang,
  mode = "toy",
  onDone,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
}) {
  const [climate, setClimate] = useState<ClimateMode>("calm");
  const [coins, setCoins] = useState(0);
  const [checked, setChecked] = useState(false);
  const w = words[lang];
  const { price, businessProfit } = calcGoldPrice(climate, coins);
  const ready = climate === "storm" && coins >= 3;
  const deposit = () => {
    if (coins < 5) {
      setCoins(coins + 1);
      setChecked(false);
      if (mode === "toy" && climate === "storm") onDone?.();
    }
  };
  return (
    <div className="gold-toy">
      <div className="gold-prompt">
        <strong>{w.prompt}</strong>
        <span>{w.check}</span>
      </div>
      <div className={`gold-scene gold-${climate}`}>
        <section>
          <KitIcon name={climate === "storm" ? "storm" : ("sun" as never)} size={44} />
          <strong>{climate === "storm" ? w.storm : w.calm}</strong>
          <span>
            {businessProfit > 0 ? `+${businessProfit}` : `${businessProfit}`}{" "}
            {lang === "de" ? "Münzen" : lang === "pl" ? "monety" : "coins"}
          </span>
          <div className="gold-toggle">
            <ToyButton
              onClick={() => {
                setClimate("calm");
                setChecked(false);
              }}
              pressed={climate === "calm"}
            >
              {w.calm}
            </ToyButton>
            <ToyButton
              onClick={() => {
                setClimate("storm");
                setChecked(false);
              }}
              pressed={climate === "storm"}
            >
              {w.storm}
            </ToyButton>
          </div>
        </section>
        <section className="gold-vault">
          <div className="gold-door">
            <img src={coin} alt="" />
            <strong>{coins}</strong>
          </div>
          <strong>{w.vault}</strong>
          <span>
            {coins} {w.coins}
          </span>
          <span>
            {lang === "de" ? "Goldpreis" : lang === "pl" ? "Cena złota" : "Gold price"}: {price}
          </span>
          <ToyButton onClick={deposit} disabled={coins >= 5}>
            {w.place}
          </ToyButton>
        </section>
        <section>
          <strong>{w.bakery}</strong>
          <span>{businessProfit > 0 ? "↑" : "↓"}</span>
          <span>{businessProfit > 0 ? "Busy" : "Quiet"}</span>
        </section>
      </div>
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton
            lang={lang}
            onClick={() => {
              setChecked(true);
              if (ready) onDone?.();
            }}
          />
        </div>
      )}
      {checked && !ready && <p className="gold-feedback">{w.check}</p>}
    </div>
  );
}
