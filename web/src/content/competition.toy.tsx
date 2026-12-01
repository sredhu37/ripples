import { useEffect, useState } from "react";
import { DiagramCanvas } from "../components/diagram";
import { CheckButton, Stage } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { BuyerGroup, Caption, CoinPic, Loaf, Shop, txt } from "./competition.diagrams";

export interface BakeryState {
  price: number; // 2, 3 or 4 coins
  hasHoneyOrSesame: boolean;
}

/** Ten buyers split by score: a better recipe is worth two points, each coin cheaper is worth one. */
export function calcCompetitionOutcome(bea: BakeryState, luca: BakeryState) {
  const beaQuality = bea.hasHoneyOrSesame ? 2 : 0;
  const lucaQuality = luca.hasHoneyOrSesame ? 2 : 0;

  const beaPriceAdvantage = 4 - bea.price; // 2 coins -> 2, 3 coins -> 1, 4 coins -> 0
  const lucaPriceAdvantage = 4 - luca.price;

  const beaScore = beaQuality + beaPriceAdvantage;
  const lucaScore = lucaQuality + lucaPriceAdvantage;

  let beaCustomers = 5;
  if (beaScore > lucaScore) {
    beaCustomers = Math.min(9, 5 + (beaScore - lucaScore));
  } else if (lucaScore > beaScore) {
    beaCustomers = Math.max(1, 5 - (lucaScore - beaScore));
  }
  const lucaCustomers = 10 - beaCustomers;

  return { beaCustomers, lucaCustomers, beaScore, lucaScore };
}

/** Luca's shop never changes in the toy: sesame rolls for three coins. */
const LUCA: BakeryState = { price: 3, hasHoneyOrSesame: true };
const PRICES = [2, 3, 4];

function PriceTag({ x, y, coins }: { x: number; y: number; coins: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <rect
        width="62"
        height="30"
        rx="15"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      <CoinPic x={5} y={2} size={26} />
      <text x="46" y="22" textAnchor="middle" className="diagram-name" style={{ fontSize: 19 }}>
        {coins}
      </text>
    </g>
  );
}

function Market({
  lang,
  bea,
  luca,
  showBuyers,
}: {
  lang: Lang;
  bea: BakeryState;
  luca: BakeryState;
  showBuyers: boolean;
}) {
  const outcome = calcCompetitionOutcome(bea, luca);
  return (
    <DiagramCanvas
      label={txt(
        lang,
        `Bea has ${outcome.beaCustomers} buyers, Luca has ${outcome.lucaCustomers}`,
        `Bea hat ${outcome.beaCustomers} Kunden, Luca hat ${outcome.lucaCustomers}`,
        `Bea ma ${outcome.beaCustomers} klientów, Luca ma ${outcome.lucaCustomers}`,
      )}
    >
      <Shop side="bea" x={10} y={10} goods={<Loaf x={108} y={64} w={56} />}>
        <PriceTag x={59} y={176} coins={bea.price} />
      </Shop>
      <Shop side="luca" x={450} y={10} goods={<Loaf x={108} y={64} w={56} />}>
        <PriceTag x={59} y={176} coins={luca.price} />
      </Shop>
      <Caption x={10} y={236} w={180}>
        {bea.hasHoneyOrSesame
          ? txt(lang, "Honey bread", "Honigbrot", "Chleb miodowy")
          : txt(lang, "Plain bread", "Einfaches Brot", "Zwykły chleb")}
      </Caption>
      <Caption x={450} y={236} w={180}>
        {luca.hasHoneyOrSesame
          ? txt(lang, "Sesame rolls", "Sesambrötchen", "Bułki sezamowe")
          : txt(lang, "Dry rolls", "Trockene Brötchen", "Suche bułki")}
      </Caption>
      {showBuyers && (
        <>
          <text
            x="257"
            y="64"
            textAnchor="middle"
            className="diagram-name"
            style={{ fill: "var(--color-accent)", fontSize: 34 }}
          >
            {outcome.beaCustomers}
          </text>
          <text
            x="383"
            y="64"
            textAnchor="middle"
            className="diagram-name"
            style={{ fill: "var(--color-teal)", fontSize: 34 }}
          >
            {outcome.lucaCustomers}
          </text>
          <BuyerGroup x={225} y={100} side="bea" count={outcome.beaCustomers} />
          <BuyerGroup x={351} y={100} side="luca" count={outcome.lucaCustomers} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function CompetitionToy({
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
  if (isWidget) return <ChoiceWidget lang={lang} onAnswer={onWidgetAnswer} />;
  return <FreePlay lang={lang} onDone={onDone} />;
}

function FreePlay({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [bea, setBea] = useState<BakeryState>({ price: 3, hasHoneyOrSesame: false });
  const [testedPrice, setTestedPrice] = useState(false);
  const [testedQuality, setTestedQuality] = useState(false);
  useEffect(() => {
    if (testedPrice && testedQuality) onDone?.();
  }, [testedPrice, testedQuality, onDone]);

  const prompt = !testedQuality
    ? txt(
        lang,
        "Tap the recipe button and watch the buyers move.",
        "Tippe auf den Rezept-Knopf und schau, wie die Kunden wandern.",
        "Dotknij przycisku z przepisem i zobacz, jak klienci się przesuwają.",
      )
    : !testedPrice
      ? txt(lang, "Now change Bea's price.", "Ändere jetzt Beas Preis.", "Teraz zmień cenę Bei.")
      : txt(
          lang,
          "Better bread or a lower price brings more buyers. Luca has to try harder too.",
          "Besseres Brot oder ein kleinerer Preis lockt mehr Kunden. Auch Luca muss sich anstrengen.",
          "Lepszy chleb albo niższa cena przyciąga więcej klientów. Luca też musi się starać.",
        );

  return (
    <div className="competition-wrap">
      <Stage
        label={txt(
          lang,
          "Two bakeries compete",
          "Zwei Bäckereien im Wettbewerb",
          "Dwie piekarnie konkurują",
        )}
      >
        <Market lang={lang} bea={bea} luca={LUCA} showBuyers />
      </Stage>
      <div className="competition-controls">
        <button
          type="button"
          className={`choice-btn ${bea.hasHoneyOrSesame ? "selected" : ""}`}
          aria-pressed={bea.hasHoneyOrSesame}
          onClick={() => {
            setBea((prev) => ({ ...prev, hasHoneyOrSesame: !prev.hasHoneyOrSesame }));
            setTestedQuality(true);
          }}
        >
          {bea.hasHoneyOrSesame
            ? txt(lang, "Honey bread is on", "Honigbrot ist drin", "Chleb miodowy jest gotowy")
            : txt(lang, "Add honey and raisins", "Honig und Rosinen dazu", "Dodaj miód i rodzynki")}
        </button>
        <div
          className="competition-prices"
          role="group"
          aria-label={txt(lang, "Bea's price", "Beas Preis", "Cena Bei")}
        >
          {PRICES.map((p) => (
            <button
              key={p}
              type="button"
              className={`choice-btn ${bea.price === p ? "selected" : ""}`}
              aria-pressed={bea.price === p}
              onClick={() => {
                setBea((prev) => ({ ...prev, price: p }));
                setTestedPrice(true);
              }}
            >
              {p} {txt(lang, "coins", "Münzen", p === 4 ? "monet" : "monety")}
            </button>
          ))}
        </div>
      </div>
      <p className="competition-prompt" role="status">
        {prompt}
      </p>
    </div>
  );
}

/** The widget question: Pip picks the bakery. Both choices stay available after a wrong check. */
function ChoiceWidget({ lang, onAnswer }: { lang: Lang; onAnswer?: (correct: boolean) => void }) {
  const [pick, setPick] = useState<"bea" | "luca" | null>(null);
  const bea: BakeryState = { price: 3, hasHoneyOrSesame: true };
  const luca: BakeryState = { price: 4, hasHoneyOrSesame: false };
  return (
    <div className="competition-wrap">
      <Stage
        label={txt(
          lang,
          "Two bakeries compete",
          "Zwei Bäckereien im Wettbewerb",
          "Dwie piekarnie konkurują",
        )}
      >
        <Market lang={lang} bea={bea} luca={luca} showBuyers={false} />
      </Stage>
      <div className="competition-controls">
        <button
          type="button"
          className={`choice-btn ${pick === "luca" ? "selected" : ""}`}
          aria-pressed={pick === "luca"}
          onClick={() => setPick("luca")}
        >
          {txt(
            lang,
            "Luca: dry rolls, 4 coins",
            "Luca: trockene Brötchen, 4 Münzen",
            "Luca: suche bułki, 4 monety",
          )}
        </button>
        <button
          type="button"
          className={`choice-btn ${pick === "bea" ? "selected" : ""}`}
          aria-pressed={pick === "bea"}
          onClick={() => setPick("bea")}
        >
          {txt(
            lang,
            "Bea: honey bread, 3 coins",
            "Bea: Honigbrot, 3 Münzen",
            "Bea: chleb miodowy, 3 monety",
          )}
        </button>
      </div>
      {onAnswer && (
        <div className="row nav">
          <CheckButton lang={lang} onClick={() => onAnswer(pick === "bea")} />
        </div>
      )}
    </div>
  );
}
