import { useEffect, useRef, useState } from "react";
import { Stage, ToyButton, CheckButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import coinUrl from "../kit/objects/coin.svg";
import { Boots } from "./marketing.diagrams";

export interface MarketingChannels {
  poster: boolean;
  coral: boolean;
  crier: boolean;
}

export function calcMarketing(channels: MarketingChannels) {
  let cost = 0;
  let alerted = 0;

  if (channels.poster) {
    cost += 2;
    alerted += 4;
  }
  if (channels.coral) {
    cost += 3;
    alerted += 4;
  }
  if (channels.crier) {
    cost += 4;
    alerted += 4;
  }

  const revenue = alerted * 2;
  const profit = revenue - cost;

  return { cost, alerted, revenue, profit };
}

const txt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

export function MarketingToy({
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
  const [channels, setChannels] = useState<MarketingChannels>({
    poster: false,
    coral: false,
    crier: false,
  });
  const done = useRef(false);
  const stats = calcMarketing(channels);

  useEffect(() => {
    if (!isWidget && !done.current && stats.alerted >= 8 && stats.profit > 0) {
      done.current = true;
      onDone?.();
    }
  }, [stats.alerted, stats.profit, onDone, isWidget]);

  const toggle = (key: keyof MarketingChannels) =>
    setChannels((prev) => ({ ...prev, [key]: !prev[key] }));

  const coins = txt("coins", "Münzen", "monet", lang);

  const buttons: { key: keyof MarketingChannels; label: string; detail: string }[] = [
    {
      key: "poster",
      label: txt("Harbor sign", "Hafenschild", "Szyld w porcie", lang),
      detail: txt("costs 2, reaches 4", "kostet 2, erreicht 4", "koszt 2, dociera do 4", lang),
    },
    {
      key: "coral",
      label: txt("Finn tries boots", "Finn probiert Stiefel", "Finn mierzy buty", lang),
      detail: txt("costs 3, reaches 4", "kostet 3, erreicht 4", "koszt 3, dociera do 4", lang),
    },
    {
      key: "crier",
      label: txt("Town crier", "Marktausrufer", "Goniec miejski", lang),
      detail: txt("costs 4, reaches 4", "kostet 4, erreicht 4", "koszt 4, dociera do 4", lang),
    },
  ];
  const shown = isWidget ? buttons.slice(0, 1) : buttons;

  const prompt =
    stats.alerted < 8
      ? txt(
          "Switch on ways to reach at least 8 villagers.",
          "Schalte Werbewege ein, bis mindestens 8 Dorfbewohner Bescheid wissen.",
          "Włącz sposoby, aby dotrzeć do co najmniej 8 mieszkańców.",
          lang,
        )
      : txt(
          "More people know about the boots, and Sam earns coins.",
          "Mehr Leute kennen die Stiefel, und Sam verdient Münzen.",
          "Więcej osób zna buty, a Sam zarabia monety.",
          lang,
        );

  return (
    <div className="marketing-wrap">
      <Stage
        label={txt(
          "Villagers in Ripple Town",
          "Leute in Ripple Town",
          "Mieszkańcy Ripple Town",
          lang,
        )}
      >
        <div className="marketing-grid">
          {Array.from({ length: 12 }, (_, i) => {
            const knows = i < stats.alerted;
            return (
              <div
                key={i}
                className={knows ? "marketing-villager knows" : "marketing-villager"}
                data-knows={knows ? "yes" : "no"}
              >
                {knows ? (
                  <svg viewBox="0 0 80 52" width="44" height="29" aria-hidden="true">
                    <Boots x={0} y={0} size={80} />
                  </svg>
                ) : (
                  <span className="marketing-q" aria-hidden="true">
                    ?
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div className="marketing-ledger">
          <div className="marketing-line cost">
            <span>{txt("Ad cost", "Werbekosten", "Koszt reklamy", lang)}</span>
            <strong data-testid="marketing-cost">
              {stats.cost} {coins}
            </strong>
          </div>
          <div className="marketing-line sales">
            <span>{txt("Boots sold", "Stiefel verkauft", "Sprzedane buty", lang)}</span>
            <strong data-testid="marketing-sales">
              +{stats.revenue} {coins}
            </strong>
          </div>
          <div className="marketing-line profit">
            <span>{txt("Profit", "Gewinn", "Zysk", lang)}</span>
            <strong data-testid="marketing-profit">
              {stats.profit > 0 ? "+" : ""}
              {stats.profit} {coins}
            </strong>
          </div>
          <img className="marketing-coin" src={coinUrl} alt="" aria-hidden="true" />
        </div>
      </Stage>

      <div className="marketing-controls">
        <div className="marketing-buttons">
          {shown.map((b) => (
            <ToyButton key={b.key} pressed={channels[b.key]} onClick={() => toggle(b.key)}>
              <span className="marketing-btn-label">{b.label}</span>
              <span className="marketing-btn-detail">{b.detail}</span>
            </ToyButton>
          ))}
        </div>
        {!isWidget && <p className="marketing-prompt">{prompt}</p>}
        {isWidget && onWidgetAnswer && (
          <div className="row nav">
            <CheckButton
              lang={lang}
              onClick={() => onWidgetAnswer(channels.poster && !channels.coral && !channels.crier)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
