import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import { Obj } from "./money.kit";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

export type WishKind = "clock" | "lamp" | "grain" | "park";

/** Flat wish pictures drawn for this lesson only. Each fits a 60 x 70 box. */
export function WishIcon({ kind, x = 0, y = 0 }: { kind: WishKind; x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {kind === "clock" && (
        <>
          <rect x="16" y="22" width="28" height="46" fill="var(--color-sun-tint)" {...stroke} />
          <path d="M12 22 L30 4 L48 22 Z" fill="var(--color-accent)" {...stroke} />
          <circle cx="30" cy="38" r="9" fill="var(--canvas)" {...stroke} />
          <path d="M30 32 L30 38 L35 40" fill="none" {...stroke} strokeLinecap="round" />
        </>
      )}
      {kind === "lamp" && (
        <>
          <path d="M20 66 L24 22 L36 22 L40 66 Z" fill="var(--canvas)" {...stroke} />
          <path d="M22 44 L38 44 L39 54 L21 54 Z" fill="var(--color-accent)" />
          <rect x="21" y="10" width="18" height="12" fill="var(--color-sun)" {...stroke} />
          <path d="M18 10 L30 2 L42 10 Z" fill="var(--color-accent)" {...stroke} />
        </>
      )}
      {kind === "grain" && (
        <>
          <path
            d="M14 24 L46 24 Q56 44 54 60 Q53 68 44 68 L16 68 Q7 68 6 60 Q4 44 14 24 Z"
            fill="var(--color-sun-tint)"
            {...stroke}
          />
          <path d="M14 24 Q30 8 46 24 Z" fill="var(--color-sun)" {...stroke} />
          <path d="M30 60 L30 40" fill="none" {...stroke} strokeLinecap="round" />
          <ellipse
            cx="25"
            cy="44"
            rx="4"
            ry="7"
            fill="var(--color-sun)"
            {...stroke}
            strokeWidth={2}
            transform="rotate(-25 25 44)"
          />
          <ellipse
            cx="35"
            cy="44"
            rx="4"
            ry="7"
            fill="var(--color-sun)"
            {...stroke}
            strokeWidth={2}
            transform="rotate(25 35 44)"
          />
        </>
      )}
      {kind === "park" && (
        <>
          <rect x="26" y="40" width="8" height="26" fill="var(--color-accent-shadow)" {...stroke} />
          <circle cx="30" cy="28" r="22" fill="var(--color-meadow)" {...stroke} />
          <circle cx="23" cy="24" r="5" fill="var(--color-teal)" opacity="0.5" />
          <circle cx="37" cy="32" r="5" fill="var(--color-teal)" opacity="0.5" />
        </>
      )}
    </g>
  );
}

/** The town chest, about 110 wide and 82 high. */
export function Chest({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="4"
        y="20"
        width="102"
        height="62"
        rx="8"
        fill="var(--color-accent-shadow)"
        {...stroke}
      />
      <path d="M4 36 Q4 4 55 4 Q106 4 106 36 Z" fill="var(--color-accent)" {...stroke} />
      <rect x="45" y="30" width="20" height="22" rx="4" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A scroll with rule lines, about 200 x 120. */
function Scroll({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="10"
        y="10"
        width="180"
        height="100"
        rx="10"
        fill="var(--color-sun-tint)"
        {...stroke}
      />
      <rect x="0" y="2" width="200" height="16" rx="8" fill="var(--color-sun)" {...stroke} />
      <rect x="0" y="102" width="200" height="16" rx="8" fill="var(--color-sun)" {...stroke} />
      {[34, 54, 74].map((ly) => (
        <rect key={ly} x="34" y={ly} width="132" height="8" rx="4" fill="var(--color-ink-subtle)" />
      ))}
    </g>
  );
}

function Medal({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path d="M6 0 L16 14 L26 0" fill="none" stroke="var(--color-accent)" strokeWidth="5" />
      <circle cx="16" cy="22" r="11" fill="var(--color-sun)" {...stroke} />
    </Pop>
  );
}

function TalkBubble({ x, y, kind }: { x: number; y: number; kind: WishKind }) {
  return (
    <Pop x={x} y={y}>
      <rect width="104" height="84" rx="22" fill="var(--canvas)" {...stroke} />
      <WishIcon kind={kind} x={22} y={8} />
    </Pop>
  );
}

function CoinRow({ x, y, count, w = 30 }: { x: number; y: number; count: number; w?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Obj key={i} name="coin" x={x + i * (w + 4)} y={y} w={w} />
      ))}
    </>
  );
}

export function ChestDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Moss, Finn, Bea and Pip stand around the town chest of coins.",
        "Moss, Finn, Bea und Pip stehen um die Truhe mit Münzen.",
        "Moss, Finn, Bea i Pip stoją wokół skrzyni z monetami.",
      )}
    >
      {step >= 1 && (
        <Pop x={265} y={96}>
          <Chest />
          <CoinRow x={0} y={-30} count={3} w={34} />
        </Pop>
      )}
      {step >= 2 && <Villager who="Moss" x={20} y={78} size={110} />}
      {step >= 2 && <Villager who="Finn" x={135} y={78} size={110} />}
      {step >= 2 && <Villager who="Bea" x={395} y={78} size={110} />}
      {step >= 2 && <Villager who="Pip" x={510} y={78} size={110} />}
      {step >= 3 && (
        <Pop x={292} y={2}>
          <circle cx="28" cy="28" r="26" fill="var(--color-sun)" {...stroke} />
          <text
            x="28"
            y="40"
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontSize="34"
            fontWeight="700"
            fill="var(--color-ink)"
          >
            ?
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <TermChip x={215} y={215} w={210}>
          {txt(lang, "democracy", "Demokratie", "demokracja")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function WishesDiagram({ lang, step }: DiagramProps) {
  const people = ["Moss", "Finn", "Bea", "Pip"] as const;
  const kinds: WishKind[] = ["clock", "lamp", "grain", "park"];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Moss wants a clock tower, Finn a lighthouse lamp, Bea a grain store, Pip a park.",
        "Moss möchte einen Uhrturm, Finn eine Leuchtturmlampe, Bea einen Kornspeicher, Pip einen Park.",
        "Moss chce wieży zegarowej, Finn lampy latarni, Bea spichlerza, Pip parku.",
      )}
    >
      {people.map((who, i) => {
        const shown = i === 0 ? step >= 1 : step >= i + 2;
        return shown ? (
          <g key={who}>
            <Pop x={20 + i * 155} y={4}>
              <rect width="120" height="86" rx="22" fill="var(--canvas)" {...stroke} />
              <WishIcon kind={kinds[i]} x={30} y={8} />
            </Pop>
            <Villager who={who} x={30 + i * 155} y={90} size={95} />
          </g>
        ) : null;
      })}
      {step >= 2 && (
        <Pop x={0} y={0}>
          <rect
            x="105"
            y="238"
            width="430"
            height="38"
            rx="19"
            fill="var(--color-sun-tint)"
            {...stroke}
          />
          <CoinRow x={126} y={243} count={10} w={28} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

function TownHall({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect x="10" y="30" width="110" height="60" fill="var(--color-sun-tint)" {...stroke} />
      <path d="M2 32 L65 2 L128 32 Z" fill="var(--color-accent)" {...stroke} />
      <rect x="50" y="52" width="30" height="38" fill="var(--color-teal)" {...stroke} />
      <circle cx="65" cy="22" r="6" fill="var(--canvas)" {...stroke} />
    </Pop>
  );
}

export function VoicesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Finn, Bea and Pip tell Moss what the town needs.",
        "Finn, Bea und Pip sagen Moss, was das Dorf braucht.",
        "Finn, Bea i Pip mówią Mossowi, czego potrzebuje miasteczko.",
      )}
    >
      {step >= 1 && <TownHall x={15} y={10} />}
      {step >= 1 && (
        <CastPerson who="Moss" x={22} y={110} size={125} mood={step >= 4 ? "think" : "happy"} />
      )}
      {step >= 2 && <CastPerson who="Finn" x={235} y={125} size={105} />}
      {step >= 2 && <CastPerson who="Bea" x={360} y={125} size={105} />}
      {step >= 2 && <CastPerson who="Pip" x={485} y={125} size={105} />}
      {step >= 2 && <TalkBubble x={232} y={22} kind="lamp" />}
      {step >= 2 && <TalkBubble x={357} y={22} kind="grain" />}
      {step >= 2 && <TalkBubble x={482} y={22} kind="park" />}
      {step >= 3 && (
        <TermChip x={225} y={218} w={200}>
          {txt(lang, "free speech", "Meinungsfreiheit", "wolność słowa")}
        </TermChip>
      )}
      {step >= 4 && <Arrow from={[225, 190]} to={[165, 190]} color="var(--color-teal)" />}
    </DiagramCanvas>
  );
}

export function CompromiseDiagram({ lang, step }: DiagramProps) {
  const people = ["Finn", "Bea", "Pip"] as const;
  const kinds: WishKind[] = ["lamp", "grain", "park"];
  const shares = [4, 3, 3];
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The ten coins are shared: four for the lamp, three for the grain store, three for the park.",
        "Die zehn Münzen werden geteilt: vier für die Lampe, drei für den Kornspeicher, drei für den Park.",
        "Dziesięć monet jest podzielone: cztery na lampę, trzy na spichlerz, trzy na park.",
      )}
    >
      {step >= 1 && (
        <Pop x={20} y={30}>
          <g opacity="0.45">
            <WishIcon kind="clock" x={30} y={0} />
          </g>
          <line
            x1="22"
            y1="2"
            x2="98"
            y2="74"
            stroke="var(--color-accent)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </Pop>
      )}
      {step >= 1 && (
        <CastPerson who="Moss" x={20} y={110} size={115} mood={step >= 3 ? "happy" : "think"} />
      )}
      {people.map((who, i) =>
        step >= 2 ? (
          <g key={who}>
            <Pop x={205 + i * 150} y={8}>
              <CastPerson who={who} size={90} />
              <WishIcon kind={kinds[i]} x={78} y={6} />
            </Pop>
            {step >= 3 && <CoinRow x={205 + i * 150} y={130} count={shares[i]} w={28} />}
          </g>
        ) : null,
      )}
      {step >= 4 && (
        <TermChip x={225} y={212} w={240}>
          {txt(lang, "compromise", "Kompromiss", "kompromis")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CharterDiagram({ lang, step }: DiagramProps) {
  const people = ["Moss", "Finn", "Bea", "Pip"] as const;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "The Town Charter is a scroll of rules for everyone.",
        "Die Dorfsatzung ist eine Schriftrolle mit Regeln für alle.",
        "Statut Miasteczka to zwój z zasadami dla wszystkich.",
      )}
    >
      {step >= 1 && (
        <Pop x={220} y={4}>
          <Scroll x={0} y={0} />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={440} y={40} w={190}>
          {txt(lang, "Town Charter", "Dorfsatzung", "Statut Miasteczka")}
        </TermChip>
      )}
      {step >= 3 && (
        <Pop x={0} y={0}>
          <rect x="95" y="138" width="450" height="10" rx="5" fill="var(--color-teal)" />
          {people.map((who, i) => (
            <CastPerson key={who} who={who} x={105 + i * 112} y={148} size={100} />
          ))}
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={50} y={20}>
          <rect width="120" height="84" rx="22" fill="var(--canvas)" {...stroke} />
          <circle cx="38" cy="42" r="6" fill="var(--color-teal)" />
          <circle cx="60" cy="42" r="6" fill="var(--color-teal)" />
          <circle cx="82" cy="42" r="6" fill="var(--color-teal)" />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

function BallotBox({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect x="0" y="20" width="84" height="64" rx="8" fill="var(--color-teal)" {...stroke} />
      <rect x="18" y="30" width="48" height="8" rx="4" fill="var(--color-ink)" />
      <rect x="28" y="0" width="28" height="34" rx="3" fill="var(--canvas)" {...stroke} />
    </Pop>
  );
}

function Calendar({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="70" height="64" rx="10" fill="var(--canvas)" {...stroke} />
      <rect width="70" height="20" rx="10" fill="var(--color-accent)" {...stroke} />
      <circle cx="35" cy="44" r="10" fill="var(--color-sun)" {...stroke} />
    </Pop>
  );
}

export function PeacefulChangeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "At the next election the villagers vote, and Sam becomes the new mayor.",
        "Bei der nächsten Wahl stimmen die Dorfbewohner ab, und Sam wird neuer Bürgermeister.",
        "W następnych wyborach mieszkańcy głosują, a Sam zostaje nowym burmistrzem.",
      )}
    >
      <Villager who="Moss" x={15} y={84} size={110} />
      {step < 4 && <Medal x={105} y={110} />}
      {step >= 1 && <CastPerson who="Finn" x={170} y={125} size={85} mood="think" />}
      {step >= 1 && <CastPerson who="Bea" x={245} y={125} size={85} mood="think" />}
      {step >= 1 && <CastPerson who="Pip" x={320} y={125} size={85} mood="think" />}
      {step >= 2 && <Calendar x={225} y={18} />}
      {step >= 3 && <Arrow from={[400, 170]} to={[435, 170]} color="var(--color-teal)" />}
      {step >= 3 && <BallotBox x={445} y={110} />}
      {step >= 4 && <Villager who="Sam" x={530} y={84} size={110} />}
      {step >= 4 && <Medal x={597} y={110} />}
      {step >= 5 && (
        <TermChip x={175} y={218} w={290}>
          {txt(lang, "Peaceful change", "Friedlicher Wechsel", "Pokojowa zmiana")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
