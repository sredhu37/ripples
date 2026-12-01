import { useState, type ComponentType } from "react";
import { illustrationUrl } from "../components/illustrations";
import { DiagramCanvas, Pop } from "../components/diagram";
import type { IconProps } from "../components/icons";
import { CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Coin, DebtBrick, GapBrick, HarbourWall, Park, Road, School } from "./deficit.icons";
import { ITEMS, POT, YEARS, budgetYear, costOf, type ItemId, type Year } from "./deficit.logic";
import "./deficit.css";

const L = (lang: Lang, en: string, de: string, pl: string) =>
  lang === "de" ? de : lang === "pl" ? pl : en;

const NAMES: Record<ItemId, [string, string, string]> = {
  school: ["School", "Schule", "Szkoła"],
  road: ["Road", "Straße", "Droga"],
  park: ["Park", "Park", "Park"],
  wall: ["Harbour wall", "Hafenmauer", "Mur w porcie"],
};

const ICONS: Record<ItemId, ComponentType<IconProps>> = {
  school: School,
  road: Road,
  park: Park,
  wall: HarbourWall,
};

/** The debt the town already owes in the quiz question. */
const QUIZ_DEBT = 8;

/** The three rows line up in 12 columns: one coin per column. A label sits above each row. */
const COLS = 12;
const SLOT = 52;
const COIN = 46;
const SLOTS_X = 8;
const ROW_POT = 0;
const ROW_SPEND = 92;
const ROW_DEBT = 184;
/** Where a row's coins start, under its label. */
const COIN_DY = 30;

interface Props {
  lang: Lang;
  /** "toy": play 3 years. "quiz": one year with a debt of 8, then press Check. */
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
}

/** A faint empty slot, so the child sees the row has room. */
function Hole({ i, y }: { i: number; y: number }) {
  return (
    <circle
      cx={SLOTS_X + i * SLOT + COIN / 2}
      cy={y + COIN_DY + COIN / 2}
      r={COIN / 2 - 3}
      fill="none"
      stroke="var(--color-stone-locked-shadow)"
      strokeWidth="2.5"
      strokeDasharray="5 5"
    />
  );
}

/** A coin with a coloured ring behind it: amber for interest, red for the deficit. */
function RingCoin({ x, y, ring, fill }: { x: number; y: number; ring: string; fill: string }) {
  return (
    <Pop x={x} y={y}>
      <circle
        cx={COIN / 2}
        cy={COIN / 2}
        r={COIN / 2 + 2}
        fill={fill}
        stroke={ring}
        strokeWidth="3.5"
      />
      <Coin size={COIN} />
    </Pop>
  );
}

function Board({
  lang,
  debt,
  year,
  spend,
}: {
  lang: Lang;
  debt: number;
  year: Year;
  spend: number;
}) {
  const label = (y: number, text: string) => (
    <text className="diagram-name deficit-row-label" x={SLOTS_X} y={y + 22}>
      {text}
    </text>
  );
  const colX = (i: number) => SLOTS_X + i * SLOT;
  const mid = (from: number, to: number) => (colX(from) + colX(to - 1) + COIN) / 2;
  return (
    <>
      {label(ROW_POT, L(lang, "Pot", "Topf", "Garnek"))}
      {year.interest > 0 && (
        <text
          key={`interest-${year.interest}`}
          className="diagram-name deficit-row-label pop"
          x={mid(year.available, POT)}
          y={ROW_POT + 22}
          textAnchor="middle"
          style={{ fill: "var(--color-sun-shadow)" }}
        >
          {L(lang, "Interest", "Zinsen", "Odsetki")}
        </text>
      )}
      {Array.from({ length: COLS }, (_, i) => {
        const y = ROW_POT + COIN_DY;
        if (i < year.available) return <Coin key={`pot-${i}`} x={colX(i)} y={y} size={COIN} />;
        if (i < POT) {
          return (
            <RingCoin
              key={`interest-${i}`}
              x={colX(i)}
              y={y}
              ring="var(--color-amber)"
              fill="var(--color-sun-tint)"
            />
          );
        }
        return <Hole key={`pot-hole-${i}`} i={i} y={ROW_POT} />;
      })}

      {label(ROW_SPEND, L(lang, "Spending", "Ausgaben", "Wydatki"))}
      {year.gap > 0 && (
        <text
          key={`gap-label-${year.gap}`}
          className="diagram-name deficit-row-label pop"
          x={mid(year.covered, spend)}
          y={ROW_SPEND + 22}
          textAnchor="middle"
          style={{ fill: "var(--color-accent)" }}
        >
          {L(lang, "Deficit", "Defizit", "Deficyt")}
        </text>
      )}
      {Array.from({ length: COLS }, (_, i) => {
        const y = ROW_SPEND + COIN_DY;
        if (i < year.covered) return <Coin key={`spend-${i}`} x={colX(i)} y={y} size={COIN} />;
        if (i < spend) {
          return (
            <RingCoin
              key={`gap-${i}`}
              x={colX(i)}
              y={y}
              ring="var(--color-accent)"
              fill="var(--color-accent-tint)"
            />
          );
        }
        return <Hole key={`spend-hole-${i}`} i={i} y={ROW_SPEND} />;
      })}

      {label(ROW_DEBT, L(lang, "Debt", "Schulden", "Dług"))}
      {Array.from({ length: COLS }, (_, i) => {
        const y = ROW_DEBT + COIN_DY;
        if (i < debt) {
          return (
            <g key={`debt-${i}`} className="pop">
              <DebtBrick x={colX(i)} y={y} w={COIN} h={COIN - 4} />
            </g>
          );
        }
        return <Hole key={`debt-hole-${i}`} i={i} y={ROW_DEBT} />;
      })}
      {year.gap > 0 && (
        <g key={`newdebt-${debt}-${year.gap}`} className="pop">
          {Array.from({ length: year.gap }, (_, k) => (
            <GapBrick key={k} x={colX(debt + k)} y={ROW_DEBT + COIN_DY} w={COIN} h={COIN - 4} />
          ))}
        </g>
      )}
    </>
  );
}

export function DeficitToy({ lang, mode = "toy", onDone, onAnswer }: Props) {
  const quiz = mode === "quiz";
  const [year, setYear] = useState(1);
  const [debt, setDebt] = useState(quiz ? QUIZ_DEBT : 0);
  const [picked, setPicked] = useState<ItemId[]>([]);

  const finished = year > YEARS;
  const spend = costOf(picked);
  const result = budgetYear(debt, spend);

  const toggle = (id: ItemId) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const closeYear = () => {
    setDebt(result.debtAfter);
    setYear(year + 1);
    setPicked([]);
    if (result.balanced && picked.length > 0) onDone?.();
  };

  const playAgain = () => {
    setYear(1);
    setDebt(0);
    setPicked([]);
  };

  const status = result.balanced
    ? L(
        lang,
        "The year balances. No new gap.",
        "Das Jahr geht auf. Keine neue Lücke.",
        "Rok się bilansuje. Nie ma nowej luki.",
      )
    : L(
        lang,
        `Spending is ${result.gap} above the pot. The town borrows ${result.gap}.`,
        `Die Ausgaben liegen ${result.gap} über dem Topf. Die Stadt leiht ${result.gap}.`,
        `Wydatki są o ${result.gap} wyższe niż garnek. Miasteczko pożycza ${result.gap}.`,
      );

  const title = finished
    ? L(
        lang,
        `After ${YEARS} years the town owes ${debt}.`,
        `Nach ${YEARS} Jahren schuldet die Stadt ${debt}.`,
        `Po ${YEARS} latach miasteczko jest winne ${debt}.`,
      )
    : quiz
      ? L(lang, "This year", "Dieses Jahr", "Ten rok")
      : L(lang, `Year ${year} of ${YEARS}`, `Jahr ${year} von ${YEARS}`, `Rok ${year} z ${YEARS}`);

  const summary = L(
    lang,
    `Pot: ${result.available} coins. Spending: ${spend}. Debt: ${debt}.`,
    `Topf: ${result.available} Münzen. Ausgaben: ${spend}. Schulden: ${debt}.`,
    `Garnek: ${result.available} monet. Wydatki: ${spend}. Dług: ${debt}.`,
  );

  return (
    <div className="deficit">
      <Stage
        label={L(lang, "Town budget years", "Haushaltsjahre der Stadt", "Lata budżetu miasta")}
      >
        <div className="deficit-board">
          <p className="deficit-year">{title}</p>
          <DiagramCanvas label={summary}>
            <Board lang={lang} debt={debt} year={result} spend={spend} />
          </DiagramCanvas>
        </div>
      </Stage>
      {!finished && (
        <div
          className="deficit-items"
          role="group"
          aria-label={L(lang, "What to build", "Was bauen", "Co zbudować")}
        >
          {ITEMS.map((item) => {
            const [en, de, pl] = NAMES[item.id];
            const name = L(lang, en, de, pl);
            const Icon = ICONS[item.id];
            return (
              <ToyButton
                key={item.id}
                pressed={picked.includes(item.id)}
                onClick={() => toggle(item.id)}
              >
                <span className="deficit-item" aria-label={`${name} (${item.cost})`}>
                  <Icon size={30} />
                  <span aria-hidden="true">{name}</span>
                  <span className="deficit-cost" aria-hidden="true">
                    {item.cost}
                  </span>
                </span>
              </ToyButton>
            );
          })}
        </div>
      )}
      <div className="deficit-foot">
        {!finished && (
          <div className="deficit-status-row">
            <img
              className="deficit-face"
              src={illustrationUrl("Moss", result.balanced ? "happy" : "sad", true)}
              alt=""
            />
            <p className="deficit-status" role="status">
              {status}
              {result.interest > 0 && (
                <span className="deficit-note">
                  {L(
                    lang,
                    `Interest takes ${result.interest} from the pot.`,
                    `Zinsen nehmen ${result.interest} aus dem Topf.`,
                    `Odsetki zabierają ${result.interest} z garnka.`,
                  )}
                </span>
              )}
            </p>
          </div>
        )}
        <div className="deficit-actions">
          {quiz ? (
            <CheckButton
              lang={lang}
              onClick={() =>
                onAnswer?.(picked.includes("school") && picked.includes("road") && result.balanced)
              }
            />
          ) : finished ? (
            <ToyButton onClick={playAgain} hint>
              {L(lang, "Play again", "Nochmal spielen", "Zagraj jeszcze raz")}
            </ToyButton>
          ) : (
            <ToyButton onClick={closeYear} hint={picked.length > 0}>
              {L(lang, "Close the year", "Jahr abschließen", "Zamknij rok")}
            </ToyButton>
          )}
        </div>
      </div>
    </div>
  );
}
