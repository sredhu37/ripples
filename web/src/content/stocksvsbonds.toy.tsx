import { useState } from "react";
import { CastPerson } from "../components/cast";
import { DiagramCanvas } from "../components/diagram";
import type { Lang } from "../progress";
import { CheckButton, Slider, ToyButton } from "../lesson/toolkit";
import { illustrationUrl } from "../components/illustrations";
import coin from "../kit/objects/coin.svg";
import { Boat, Harbor } from "./stocksvsbonds.diagrams";
import "./stocksvsbonds.css";

/** What Bea was promised back (she lent ten coins). */
export const BEA_PROMISE = 12;
export const MAX_COINS = 30;

/** Bea is paid first, up to her promise. Finn gets what is left. */
export function splitVoyage(total: number, promise = BEA_PROMISE) {
  const bea = Math.min(total, promise);
  return { bea, finn: total - bea };
}

const words: Record<
  Lang,
  {
    slider: string;
    none: string;
    low: string;
    exact: string;
    high: string;
    promise: string;
    left: string;
    giveBea: string;
    giveFinn: string;
    again: string;
    coins: string;
  }
> = {
  en: {
    slider: "Coins from the trip",
    none: "The boat came home with nothing. Nobody gets paid.",
    low: "Bea is paid first, so she takes every coin. Finn gets none.",
    exact: "Exactly enough for Bea's promise. Finn gets none.",
    high: "Bea gets her twelve first. Finn gets all the coins that are left.",
    promise: "Bea is promised 12",
    left: "Coins left",
    giveBea: "Give a coin to Bea",
    giveFinn: "Give a coin to Finn",
    again: "Start again",
    coins: "coins",
  },
  de: {
    slider: "Münzen von der Fahrt",
    none: "Das Boot kam mit nichts heim. Niemand wird bezahlt.",
    low: "Bea wird zuerst bezahlt, also nimmt sie jede Münze. Finn bekommt keine.",
    exact: "Genau genug für Beas Versprechen. Finn bekommt keine.",
    high: "Bea bekommt zuerst ihre zwölf. Finn bekommt alle übrigen Münzen.",
    promise: "Bea sind 12 versprochen",
    left: "Übrige Münzen",
    giveBea: "Gib Bea eine Münze",
    giveFinn: "Gib Finn eine Münze",
    again: "Nochmal",
    coins: "Münzen",
  },
  pl: {
    slider: "Monety z rejsu",
    none: "Łódź wróciła z niczym. Nikt nie dostaje pieniędzy.",
    low: "Bea dostaje pieniądze pierwsza, więc bierze każdą monetę. Finn nie dostaje nic.",
    exact: "Dokładnie tyle, ile obiecano Bei. Finn nie dostaje nic.",
    high: "Bea najpierw dostaje swoje dwanaście. Finn dostaje wszystkie pozostałe monety.",
    promise: "Bei obiecano 12",
    left: "Pozostałe monety",
    giveBea: "Daj Bei monetę",
    giveFinn: "Daj Finnowi monetę",
    again: "Od nowa",
    coins: "monet",
  },
};

/** Coins laid out in rows of three, so the heap grows upward. */
function CoinGrid({ x, n, label }: { x: number; n: number; label: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <image
          key={i}
          href={coin}
          x={x + (i % 3) * 24}
          y={170 - Math.floor(i / 3) * 20}
          width="24"
          height="24"
        />
      ))}
      <text className="diagram-name" x={x + 36} y={216} textAnchor="middle">
        {label}
      </text>
    </g>
  );
}

export function VoyageToy({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [total, setTotal] = useState(BEA_PROMISE);
  const [seenLow, setSeenLow] = useState(false);
  const [seenHigh, setSeenHigh] = useState(false);
  const w = words[lang];
  const { bea, finn } = splitVoyage(total);

  const change = (v: number) => {
    setTotal(v);
    const low = seenLow || v < BEA_PROMISE;
    const high = seenHigh || v > BEA_PROMISE;
    setSeenLow(low);
    setSeenHigh(high);
    if (low && high) onDone?.();
  };

  const status =
    total === 0 ? w.none : total < BEA_PROMISE ? w.low : total === BEA_PROMISE ? w.exact : w.high;

  return (
    <div className="svb-toy">
      <div className="svb-scene">
        <DiagramCanvas label={w.slider}>
          <Harbor>
            <Boat pop={false} />
            <g transform="translate(25 50)">
              <CastPerson who="Finn" size={150} mood={finn > 0 ? "happy" : "sad"} />
            </g>
            <g transform="translate(465 50)">
              <CastPerson who="Bea" size={150} mood={bea === BEA_PROMISE ? "happy" : "think"} />
            </g>
            <CoinGrid x={135} n={finn} label={`Finn ${finn}`} />
            <CoinGrid x={425} n={bea} label={`Bea ${bea}`} />
            <text className="diagram-name" x="320" y="62" textAnchor="middle">
              {w.promise}
            </text>
          </Harbor>
        </DiagramCanvas>
      </div>
      <Slider
        label={w.slider}
        value={total}
        min={0}
        max={MAX_COINS}
        onChange={change}
        left="0"
        right={String(MAX_COINS)}
      />
      <p className="svb-status" role="status">
        {status}
      </p>
    </div>
  );
}

/** Question widget: hand out 8 coins one by one. Bea is promised 12, so she must get all 8. */
export const WIDGET_COINS = 8;

export function PayoutWidget({ lang, onAnswer }: { lang: Lang; onAnswer: (ok: boolean) => void }) {
  const [bea, setBea] = useState(0);
  const [finn, setFinn] = useState(0);
  const w = words[lang];
  const left = WIDGET_COINS - bea - finn;

  return (
    <div className="svb-toy">
      <div className="svb-pay">
        <div className="svb-card">
          <img src={illustrationUrl("Finn", finn > 0 ? "happy" : "think")} alt="" />
          <strong>Finn</strong>
          <span className="svb-count">
            <img src={coin} alt="" /> {finn}
          </span>
          <ToyButton onClick={() => setFinn(finn + 1)} disabled={left === 0}>
            {w.giveFinn}
          </ToyButton>
        </div>
        <div className="svb-card svb-boat-card">
          <img src={coin} alt="" />
          <strong>{left}</strong>
          <span>{w.left}</span>
        </div>
        <div className="svb-card">
          <img src={illustrationUrl("Bea", bea > 0 ? "happy" : "think")} alt="" />
          <strong>Bea</strong>
          <span className="svb-count">
            <img src={coin} alt="" /> {bea}
          </span>
          <ToyButton onClick={() => setBea(bea + 1)} disabled={left === 0}>
            {w.giveBea}
          </ToyButton>
        </div>
      </div>
      <div className="svb-actions">
        <ToyButton
          onClick={() => {
            setBea(0);
            setFinn(0);
          }}
        >
          {w.again}
        </ToyButton>
        <CheckButton lang={lang} onClick={() => onAnswer(bea === WIDGET_COINS && finn === 0)} />
      </div>
    </div>
  );
}
