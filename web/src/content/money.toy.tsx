import { useRef, useState } from "react";
import type { ReactElement } from "react";
import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, clientToDiagram } from "../components/diagram";
import { NoSign } from "../components/icons";
import type { Mood } from "../components/icons";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import { resolveText, type Text } from "../lesson/types";
import type { Lang } from "../progress";
import { sfx } from "../sound";
import { Obj, objUrl, type ObjName } from "./money.kit";
import "./money.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

/** What a loaf of bread costs in Ripple Town. The story and the pay widget both use it. */
export const BREAD_PRICE = 2;

/** True when the coins on the counter are exactly the price. */
export function isExactPrice(placed: number): boolean {
  return placed === BREAD_PRICE;
}

type Who = "Bea" | "Sam";
type Phase = "barter" | "coins" | "sell" | "bread" | "done";
type Talk = { n: number; who: Who; kind: "no" | "coins" | "bread" } | null;

interface Board {
  phase: Phase;
  fish: boolean;
  coins: number;
  bread: boolean;
  say: Text;
  talk: Talk;
}

const START: Board = {
  phase: "barter",
  fish: true,
  coins: 0,
  bread: false,
  say: T(
    "Finn has a fish. He wants bread.",
    "Finn hat einen Fisch. Er will Brot.",
    "Finn ma rybę. Chce chleba.",
  ),
  talk: null,
};

// Triangle coordinates (viewBox 640 x 280): Finn bottom-left, Bea top-centre, Sam bottom-right.
// Finn is raised so his 44 high item chip below him stays inside the 280 high scene.
const FINN_X = 50;
const FINN_Y = 110;
const BEA_X = 275;
const BEA_Y = 12;
const SAM_X = 495;
const SAM_Y = 125;

const PERSON = 92;

const pick = (lang: Lang, en: string, de: string, pl: string) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

function Figure({
  x,
  y,
  mood,
  who,
  isTarget,
  targetLabel,
}: {
  x: number;
  y: number;
  mood: Mood;
  who: "Finn" | "Bea" | "Sam";
  isTarget?: boolean;
  targetLabel?: string;
}) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      className={isTarget ? "drop-target active-target" : "drop-target"}
    >
      {isTarget && (
        <rect
          x={-8}
          y={-6}
          width={PERSON + 16}
          height={PERSON + 54}
          rx={16}
          className="target-glow"
        />
      )}
      <CastPerson who={who} mood={mood} size={PERSON} />
      <text
        className="diagram-name"
        data-testid={`name-${who}`}
        x={PERSON / 2}
        y={PERSON + 20}
        textAnchor="middle"
      >
        {who}
      </text>
      {isTarget && targetLabel && (
        <text
          className="target-badge-text"
          data-testid={`drop-${who}`}
          x={PERSON / 2}
          y={PERSON + 42}
          textAnchor="middle"
        >
          {targetLabel}
        </text>
      )}
    </g>
  );
}

function MiniHasWants({
  x,
  y,
  has,
  wants,
  lang,
}: {
  x: number;
  y: number;
  has: ReactElement;
  wants: ReactElement;
  lang: Lang;
}) {
  return (
    <g transform={`translate(${x} ${y})`} className="has-wants-tag">
      <rect x={0} y={0} width={92} height={52} rx={12} className="mn-tag-box" />
      <g transform="translate(6 8)">{has}</g>
      <Arrow from={[42, 22]} to={[54, 22]} width={2.5} head={6} color="var(--color-ink)" />
      <g transform="translate(56 8)">{wants}</g>
      <text className="diagram-tiny" x={21} y={44} textAnchor="middle">
        {pick(lang, "has", "hat", "ma")}
      </text>
      <text className="diagram-tiny" x={71} y={44} textAnchor="middle">
        {pick(lang, "wants", "will", "chce")}
      </text>
    </g>
  );
}

function nextAction(phase: Phase): Text | null {
  if (phase === "barter") {
    return T(
      "Drag Finn's fish to Bea to offer a barter trade.",
      "Ziehe Finns Fisch zu Bea, um zu tauschen.",
      "Przeciągnij rybę Finna do Bei, aby zaproponować handel wymienny.",
    );
  }
  if (phase === "coins") {
    return T(
      "Barter did not work! Bring coins to Ripple Town.",
      "Tauschhandel hat nicht geklappt! Bring Münzen nach Ripple Town.",
      "Handel wymienny nie zadziałał! Wprowadź monety do Ripple Town.",
    );
  }
  if (phase === "sell") {
    return T(
      "Drag Finn's fish to Sam to sell it for coins.",
      "Ziehe Finns Fisch zu Sam, um ihn für Münzen zu verkaufen.",
      "Przeciągnij rybę Finna do Sama, aby sprzedać ją za monety.",
    );
  }
  if (phase === "bread") {
    return T(
      "Drag Finn's coins to Bea to buy fresh bread.",
      "Ziehe Finns Münzen zu Bea, um Brot zu kaufen.",
      "Przeciągnij monety Finna do Bei, aby kupić świeży chleb.",
    );
  }
  return null;
}

/** The drag-and-drop trade toy: barter fails, coins make the trade work. */
export function TradeBoard({ lang, onBread }: { lang: Lang; onBread?: () => void }) {
  const [b, setB] = useState<Board>(START);
  const [dragging, setDragging] = useState<"fish" | "coins" | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const prompt = nextAction(b.phase);

  const doBarterBea = () => {
    sfx.hint();
    const n = (b.talk?.n ?? 0) + 1;
    setB({
      ...b,
      phase: "coins",
      talk: { n, who: "Bea", kind: "no" },
      say: T(
        "Bea needs shoes, not fish. Finn cannot get bread by swapping today.",
        "Bea braucht Schuhe, keinen Fisch. Finn bekommt heute durch Tauschen kein Brot.",
        "Bea potrzebuje butów, a nie ryb. Finn nie dostanie dziś chleba z wymiany.",
      ),
    });
  };

  const doBringCoins = () => {
    sfx.pop();
    setB({
      ...b,
      phase: "sell",
      say: T(
        "Coins are now in Ripple Town! Sam wants to buy fish with his coins.",
        "Münzen sind jetzt in Ripple Town! Sam möchte Fisch mit seinen Münzen kaufen.",
        "Monety są już w Ripple Town! Sam chce kupić rybę za swoje monety.",
      ),
    });
  };

  const doSellSam = () => {
    sfx.pop();
    const n = (b.talk?.n ?? 0) + 1;
    setB({
      ...b,
      phase: "bread",
      fish: false,
      coins: BREAD_PRICE,
      talk: { n, who: "Sam", kind: "coins" },
      say: T(
        "Sam buys the fish! He gives Finn 2 shiny coins.",
        "Sam kauft den Fisch! Er gibt Finn 2 glänzende Münzen.",
        "Sam kupuje rybę! Daje Finnowi 2 błyszczące monety.",
      ),
    });
  };

  const doBuyBea = () => {
    sfx.badge();
    const n = (b.talk?.n ?? 0) + 1;
    setB({
      ...b,
      phase: "done",
      coins: 0,
      bread: true,
      talk: { n, who: "Bea", kind: "bread" },
      say: T(
        "Bea takes the 2 coins and gives Finn bread. He did it!",
        "Bea nimmt die 2 Münzen und gibt Finn Brot. Geschafft!",
        "Bea bierze 2 monety i daje Finnowi chleb. Udało się!",
      ),
    });
    onBread?.();
  };

  const handlePointerDown = (item: "fish" | "coins", e: React.PointerEvent) => {
    if (b.phase === "coins" || b.phase === "done") return;
    if (item === "fish" && b.phase !== "barter" && b.phase !== "sell") return;
    if (item === "coins" && b.phase !== "bread") return;

    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(item);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    const currentItem = dragging;
    setDragging(null);
    setDragPos(null);

    if (!containerRef.current) return;
    // clientToDiagram keeps the drop right when CSS shrinks or centres the drawing (#506).
    const at = clientToDiagram(containerRef.current, e.clientX, e.clientY);
    if (!at) return;
    const relX = at.x;
    const relY = at.y;

    // Forgiving drop areas around Bea (top-centre) and Sam (bottom-right).
    const hitBea =
      relX >= BEA_X - 25 &&
      relX <= BEA_X + PERSON + 25 &&
      relY >= BEA_Y - 20 &&
      relY <= BEA_Y + PERSON + 50;
    const hitSam =
      relX >= SAM_X - 25 &&
      relX <= SAM_X + PERSON + 25 &&
      relY >= SAM_Y - 20 &&
      relY <= SAM_Y + PERSON + 50;

    if (currentItem === "fish") {
      if (b.phase === "barter" && hitBea) {
        doBarterBea();
      } else if (b.phase === "sell" && hitSam) {
        doSellSam();
      } else if (b.phase === "barter" && hitSam) {
        sfx.hint();
        const n = (b.talk?.n ?? 0) + 1;
        setB({
          ...b,
          talk: { n, who: "Sam", kind: "no" },
          say: T(
            "Sam wants apples. He cannot trade shoes for fish without coins.",
            "Sam will Äpfel. Er kann ohne Münzen keine Schuhe gegen Fisch tauschen.",
            "Sam chce jabłek. Nie może wymienić butów na rybę bez monet.",
          ),
        });
      }
    } else if (currentItem === "coins") {
      if (b.phase === "bread" && hitBea) {
        doBuyBea();
      }
    }
  };

  const finnMood: Mood = b.bread
    ? "happy"
    : b.phase === "coins"
      ? "sad"
      : b.coins > 0
        ? "happy"
        : "think";
  const targetBea = (b.phase === "barter" && b.fish) || (b.phase === "bread" && b.coins > 0);
  const targetSam = b.phase === "sell" && b.fish;
  const dropHere = pick(lang, "Drop here", "Hier ablegen", "Upuść tutaj");

  return (
    <Stage
      label={pick(
        lang,
        "Finn, Bea and Sam in Ripple Town",
        "Finn, Bea und Sam in Ripple Town",
        "Finn, Bea i Sam w Ripple Town",
      )}
    >
      <div
        className="trade trade-interactive mn-board"
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          setDragging(null);
          setDragPos(null);
        }}
      >
        <DiagramCanvas
          label={pick(
            lang,
            "Finn at bottom left has fish. Bea at top center has bread and wants shoes. Sam at bottom right has shoes and wants apples.",
            "Finn unten links hat Fisch. Bea oben in der Mitte hat Brot und will Schuhe. Sam unten rechts hat Schuhe und will Äpfel.",
            "Finn na dole po lewej ma rybę. Bea u góry na środku ma chleb i chce butów. Sam na dole po prawej ma buty i chce jabłek.",
          )}
        >
          {/* Triangle guide path in the background */}
          <polygon
            points={`${FINN_X + PERSON / 2},${FINN_Y + PERSON / 2} ${BEA_X + PERSON / 2},${BEA_Y + PERSON / 2} ${SAM_X + PERSON / 2},${SAM_Y + PERSON / 2}`}
            className="mn-guide"
          />

          <Figure x={FINN_X} y={FINN_Y} mood={finnMood} who="Finn" />
          <Figure
            x={BEA_X}
            y={BEA_Y}
            mood="happy"
            who="Bea"
            isTarget={targetBea}
            targetLabel={dropHere}
          />
          <Figure
            x={SAM_X}
            y={SAM_Y}
            mood="happy"
            who="Sam"
            isTarget={targetSam}
            targetLabel={dropHere}
          />

          <MiniHasWants
            x={BEA_X + PERSON + 14}
            y={BEA_Y + 12}
            lang={lang}
            has={<Obj name="bread" w={32} />}
            wants={<Obj name="shoe" w={32} />}
          />
          <MiniHasWants
            x={SAM_X - 104}
            y={SAM_Y + 14}
            lang={lang}
            has={<Obj name="shoe" w={32} />}
            wants={<Obj name="apple" w={28} />}
          />

          {/* Finn's things, bottom-left. The whole chip is the drag handle. */}
          {b.fish && (
            <g
              transform={`translate(${FINN_X - 4} ${FINN_Y + PERSON + 26})`}
              className="draggable-source"
              onPointerDown={(e) => handlePointerDown("fish", e)}
              style={{ cursor: "grab" }}
            >
              <rect x={-14} y={-14} width={124} height={72} className="mn-hit" />
              <g data-testid="fish-chip">
                <rect x={0} y={0} width={96} height={44} rx={12} className="drag-item-glow" />
                <Obj name="fish" x={6} y={9} w={42} />
                <text className="diagram-tiny-bold" x={72} y={26} textAnchor="middle">
                  {pick(lang, "Fish", "Fisch", "Ryba")}
                </text>
              </g>
            </g>
          )}

          {b.coins > 0 && (
            <g
              transform={`translate(${FINN_X - 4} ${FINN_Y + PERSON + 26})`}
              className="draggable-source"
              onPointerDown={(e) => handlePointerDown("coins", e)}
              style={{ cursor: "grab" }}
            >
              <rect x={-14} y={-14} width={128} height={72} className="mn-hit" />
              <g data-testid="coins-chip">
                <rect x={0} y={0} width={100} height={44} rx={12} className="drag-item-glow" />
                <Obj name="coin" x={6} y={6} w={32} />
                <Obj name="coin" x={36} y={6} w={32} />
                <text className="diagram-tiny-bold" x={82} y={26} textAnchor="middle">
                  {b.coins}
                </text>
              </g>
            </g>
          )}

          {b.bread && (
            <g transform={`translate(${FINN_X + 6} ${FINN_Y + PERSON + 26})`}>
              <rect x={0} y={0} width={80} height={44} rx={12} className="mn-chip-done" />
              <Obj name="bread" x={6} y={6} w={44} />
              <text className="diagram-tiny-bold" x={62} y={26} textAnchor="middle">
                {pick(lang, "Bread", "Brot", "Chleb")}
              </text>
            </g>
          )}

          {b.talk && (
            <Bubble
              key={b.talk.n}
              x={b.talk.who === "Bea" ? BEA_X - 110 : SAM_X - 30}
              y={b.talk.who === "Bea" ? BEA_Y + 10 : SAM_Y - 50}
              w={108}
              h={50}
              tail={b.talk.who === "Bea" ? "bottom-right" : "bottom-left"}
            >
              {b.talk.kind === "no" && (
                <>
                  <Obj name="fish" x={8} y={14} w={42} />
                  <NoSign x={8} y={7} size={36} />
                  <Obj name="shoe" x={58} y={11} w={40} />
                </>
              )}
              {b.talk.kind === "coins" && (
                <>
                  <Obj name="coin" x={16} y={7} w={36} />
                  <Obj name="coin" x={56} y={7} w={36} />
                </>
              )}
              {b.talk.kind === "bread" && <Obj name="bread" x={26} y={8} w={56} />}
            </Bubble>
          )}
        </DiagramCanvas>

        {/* Floating preview while dragging */}
        {dragging && dragPos && (
          <div
            className="drag-floating-preview"
            style={{
              position: "fixed",
              left: dragPos.x - 28,
              top: dragPos.y - 28,
              pointerEvents: "none",
              zIndex: 9999,
            }}
          >
            <img
              src={objUrl(dragging === "fish" ? "fish" : "coin")}
              width={56}
              alt=""
              aria-hidden="true"
            />
          </div>
        )}

        <p className="trade-say" role="status">
          {resolveText(b.say, lang)}
        </p>

        {b.phase !== "done" && prompt ? (
          <div className="guided-action">
            <ActionPrompt lang={lang}>{resolveText(prompt, lang)}</ActionPrompt>
            {b.phase === "coins" && (
              <ToyButton onClick={doBringCoins}>
                {pick(
                  lang,
                  "Bring coins to town",
                  "Münzen in die Stadt bringen",
                  "Wprowadź monety do miasta",
                )}
              </ToyButton>
            )}
          </div>
        ) : (
          <div className="guided-done">
            <span>{pick(lang, "Finn has bread!", "Finn hat Brot!", "Finn ma chleb!")}</span>
            <button type="button" className="restart-link" onClick={() => setB(START)}>
              {pick(lang, "Try again", "Noch einmal", "Jeszcze raz")}
            </button>
          </div>
        )}
      </div>
    </Stage>
  );
}

const PURSE = 5;

function CoinButton({ lang, on, onClick }: { lang: Lang; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className="mn-coin"
      aria-label={
        on
          ? pick(lang, "Take coin back", "Münze zurücknehmen", "Zabierz monetę")
          : pick(
              lang,
              "Put coin on the counter",
              "Münze auf den Tresen legen",
              "Połóż monetę na ladzie",
            )
      }
      onClick={() => {
        sfx.tap();
        onClick();
      }}
    >
      <img src={objUrl("coin" as ObjName)} alt="" aria-hidden="true" />
    </button>
  );
}

/**
 * Widget question: Bea's bread costs BREAD_PRICE coins. The child moves coins from Finn's
 * purse to the counter and presses Check. A coin tap can always be undone, so nothing locks.
 */
export function PayWidget({
  lang,
  onAnswer,
}: {
  lang: Lang;
  onAnswer: (correct: boolean) => void;
}) {
  const [onCounter, setOnCounter] = useState<boolean[]>(() => Array(PURSE).fill(false));
  const placed = onCounter.filter(Boolean).length;
  const toggle = (i: number) => setOnCounter((c) => c.map((v, k) => (k === i ? !v : v)));
  return (
    <div className="mn-pay">
      <div className="mn-pay-top">
        <svg viewBox="0 0 100 100" className="mn-pay-person" aria-hidden="true">
          <CastPerson who="Bea" size={100} />
        </svg>
        <div
          className="mn-price"
          role="img"
          aria-label={pick(
            lang,
            "Bread costs 2 coins",
            "Brot kostet 2 Münzen",
            "Chleb kosztuje 2 monety",
          )}
        >
          <img src={objUrl("bread")} alt="" width={64} />
          <span aria-hidden="true">=</span>
          {Array.from({ length: BREAD_PRICE }, (_, i) => (
            <img key={i} src={objUrl("coin")} alt="" width={36} />
          ))}
        </div>
      </div>
      <div className="mn-pay-row">
        <span className="mn-pay-label">
          {pick(lang, "On the counter", "Auf dem Tresen", "Na ladzie")}
        </span>
        <div className="mn-pay-coins mn-counter">
          {onCounter.map((on, i) =>
            on ? <CoinButton key={i} lang={lang} on onClick={() => toggle(i)} /> : null,
          )}
        </div>
      </div>
      <div className="mn-pay-row">
        <span className="mn-pay-label">
          {pick(lang, "Finn's coins", "Finns Münzen", "Monety Finna")}
        </span>
        <div className="mn-pay-coins">
          {onCounter.map((on, i) =>
            on ? null : <CoinButton key={i} lang={lang} on={false} onClick={() => toggle(i)} />,
          )}
        </div>
      </div>
      {placed > 0 && <CheckButton lang={lang} onClick={() => onAnswer(isExactPrice(placed))} />}
    </div>
  );
}
