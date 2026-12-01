import { useEffect, useState } from "react";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { helperPay, TownScene, txt } from "./capitalism.diagrams";
import "./capitalism.css";

export const MIN_RECIPES = 1;
export const MAX_RECIPES = 4;

/** The question asks for the best town: all four recipes and the fair rules on. */
export function isBestTown(recipes: number, fair: boolean): boolean {
  return recipes === MAX_RECIPES && fair;
}

/** Which prompt the child sees, from what they have tried so far. */
export function promptStage(movedRecipes: boolean, triedRules: boolean): 0 | 1 | 2 {
  return movedRecipes && triedRules ? 2 : movedRecipes || triedRules ? 1 : 0;
}

export function CapitalismToy({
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
  // The toy starts with a few recipes and no rules. The question starts with one recipe.
  const [recipes, setRecipes] = useState(isWidget ? MIN_RECIPES : 2);
  const [fair, setFair] = useState(false);
  const [movedRecipes, setMovedRecipes] = useState(false);
  const [triedRules, setTriedRules] = useState(false);

  useEffect(() => {
    if (!isWidget && movedRecipes && triedRules) onDone?.();
  }, [movedRecipes, triedRules, onDone, isWidget]);

  const prompts = [
    txt(
      "Move the slider to give Bea more recipes. Then switch the fair rules on.",
      "Schiebe den Regler, damit Bea mehr Rezepte hat. Schalte dann die fairen Regeln an.",
      "Przesuń suwak, żeby Bea miała więcej przepisów. Potem włącz uczciwe zasady.",
      lang,
    ),
    txt(
      "Now try the other control too. Switch the rules on and off and watch the river.",
      "Probiere jetzt auch den anderen Regler. Schalte die Regeln an und aus und sieh auf den Fluss.",
      "Teraz wypróbuj też drugą rzecz. Włączaj i wyłączaj zasady i patrz na rzekę.",
      lang,
    ),
    txt(
      "Free shops bring new ideas. Fair rules keep it good for everyone.",
      "Freie Läden bringen neue Ideen. Faire Regeln machen es für alle gut.",
      "Wolne sklepy dają nowe pomysły. Uczciwe zasady sprawiają, że jest dobrze dla wszystkich.",
      lang,
    ),
  ];

  const status = txt(
    `Recipes: ${recipes}. Helper pay: ${helperPay(fair)} ${helperPay(fair) === 1 ? "coin" : "coins"}. River: ${fair ? "clean" : "dirty"}.`,
    `Rezepte: ${recipes}. Lohn für den Helfer: ${helperPay(fair)} ${helperPay(fair) === 1 ? "Münze" : "Münzen"}. Fluss: ${fair ? "sauber" : "schmutzig"}.`,
    `Przepisy: ${recipes}. Zapłata pomocnika: ${helperPay(fair)} ${helperPay(fair) === 1 ? "moneta" : "monety"}. Rzeka: ${fair ? "czysta" : "brudna"}.`,
    lang,
  );

  return (
    <div className="cap-toy">
      <Stage
        label={txt(
          "Ripple Town market square",
          "Marktplatz von Ripple Town",
          "Rynek w Ripple Town",
          lang,
        )}
      >
        <TownScene lang={lang} recipes={recipes} fair={fair} />
      </Stage>
      <p className="cap-status" aria-live="polite">
        {status}
      </p>
      <div className="cap-controls">
        <Slider
          label={txt("Bea's recipes", "Beas Rezepte", "Przepisy Bei", lang)}
          value={recipes}
          min={MIN_RECIPES}
          max={MAX_RECIPES}
          onChange={(v) => {
            setRecipes(v);
            setMovedRecipes(true);
          }}
          left={txt("few", "wenige", "mało", lang)}
          right={txt("many", "viele", "dużo", lang)}
        />
        <ToyButton
          pressed={fair}
          onClick={() => {
            setFair((f) => !f);
            setTriedRules(true);
          }}
        >
          {fair
            ? txt("Fair rules: on", "Faire Regeln: an", "Uczciwe zasady: włączone", lang)
            : txt("Fair rules: off", "Faire Regeln: aus", "Uczciwe zasady: wyłączone", lang)}
        </ToyButton>
      </div>
      {!isWidget && <p className="cap-prompt">{prompts[promptStage(movedRecipes, triedRules)]}</p>}
      {isWidget && onWidgetAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer(isBestTown(recipes, fair))} />
        </div>
      )}
    </div>
  );
}
