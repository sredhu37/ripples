import { useRef, useState } from "react";
import { CastPerson } from "../components/cast";
import { CheckButton, Slider, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Caption, Items, txt } from "./gdp.diagrams";
import {
  BREAD_PRICE,
  FISH_PRICE,
  MAX_GDP,
  MAX_ITEMS,
  coinsWordPl,
  toyStep,
  townGdp,
} from "./gdp.logic";
import "./gdp.css";

interface Props {
  lang: Lang;
  /** "toy": free play. "quiz": set the bar to 8 with Bea giving bread away, then press Check. */
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

/** Where everything sits in one picture. The wide one is for tablets, the narrow one for phones. */
interface Layout {
  id: string;
  w: number;
  h: number;
  person: number;
  finn: [number, number];
  bea: [number, number];
  fish: { x: number; y: number; w: number; gapX: number; gapY: number };
  bread: { x: number; y: number; w: number; gapX: number; gapY: number };
  fishCaption: [number, number, number];
  breadCaption: [number, number, number];
  bar: { x: number; y: number; w: number; h: number };
  /** Where the word GDP goes, left of the bar. Omitted on the narrow picture. */
  barLabel?: [number, number];
  tickY: number;
}

const WIDE: Layout = {
  id: "wide",
  w: 640,
  h: 224,
  person: 100,
  finn: [0, 0],
  bea: [322, 0],
  fish: { x: 96, y: 14, w: 42, gapX: 45, gapY: 36 },
  bread: { x: 412, y: 12, w: 42, gapX: 45, gapY: 40 },
  fishCaption: [100, 104, 180],
  breadCaption: [412, 104, 180],
  bar: { x: 76, y: 150, w: 556, h: 44 },
  barLabel: [4, 180],
  tickY: 216,
};

const NARROW: Layout = {
  id: "narrow",
  w: 400,
  h: 372,
  person: 90,
  finn: [0, 0],
  bea: [0, 150],
  fish: { x: 96, y: 8, w: 56, gapX: 59, gapY: 44 },
  bread: { x: 96, y: 158, w: 56, gapX: 59, gapY: 50 },
  fishCaption: [96, 100, 200],
  breadCaption: [96, 252, 200],
  bar: { x: 4, y: 304, w: 392, h: 40 },
  tickY: 366,
};

/** Finn's fish, Bea's bread, and the GDP bar under both. */
function Scene({
  lang,
  fish,
  bread,
  give,
  layout: L,
}: {
  lang: Lang;
  fish: number;
  bread: number;
  give: boolean;
  layout: Layout;
}) {
  const fishValue = fish * FISH_PRICE;
  const breadValue = give ? 0 : bread * BREAD_PRICE;
  const gdp = fishValue + breadValue;
  const perCoin = L.bar.w / MAX_GDP;
  const clip = `gdp-bar-clip-${L.id}`;
  const mid = L.bar.y + L.bar.h / 2 + 8;
  return (
    <svg
      className={`diagram gdp-scene gdp-scene-${L.id}`}
      viewBox={`0 0 ${L.w} ${L.h}`}
      role="img"
      aria-label={txt(
        lang,
        `GDP of the town: ${gdp} coins. Finn has ${fish} fish, Bea has ${bread} loaves.`,
        `BIP der Stadt: ${gdp} Münzen. Finn hat ${fish} Fische, Bea hat ${bread} Brote.`,
        `PKB miasteczka: ${gdp} ${coinsWordPl(gdp)}. Finn ma ${fish} ryb, Bea ma ${bread} bochenków.`,
      )}
    >
      <CastPerson who="Finn" x={L.finn[0]} y={L.finn[1]} size={L.person} />
      <CastPerson
        who="Bea"
        x={L.bea[0]}
        y={L.bea[1]}
        size={L.person}
        mood={give ? "think" : "happy"}
      />
      <Items name="fish" count={fish} {...L.fish} perRow={5} />
      <Items name={give ? "breadGone" : "bread"} count={bread} {...L.bread} perRow={5} />
      <Caption x={L.fishCaption[0]} y={L.fishCaption[1]} w={L.fishCaption[2]}>
        {`${fish} × ${FISH_PRICE} = ${fishValue}`}
      </Caption>
      <g key={give ? "given" : "sold"}>
        <Caption
          x={L.breadCaption[0]}
          y={L.breadCaption[1]}
          w={L.breadCaption[2]}
          color={give ? "var(--color-accent-tint)" : undefined}
        >
          {give
            ? txt(lang, "Given away", "Verschenkt", "Rozdane")
            : `${bread} × ${BREAD_PRICE} = ${breadValue}`}
        </Caption>
      </g>

      {L.barLabel && (
        <text
          x={L.barLabel[0]}
          y={L.barLabel[1]}
          className="diagram-name"
          style={{ fontSize: 22, fill: "var(--color-ink)" }}
        >
          {txt(lang, "GDP", "BIP", "PKB")}
        </text>
      )}
      <clipPath id={clip}>
        <rect x={L.bar.x} y={L.bar.y} width={L.bar.w} height={L.bar.h} rx="14" />
      </clipPath>
      <rect
        x={L.bar.x}
        y={L.bar.y}
        width={L.bar.w}
        height={L.bar.h}
        rx="14"
        fill="var(--color-surface-sunken)"
      />
      <g clipPath={`url(#${clip})`}>
        <rect
          className="gdp-seg"
          x={L.bar.x}
          y={L.bar.y}
          height={L.bar.h}
          style={{ width: fishValue * perCoin }}
          fill="var(--color-river)"
        />
        <rect
          className="gdp-seg"
          x={L.bar.x}
          y={L.bar.y}
          height={L.bar.h}
          style={{
            width: breadValue * perCoin,
            transform: `translateX(${fishValue * perCoin}px)`,
          }}
          fill="var(--color-sun)"
        />
      </g>
      <rect
        x={L.bar.x}
        y={L.bar.y}
        width={L.bar.w}
        height={L.bar.h}
        rx="14"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      {fishValue >= 4 && (
        <text
          className="diagram-name"
          x={L.bar.x + (fishValue * perCoin) / 2}
          y={mid}
          textAnchor="middle"
        >
          {fishValue}
        </text>
      )}
      {breadValue >= 4 && (
        <text
          className="diagram-name"
          x={L.bar.x + fishValue * perCoin + (breadValue * perCoin) / 2}
          y={mid}
          textAnchor="middle"
        >
          {breadValue}
        </text>
      )}
      {[0, 10, 20, 30, MAX_GDP].map((v) => (
        <text
          key={v}
          x={L.bar.x + v * perCoin}
          y={L.tickY}
          textAnchor={v === 0 ? "start" : v === MAX_GDP ? "end" : "middle"}
          style={{ fontSize: 15, fontWeight: 700, fill: "var(--color-ink-muted)" }}
        >
          {v}
        </text>
      ))}
    </svg>
  );
}

export function GdpToy({ lang, mode = "toy", onDone, onAnswer }: Props) {
  const quiz = mode === "quiz";
  const [fish, setFish] = useState(quiz ? 1 : 2);
  const [bread, setBread] = useState(quiz ? 3 : 2);
  const [give, setGive] = useState(false);
  const [fishMoved, setFishMoved] = useState(false);
  const [gaveAway, setGaveAway] = useState(false);
  const [breadMovedWhileGiven, setBreadMovedWhileGiven] = useState(false);
  const done = useRef(false);

  const gdp = townGdp({ fish, bread, breadSold: !give });
  const step = toyStep({ fishMoved, gaveAway, breadMovedWhileGiven });

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onDone?.();
  };

  const changeFish = (v: number) => {
    if (v !== fish) setFishMoved(true);
    setFish(v);
  };

  const changeBread = (v: number) => {
    if (v !== bread && give) {
      setBreadMovedWhileGiven(true);
      if (fishMoved) finish();
    }
    setBread(v);
  };

  const toggleGive = () => {
    if (!give) setGaveAway(true);
    setGive(!give);
  };

  const prompt: Record<typeof step, string> = {
    fish: txt(
      lang,
      "Slide Finn's fish and watch the bar grow.",
      "Schiebe Finns Fische und sieh zu, wie der Balken wächst.",
      "Przesuń ryby Finna i zobacz, jak rośnie słupek.",
    ),
    give: txt(
      lang,
      "Now give Bea's bread away. The bread leaves the bar.",
      "Verschenke jetzt Beas Brot. Das Brot verschwindet aus dem Balken.",
      "Teraz rozdaj chleb Bei. Chleb znika ze słupka.",
    ),
    bread: txt(
      lang,
      "Slide Bea's bread. The bar stays still.",
      "Schiebe Beas Brot. Der Balken bleibt stehen.",
      "Przesuń chleb Bei. Słupek stoi w miejscu.",
    ),
    done: txt(
      lang,
      "Only what is sold counts in GDP.",
      "Nur was verkauft wird, zählt im BIP.",
      "W PKB liczy się tylko to, co sprzedane.",
    ),
  };

  return (
    <div className="gdp">
      <Stage label={txt(lang, "Town year", "Stadtjahr", "Rok miasteczka")}>
        <Scene lang={lang} fish={fish} bread={bread} give={give} layout={WIDE} />
        <Scene lang={lang} fish={fish} bread={bread} give={give} layout={NARROW} />
      </Stage>
      <p className="gdp-total">
        {txt(
          lang,
          `GDP of the town: ${gdp} coins`,
          `BIP der Stadt: ${gdp} Münzen`,
          `PKB miasteczka: ${gdp} ${coinsWordPl(gdp)}`,
        )}
      </p>
      <div className="gdp-controls">
        <Slider
          label={txt(
            lang,
            `Finn's fish (${FISH_PRICE} coins each)`,
            `Finns Fische (je ${FISH_PRICE} Münzen)`,
            `Ryby Finna (po ${FISH_PRICE} monety)`,
          )}
          value={fish}
          min={0}
          max={MAX_ITEMS}
          onChange={changeFish}
        />
        <Slider
          label={txt(
            lang,
            `Bea's bread (${BREAD_PRICE} coins each)`,
            `Beas Brot (je ${BREAD_PRICE} Münzen)`,
            `Chleb Bei (po ${BREAD_PRICE} monety)`,
          )}
          value={bread}
          min={0}
          max={MAX_ITEMS}
          onChange={changeBread}
        />
        <ToyButton pressed={give} onClick={toggleGive}>
          {give
            ? txt(lang, "Sell the bread again", "Brot wieder verkaufen", "Sprzedaj chleb znowu")
            : txt(lang, "Give the bread away", "Brot verschenken", "Rozdaj chleb")}
        </ToyButton>
      </div>
      <p className="gdp-status" role="status">
        {quiz
          ? give
            ? txt(
                lang,
                "Bread given away: nobody pays, so the bar skips it.",
                "Brot verschenkt: Niemand zahlt, also zählt der Balken es nicht.",
                "Chleb rozdany: nikt nie płaci, więc słupek go pomija.",
              )
            : txt(
                lang,
                "Bread sold: the bar counts it.",
                "Brot verkauft: Der Balken zählt es.",
                "Chleb sprzedany: słupek go liczy.",
              )
          : prompt[step]}
      </p>
      {quiz && (
        <div className="gdp-actions">
          <CheckButton lang={lang} onClick={() => onAnswer?.(give && bread >= 1 && gdp === 8)} />
        </div>
      )}
    </div>
  );
}
