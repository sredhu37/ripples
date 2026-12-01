import { useEffect, useState } from "react";
import { CastPerson } from "../components/cast";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Coin, Loaf, Piggy, RainCloud, Sun } from "./hiring.diagrams";

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

/** "5 coins", "1 coin": the right plural in each language. Negative numbers keep their sign. */
export function coinText(n: number, lang: Lang): string {
  const a = Math.abs(n);
  let word: string;
  if (lang === "de") word = a === 1 ? "Münze" : "Münzen";
  else if (lang === "pl") {
    const last = a % 10;
    const teen = a % 100 >= 12 && a % 100 <= 14;
    word = a === 1 ? "moneta" : last >= 2 && last <= 4 && !teen ? "monety" : "monet";
  } else word = a === 1 ? "coin" : "coins";
  return `${n} ${word}`;
}

export type Weather = "sunny" | "stormy";

export function calcHiringDay(hired: boolean, weather: Weather) {
  if (!hired) {
    if (weather === "sunny") {
      return { loavesSold: 4, revenue: 16, cost: 8, wage: 0, profit: 8 };
    }
    return { loavesSold: 2, revenue: 8, cost: 4, wage: 0, profit: 4 };
  }
  if (weather === "sunny") {
    return { loavesSold: 8, revenue: 32, cost: 16, wage: 5, profit: 11 };
  }
  return { loavesSold: 2, revenue: 8, cost: 4, wage: 5, profit: -1 };
}

/** Coins the piggy bank must add so Leo gets his whole wage. Zero when the day paid for it. */
export function reserveNeeded(weather: Weather): number {
  return Math.max(0, -calcHiringDay(true, weather).profit);
}

type DayStats = ReturnType<typeof calcHiringDay>;

function Ledger({ lang, stats }: { lang: Lang; stats: DayStats }) {
  return (
    <div className="hiring-ledger" data-testid="hiring-ledger">
      <div className="hiring-line">
        <span>{txt("Bread sold", "Brot verkauft", "Sprzedany chleb", lang)}</span>
        <strong>+{coinText(stats.revenue, lang)}</strong>
      </div>
      <div className="hiring-line">
        <span>{txt("Flour", "Mehl", "Mąka", lang)}</span>
        <strong>-{coinText(stats.cost, lang)}</strong>
      </div>
      <div className="hiring-line">
        <span>{txt("Leo's wage", "Leos Gehalt", "Płaca Leo", lang)}</span>
        <strong>-{coinText(stats.wage, lang)}</strong>
      </div>
      <div
        className={`hiring-line hiring-result ${stats.profit < 0 ? "hiring-loss" : "hiring-gain"}`}
      >
        <span>{txt("Day result", "Tagesergebnis", "Wynik dnia", lang)}</span>
        <strong data-testid="hiring-result">{coinText(stats.profit, lang)}</strong>
      </div>
    </div>
  );
}

function Bakery({ lang, hired, weather }: { lang: Lang; hired: boolean; weather: Weather }) {
  const stats = calcHiringDay(hired, weather);
  return (
    <svg viewBox="0 0 560 190" width="100%" height="190" aria-hidden="true">
      {weather === "sunny" ? <Sun x={14} y={16} size={64} /> : <RainCloud x={4} y={8} size={90} />}
      <CastPerson who="Bea" x={96} y={40} size={140} />
      {hired ? (
        <CastPerson who="Leo" x={226} y={40} size={140} />
      ) : (
        <g>
          <rect
            x="252"
            y="60"
            width="92"
            height="112"
            rx="14"
            fill="none"
            stroke="var(--color-ink-muted)"
            strokeWidth="3"
            strokeDasharray="8 7"
          />
          <text x="298" y="126" textAnchor="middle" className="hiring-toy-label">
            ?
          </text>
        </g>
      )}
      {Array.from({ length: stats.loavesSold }, (_, i) => (
        <Loaf key={i} x={376 + (i % 4) * 44} y={48 + Math.floor(i / 4) * 44} size={42} />
      ))}
      <text x="460" y="170" textAnchor="middle" className="hiring-toy-label">
        {stats.loavesSold} {txt("loaves", "Brote", "bochenków", lang)}
      </text>
    </svg>
  );
}

function ToyBody({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [hired, setHired] = useState(false);
  const [weather, setWeather] = useState<Weather>("sunny");
  const [seenSunny, setSeenSunny] = useState(false);
  const [seenStormy, setSeenStormy] = useState(false);
  const stats = calcHiringDay(hired, weather);

  useEffect(() => {
    if (hired && weather === "sunny") setSeenSunny(true);
    if (hired && weather === "stormy") setSeenStormy(true);
  }, [hired, weather]);
  useEffect(() => {
    if (seenSunny && seenStormy) onDone?.();
  }, [seenSunny, seenStormy, onDone]);

  const prompt = !hired
    ? txt(
        "Tap Hire Leo. Bea can bake more bread.",
        "Tippe auf Leo einstellen. Bea kann mehr Brot backen.",
        "Dotknij Zatrudnij Leo. Bea upiecze więcej chleba.",
        lang,
      )
    : !seenSunny
      ? txt(
          "Look at the sunny day. The coins cover Leo's wage.",
          "Schau dir den sonnigen Tag an. Die Münzen reichen für Leos Gehalt.",
          "Zobacz słoneczny dzień. Monety wystarczą na płacę Leo.",
          lang,
        )
      : !seenStormy
        ? txt(
            "Now tap Stormy day. Watch Bea's coins.",
            "Tippe jetzt auf Sturmtag. Schau auf Beas Münzen.",
            "Dotknij teraz Burzowy dzień. Patrz na monety Bei.",
            lang,
          )
        : txt(
            "A wage is paid on slow days too. That is the risk.",
            "Das Gehalt wird auch an ruhigen Tagen gezahlt. Das ist das Risiko.",
            "Płacę wypłaca się też w spokojne dni. To jest ryzyko.",
            lang,
          );

  return (
    <div className="hiring-toy hiring-toy-wide">
      <div className="hiring-col">
        <Stage label={txt("Bea's bakery", "Beas Bäckerei", "Piekarnia Bei", lang)}>
          <Bakery lang={lang} hired={hired} weather={weather} />
        </Stage>
        <div className="hiring-prompt" role="status">
          {prompt}
        </div>
      </div>
      <div className="hiring-col">
        <Ledger lang={lang} stats={stats} />
        <div className="hiring-buttons">
          <ToyButton pressed={!hired} onClick={() => setHired(false)}>
            {txt("Bea alone", "Bea allein", "Bea sama", lang)}
          </ToyButton>
          <ToyButton pressed={hired} hint={!hired} onClick={() => setHired(true)}>
            {txt("Hire Leo", "Leo einstellen", "Zatrudnij Leo", lang)}
          </ToyButton>
          <ToyButton pressed={weather === "sunny"} onClick={() => setWeather("sunny")}>
            {txt("Sunny day", "Sonnentag", "Słoneczny dzień", lang)}
          </ToyButton>
          <ToyButton pressed={weather === "stormy"} onClick={() => setWeather("stormy")}>
            {txt("Stormy day", "Sturmtag", "Burzowy dzień", lang)}
          </ToyButton>
        </div>
      </div>
    </div>
  );
}

function WidgetBody({ lang, onAnswer }: { lang: Lang; onAnswer?: (correct: boolean) => void }) {
  const [fromPiggy, setFromPiggy] = useState(0);
  const day = calcHiringDay(true, "stormy");
  const todays = day.revenue - day.cost;
  const leoGets = todays + fromPiggy;
  return (
    <div className="hiring-toy hiring-toy-wide">
      <div className="hiring-col">
        <Stage label={txt("Bea's piggy bank", "Beas Sparschwein", "Skarbonka Bei", lang)}>
          <svg viewBox="0 0 560 190" width="100%" height="190" aria-hidden="true">
            <RainCloud x={4} y={8} size={80} />
            <Piggy x={110} y={40} size={150} />
            {Array.from({ length: fromPiggy }, (_, i) => (
              <Coin key={i} x={270 + i * 30} y={110} size={30} />
            ))}
            <CastPerson who="Leo" x={410} y={40} size={140} />
          </svg>
        </Stage>
      </div>
      <div className="hiring-col">
        <div className="hiring-ledger">
          <div className="hiring-line">
            <span>{txt("Today's coins", "Münzen von heute", "Dzisiejsze monety", lang)}</span>
            <strong>{coinText(todays, lang)}</strong>
          </div>
          <div className="hiring-line">
            <span>{txt("From the piggy bank", "Aus dem Sparschwein", "Ze skarbonki", lang)}</span>
            <strong>+{coinText(fromPiggy, lang)}</strong>
          </div>
          <div
            className={`hiring-line hiring-result ${leoGets >= day.wage ? "hiring-gain" : "hiring-loss"}`}
          >
            <span>{txt("Leo gets", "Leo bekommt", "Leo dostaje", lang)}</span>
            <strong data-testid="hiring-leo-gets">{coinText(leoGets, lang)}</strong>
          </div>
        </div>
        <Slider
          label={txt(
            "Coins from the piggy bank",
            "Münzen aus dem Sparschwein",
            "Monety ze skarbonki",
            lang,
          )}
          min={0}
          max={5}
          step={1}
          value={fromPiggy}
          onChange={setFromPiggy}
          left="0"
          right="5"
        />
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer?.(leoGets === day.wage)} />
        </div>
      </div>
    </div>
  );
}

export function HiringToy({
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
  return isWidget ? (
    <WidgetBody lang={lang} onAnswer={onWidgetAnswer} />
  ) : (
    <ToyBody lang={lang} onDone={onDone} />
  );
}
