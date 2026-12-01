import { useState } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, TermChip } from "../components/diagram";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { tradeScene, type TradeRules } from "./britishinindia.logic";
import "./britishinindia.css";

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Two workshops",
    oneSided: "One-sided rules",
    equal: "Equal rules",
    weaver: "Weaver",
    mill: "Mill",
    high: "Hard rule",
    none: "Same rule",
    quiet: "Workshop quiet",
    busy: "Workshop busy",
    choose: "Try both rule cards. See who can work.",
    balanced: "Both workshops can work under equal rules.",
    check: "Make both rules equal. Then check.",
  },
  de: {
    stage: "Zwei Werkstätten",
    oneSided: "Einseitige Regeln",
    equal: "Gleiche Regeln",
    weaver: "Weber",
    mill: "Fabrik",
    high: "Schwere Regel",
    none: "Gleiche Regel",
    quiet: "Werkstatt still",
    busy: "Werkstatt aktiv",
    choose: "Probiere beide Regelkarten. Sieh, wer arbeiten kann.",
    balanced: "Unter gleichen Regeln können beide Werkstätten arbeiten.",
    check: "Mach beide Regeln gleich. Dann prüfe.",
  },
  pl: {
    stage: "Dwa warsztaty",
    oneSided: "Jednostronne zasady",
    equal: "Równe zasady",
    weaver: "Tkacz",
    mill: "Fabryka",
    high: "Trudna zasada",
    none: "Taka sama zasada",
    quiet: "Warsztat cichy",
    busy: "Warsztat działa",
    choose: "Wypróbuj obie karty zasad. Zobacz, kto może pracować.",
    balanced: "Przy równych zasadach oba warsztaty mogą pracować.",
    check: "Ustaw równe zasady. Potem sprawdź.",
  },
};

export function calcColonialTrade(policy: "colonial" | "fair") {
  const scene = tradeScene(policy === "fair" ? "equal" : "one-sided");
  return {
    artisanTariff: scene.weaverRule === "high" ? 30 : 0,
    factoryTariff: scene.millRule === "high" ? 30 : 0,
    artisanIncome: scene.weaverState === "busy" ? 8 : 1,
    factoryIncome: 7,
    artisanStatus: scene.weaverState === "busy" ? "thriving" : "struggling",
  };
}

function TradeScene({ lang, rules }: { lang: Lang; rules: TradeRules }) {
  const t = copy[lang];
  const scene = tradeScene(rules);
  return (
    <DiagramCanvas label={t.stage}>
      <rect width="640" height="280" rx="32" fill="var(--color-sun-tint)" />
      <rect x="26" y="32" width="270" height="216" rx="28" fill="var(--color-surface)" />
      <rect x="344" y="32" width="270" height="216" rx="28" fill="var(--color-surface)" />
      <CastPerson
        who="Pip"
        mood={scene.weaverState === "busy" ? "happy" : "sad"}
        x={40}
        y={118}
        size={104}
      />
      <path d="M144 210 V112 H278 V210" fill="none" stroke="var(--color-ink)" strokeWidth="7" />
      {[166, 192, 218, 244].map((x) => (
        <line
          key={x}
          x1={x}
          y1="116"
          x2={x}
          y2="198"
          stroke={scene.weaverState === "busy" ? "var(--color-teal)" : "var(--color-disabled)"}
          strokeWidth="6"
        />
      ))}
      <path d="M152 158 H270" stroke="var(--color-accent)" strokeWidth="10" strokeLinecap="round" />
      <path d="M390 128 L478 70 L566 128 Z" fill="var(--color-accent)" />
      <rect x="402" y="128" width="152" height="84" rx="14" fill="var(--color-teal-tint)" />
      <circle
        cx="446"
        cy="172"
        r="19"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <circle
        cx="510"
        cy="172"
        r="19"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <text className="diagram-name" x="160" y="76">
        {t.weaver}
      </text>
      <text className="diagram-name" x="450" y="76">
        {t.mill}
      </text>
      {scene.weaverRule === "high" && (
        <>
          <path
            d="M164 96 H276"
            stroke="var(--color-accent)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text className="diagram-name" x="220" y="104" textAnchor="middle">
            {t.high}
          </text>
        </>
      )}
      {scene.weaverRule === "none" && (
        <>
          <Arrow from={[292, 144]} to={[338, 144]} />
          <TermChip x={236} y={212} w={170}>
            {t.none}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function BritishInIndiaToy({
  lang,
  mode = "toy",
  onDone,
  onAnswer,
}: {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}) {
  const [rules, setRules] = useState<TradeRules>("one-sided");
  const t = copy[lang];
  const equal = rules === "equal";

  const choose = (next: TradeRules) => {
    setRules(next);
    if (next === "equal" && mode === "toy") onDone?.();
  };

  return (
    <div className="british-toy">
      <Stage label={t.stage}>
        <TradeScene lang={lang} rules={rules} />
      </Stage>
      <div className="british-controls">
        <div className="british-options" role="group" aria-label={t.stage}>
          <ToyButton onClick={() => choose("one-sided")} pressed={rules === "one-sided"}>
            {t.oneSided}
          </ToyButton>
          <ToyButton onClick={() => choose("equal")} pressed={equal} hint={!equal}>
            {t.equal}
          </ToyButton>
        </div>
        <p className="british-feedback" role="status">
          {equal ? t.balanced : t.choose}
        </p>
        {mode === "quiz" && <CheckButton lang={lang} onClick={() => onAnswer?.(equal)} />}
      </div>
    </div>
  );
}
