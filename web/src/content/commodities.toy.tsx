import { useState } from "react";
import { KitIcon } from "../components/KitIcon";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import "./commodities.css";

export type WeatherMode = "drought" | "normal" | "bumper";

export function calcCommodityPrice(weather: WeatherMode) {
  switch (weather) {
    case "drought":
      return { sacks: 20, price: 8, status: "scarce" };
    case "bumper":
      return { sacks: 90, price: 2, status: "plentiful" };
    default:
      return { sacks: 50, price: 4, status: "balanced" };
  }
}

interface CommoditiesToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Weather and wheat price",
    drought: "Dry summer",
    normal: "Normal rain",
    bumper: "Big harvest",
    sacks: "Sacks in silo",
    price: "Coins per sack",
    scarce: "Few sacks, high price",
    balanced: "Enough sacks, steady price",
    plentiful: "Many sacks, low price",
    prompt: "Try dry weather and a big harvest.",
  },
  de: {
    stage: "Wetter und Weizenpreis",
    drought: "Trockener Sommer",
    normal: "Normaler Regen",
    bumper: "Große Ernte",
    sacks: "Säcke im Silo",
    price: "Münzen pro Sack",
    scarce: "Wenig Säcke, hoher Preis",
    balanced: "Genug Säcke, ruhiger Preis",
    plentiful: "Viele Säcke, niedriger Preis",
    prompt: "Probiere Trockenheit und große Ernte.",
  },
  pl: {
    stage: "Pogoda i cena pszenicy",
    drought: "Suche lato",
    normal: "Zwykły deszcz",
    bumper: "Wielkie zbiory",
    sacks: "Worki w silosie",
    price: "Monety za worek",
    scarce: "Mało worków, wysoka cena",
    balanced: "Dość worków, stała cena",
    plentiful: "Dużo worków, niska cena",
    prompt: "Wypróbuj suszę i wielkie zbiory.",
  },
};

function WeatherToy({
  lang,
  weather,
  choose,
}: {
  lang: Lang;
  weather: WeatherMode;
  choose: (weather: WeatherMode) => void;
}) {
  const words = copy[lang];
  const result = calcCommodityPrice(weather);
  const status = words[result.status];
  return (
    <Stage label={words.stage}>
      <div className={`commodities-toy commodities-${result.status}`}>
        <div className="commodities-weather" aria-live="polite">
          <KitIcon
            name={
              weather === "drought"
                ? "storm"
                : weather === "bumper"
                  ? "arrow-up"
                  : "check"
            }
            size={46}
          />
          <strong>{status}</strong>
          <span>
            {weather === "drought"
              ? words.drought
              : weather === "bumper"
                ? words.bumper
                : words.normal}
          </span>
        </div>
        <div
          className="commodities-silo"
          aria-label={`${words.sacks}: ${result.sacks}`}
        >
          <div className="commodities-silo-roof" />
          <div className="commodities-silo-body">
            <span
              className="commodities-grain"
              style={{ height: `${result.sacks}%` }}
            />
          </div>
          <strong>{result.sacks}</strong>
          <span>{words.sacks}</span>
        </div>
        <div
          className="commodities-price"
          aria-label={`${words.price}: ${result.price}`}
        >
          <img src="/kit/objects/coin.svg" alt="" />
          <strong>{result.price}</strong>
          <span>{words.price}</span>
        </div>
        <div
          className="commodities-controls"
          role="group"
          aria-label={words.stage}
        >
          <ToyButton
            onClick={() => choose("drought")}
            pressed={weather === "drought"}
          >
            {words.drought}
          </ToyButton>
          <ToyButton
            onClick={() => choose("normal")}
            pressed={weather === "normal"}
          >
            {words.normal}
          </ToyButton>
          <ToyButton
            onClick={() => choose("bumper")}
            pressed={weather === "bumper"}
          >
            {words.bumper}
          </ToyButton>
        </div>
      </div>
    </Stage>
  );
}

export function CommoditiesToy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: CommoditiesToyProps) {
  const [weather, setWeather] = useState<WeatherMode>(
    mode === "quiz" ? "drought" : "normal",
  );
  const [tried, setTried] = useState<WeatherMode[]>([]);
  const choose = (next: WeatherMode) => {
    setWeather(next);
    const allTried = [...new Set([...tried, next])];
    setTried(allTried);
    if (
      mode === "toy" &&
      allTried.includes("drought") &&
      allTried.includes("bumper")
    )
      onDone?.();
  };
  return (
    <div className="commodities-wrap">
      <WeatherToy lang={lang} weather={weather} choose={choose} />
      {mode === "toy" && (
        <ActionPrompt lang={lang}>{copy[lang].prompt}</ActionPrompt>
      )}
      {mode === "quiz" && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer?.(weather === "normal")} />
        </div>
      )}
    </div>
  );
}
