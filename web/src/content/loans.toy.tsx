import { useEffect, useState } from "react";
import { CastPerson } from "../components/cast";
import { Clock, Tag } from "../components/icons";
import type { Mood } from "../components/icons";
import { Slider, Stage } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Bread, Coin } from "./loans.objects";
import { ExtraRing, Oven, Plus } from "./loans.icons";
import "./loans.css";

/** The oven costs this many coins. */
export const OVEN_COST = 40;
/** What the new oven adds to Bea's bread sales each week. */
export const SALES_PER_WEEK = 8;
/** Toy rule: the lender asks 1 extra coin for every 10 coins, for every 4 weeks of waiting. */
const COINS_PER_EXTRA = 10;
const WEEKS_PER_EXTRA = 4;
const BAR_MAX = 24;

export interface Plan {
  extra: number;
  total: number;
  weekly: number;
  ovenBought: boolean;
  leftOver: number;
  covered: boolean;
  shortBy: number;
}

/** Pure toy maths. coins is a multiple of 10, weeks a multiple of 4. */
export function plan(coins: number, weeks: number): Plan {
  const extra = (coins / COINS_PER_EXTRA) * (weeks / WEEKS_PER_EXTRA);
  const total = coins + extra;
  const weekly = Math.ceil(total / weeks);
  return {
    extra,
    total,
    weekly,
    ovenBought: coins >= OVEN_COST,
    leftOver: Math.max(0, coins - OVEN_COST),
    covered: weekly <= SALES_PER_WEEK,
    shortBy: Math.max(0, weekly - SALES_PER_WEEK),
  };
}

function sayFor(p: Plan, lang: Lang): { text: string; ok: boolean } {
  if (!p.ovenBought) {
    return {
      ok: false,
      text:
        lang === "pl"
          ? `To jeszcze za mało na piec. Kosztuje ${OVEN_COST} monet.`
          : lang === "de"
            ? `Das reicht noch nicht für den Ofen. Er kostet ${OVEN_COST} Münzen.`
            : `Not enough for the oven yet. It costs ${OVEN_COST} coins.`,
    };
  }
  if (!p.covered) {
    return {
      ok: false,
      text:
        lang === "pl"
          ? `Za dużo w każdym tygodniu! Bei brakuje ${p.shortBy} ${p.shortBy === 1 ? "monety" : "monet"} tygodniowo.`
          : lang === "de"
            ? `Pro Woche zu viel! Beas Brotgeld fehlt jede Woche ${p.shortBy} ${p.shortBy === 1 ? "Münze" : "Münzen"}.`
            : `Too much each week! Bea's bread money is ${p.shortBy} coin${p.shortBy === 1 ? "" : "s"} short every week.`,
    };
  }
  if (p.leftOver > 0) {
    return {
      ok: true,
      text:
        lang === "pl"
          ? `Bea może płacić co tydzień. Zostało jednak ${p.leftOver} pożyczonych monet i je również musi spłacić!`
          : lang === "de"
            ? `Bea kann jede Woche zahlen. Aber ${p.leftOver} geliehene Münzen bleiben übrig, und die zahlt sie auch zurück!`
            : `Bea can pay each week. But ${p.leftOver} borrowed coins are left over, and she pays them back too!`,
    };
  }
  return {
    ok: true,
    text:
      lang === "pl"
        ? "Bea kupuje piec, a zyski ze sprzedaży chleba pokrywają raty. To działa!"
        : lang === "de"
          ? "Bea kauft den Ofen und ihr Brotgeld zahlt jede Woche. Es klappt!"
          : "Bea buys the oven and her bread money pays each week. It works!",
  };
}

const X0 = 96;
const UNIT = 20;

/** A coin with a number next to it, drawn in the toy picture. */
function CoinNum({
  x,
  y,
  n,
  size = 38,
  plus,
}: {
  x: number;
  y: number;
  n: number;
  size?: number;
  plus?: boolean;
}) {
  return (
    <g>
      {plus && <Plus x={x - 34} y={y + 4} size={28} />}
      <Coin x={x} y={y} size={size} />
      <text className="diagram-name" x={x + size + 8} y={y + size * 0.72} style={{ fontSize: 26 }}>
        {n}
      </text>
    </g>
  );
}

/** True on a phone-width screen, where the toy picture is laid out in rows so it stays big enough to read. */
function useCompact(): boolean {
  const query = "(max-width: 560px)";
  const [compact, setCompact] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return compact;
}

const C_UNIT = 12;
const C_X0 = 70;

/** The same picture as the wide one, in three rows on a 440 wide canvas. */
function CompactPicture({ p, coins, mood }: { p: Plan; coins: number; mood: Mood }) {
  const barW = (n: number) => Math.min(BAR_MAX, n) * C_UNIT;
  const limitX = C_X0 + SALES_PER_WEEK * C_UNIT;
  return (
    <>
      <CastPerson who="Pim" x={0} y={4} size={88} />
      <CoinNum x={84} y={8} n={coins} size={32} />
      <path d="M92 68 H168" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
      <polygon
        points="180,68 166,60 166,76"
        fill="var(--color-ink)"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <CastPerson who="Bea" mood={mood} x={176} y={4} size={88} />
      <g opacity={p.ovenBought ? 1 : 0.28}>
        <Oven x={268} y={14} size={76} />
      </g>
      {!p.ovenBought && (
        <g>
          <circle
            cx="306"
            cy="52"
            r="32"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="7"
          />
          <path
            d="M284 30 L328 74"
            stroke="var(--color-accent)"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </g>
      )}
      {p.leftOver > 0 && (
        <g>
          <Coin x={360} y={22} size={30} />
          <text
            className="diagram-name"
            x="375"
            y="76"
            textAnchor="middle"
            style={{ fontSize: 22 }}
          >
            {p.leftOver}
          </text>
        </g>
      )}

      <rect
        x="4"
        y="108"
        width="432"
        height="64"
        rx="14"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <CoinNum x={16} y={124} n={coins} size={32} />
      <Plus x={106} y={128} size={24} />
      <Coin x={136} y={124} size={32} />
      <ExtraRing x={133} y={121} size={38} />
      <text className="diagram-name" x="178" y="150" style={{ fontSize: 26 }}>
        {p.extra}
      </text>
      <path
        d="M218 134 H240 M218 146 H240"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <CoinNum x={256} y={124} n={p.total} size={32} />
      <Tag x={380} y={120} size={48} />

      <line
        x1={limitX}
        y1="186"
        x2={limitX}
        y2="296"
        stroke="var(--color-teal)"
        strokeWidth="3"
        strokeDasharray="7 6"
      />
      <Coin x={0} y={190} size={28} />
      <Clock x={30} y={190} size={28} />
      <rect
        x={C_X0}
        y="188"
        width={barW(p.weekly)}
        height="42"
        rx="10"
        fill="var(--color-accent)"
      />
      <text className="diagram-name" x={C_X0 + barW(p.weekly) + 8} y="218" style={{ fontSize: 26 }}>
        {p.weekly}
      </text>
      <Bread x={0} y={246} size={28} />
      <Clock x={30} y={246} size={28} />
      <rect
        x={C_X0}
        y="244"
        width={barW(SALES_PER_WEEK)}
        height="42"
        rx="10"
        fill="var(--color-teal)"
      />
      <text
        className="diagram-name"
        x={C_X0 + barW(SALES_PER_WEEK) + 8}
        y="274"
        style={{ fontSize: 26 }}
      >
        {SALES_PER_WEEK}
      </text>
    </>
  );
}

interface LoanBoardProps {
  lang: Lang;
  coins: number;
  weeks: number;
  onCoins: (v: number) => void;
  onWeeks: (v: number) => void;
}

/** Bea chooses a loan size and how many weeks to pay it back. */
export function LoanBoard({ lang, coins, weeks, onCoins, onWeeks }: LoanBoardProps) {
  const compact = useCompact();
  const p = plan(coins, weeks);
  const say = sayFor(p, lang);
  const mood: Mood = !p.ovenBought ? "think" : p.covered ? "happy" : "sad";
  const barW = (n: number) => Math.min(BAR_MAX, n) * UNIT;
  const limitX = X0 + SALES_PER_WEEK * UNIT;

  return (
    <Stage label={lang === "pl" ? "Pożyczka Bei" : lang === "de" ? "Beas Darlehen" : "Bea's loan"}>
      <div className="loan">
        <div className="loan-sliders">
          <Slider
            label={
              lang === "pl"
                ? "Monety pożyczane przez Beę"
                : lang === "de"
                  ? "Münzen, die Bea leiht"
                  : "Coins Bea borrows"
            }
            value={coins}
            min={10}
            max={80}
            step={10}
            onChange={onCoins}
          />
          <Slider
            label={
              lang === "pl"
                ? "Liczba tygodni na spłatę"
                : lang === "de"
                  ? "Wochen zum Zurückzahlen"
                  : "Weeks to pay back"
            }
            value={weeks}
            min={4}
            max={20}
            step={4}
            onChange={onWeeks}
          />
        </div>
        <svg
          className="diagram loan-picture"
          viewBox={compact ? "0 0 440 300" : "0 0 640 238"}
          role="img"
          aria-label={
            lang === "pl"
              ? `Pim pożycza Bei ${coins} monet. Dodatek to ${p.extra} monet, więc Bea oddaje łącznie ${p.total} monet, po ${p.weekly} monet tygodniowo przez ${weeks} tygodni. Jej sprzedaż chleba przynosi ${SALES_PER_WEEK} monet tygodniowo.`
              : lang === "de"
                ? `Pim leiht Bea ${coins} Münzen. Das Extra sind ${p.extra} Münzen, also zahlt Bea insgesamt ${p.total} Münzen zurück, jede Woche ${p.weekly} Münzen, ${weeks} Wochen lang. Ihr Brotverkauf bringt ${SALES_PER_WEEK} Münzen pro Woche.`
                : `Pim lends Bea ${coins} coins. The extra is ${p.extra} coins, so Bea pays back ${p.total} coins in total, ${p.weekly} coins each week for ${weeks} weeks. Her bread sales are ${SALES_PER_WEEK} coins each week.`
          }
        >
          {compact ? (
            <CompactPicture p={p} coins={coins} mood={mood} />
          ) : (
            <>
              {/* Pim lends coins to Bea, Bea has the oven */}
              <CastPerson who="Pim" x={6} y={4} size={96} />
              <CoinNum x={110} y={6} n={coins} />
              <path
                d="M108 68 H200"
                stroke="var(--color-ink)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <polygon
                points="214,68 198,59 198,77"
                fill="var(--color-ink)"
                stroke="var(--color-ink)"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <CastPerson who="Bea" mood={mood} x={216} y={4} size={96} />
              <g opacity={p.ovenBought ? 1 : 0.28}>
                <Oven x={318} y={14} size={86} />
              </g>
              {!p.ovenBought && (
                <g>
                  <circle
                    cx="361"
                    cy="57"
                    r="36"
                    fill="none"
                    stroke="var(--color-accent)"
                    strokeWidth="7"
                  />
                  <path
                    d="M336 32 L386 82"
                    stroke="var(--color-accent)"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </g>
              )}
              {p.leftOver > 0 && (
                <g>
                  <Coin x={414} y={22} size={34} />
                  <text
                    className="diagram-name"
                    x="431"
                    y="80"
                    textAnchor="middle"
                    style={{ fontSize: 22 }}
                  >
                    {p.leftOver}
                  </text>
                </g>
              )}

              {/* what Bea pays back in total */}
              <g>
                <rect
                  x="468"
                  y="4"
                  width="166"
                  height="108"
                  rx="16"
                  fill="var(--color-surface)"
                  stroke="var(--color-ink)"
                  strokeWidth="3"
                />
                <CoinNum x={484} y={10} n={coins} size={30} />
                <g>
                  <Plus x={470} y={46} size={24} />
                  <Coin x={494} y={42} size={30} />
                  <ExtraRing x={491} y={39} size={36} />
                  <text className="diagram-name" x="536" y="66" style={{ fontSize: 26 }}>
                    {p.extra}
                  </text>
                </g>
                <path
                  d="M480 80 H622"
                  stroke="var(--color-ink)"
                  strokeWidth="3"
                  strokeDasharray="6 5"
                />
                <CoinNum x={484} y={82} n={p.total} size={26} />
                <Tag x={572} y={76} size={44} />
              </g>

              {/* weekly payment against weekly bread sales */}
              <line
                x1={limitX}
                y1="124"
                x2={limitX}
                y2="232"
                stroke="var(--color-teal)"
                strokeWidth="3"
                strokeDasharray="7 6"
              />
              <Coin x={8} y={126} size={30} />
              <Clock x={42} y={126} size={30} />
              <rect
                x={X0}
                y="124"
                width={barW(p.weekly)}
                height="42"
                rx="10"
                fill="var(--color-accent)"
              />
              <text
                className="diagram-name"
                x={X0 + barW(p.weekly) + 10}
                y="154"
                style={{ fontSize: 26 }}
              >
                {p.weekly}
              </text>
              <Bread x={8} y={184} size={30} />
              <Clock x={42} y={184} size={30} />
              <rect
                x={X0}
                y="182"
                width={barW(SALES_PER_WEEK)}
                height="42"
                rx="10"
                fill="var(--color-teal)"
              />
              <text
                className="diagram-name"
                x={X0 + barW(SALES_PER_WEEK) + 10}
                y="212"
                style={{ fontSize: 26 }}
              >
                {SALES_PER_WEEK}
              </text>
            </>
          )}
        </svg>
        <p className={`loan-say ${say.ok ? "ok" : "bad"}`} role="status">
          {say.text}
        </p>
      </div>
    </Stage>
  );
}

export function Toy({ lang, onDone }: { lang: Lang; onDone?: () => void }) {
  const [coins, setCoins] = useState(30);
  const [weeks, setWeeks] = useState(4);
  return (
    <LoanBoard
      lang={lang}
      coins={coins}
      weeks={weeks}
      onCoins={(c) => {
        setCoins(c);
        onDone?.();
      }}
      onWeeks={(w) => {
        setWeeks(w);
        onDone?.();
      }}
    />
  );
}
