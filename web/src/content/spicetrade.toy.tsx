import { useState } from "react";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import "./spicetrade.css";

export type SpiceRoute = "land" | "ocean";
export type SpiceWind = "winter" | "summer";

/** Kept for the History lesson mechanics tests. The toy itself teaches the route and wind choice. */
export function calcSpiceVoyage(route: SpiceRoute, wind: SpiceWind) {
  if (route === "land") return { months: 12, capacity: 10, tolls: 40, profit: 20, status: "slow" };
  if (wind === "summer")
    return { months: 3, capacity: 50, tolls: 0, profit: 150, status: "favorable" };
  return { months: 8, capacity: 50, tolls: 0, profit: 80, status: "headwind" };
}

export function isFavorableSpiceRoute(route: SpiceRoute, wind: SpiceWind) {
  return route === "ocean" && wind === "summer";
}

type SpiceTradeToyProps = {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
};

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Choose a spice route",
    source: "Pepper",
    kitchen: "Kitchen",
    land: "Land route",
    sea: "Use sea route",
    summer: "Use summer wind",
    winter: "Winter wind",
    prompt: "First use the sea route. Then use the summer wind.",
    landStatus: "The land route takes many stops.",
    seaStatus: "The ship needs the right wind.",
    summerStatus: "The summer wind pushes the ship forward.",
    check: "Check the route",
    tryAgain: "The ship needs the sea route and summer wind.",
  },
  de: {
    stage: "Wähle einen Gewürzweg",
    source: "Pfeffer",
    kitchen: "Küche",
    land: "Landweg",
    sea: "Nimm den Seeweg",
    summer: "Nutze den Sommerwind",
    winter: "Winterwind",
    prompt: "Nimm zuerst den Seeweg. Nutze dann den Sommerwind.",
    landStatus: "Der Landweg hat viele Stationen.",
    seaStatus: "Das Schiff braucht den passenden Wind.",
    summerStatus: "Der Sommerwind schiebt das Schiff voran.",
    check: "Weg prüfen",
    tryAgain: "Das Schiff braucht Seeweg und Sommerwind.",
  },
  pl: {
    stage: "Wybierz szlak przypraw",
    source: "Pieprz",
    kitchen: "Kuchnia",
    land: "Szlak lądowy",
    sea: "Wybierz drogę morską",
    summer: "Wybierz letni wiatr",
    winter: "Zimowy wiatr",
    prompt: "Najpierw wybierz drogę morską. Potem wybierz letni wiatr.",
    landStatus: "Szlak lądowy ma wiele przystanków.",
    seaStatus: "Statek potrzebuje dobrego wiatru.",
    summerStatus: "Letni wiatr pcha statek do przodu.",
    check: "Sprawdź szlak",
    tryAgain: "Statek potrzebuje drogi morskiej i letniego wiatru.",
  },
};

function RouteScene({
  route,
  wind,
  words,
}: {
  route: SpiceRoute;
  wind: SpiceWind;
  words: Record<string, string>;
}) {
  const favorable = isFavorableSpiceRoute(route, wind);
  return (
    <div
      className={`spicetrade-scene spicetrade-${route} ${favorable ? "spicetrade-favorable" : ""}`}
    >
      <div className="spicetrade-place spicetrade-source">
        <span className="spicetrade-pepper" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
        <strong>{words.source}</strong>
      </div>
      <div className="spicetrade-route-line" aria-hidden="true">
        {route === "ocean" ? (
          <span className="spicetrade-boat" />
        ) : (
          <span className="spicetrade-cart" />
        )}
        {route === "ocean" && (
          <span
            className={`spicetrade-wind ${wind === "summer" ? "spicetrade-wind-on" : ""}`}
            aria-hidden="true"
          />
        )}
      </div>
      <div className="spicetrade-place spicetrade-kitchen">
        <span className="spicetrade-bowl" aria-hidden="true" />
        <strong>{words.kitchen}</strong>
      </div>
      <p className="spicetrade-status" role="status">
        {favorable ? words.summerStatus : route === "ocean" ? words.seaStatus : words.landStatus}
      </p>
    </div>
  );
}

export function SpiceTradeToy({ lang, mode = "toy", onDone, onAnswer }: SpiceTradeToyProps) {
  const [route, setRoute] = useState<SpiceRoute>("land");
  const [wind, setWind] = useState<SpiceWind>("winter");
  const [checked, setChecked] = useState(false);
  const words = copy[lang];
  const favorable = isFavorableSpiceRoute(route, wind);

  const chooseSea = () => {
    setRoute("ocean");
    setWind("winter");
    setChecked(false);
  };
  const chooseSummer = () => {
    setWind("summer");
    setChecked(false);
    if (mode === "toy") onDone?.();
  };
  const check = () => {
    setChecked(true);
    onAnswer?.(favorable);
  };

  return (
    <div className="spicetrade-wrap">
      <Stage label={words.stage}>
        <RouteScene route={route} wind={wind} words={words} />
      </Stage>
      {mode === "toy" && <ActionPrompt lang={lang}>{words.prompt}</ActionPrompt>}
      <div className="spicetrade-controls">
        {route === "land" && (
          <ToyButton onClick={chooseSea} hint>
            {words.sea}
          </ToyButton>
        )}
        {route === "ocean" && wind === "winter" && (
          <ToyButton onClick={chooseSummer} hint>
            {words.summer}
          </ToyButton>
        )}
        {route === "ocean" && wind === "summer" && (
          <span className="spicetrade-ready">{words.summerStatus}</span>
        )}
      </div>
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={check} />
        </div>
      )}
      {mode === "quiz" && checked && !favorable && (
        <p className="spicetrade-feedback">{words.tryAgain}</p>
      )}
    </div>
  );
}
