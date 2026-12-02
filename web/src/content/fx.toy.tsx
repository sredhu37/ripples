import { useState } from "react";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { RateScene } from "./fx.diagrams";
import { TRIPS, canAfford } from "./fx.logic";
import "./fx.css";

type Phase = "pick" | "swapped" | "done";

const COPY = {
  en: {
    scene: "The swap desk",
    week: "Week",
    swap: "Swap my rupees",
    buy: "Buy the toy",
    pick: "Pick a week. Then swap your rupees at that week's rate.",
    swapped: "Now try to buy the toy with the euros you got.",
    bought: "You bought the toy! Try another week to see the rate move.",
    short: "Not enough euros. Same rupees, same toy, new rate. Try another week.",
  },
  de: {
    scene: "Der Tauschschalter",
    week: "Woche",
    swap: "Euro tauschen",
    buy: "Spielzeug kaufen",
    pick: "Wähle eine Woche. Tausche dann deine Euro zum Kurs der Woche.",
    swapped: "Versuche jetzt, das Spielzeug mit den getauschten Rupien zu kaufen.",
    bought: "Du hast das Spielzeug gekauft! Probiere eine andere Woche aus.",
    short:
      "Zu wenig Rupien. Gleiche Euro, gleiches Spielzeug, neuer Kurs. Probiere eine andere Woche aus.",
  },
  pl: {
    scene: "Kantor",
    week: "Tydzień",
    swap: "Wymień złote",
    buy: "Kup zabawkę",
    pick: "Wybierz tydzień. Potem wymień złote po kursie z tego tygodnia.",
    swapped: "Spróbuj teraz kupić zabawkę za wymienione rupie.",
    bought: "Zabawka kupiona! Spróbuj innego tygodnia, żeby zobaczyć zmianę kursu.",
    short: "Za mało rupii. Te same złote, ta sama zabawka, nowy kurs. Spróbuj innego tygodnia.",
  },
} as const;

interface Props {
  lang: Lang;
  /** "toy": onDone fires after the first swap-then-buy round. "quiz": Check appears after a round. */
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

export function ShoppingTripToy({ lang, mode = "toy", onDone, onAnswer }: Props) {
  const trip = TRIPS[lang];
  const words = COPY[lang];
  const [week, setWeek] = useState<0 | 1 | 2>(0);
  const [phase, setPhase] = useState<Phase>("pick");
  const affords = canAfford(trip.homeCoins, trip.rates[week], trip.price);

  const chooseWeek = (w: 0 | 1 | 2) => {
    setWeek(w);
    setPhase("pick");
  };

  const buy = () => {
    setPhase("done");
    onDone?.();
  };

  const prompt =
    phase === "pick"
      ? words.pick
      : phase === "swapped"
        ? words.swapped
        : affords
          ? words.bought
          : words.short;

  return (
    <div className="fx-toy">
      <Stage label={words.scene}>
        <RateScene
          lang={lang}
          week={week}
          away={phase === "pick" ? "?" : true}
          car
          result={phase === "done" ? (affords ? "bought" : "short") : null}
          mood={phase === "done" ? (affords ? "happy" : "sad") : "think"}
        />
      </Stage>
      <div className="fx-weeks" role="group" aria-label={words.week}>
        {([0, 1, 2] as const).map((w) => (
          <ToyButton key={w} onClick={() => chooseWeek(w)} pressed={week === w}>
            {`${words.week} ${w + 1}`}
          </ToyButton>
        ))}
      </div>
      <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      <div className="fx-actions">
        {phase === "pick" && (
          <ToyButton onClick={() => setPhase("swapped")} hint>
            {words.swap}
          </ToyButton>
        )}
        {phase === "swapped" && (
          <ToyButton onClick={buy} hint>
            {words.buy}
          </ToyButton>
        )}
        {phase === "done" && mode === "quiz" && (
          <CheckButton lang={lang} onClick={() => onAnswer?.(!affords)} />
        )}
      </div>
    </div>
  );
}
