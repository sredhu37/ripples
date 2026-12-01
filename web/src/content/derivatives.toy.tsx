import { useEffect, useRef, useState } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas, Pop } from "../components/diagram";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import {
  Contract,
  GROUND_Y,
  Meadow,
  PriceTag,
  RainCloud,
  SafeShield,
  Sack,
  Sun,
  txt,
} from "./derivatives.diagrams";
import "./derivatives.css";

export type WeatherScenario = "drought" | "normal" | "flood";

/** Maya grows a sack for three coins. The promise says Bea pays four, in any weather. */
export function calcDerivativeOutcome(weather: WeatherScenario, isShielded: boolean) {
  const openMarketPrice = weather === "drought" ? 8 : weather === "flood" ? 1 : 4;
  const effectivePrice = isShielded ? 4 : openMarketPrice;
  const mayaProfitPerSack = effectivePrice - 3;
  const beaFlourCostPerSack = effectivePrice;

  const mayaStatus = mayaProfitPerSack < 0 ? "danger" : "safe";
  const beaStatus = beaFlourCostPerSack > 6 ? "danger" : "safe";

  return {
    openMarketPrice,
    effectivePrice,
    mayaProfitPerSack,
    beaFlourCostPerSack,
    mayaStatus,
    beaStatus,
  };
}

/** "1 coin", "2 coins" in the right form for each language. */
export function coins(n: number, lang: Lang): string {
  if (lang === "de") return n === 1 ? "1 Münze" : `${n} Münzen`;
  if (lang === "pl") {
    const last = n % 10;
    const word =
      n === 1 ? "moneta" : last >= 2 && last <= 4 && (n < 10 || n > 20) ? "monety" : "monet";
    return `${n} ${word}`;
  }
  return n === 1 ? "1 coin" : `${n} coins`;
}

interface DerivativesToyProps {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  /** Quiz mode: called with true when the promise is on, on every press of Check. */
  onCheck?: (correct: boolean) => void;
}

const WEATHERS: WeatherScenario[] = ["drought", "normal", "flood"];

export function DerivativesToy({ lang, mode = "toy", onDone, onCheck }: DerivativesToyProps) {
  const quiz = mode === "quiz";
  const [weather, setWeather] = useState<WeatherScenario>(quiz ? "drought" : "normal");
  const [promise, setPromise] = useState(false);
  const triedOff = useRef(false);
  const triedOn = useRef(false);
  const doneRef = useRef(false);

  const out = calcDerivativeOutcome(weather, promise);

  /* The toy is finished once the child has seen a stormy price with and without the promise. */
  useEffect(() => {
    if (quiz || weather === "normal") return;
    if (promise) triedOn.current = true;
    else triedOff.current = true;
    if (triedOn.current && triedOff.current && !doneRef.current) {
      doneRef.current = true;
      onDone?.();
    }
  }, [weather, promise, quiz, onDone]);

  const weatherName: Record<WeatherScenario, string> = {
    drought: txt("Drought", "Dürre", "Susza", lang),
    normal: txt("Normal", "Normal", "Zwykła", lang),
    flood: txt("Big harvest", "Große Ernte", "Wielkie zbiory", lang),
  };
  const maya = out.mayaProfitPerSack;
  const mayaLine =
    maya >= 0
      ? txt(
          `Maya keeps ${coins(maya, lang)} per sack`,
          `Maya behält ${coins(maya, lang)} pro Sack`,
          `Maya zarabia ${coins(maya, lang)} na worku`,
          lang,
        )
      : txt(
          `Maya loses ${coins(-maya, lang)} per sack`,
          `Maya verliert ${coins(-maya, lang)} pro Sack`,
          `Maya traci ${coins(-maya, lang)} na worku`,
          lang,
        );
  const beaLine = txt(
    `Bea pays ${coins(out.beaFlourCostPerSack, lang)} per sack`,
    `Bea zahlt ${coins(out.beaFlourCostPerSack, lang)} pro Sack`,
    `Bea płaci ${coins(out.beaFlourCostPerSack, lang)} za worek`,
    lang,
  );

  const prompt = txt(
    "Try each weather, with and without the promise.",
    "Probiere jedes Wetter aus, mit und ohne Versprechen.",
    "Wypróbuj każdą pogodę, z obietnicą i bez niej.",
    lang,
  );

  return (
    <div className="derivatives-wrap">
      <Stage
        label={txt(
          "Maya, Bea and the weather",
          "Maya, Bea und das Wetter",
          "Maya, Bea i pogoda",
          lang,
        )}
      >
        <DiagramCanvas
          label={txt(
            "Maya sells wheat to Bea",
            "Maya verkauft Weizen an Bea",
            "Maya sprzedaje pszenicę Bei",
            lang,
          )}
        >
          <Meadow />
          <CastPerson
            who="Maya"
            x={0}
            y={38}
            size={190}
            mood={out.mayaStatus === "danger" ? "sad" : "happy"}
          />
          <CastPerson
            who="Bea"
            x={450}
            y={38}
            size={190}
            mood={out.beaStatus === "danger" ? "sad" : "happy"}
          />
          <text className="diagram-name" x={95} y={GROUND_Y + 30} textAnchor="middle">
            Maya
          </text>
          <text className="diagram-name" x={545} y={GROUND_Y + 30} textAnchor="middle">
            Bea
          </text>
          <Sack x={132} y={GROUND_Y - 70} w={56} />
          <Sack x={440} y={GROUND_Y - 70} w={56} />

          <g key={weather}>
            <Pop x={0} y={0}>
              {weather === "flood" ? (
                <RainCloud x={110} y={4} />
              ) : (
                <Sun x={164} y={50} r={weather === "drought" ? 26 : 18} />
              )}
            </Pop>
          </g>

          <PriceTag
            x={200}
            y={104}
            price={out.openMarketPrice}
            tone={weather === "normal" ? "plain" : "bad"}
            label={txt("Market", "Markt", "Rynek", lang)}
          />
          {promise ? (
            <g key="on">
              <Pop x={0} y={0}>
                <Contract x={372} y={38} price={4} />
                <SafeShield x={484} y={64} />
              </Pop>
            </g>
          ) : (
            <text className="derivatives-nopromise" x={425} y={140} textAnchor="middle">
              {txt("No promise", "Kein Versprechen", "Brak obietnicy", lang)}
            </text>
          )}
        </DiagramCanvas>
      </Stage>

      <div className="derivatives-results" aria-live="polite">
        <span className={`derivatives-result ${out.mayaStatus}`}>{mayaLine}</span>
        <span className={`derivatives-result ${out.beaStatus}`}>{beaLine}</span>
      </div>

      <div className="derivatives-controls">
        {!quiz && (
          <div
            className="derivatives-group"
            role="group"
            aria-label={txt("Weather", "Wetter", "Pogoda", lang)}
          >
            {WEATHERS.map((w) => (
              <ToyButton key={w} pressed={weather === w} onClick={() => setWeather(w)}>
                {weatherName[w]}
              </ToyButton>
            ))}
          </div>
        )}
        <ToyButton pressed={promise} onClick={() => setPromise((p) => !p)} hint={quiz && !promise}>
          {promise
            ? txt(
                "Promise: four coins",
                "Versprechen: vier Münzen",
                "Obietnica: cztery monety",
                lang,
              )
            : txt("Make the promise", "Versprechen geben", "Złóż obietnicę", lang)}
        </ToyButton>
      </div>

      {!quiz && <ActionPrompt lang={lang}>{prompt}</ActionPrompt>}

      {quiz && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onCheck?.(promise)} />
        </div>
      )}
    </div>
  );
}
