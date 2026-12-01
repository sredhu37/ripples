import { useEffect, useState, type ReactNode } from "react";
import { DiagramCanvas } from "../components/diagram";
import { CastPerson } from "../components/cast";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import {
  Boiler,
  Coal,
  Cylinder,
  Drop,
  Furnace,
  Gear,
  NoMark,
  Ox,
  Plow,
  Puff,
  River,
  Snowflake,
  SpokedWheel,
  Sun,
  Waterwheel,
} from "./tools.diagrams";
import "./tools.css";

export type PowerSource = "muscle" | "waterwheel" | "steam";

export function calcSteamPower(source: PowerSource, hasCoal: boolean, hasWater: boolean) {
  if (source === "muscle") {
    return { power: 10, isContinuous: false, status: "muscle" as const };
  }
  if (source === "waterwheel") {
    return { power: 30, isContinuous: false, status: "weather" as const };
  }
  if (hasCoal && hasWater) {
    return { power: 100, isContinuous: true, status: "full_steam" as const };
  }
  return { power: 0, isContinuous: false, status: "empty" as const };
}

export type MillLevel = 0 | 1 | 2 | 3;

/**
 * How hard the mill turns. Muscles are slow, a waterwheel is stronger but a frozen river stops it,
 * and a steam engine with coal and water turns the mill fastest in any season.
 */
export function calcMill(
  source: PowerSource,
  winter: boolean,
  hasCoal: boolean,
  hasWater: boolean,
) {
  const base = calcSteamPower(source, hasCoal, hasWater);
  if (source === "waterwheel" && winter) {
    return { level: 0 as MillLevel, steady: false, frozen: true };
  }
  const level: MillLevel = base.power === 0 ? 0 : base.power <= 10 ? 1 : base.power <= 30 ? 2 : 3;
  return { level, steady: base.isContinuous, frozen: false };
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "A mill, a power source and the weather",
    meter: "Power for the mill",
    source: "Power from",
    muscle: "Muscles",
    waterwheel: "Waterwheel",
    steam: "Steam engine",
    season: "Season",
    summer: "Summer",
    winter: "Winter",
    fuel: "The steam engine needs",
    coal: "Coal",
    water: "Water",
    pMuscle: "Muscles get tired, so the mill turns slowly. Try the waterwheel.",
    pWater: "The river turns the wheel. Now pick winter and watch the river.",
    pFrozen: "The river is frozen, so the mill stops. Now try the steam engine.",
    pEmpty: "Steam needs fire and water. Give the engine coal and water.",
    pNoWater: "The coal is burning, but the boiler is empty. Add water.",
    pNoCoal: "The boiler has water, but there is no fire. Add coal.",
    pSteam: "Coal and water make steam, and the mill turns fast. Now pick winter.",
    pSteamWinter: "Even in winter the mill keeps turning. Steam does not need a river.",
  },
  de: {
    stage: "Eine Mühle, eine Kraftquelle und das Wetter",
    meter: "Kraft für die Mühle",
    source: "Woher die Kraft kommt",
    muscle: "Muskeln",
    waterwheel: "Wasserrad",
    steam: "Dampfmaschine",
    season: "Jahreszeit",
    summer: "Sommer",
    winter: "Winter",
    fuel: "Die Dampfmaschine braucht",
    coal: "Kohle",
    water: "Wasser",
    pMuscle: "Muskeln werden müde, darum dreht sich die Mühle langsam. Probiere das Wasserrad.",
    pWater: "Der Fluss dreht das Rad. Wähle jetzt Winter und sieh dir den Fluss an.",
    pFrozen: "Der Fluss ist zugefroren, die Mühle steht still. Probiere jetzt die Dampfmaschine.",
    pEmpty: "Dampf braucht Feuer und Wasser. Gib der Maschine Kohle und Wasser.",
    pNoWater: "Die Kohle brennt, aber der Kessel ist leer. Gib Wasser dazu.",
    pNoCoal: "Im Kessel ist Wasser, aber es gibt kein Feuer. Leg Kohle nach.",
    pSteam: "Kohle und Wasser machen Dampf, und die Mühle dreht sich schnell. Wähle jetzt Winter.",
    pSteamWinter: "Auch im Winter dreht sich die Mühle weiter. Dampf braucht keinen Fluss.",
  },
  pl: {
    stage: "Młyn, źródło mocy i pogoda",
    meter: "Moc dla młyna",
    source: "Skąd moc",
    muscle: "Mięśnie",
    waterwheel: "Koło wodne",
    steam: "Maszyna parowa",
    season: "Pora roku",
    summer: "Lato",
    winter: "Zima",
    fuel: "Maszyna parowa potrzebuje",
    coal: "Węgiel",
    water: "Woda",
    pMuscle: "Mięśnie się męczą, więc młyn kręci się wolno. Wypróbuj koło wodne.",
    pWater: "Rzeka kręci kołem. Wybierz teraz zimę i spójrz na rzekę.",
    pFrozen: "Rzeka jest zamarznięta, więc młyn stoi. Wypróbuj teraz maszynę parową.",
    pEmpty: "Para potrzebuje ognia i wody. Daj maszynie węgiel i wodę.",
    pNoWater: "Węgiel się pali, ale kocioł jest pusty. Dolej wody.",
    pNoCoal: "W kotle jest woda, ale nie ma ognia. Dorzuć węgla.",
    pSteam: "Węgiel i woda dają parę, a młyn kręci się szybko. Wybierz teraz zimę.",
    pSteamWinter: "Nawet zimą młyn dalej się kręci. Para nie potrzebuje rzeki.",
  },
};

/** A spinning part. The CSS turns it faster for a higher level and stops it at level 0. */
function Spin({ level, children }: { level: MillLevel; children: ReactNode }) {
  return (
    <g className="tools-spin" data-level={level}>
      {children}
    </g>
  );
}

function Mill({ level }: { level: MillLevel }) {
  return (
    <g transform="translate(476 96)">
      <rect
        x="0"
        y="48"
        width="150"
        height="100"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <path
        d="M-8 50 L75 4 L158 50 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <g transform="translate(75 98)">
        <Spin level={level}>
          <Gear r={30} teeth={8} />
        </Spin>
      </g>
      {level === 0 && <NoMark x={114} y={-14} />}
    </g>
  );
}

function MuscleScene({ level }: { level: MillLevel }) {
  return (
    <g>
      <Plow x={150} y={168} />
      <g transform="translate(88 92)">
        <CastPerson who="Pim" size={146} mood="sad" />
      </g>
      <Ox x={278} y={156} />
      <path
        d="M268 214 L290 206"
        stroke="var(--color-accent-shadow)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g transform="translate(196 98)">
        <Drop x={0} y={0} />
        <Drop x={30} y={-14} />
      </g>
      <Belt from={416} level={level} />
    </g>
  );
}

function WaterScene({ winter, level }: { winter: boolean; level: MillLevel }) {
  return (
    <g>
      <River frozen={winter} w={420} />
      <g transform="translate(160 176)" opacity={winter ? 0.55 : 1}>
        <Spin level={level}>
          <Waterwheel />
        </Spin>
      </g>
      {winter && <NoMark x={206} y={196} />}
      <Belt from={236} level={level} />
    </g>
  );
}

function SteamScene({ coal, water, level }: { coal: boolean; water: boolean; level: MillLevel }) {
  const running = level > 0;
  return (
    <g transform="translate(-40 20) scale(0.78)">
      <g transform="translate(40 150)">
        <Furnace fire={coal} />
      </g>
      {coal && (
        <g transform="translate(56 100)">
          <Coal x={0} y={0} />
          <Coal x={32} y={-6} />
          <Coal x={16} y={-26} />
        </g>
      )}
      <g transform="translate(140 130)">
        <Boiler water={water} />
      </g>
      {water && (
        <g transform="translate(150 22)">
          <Drop />
        </g>
      )}
      <rect
        x="236"
        y="70"
        width="26"
        height="64"
        fill="var(--color-teal-shadow)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M340 168 L366 168"
        stroke="var(--color-ink-muted)"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <g transform="translate(366 148)">
        <Cylinder />
      </g>
      <g transform="translate(520 168)">
        <Spin level={level}>
          <SpokedWheel r={44} />
        </Spin>
      </g>
      {running && (
        <>
          <Puff x={250} y={44} s={1} />
          <Puff x={268} y={14} s={0.8} />
        </>
      )}
    </g>
  );
}

function Belt({ from, level }: { from: number; level: MillLevel }) {
  const on = level > 0;
  const color = on ? "var(--color-teal)" : "var(--color-ink-subtle)";
  return (
    <g opacity={on ? 1 : 0.6}>
      <line
        x1={from}
        y1={190}
        x2={462}
        y2={190}
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={on ? undefined : "4 12"}
      />
      <polygon
        points="474,190 458,180 458,200"
        fill={color}
        stroke={color}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </g>
  );
}

function Weather({ winter }: { winter: boolean }) {
  return winter ? (
    <g>
      <Snowflake x={14} y={12} />
      <Snowflake x={250} y={30} />
      <Snowflake x={430} y={12} />
      <Snowflake x={560} y={40} />
    </g>
  ) : (
    <Sun x={14} y={10} />
  );
}

export function ToolsToy({
  lang,
  onDone,
  isWidget = false,
  onWidgetAnswer,
}: {
  lang: Lang;
  onDone?: () => void;
  isWidget?: boolean;
  onWidgetAnswer?: (correct: boolean) => void;
}) {
  const [source, setSource] = useState<PowerSource>("muscle");
  const [winter, setWinter] = useState(false);
  const [hasCoal, setHasCoal] = useState(false);
  const [hasWater, setHasWater] = useState(false);
  const text = copy[lang];
  const mill = calcMill(source, winter, hasCoal, hasWater);

  useEffect(() => {
    if (!isWidget && mill.steady) onDone?.();
  }, [isWidget, onDone, mill.steady]);

  const prompt =
    source === "muscle"
      ? text.pMuscle
      : source === "waterwheel"
        ? winter
          ? text.pFrozen
          : text.pWater
        : mill.steady
          ? winter
            ? text.pSteamWinter
            : text.pSteam
          : hasCoal
            ? text.pNoWater
            : hasWater
              ? text.pNoCoal
              : text.pEmpty;

  const sources: [PowerSource, string][] = [
    ["muscle", text.muscle],
    ["waterwheel", text.waterwheel],
    ["steam", text.steam],
  ];

  return (
    <div className="tools-toy" data-winter={winter}>
      <Stage label={text.stage}>
        <DiagramCanvas label={text.stage}>
          <rect
            width="640"
            height="280"
            fill={winter ? "var(--color-teal-tint)" : "var(--color-surface)"}
          />
          <rect
            y="238"
            width="640"
            height="42"
            fill={winter ? "var(--color-surface)" : "var(--color-meadow)"}
          />
          <Weather winter={winter} />
          {source === "muscle" && <MuscleScene level={mill.level} />}
          {source === "waterwheel" && <WaterScene winter={winter} level={mill.level} />}
          {source === "steam" && (
            <>
              <SteamScene coal={hasCoal} water={hasWater} level={mill.level} />
              <Belt from={440} level={mill.level} />
            </>
          )}
          <Mill level={mill.level} />
        </DiagramCanvas>
      </Stage>
      <div
        className="tools-meter"
        role="meter"
        aria-label={text.meter}
        aria-valuemin={0}
        aria-valuemax={3}
        aria-valuenow={mill.level}
      >
        <span className="tools-meter-label">{text.meter}</span>
        <span className="tools-meter-bars" aria-hidden="true">
          {[1, 2, 3].map((n) => (
            <span key={n} className="tools-meter-bar" data-on={mill.level >= n} />
          ))}
        </span>
      </div>
      <div className="tools-controls">
        <div className="tools-group" role="group" aria-label={text.source}>
          <span className="tools-group-label">{text.source}</span>
          <div className="tools-group-row">
            {sources.map(([id, label]) => (
              <ToyButton key={id} pressed={source === id} onClick={() => setSource(id)}>
                {label}
              </ToyButton>
            ))}
          </div>
        </div>
        <div className="tools-group" role="group" aria-label={text.season}>
          <span className="tools-group-label">{text.season}</span>
          <div className="tools-group-row">
            <ToyButton pressed={!winter} onClick={() => setWinter(false)}>
              {text.summer}
            </ToyButton>
            <ToyButton pressed={winter} onClick={() => setWinter(true)}>
              {text.winter}
            </ToyButton>
          </div>
        </div>
        <div
          className="tools-group"
          role="group"
          aria-label={text.fuel}
          data-off={source !== "steam"}
        >
          <span className="tools-group-label">{text.fuel}</span>
          <div className="tools-group-row">
            <ToyButton
              pressed={hasCoal}
              disabled={source !== "steam"}
              onClick={() => setHasCoal((v) => !v)}
            >
              {text.coal}
            </ToyButton>
            <ToyButton
              pressed={hasWater}
              disabled={source !== "steam"}
              onClick={() => setHasWater((v) => !v)}
            >
              {text.water}
            </ToyButton>
          </div>
        </div>
      </div>
      {isWidget ? (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onWidgetAnswer?.(mill.steady && winter)} />
        </div>
      ) : (
        <ActionPrompt lang={lang}>{prompt}</ActionPrompt>
      )}
    </div>
  );
}
