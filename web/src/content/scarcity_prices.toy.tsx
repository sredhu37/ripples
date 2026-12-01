import { useEffect, useState } from "react";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { MarketScene, txt } from "./scarcity_prices.diagrams";
import {
  coinWord,
  isHighPay,
  marketMood,
  MAX_DEMAND,
  MAX_SUPPLY,
  MIN_DEMAND,
  MIN_SUPPLY,
  priceFor,
  promptStage,
  THINGS,
} from "./scarcity_prices.logic";
import type { Thing } from "./scarcity_prices.logic";
import "./scarcity_prices.css";

function thingText(lang: Lang, kind: Thing) {
  const words: Record<Thing, { pick: string; supply: string; demand: string; price: string }> = {
    skill: {
      pick: txt("Mira's skill", "Miras Können", "Umiejętność Miry", lang),
      supply: txt(
        "People with the skill",
        "Menschen mit dem Können",
        "Osoby z tą umiejętnością",
        lang,
      ),
      demand: txt(
        "Shops that want to hire",
        "Läden, die jemanden suchen",
        "Sklepy, które szukają pomocnika",
        lang,
      ),
      price: txt("Pay a week", "Lohn pro Woche", "Płaca za tydzień", lang),
    },
    gold: {
      pick: txt("Gold nuggets", "Goldklumpen", "Bryłki złota", lang),
      supply: txt("Gold nuggets", "Goldklumpen", "Bryłki złota", lang),
      demand: txt(
        "People who want gold",
        "Menschen, die Gold wollen",
        "Ludzie, którzy chcą złota",
        lang,
      ),
      price: txt("Price of a nugget", "Preis für einen Klumpen", "Cena bryłki", lang),
    },
    share: {
      pick: txt("Bakery shares", "Bäckerei-Aktien", "Akcje piekarni", lang),
      supply: txt("Shares for sale", "Aktien zu verkaufen", "Akcje na sprzedaż", lang),
      demand: txt(
        "People who want a share",
        "Menschen, die eine Aktie wollen",
        "Ludzie, którzy chcą akcji",
        lang,
      ),
      price: txt("Price of a share", "Preis einer Aktie", "Cena akcji", lang),
    },
  };
  return words[kind];
}

export function ScarcityToy({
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
  const [kind, setKind] = useState<Thing>("skill");
  const [supply, setSupply] = useState(6);
  const [demand, setDemand] = useState(2);
  const [movedSupply, setMovedSupply] = useState(false);
  const [movedDemand, setMovedDemand] = useState(false);

  useEffect(() => {
    if (!isWidget && movedSupply && movedDemand) onDone?.();
  }, [movedSupply, movedDemand, onDone, isWidget]);

  const words = thingText(lang, kind);
  const price = priceFor(supply, demand);
  const mood = marketMood(supply, demand);

  const prompts = [
    txt(
      "Slide how many there are. Then slide how many people want one.",
      "Schiebe, wie viele es gibt. Schiebe dann, wie viele Menschen eines wollen.",
      "Przesuń, ile tego jest. Potem przesuń, ilu ludzi tego chce.",
      lang,
    ),
    txt(
      "Now try the other slider too. Watch the price change.",
      "Probiere jetzt auch den anderen Regler. Sieh, wie sich der Preis ändert.",
      "Teraz wypróbuj też drugi suwak. Patrz, jak zmienia się cena.",
      lang,
    ),
    txt(
      "Few of them and many buyers: the price climbs. Try gold and shares too.",
      "Wenige davon und viele Käufer: Der Preis steigt. Probiere auch Gold und Aktien.",
      "Mało sztuk i wielu kupujących: cena rośnie. Wypróbuj też złoto i akcje.",
      lang,
    ),
  ];

  const feedback = {
    nobody: txt(
      "Nobody wants it, so the price is zero.",
      "Niemand will es, darum ist der Preis null.",
      "Nikt tego nie chce, więc cena to zero.",
      lang,
    ),
    scarce: txt(
      "Not enough for everyone: the price climbs.",
      "Es reicht nicht für alle: Der Preis steigt.",
      "Nie starcza dla wszystkich: cena rośnie.",
      lang,
    ),
    plenty: txt(
      "Enough for everyone who wants one: the price stays low.",
      "Es reicht für alle, die eines wollen: Der Preis bleibt niedrig.",
      "Starcza dla wszystkich chętnych: cena zostaje niska.",
      lang,
    ),
  }[mood];

  return (
    <div className="scp-toy">
      {!isWidget && (
        <div className="scp-picker" role="group">
          {THINGS.map((t) => (
            <ToyButton key={t} pressed={kind === t} onClick={() => setKind(t)}>
              {thingText(lang, t).pick}
            </ToyButton>
          ))}
        </div>
      )}
      <Stage
        label={txt(
          "Things for sale and the people who want them",
          "Dinge zu verkaufen und die Menschen, die sie wollen",
          "Rzeczy na sprzedaż i ludzie, którzy ich chcą",
          lang,
        )}
      >
        <MarketScene lang={lang} kind={kind} supply={supply} demand={demand} />
      </Stage>
      <p className="scp-status" aria-live="polite">
        {words.price}: {price} {coinWord(lang, price)}
      </p>
      <div className="scp-controls">
        <Slider
          label={words.supply}
          value={supply}
          min={MIN_SUPPLY}
          max={MAX_SUPPLY}
          onChange={(v) => {
            setSupply(v);
            setMovedSupply(true);
          }}
          left={txt("few", "wenige", "mało", lang)}
          right={txt("many", "viele", "dużo", lang)}
        />
        <Slider
          label={words.demand}
          value={demand}
          min={MIN_DEMAND}
          max={MAX_DEMAND}
          onChange={(v) => {
            setDemand(v);
            setMovedDemand(true);
          }}
          left={txt("none", "keine", "nikt", lang)}
          right={txt("many", "viele", "dużo", lang)}
        />
      </div>
      <p className="scp-feedback" data-mood={mood} aria-live="polite">
        {feedback}
      </p>
      {!isWidget && <p className="scp-prompt">{prompts[promptStage(movedSupply, movedDemand)]}</p>}
      {isWidget && onWidgetAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer(isHighPay(supply, demand))} />
        </div>
      )}
    </div>
  );
}
