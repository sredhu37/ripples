import { useEffect, useState } from "react";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { TownScene, txt } from "./currencies.diagrams";
import {
  isTrustTown,
  itemsBought,
  MAX_SHOPS,
  MIN_SHOPS,
  promptStage,
  START_SHOPS,
} from "./currencies.logic";
import "./currencies.css";

export function CurrenciesToy({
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
  const [swapOn, setSwapOn] = useState(true);
  const [shops, setShops] = useState(START_SHOPS);
  const [movedShops, setMovedShops] = useState(false);
  const [toggledSwap, setToggledSwap] = useState(false);

  useEffect(() => {
    if (!isWidget && movedShops && toggledSwap) onDone?.();
  }, [movedShops, toggledSwap, onDone, isWidget]);

  const prompts = [
    txt(
      "Switch the gold swap off. Then move the slider to change how many shops take the note.",
      "Schalte den Gold-Tausch aus. Schiebe dann den Regler, wie viele Läden den Schein nehmen.",
      "Wyłącz wymianę na złoto. Potem przesuń suwak, ile sklepów bierze banknot.",
      lang,
    ),
    txt(
      "Now try the other control too. What does Finn buy with the vault shut?",
      "Probiere jetzt auch den anderen Regler. Was kauft Finn, wenn der Tresor zu ist?",
      "Teraz wypróbuj też drugą rzecz. Co kupuje Finn, gdy skarbiec jest zamknięty?",
      lang,
    ),
    txt(
      "The gold swap did not matter. Finn buys in every shop that takes his note.",
      "Der Gold-Tausch war egal. Finn kauft in jedem Laden, der seinen Schein nimmt.",
      "Wymiana na złoto nie miała znaczenia. Finn kupuje w każdym sklepie, który bierze jego banknot.",
      lang,
    ),
  ];

  const bought = itemsBought(shops);
  const status = txt(
    `Gold swap: ${swapOn ? "on" : "off"}. Shops that take the note: ${shops}. Finn buys: ${bought}.`,
    `Gold-Tausch: ${swapOn ? "an" : "aus"}. Läden, die den Schein nehmen: ${shops}. Finn kauft: ${bought}.`,
    `Wymiana na złoto: ${swapOn ? "włączona" : "wyłączona"}. Sklepy, które biorą banknot: ${shops}. Finn kupuje: ${bought}.`,
    lang,
  );

  return (
    <div className="cur-toy">
      <Stage
        label={txt(
          "The vault, Finn and three shops",
          "Der Tresor, Finn und drei Läden",
          "Skarbiec, Finn i trzy sklepy",
          lang,
        )}
      >
        <TownScene lang={lang} swapOn={swapOn} shops={shops} />
      </Stage>
      <p className="cur-status" aria-live="polite">
        {status}
      </p>
      <div className="cur-controls">
        <Slider
          label={txt(
            "Shops that take the note",
            "Läden, die den Schein nehmen",
            "Sklepy, które biorą banknot",
            lang,
          )}
          value={shops}
          min={MIN_SHOPS}
          max={MAX_SHOPS}
          onChange={(v) => {
            setShops(v);
            setMovedShops(true);
          }}
          left={txt("none", "keiner", "żaden", lang)}
          right={txt("all", "alle", "wszystkie", lang)}
        />
        <ToyButton
          pressed={swapOn}
          onClick={() => {
            setSwapOn((s) => !s);
            setToggledSwap(true);
          }}
        >
          {swapOn
            ? txt("Gold swap: on", "Gold-Tausch: an", "Wymiana na złoto: włączona", lang)
            : txt("Gold swap: off", "Gold-Tausch: aus", "Wymiana na złoto: wyłączona", lang)}
        </ToyButton>
      </div>
      {!isWidget && <p className="cur-prompt">{prompts[promptStage(movedShops, toggledSwap)]}</p>}
      {isWidget && onWidgetAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer(isTrustTown(swapOn, shops))} />
        </div>
      )}
    </div>
  );
}
