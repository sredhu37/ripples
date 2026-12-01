import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});

const objectUrl = (name: "bank" | "coin" | "coins" | "piggy-bank") =>
  OBJECTS[`../kit/objects/${name}.svg`];

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

function Town({ busy = false, calm = false }: { busy?: boolean; calm?: boolean }) {
  return (
    <g>
      <rect x="30" y="34" width="580" height="206" rx="34" fill="var(--color-teal-tint)" />
      <path d="M30 184 H610 V240 H30 Z" fill="var(--color-sun-tint)" />
      <rect x="106" y="108" width="122" height="72" rx="16" fill="var(--color-surface)" />
      <path d="M91 118 L167 74 L243 118 Z" fill="var(--color-accent)" />
      <rect x="383" y="110" width="128" height="70" rx="16" fill="var(--color-surface)" />
      <path d="M368 120 L447 72 L526 120 Z" fill="var(--color-teal)" />
      {busy && <image href={objectUrl("coins")} x="255" y="104" width="92" height="92" />}
      {calm && <image href={objectUrl("piggy-bank")} x="254" y="108" width="88" height="88" />}
    </g>
  );
}

export function BusyTownDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "Busy Ripple Town", "Geschäftiges Ripple Town", "Ruchliwe Ripple Town")}
    >
      {step >= 1 && <Town />}
      {step >= 2 && <CastPerson who="Bea" mood="happy" x={114} y={115} size={104} />}
      {step >= 3 && <CastPerson who="Sam" mood="happy" x={390} y={116} size={104} />}
      {step >= 4 && (
        <>
          <Pop x={254} y={30}>
            <rect
              width="132"
              height="58"
              rx="29"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth="4"
            />
            <path
              d="M66 50 V14 M50 30 L66 14 L82 30"
              stroke="var(--color-accent)"
              strokeWidth="7"
              fill="none"
            />
          </Pop>
          <TermChip x={236} y={210} w={170}>
            {text(lang, "prices rise", "Preise steigen", "ceny rosną")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function CentralBankDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Banks and a central bank",
        "Banken und Zentralbank",
        "Banki i bank centralny",
      )}
    >
      {step >= 1 && (
        <>
          <CastPerson who="Pim" mood="think" x={52} y={115} size={112} />
          <image href={objectUrl("coin")} x="168" y="158" width="58" height="58" />
          <Arrow from={[225, 188]} to={[302, 188]} />
          <image href={objectUrl("bank")} x="308" y="106" width="140" height="140" />
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[450, 154]} to={[518, 112]} />
          <image href={objectUrl("bank")} x="478" y="48" width="132" height="132" />
        </>
      )}
      {step >= 3 && (
        <TermChip x={400} y={206} w={205}>
          {text(lang, "central bank", "Zentralbank", "bank centralny")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function KeyRateDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A key rate dial", "Ein Leitzins-Regler", "Pokrętło stopy głównej")}
    >
      {step >= 1 && (
        <Pop x={78} y={43}>
          <circle
            cx="100"
            cy="100"
            r="82"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="5"
          />
          <path
            d="M46 136 A62 62 0 0 1 154 136"
            stroke="var(--color-teal)"
            strokeWidth="14"
            fill="none"
          />
          <path
            d="M100 100 L135 52"
            stroke="var(--color-accent)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="100" cy="100" r="12" fill="var(--color-ink)" />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={46} y={208} w={265}>
          {text(lang, "key rate", "Leitzins", "główna stopa")}
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <image href={objectUrl("bank")} x="396" y="52" width="94" height="94" />
          <image href={objectUrl("bank")} x="500" y="128" width="94" height="94" />
          <Arrow from={[315, 128]} to={[393, 100]} />
          <Arrow from={[315, 145]} to={[497, 176]} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function RaiseRateDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Higher rates slow buying",
        "Höhere Zinsen bremsen Einkäufe",
        "Wyższe stopy hamują zakupy",
      )}
    >
      {step >= 1 && <Town busy={step < 4} calm={step >= 4} />}
      {step >= 2 && (
        <Pop x={278} y={20}>
          <g transform="scale(0.8)">
            <circle
              cx="58"
              cy="58"
              r="52"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth="4"
            />
            <path
              d="M58 92 V22 M36 44 L58 22 L80 44"
              stroke="var(--color-accent)"
              strokeWidth="8"
              fill="none"
            />
          </g>
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Bubble x={92} y={4} w={130} h={62}>
            <image href={objectUrl("coin")} x="36" y="2" width="58" height="58" />
          </Bubble>
        </>
      )}
    </DiagramCanvas>
  );
}

export function LowerRateDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Lower rates help a quiet town",
        "Niedrigere Zinsen helfen einer stillen Stadt",
        "Niższe stopy pomagają cichej miejscowości",
      )}
    >
      {step >= 1 && <Town />}
      {step >= 2 && (
        <CastPerson who="Pip" mood={step >= 4 ? "happy" : "sad"} x={240} y={106} size={110} />
      )}
      {step >= 3 && (
        <Pop x={278} y={20}>
          <g transform="scale(0.8)">
            <circle
              cx="58"
              cy="58"
              r="52"
              fill="var(--color-surface)"
              stroke="var(--color-ink)"
              strokeWidth="4"
            />
            <path
              d="M58 24 V94 M36 72 L58 94 L80 72"
              stroke="var(--color-teal)"
              strokeWidth="8"
              fill="none"
            />
          </g>
        </Pop>
      )}
      {step >= 4 && (
        <>
          <image href={objectUrl("coins")} x="422" y="128" width="92" height="92" />
        </>
      )}
    </DiagramCanvas>
  );
}

export function SlowDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A rate change takes time",
        "Eine Zinsänderung braucht Zeit",
        "Zmiana stóp potrzebuje czasu",
      )}
    >
      {step >= 1 && (
        <Pop x={42} y={54}>
          <circle
            cx="78"
            cy="78"
            r="72"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="5"
          />
          <path
            d="M78 78 L78 30 M78 78 L112 98"
            stroke="var(--color-ink)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </Pop>
      )}
      {step >= 2 && (
        <>
          {[0, 1, 2].map((index) => (
            <Pop key={index} x={230 + index * 92} y={84}>
              <rect
                width="72"
                height="72"
                rx="16"
                fill="var(--color-surface)"
                stroke="var(--color-ink)"
                strokeWidth="4"
              />
              <path
                d="M14 24 H58 M25 12 V32 M47 12 V32"
                stroke="var(--color-accent)"
                strokeWidth="5"
              />
            </Pop>
          ))}
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[518, 119]} to={[564, 119]} />
          <image href={objectUrl("piggy-bank")} x="535" y="133" width="84" height="84" />
        </>
      )}
    </DiagramCanvas>
  );
}

export function FamilyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "A family, a house and saving coins",
        "Familie, Haus und Sparmünzen",
        "Rodzina, dom i oszczędności",
      )}
    >
      {step >= 1 && (
        <>
          <CastPerson who="Maya" mood="think" x={80} y={120} size={104} />
          <CastPerson who="Luca" mood="think" x={170} y={124} size={100} />
          <Bubble x={102} y={28} w={150} h={78} thought>
            <path d="M44 60 V30 L76 10 L108 30 V60 H84 V42 H68 V60 Z" fill="var(--color-accent)" />
          </Bubble>
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[278, 150]} to={[394, 112]} />
          <image href={objectUrl("coin")} x="400" y="73" width="80" height="80" />
          <path
            d="M500 130 V72 M480 92 L500 72 L520 92"
            stroke="var(--color-accent)"
            strokeWidth="8"
            fill="none"
          />
        </>
      )}
      {step >= 3 && (
        <image href={objectUrl("piggy-bank")} x="474" y="154" width="108" height="108" />
      )}
    </DiagramCanvas>
  );
}
