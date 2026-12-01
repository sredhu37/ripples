import { useEffect, useState } from "react";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { MarketScene, pct, TOTAL } from "./marketshare.diagrams";
import "./marketshare.css";

export function calcMarketShare(finnShoppers: number, totalShoppers = TOTAL) {
  const claraShoppers = totalShoppers - finnShoppers;
  return {
    finnPercent: Math.round((finnShoppers / totalShoppers) * 100),
    claraPercent: Math.round((claraShoppers / totalShoppers) * 100),
    finnCount: finnShoppers,
    claraCount: claraShoppers,
  };
}

function txt(en: string, de: string, pl: string, lang: Lang): string {
  return lang === "pl" ? pl : lang === "de" ? de : en;
}

/** What the child sees in the prompt box, from what they have tried so far. */
export function promptStage(seenFinnBig: boolean, seenClaraBig: boolean): 0 | 1 | 2 {
  return seenFinnBig && seenClaraBig ? 2 : seenFinnBig || seenClaraBig ? 1 : 0;
}

export function MarketShareToy({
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
  // The toy starts where the story ended (five and five). The question starts where it began.
  const [finn, setFinn] = useState(isWidget ? 7 : 5);
  const [seenFinnBig, setSeenFinnBig] = useState(false);
  const [seenClaraBig, setSeenClaraBig] = useState(false);
  const stats = calcMarketShare(finn);

  useEffect(() => {
    if (isWidget) return;
    if (finn > 5) setSeenFinnBig(true);
    if (finn < 5) setSeenClaraBig(true);
  }, [finn, isWidget]);

  useEffect(() => {
    if (!isWidget && seenFinnBig && seenClaraBig) onDone?.();
  }, [seenFinnBig, seenClaraBig, onDone, isWidget]);

  const prompts = [
    txt(
      "Send shoppers to Finn or to Clara and watch the pie.",
      "Schicke Kunden zu Finn oder zu Clara und sieh auf den Kuchen.",
      "Wyślij klientów do Finna albo do Clary i patrz na tort.",
      lang,
    ),
    txt(
      "Now try the other way round: make the other stall the bigger one.",
      "Probiere es jetzt andersherum: Mache den anderen Stand zum größeren.",
      "Teraz w drugą stronę: niech większy będzie drugi stragan.",
      lang,
    ),
    txt(
      "Every shopper who switches moves a slice from one stall to the other.",
      "Jeder Kunde, der wechselt, schiebt ein Stück von einem Stand zum anderen.",
      "Każdy klient, który się przenosi, przesuwa kawałek z jednego straganu do drugiego.",
      lang,
    ),
  ];

  const status = `Finn ${stats.finnCount}, Clara ${stats.claraCount}`;

  return (
    <div className="ms-toy">
      <Stage
        label={txt(
          "Market share simulator",
          "Marktanteil-Simulator",
          "Symulator udziału w rynku",
          lang,
        )}
      >
        <MarketScene
          lang={lang}
          finn={finn}
          clara={stats.claraCount}
          stalls={{ finn: true, clara: true }}
          pie
          finnTag={isWidget ? null : pct(stats.finnCount)}
          claraTag={isWidget ? null : pct(stats.claraCount)}
        />
      </Stage>
      <p className="ms-status" aria-live="polite">
        {status}
      </p>
      <div className="ms-buttons">
        <ToyButton onClick={() => setFinn((n) => Math.min(TOTAL, n + 1))} disabled={finn >= TOTAL}>
          {txt(
            "Send a shopper to Finn",
            "Einen Kunden zu Finn schicken",
            "Wyślij klienta do Finna",
            lang,
          )}
        </ToyButton>
        <ToyButton onClick={() => setFinn((n) => Math.max(0, n - 1))} disabled={finn <= 0}>
          {txt(
            "Send a shopper to Clara",
            "Einen Kunden zu Clara schicken",
            "Wyślij klienta do Clary",
            lang,
          )}
        </ToyButton>
      </div>
      {!isWidget && <p className="ms-prompt">{prompts[promptStage(seenFinnBig, seenClaraBig)]}</p>}
      {isWidget && onWidgetAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer(stats.claraCount === 6)} />
        </div>
      )}
    </div>
  );
}
