import { useEffect, useState } from "react";
import type { Lang } from "../progress";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import { BikeFactoryScene } from "./massproduction.diagrams";
import {
  MAX_STATIONS,
  PIP_COINS,
  bikesPerDay,
  lineIsFull,
  pipCanBuy,
  priceOfBike,
  promptStage,
} from "./massproduction.logic";
import type { Method } from "./massproduction.logic";
import "./massproduction.css";

/** Kept for the technology mechanics test (technology.test.ts). The toy uses massproduction.logic.ts. */
export type ProductionMode = "craft" | "assembly";

export function calcAssemblyThroughput(mode: ProductionMode, stage: number) {
  if (mode === "craft") {
    return {
      bikesProduced: 1,
      costPerBike: 500,
      hoursSpent: 10,
      isAffordable: false,
      status: "craft" as const,
    };
  }
  const bikesProduced = Math.min(10, Math.max(1, stage * 3 + 1));
  const costPerBike = 50;
  const isAffordable = bikesProduced >= 10;
  return {
    bikesProduced,
    costPerBike,
    hoursSpent: 10,
    isAffordable,
    status: "assembly" as const,
  };
}

const copy = {
  en: {
    scene: "The bike factory",
    hand: "By hand",
    line: "Assembly line",
    stations: "Stations working",
    bikes: "Bikes in one day",
    price: "One bike costs",
    coins: "coins",
    pipHas: "Pip has",
    pipYes: "Pip can buy a bike!",
    pipNo: "Too expensive for Pip.",
    prompts: [
      "Press Assembly line. Then switch on the stations one by one.",
      "Slide the stations up and watch the price fall.",
      "More bikes from one day of work means fewer coins for each bike.",
    ],
    tryAgain: "Not yet. Use the assembly line and switch on every station.",
    done: "Yes! Pip can buy a bike now.",
  },
  de: {
    scene: "Die Fahrradfabrik",
    hand: "Von Hand",
    line: "Fließband",
    stations: "Stationen in Betrieb",
    bikes: "Fahrräder an einem Tag",
    price: "Ein Fahrrad kostet",
    coins: "Münzen",
    pipHas: "Pip hat",
    pipYes: "Pip kann ein Fahrrad kaufen!",
    pipNo: "Zu teuer für Pip.",
    prompts: [
      "Drücke auf Fließband. Schalte dann die Stationen nacheinander an.",
      "Schiebe die Stationen hoch und sieh, wie der Preis sinkt.",
      "Mehr Fahrräder aus einem Arbeitstag heißt weniger Münzen für jedes Fahrrad.",
    ],
    tryAgain: "Noch nicht. Nimm das Fließband und schalte jede Station an.",
    done: "Ja! Pip kann jetzt ein Fahrrad kaufen.",
  },
  pl: {
    scene: "Fabryka rowerów",
    hand: "Ręcznie",
    line: "Taśma montażowa",
    stations: "Działające stanowiska",
    bikes: "Rowery w jeden dzień",
    price: "Jeden rower kosztuje",
    coins: "monet",
    pipHas: "Pip ma",
    pipYes: "Pip może kupić rower!",
    pipNo: "Za drogo dla Pipa.",
    prompts: [
      "Naciśnij Taśma montażowa. Potem włączaj stanowiska po kolei.",
      "Przesuwaj stanowiska w górę i patrz, jak cena spada.",
      "Więcej rowerów z jednego dnia pracy to mniej monet za każdy rower.",
    ],
    tryAgain: "Jeszcze nie. Użyj taśmy montażowej i włącz każde stanowisko.",
    done: "Tak! Pip może teraz kupić rower.",
  },
} as const;

const PHONE = "(max-width: 560px)";

/** Phones get a tall picture so the figures stay big. */
function useCompact(): boolean {
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(PHONE).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(PHONE);
    if (!mq) return;
    const onChange = () => setCompact(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return compact;
}

interface MassProductionToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

export function MassProductionToy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: MassProductionToyProps) {
  // Both the toy and the question start on the slow way, so the toy is not solved on load.
  const [method, setMethod] = useState<Method>("hand");
  const [stations, setStations] = useState(0);
  const [checked, setChecked] = useState<"yes" | "no" | null>(null);
  const words = copy[lang];
  const compact = useCompact();

  const bikes = bikesPerDay(method, stations);
  const price = priceOfBike(bikes);
  const affordable = pipCanBuy(price);

  function change(nextMethod: Method, nextStations: number) {
    setMethod(nextMethod);
    setStations(nextStations);
    setChecked(null);
    if (mode === "toy" && lineIsFull(nextMethod, nextStations)) onDone?.();
  }

  function check() {
    setChecked(affordable ? "yes" : "no");
    onAnswer?.(affordable);
  }

  const status = `${words.bikes}: ${bikes}. ${words.price} ${price} ${words.coins}. ${words.pipHas} ${PIP_COINS} ${words.coins}. ${affordable ? words.pipYes : words.pipNo}`;

  return (
    <div className="mp-toy">
      <Stage label={words.scene}>
        <BikeFactoryScene lang={lang} method={method} stations={stations} compact={compact} />
      </Stage>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
      <div className="mp-controls">
        <div className="mp-switch">
          <ToyButton pressed={method === "hand"} onClick={() => change("hand", 0)}>
            {words.hand}
          </ToyButton>
          <ToyButton pressed={method === "line"} onClick={() => change("line", stations)}>
            {words.line}
          </ToyButton>
        </div>
        <div className="mp-slider-slot">
          {method === "line" && (
            <Slider
              label={words.stations}
              value={stations}
              min={0}
              max={MAX_STATIONS}
              onChange={(v) => change("line", v)}
            />
          )}
        </div>
      </div>
      {mode === "toy" && (
        <p className="mp-prompt">{words.prompts[promptStage(method, stations)]}</p>
      )}
      {mode === "quiz" && (
        <div className="mp-check">
          <CheckButton lang={lang} onClick={check} />
          {checked && (
            <p className={checked === "yes" ? "mp-feedback mp-feedback-yes" : "mp-feedback"}>
              {checked === "yes" ? words.done : words.tryAgain}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
