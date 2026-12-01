import { Counter, Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { Clock, Magnifier, NoSign, Swap, Tag } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";
import "./money.css";

/** Animated diagrams for the Money lesson, one per story beat. `step` is how many taps so far. */

const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

const INK = "var(--color-ink)";

/** A loaf row on a shopkeeper's counter (the counter plank is 190 wide, at y 214). */
function Loaves() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <Obj key={i} name="bread" x={8 + i * 46} y={180} w={44} />
      ))}
    </>
  );
}

/** Beat 1: meet Finn, his fish, Bea and her bread. */
export function MeetDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn has three fish and wants bread. Bea the baker has bread.",
        "Finn hat drei Fische und will Brot. Bäckerin Bea hat Brot.",
        "Finn ma trzy ryby i chce chleba. Piekarka Bea ma chleb.",
        lang,
      )}
    >
      {step >= 1 && <Villager who="Finn" x={20} />}
      {step >= 2 && (
        <Pop>
          <path
            d="M120 176 L205 44"
            stroke="var(--color-accent-shadow)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d="M205 44 L222 186" stroke={INK} strokeWidth="2.5" fill="none" />
          <Obj name="fish" x={190} y={186} w={68} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Obj name="fish" x={266} y={186} w={68} />
          </Pop>
          <Pop>
            <Obj name="fish" x={342} y={186} w={68} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <Bubble x={44} y={8} w={112} h={66} thought tail="bottom-left">
          <Obj name="bread" x={20} y={8} w={72} />
        </Bubble>
      )}
      {step >= 5 && (
        <>
          <Villager who="Bea" x={490} />
          <Counter x={440} goods={<Loaves />} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Finn wants to swap fish for bread. This is barter. Bea says no. */
export function BarterDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn offers a fish for bread. This is called barter. Bea wants shoes.",
        "Finn bietet einen Fisch für Brot an. Das heißt Tauschhandel. Bea will Schuhe.",
        "Finn proponuje rybę za chleb. To jest handel wymienny. Bea chce buty.",
        lang,
      )}
    >
      <Villager who="Finn" x={20} mood={step >= 3 ? "sad" : "happy"} />
      <Villager who="Bea" x={490} />
      {step >= 1 && (
        <>
          <Pop>
            <Obj name="fish" x={248} y={64} w={72} />
          </Pop>
          <Arrow from={[170, 112]} to={[420, 112]} color={INK} />
          <Pop>
            <Obj name="bread" x={248} y={148} w={72} />
          </Pop>
          <Arrow from={[420, 196]} to={[170, 196]} color={INK} />
        </>
      )}
      {step >= 2 && (
        <TermChip x={200} y={218} w={240}>
          {alt("barter", "Tauschhandel", "handel wymienny", lang)}
        </TermChip>
      )}
      {step >= 3 && (
        <Bubble x={380} y={8} w={200} h={72} tail="bottom-right">
          <Obj name="fish" x={16} y={26} w={72} />
          <NoSign x={22} y={8} size={56} />
          <Obj name="shoe" x={112} y={12} w={70} />
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: nobody wants fish, so Finn has to search. */
export function SearchDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam has shoes but wants apples, not fish. Finn could search all day.",
        "Sam hat Schuhe, will aber Äpfel und keinen Fisch. Finn könnte den ganzen Tag suchen.",
        "Sam ma buty, ale chce jabłek, a nie ryb. Finn mógłby szukać cały dzień.",
        lang,
      )}
    >
      <Villager who="Finn" x={20} mood={step >= 3 ? "sad" : "think"} />
      <Pop>
        <Obj name="fish" x={158} y={186} w={72} />
      </Pop>
      {step === 1 && (
        <Bubble x={44} y={8} w={150} h={66} thought tail="bottom-left">
          <Obj name="shoe" x={14} y={12} w={60} />
          <Magnifier x={82} y={4} size={58} />
        </Bubble>
      )}
      {step >= 2 && (
        <>
          <Villager who="Sam" x={490} />
          <Counter
            x={440}
            goods={[0, 1, 2].map((i) => (
              <Obj key={i} name="shoe" x={10 + i * 58} y={174} w={54} />
            ))}
          />
        </>
      )}
      {step >= 3 && (
        <Bubble x={380} y={8} w={200} h={72} tail="bottom-right">
          <Obj name="fish" x={16} y={26} w={72} />
          <NoSign x={22} y={8} size={56} />
          <Obj name="apple" x={122} y={18} w={42} />
        </Bubble>
      )}
      {step >= 4 && (
        <Pop>
          <Clock x={262} y={96} size={96} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: people invented money. */
export function MoneyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Money is something everybody accepts. In Ripple Town it is coins.",
        "Geld nimmt jeder an. In Ripple Town sind es Münzen.",
        "Pieniądze to coś, co każdy przyjmuje. W Ripple Town są to monety.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <TermChip x={200} y={4} w={240}>
            {alt("money", "Geld", "pieniądze", lang)}
          </TermChip>
          {[0, 1, 2].map((i) => (
            <Pop key={i}>
              <Obj name="coin" x={196 + i * 82} y={64} w={76} />
            </Pop>
          ))}
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Finn" x={20} y={140} size={100} />
          <Villager who="Sam" x={270} y={140} size={100} />
          <Villager who="Bea" x={520} y={140} size={100} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: sell the fish for coins, buy the bread with the coins. */
export function SwapWithCoinsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn sells a fish to Sam for 2 coins, then buys bread from Bea.",
        "Finn verkauft Sam einen Fisch für 2 Münzen und kauft dann bei Bea Brot.",
        "Finn sprzedaje rybę Samowi za 2 monety, a potem kupuje chleb od Bei.",
        lang,
      )}
    >
      <Villager who="Finn" x={20} />
      {step === 1 && (
        <>
          <Villager who="Sam" x={490} />
          <Pop>
            <Obj name="fish" x={286} y={44} w={68} />
          </Pop>
          <Arrow from={[165, 104]} to={[470, 104]} color={INK} />
          <Pop>
            <Obj name="coin" x={262} y={132} w={46} />
          </Pop>
          <Pop>
            <Obj name="coin" x={320} y={132} w={46} />
          </Pop>
          <Arrow from={[470, 200]} to={[165, 200]} color={INK} />
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Bea" x={490} />
          <Counter x={440} goods={<Loaves />} />
        </>
      )}
      {step === 2 && (
        <>
          <Pop>
            <Obj name="coin" x={46} y={34} w={42} />
          </Pop>
          <Pop>
            <Obj name="coin" x={92} y={34} w={42} />
          </Pop>
          <Arrow from={[170, 150]} to={[420, 150]} color={INK} />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Obj name="coin" x={262} y={30} w={46} />
          </Pop>
          <Pop>
            <Obj name="coin" x={320} y={30} w={46} />
          </Pop>
          <Arrow from={[165, 104]} to={[430, 104]} color={INK} />
          <Pop>
            <Obj name="bread" x={284} y={140} w={70} />
          </Pop>
          <Pop>
            <Obj name="bread" x={150} y={186} w={64} />
          </Pop>
          <Arrow from={[430, 200]} to={[165, 200]} color={INK} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: three jobs of money. */
export function JobsDiagram({ lang, step }: DiagramProps) {
  const badge = (x: number, n: number) => (
    <Pop x={x} y={14}>
      <circle cx="0" cy="22" r="22" fill="var(--color-teal)" />
      <text x="0" y="31" textAnchor="middle" className="chip-text">
        {n}
      </text>
    </Pop>
  );
  return (
    <DiagramCanvas
      label={alt(
        "Money does three jobs: helps us swap, shows the price, lets us save.",
        "Geld hat drei Aufgaben: Tauschen helfen, den Preis zeigen, Sparen möglich machen.",
        "Pieniądze pełnią trzy zadania: pomagają wymieniać, pokazują cenę, pozwalają oszczędzać.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          {badge(107, 1)}
          <Pop>
            <Obj name="fish" x={75} y={68} w={64} />
          </Pop>
          <Pop>
            <Swap x={90} y={102} size={34} rotate />
          </Pop>
          <Pop>
            <Obj name="coin" x={83} y={142} w={48} />
          </Pop>
          <Pop>
            <Swap x={90} y={190} size={34} rotate />
          </Pop>
          <Pop>
            <Obj name="bread" x={77} y={230} w={60} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          {badge(320, 2)}
          <Pop x={265} y={80}>
            <Tag size={110}>
              <Obj name="bread" x={34} y={32} w={50} />
            </Tag>
          </Pop>
          <Pop>
            <Obj name="coin" x={276} y={204} w={44} />
          </Pop>
          <Pop>
            <Obj name="coin" x={326} y={204} w={44} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          {badge(533, 3)}
          <Pop>
            <Obj name="piggy-bank" x={473} y={126} w={120} />
          </Pop>
          <Pop>
            <Obj name="coin" x={508} y={70} w={44} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
