import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const INK = "var(--color-ink)";
const WOOD = "var(--color-sun-shadow)";
const DARK_WOOD = "var(--color-accent-shadow)";

/** Harbor pier, drawn in a 100 x 90 box. */
export function PierArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
      <rect x="0" y="52" width="100" height="36" rx="8" fill="var(--color-river)" />
      <rect x="10" y="40" width="9" height="40" rx="3" fill={DARK_WOOD} />
      <rect x="40" y="40" width="9" height="40" rx="3" fill={DARK_WOOD} />
      <rect x="70" y="40" width="9" height="40" rx="3" fill={DARK_WOOD} />
      <rect x="0" y="28" width="92" height="14" rx="4" fill={WOOD} />
      <line x1="23" y1="28" x2="23" y2="42" />
      <line x1="46" y1="28" x2="46" y2="42" />
      <line x1="69" y1="28" x2="69" y2="42" />
      <rect x="84" y="8" width="8" height="22" rx="3" fill={DARK_WOOD} />
      <circle cx="88" cy="8" r="6" fill="var(--color-sun)" />
    </g>
  );
}

/** Market pavilion, drawn in a 100 x 90 box. */
export function PavilionArt() {
  return (
    <g stroke={INK} strokeWidth="3" strokeLinejoin="round">
      <rect x="10" y="30" width="8" height="52" rx="3" fill={WOOD} />
      <rect x="82" y="30" width="8" height="52" rx="3" fill={WOOD} />
      <rect x="0" y="78" width="100" height="10" rx="4" fill="var(--color-meadow)" />
      <polygon points="0,34 50,4 100,34" fill="var(--color-accent)" />
      <polygon points="33,34 50,4 67,34" fill="var(--color-surface)" />
      <rect x="0" y="32" width="100" height="8" rx="4" fill="var(--color-accent)" />
      <rect x="32" y="56" width="36" height="22" rx="4" fill="var(--color-sun-tint)" />
    </g>
  );
}

function Logs({ x, y }: { x: number; y: number }) {
  const log = (lx: number, ly: number) => (
    <g key={`${lx}-${ly}`}>
      <rect x={lx} y={ly} width="64" height="20" rx="10" fill={WOOD} stroke={INK} strokeWidth="3" />
      <circle
        cx={lx + 54}
        cy={ly + 10}
        r="7"
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth="2.5"
      />
    </g>
  );
  return (
    <Pop x={x} y={y}>
      <g transform="scale(0.8)">
        {log(0, 40)}
        {log(40, 40)}
        {log(20, 18)}
      </g>
    </Pop>
  );
}

function Paper({
  x,
  y,
  folded = false,
  mark,
}: {
  x: number;
  y: number;
  folded?: boolean;
  mark?: "pier" | "pavilion";
}) {
  const h = folded ? 26 : 46;
  const color = mark === "pavilion" ? "var(--color-accent)" : "var(--color-teal)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="38" height={h} rx="5" fill="var(--color-surface)" stroke={INK} strokeWidth="3" />
      {!folded && (
        <>
          <line x1="8" y1="12" x2="24" y2="12" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="22" x2="24" y2="22" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {mark && (
            <path
              d="M10 35 l6 6 l12 -12"
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </>
      )}
      {folded && (
        <line x1="0" y1={h / 2} x2="38" y2={h / 2} stroke={INK} strokeWidth="2" opacity="0.4" />
      )}
    </g>
  );
}

function BallotBox({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="100" height="72" rx="12" fill="var(--color-teal)" stroke={INK} strokeWidth="4" />
      <rect x="22" y="12" width="56" height="9" rx="4.5" fill={INK} />
      <circle cx="50" cy="46" r="11" fill="var(--color-sun)" stroke={INK} strokeWidth="3" />
      <rect x="47" y="42" width="6" height="10" rx="2" fill={INK} />
    </Pop>
  );
}

function Booth({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect width="150" height="170" rx="14" fill={WOOD} stroke={INK} strokeWidth="4" />
      <rect
        x="12"
        y="22"
        width="126"
        height="146"
        fill="var(--color-accent-tint)"
        stroke={INK}
        strokeWidth="3"
      />
      <rect
        width="150"
        height="24"
        rx="10"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M30 24 V168 M60 24 V168 M90 24 V168 M120 24 V168"
        stroke={INK}
        strokeWidth="2"
        opacity="0.35"
      />
    </Pop>
  );
}

function Eye({ x, y, crossed = false }: { x: number; y: number; crossed?: boolean }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M0 28 C24 -6 76 -6 100 28 C76 62 24 62 0 28Z"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      <circle cx="50" cy="28" r="14" fill={INK} />
      {crossed ? (
        <line
          x1="14"
          y1="56"
          x2="86"
          y2="0"
          stroke="var(--color-accent)"
          strokeWidth="8"
          strokeLinecap="round"
        />
      ) : (
        <circle cx="55" cy="23" r="4" fill="var(--color-surface)" />
      )}
    </Pop>
  );
}

function Shield({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M30 0 L60 10 V32 C60 48 46 58 30 64 C14 58 0 48 0 32 V10Z"
        fill="var(--color-teal)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M16 32 l10 10 l18 -20"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

function Shout({ x, y }: { x: number; y: number }) {
  return (
    <Bubble x={x} y={y} w={70} h={46} tail="bottom-left">
      <text
        x={35}
        y={36}
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontSize={34}
        fontWeight={700}
        fill="var(--color-accent)"
      >
        !
      </text>
    </Bubble>
  );
}

function QuestionMark({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <circle r="24" fill="var(--color-sun)" stroke={INK} strokeWidth="4" />
      <text
        y="11"
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontSize={32}
        fontWeight={700}
        fill={INK}
      >
        ?
      </text>
    </Pop>
  );
}

function Backdrop({ fill }: { fill: string }) {
  return <rect x="30" y="28" width="580" height="212" rx="34" fill={fill} />;
}

export function TimberDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Timber for one building",
        "Holz für ein Gebäude",
        "Drewno na jeden budynek",
      )}
    >
      <Backdrop fill="var(--color-sun-tint)" />
      {step >= 1 && <Logs x={282} y={165} />}
      {step >= 2 && (
        <>
          <CastPerson who="Moss" x={40} y={95} size={130} />
          <Pop x={172} y={140}>
            <PierArt />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={372} y={140}>
            <PavilionArt />
          </Pop>
          <CastPerson who="Pip" x={480} y={95} size={130} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={205} y={40} w={230}>
          {text(lang, "Only one building", "Nur ein Gebäude", "Tylko jeden budynek")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function DebateDiagram({ lang, step }: DiagramProps) {
  const showShouting = step < 3;
  return (
    <DiagramCanvas
      label={text(lang, "A fair way to choose", "Ein fairer Weg", "Uczciwy sposób wyboru")}
    >
      <Backdrop fill="var(--color-teal-tint)" />
      {showShouting && step >= 1 && (
        <>
          <CastPerson who="Moss" mood="sad" x={50} y={112} size={110} />
          <CastPerson who="Pip" mood="sad" x={265} y={112} size={110} />
          <CastPerson who="Sam" mood="sad" x={480} y={112} size={110} />
          <Shout x={80} y={50} />
          <Shout x={295} y={50} />
          <Shout x={510} y={50} />
        </>
      )}
      {showShouting && step >= 2 && (
        <>
          <QuestionMark x={212} y={175} />
          <QuestionMark x={428} y={175} />
        </>
      )}
      {step >= 3 && <BallotBox x={270} y={98} />}
      {step >= 3 && (
        <TermChip x={215} y={178} w={210}>
          {text(lang, "election", "Wahl", "wybory")}
        </TermChip>
      )}
      {step >= 4 && [0, 1, 2, 3, 4].map((i) => <Paper key={i} x={160 + i * 64} y={42} />)}
    </DiagramCanvas>
  );
}

export function BoothDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A private voting booth", "Eine private Wahlkabine", "Prywatna kabina")}
    >
      <Backdrop fill="var(--color-meadow)" />
      {step >= 1 && <Booth x={205} y={56} />}
      {step >= 2 && (
        <>
          <CastPerson who="Finn" x={20} y={92} size={150} />
          <Pop x={146} y={118}>
            <Paper x={0} y={0} mark="pier" />
          </Pop>
          <TermChip x={30} y={36} w={150}>
            {text(lang, "ballot", "Stimmzettel", "karta")}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <>
          <Eye x={433} y={46} crossed />
          <TermChip x={360} y={120} w={246}>
            {text(lang, "secret ballot", "geheime Wahl", "tajne głosowanie")}
          </TermChip>
        </>
      )}
      {step >= 4 && <Shield x={453} y={170} />}
    </DiagramCanvas>
  );
}

export function BoxDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Ballots go in the box",
        "Stimmzettel in die Urne",
        "Karty trafiają do urny",
      )}
    >
      <Backdrop fill="var(--color-sun-tint)" />
      {step >= 1 && (
        <>
          <BallotBox x={270} y={130} />
          <CastPerson who="Finn" x={50} y={92} size={150} />
          <Pop x={168} y={150}>
            <Paper x={0} y={0} folded />
          </Pop>
          <Arrow from={[216, 163]} to={[262, 163]} />
        </>
      )}
      {step >= 2 && (
        <>
          <CastPerson who="Bea" x={360} y={40} size={84} />
          <CastPerson who="Sam" x={412} y={40} size={84} />
          <CastPerson who="Luca" x={464} y={40} size={84} />
          <CastPerson who="Maya" x={516} y={40} size={84} />
        </>
      )}
      {step >= 3 &&
        [0, 1, 2, 3, 4].map((i) => (
          <Pop key={i} x={395 + i * 42} y={176}>
            <Paper x={0} y={0} folded />
          </Pop>
        ))}
    </DiagramCanvas>
  );
}

function Column({
  x,
  votes,
  kind,
  winner,
}: {
  x: number;
  votes: number;
  kind: "pier" | "pavilion";
  winner: boolean;
}) {
  return (
    <g>
      <g transform={`translate(${x - 24} 44) scale(0.48)`}>
        {kind === "pier" ? <PierArt /> : <PavilionArt />}
      </g>
      {Array.from({ length: votes }, (_, i) => (
        <rect
          key={i}
          x={x - 14}
          y={146 - i * 26}
          width="28"
          height="22"
          rx="5"
          fill={kind === "pier" ? "var(--color-teal)" : "var(--color-accent)"}
          stroke={INK}
          strokeWidth="2.5"
        />
      ))}
      {winner && (
        <path
          d="M0 -12 L4 -3 L14 -2 L7 5 L9 15 L0 10 L-9 15 L-7 5 L-14 -2 L-4 -3Z"
          transform={`translate(${x + 40} 104)`}
          fill="var(--color-sun)"
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
    </g>
  );
}

export function CountDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Counting the votes", "Stimmen zählen", "Liczenie głosów")}>
      <Backdrop fill="var(--color-teal-tint)" />
      {step >= 1 && (
        <>
          <BallotBox x={50} y={140} />
          <CastPerson who="Finn" x={165} y={128} size={100} />
          <CastPerson who="Bea" x={235} y={128} size={100} />
          <CastPerson who="Sam" x={305} y={128} size={100} />
        </>
      )}
      {step >= 2 && (
        <Pop x={400} y={36}>
          <rect
            width="200"
            height="140"
            rx="16"
            fill="var(--color-surface)"
            stroke={INK}
            strokeWidth="4"
          />
          <line x1="100" y1="12" x2="100" y2="128" stroke={INK} strokeWidth="2" opacity="0.3" />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Column x={450} votes={3} kind="pier" winner={step >= 4} />
          <Column x={550} votes={2} kind="pavilion" winner={false} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={415} y={184} w={170}>
          {text(lang, "majority", "Mehrheit", "większość")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function PeaceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "Everyone accepts it", "Alle nehmen es an", "Wszyscy to przyjmują")}
    >
      <Backdrop fill="var(--color-meadow)" />
      {step >= 1 && (
        <CastPerson who="Pip" mood={step >= 3 ? "happy" : "sad"} x={50} y={96} size={140} />
      )}
      {step >= 2 && (
        <>
          <Pop x={240} y={44}>
            <rect
              width="150"
              height="80"
              rx="12"
              fill="var(--color-surface)"
              stroke={INK}
              strokeWidth="4"
            />
            {[0, 1, 2].map((i) => (
              <rect
                key={`a${i}`}
                x={30}
                y={52 - i * 20}
                width="24"
                height="16"
                rx="4"
                fill="var(--color-teal)"
              />
            ))}
            {[0, 1].map((i) => (
              <rect
                key={`b${i}`}
                x={96}
                y={52 - i * 20}
                width="24"
                height="16"
                rx="4"
                fill="var(--color-accent)"
              />
            ))}
          </Pop>
          <Eye x={438} y={46} />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={268} y={152}>
            <PierArt />
          </Pop>
          <CastPerson who="Moss" x={440} y={104} size={130} />
        </>
      )}
    </DiagramCanvas>
  );
}

export function PrinciplesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Fair elections", "Faire Wahlen", "Uczciwe wybory")}>
      <Backdrop fill="var(--color-accent-tint)" />
      {step >= 1 && <CastPerson who="Moss" x={50} y={80} size={150} />}
      {step >= 2 && (
        <Pop x={250} y={96}>
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="9"
            strokeDasharray="230 60"
            strokeLinecap="round"
          />
          <polygon points="84,10 104,32 74,36" fill="var(--color-teal)" />
          <g transform="translate(31 27)">
            <Paper x={0} y={0} mark="pier" />
          </g>
        </Pop>
      )}
      {step >= 3 && (
        <>
          <TermChip x={400} y={42} w={200}>
            {text(lang, "Equal votes", "Gleiche Stimmen", "Równe głosy")}
          </TermChip>
          <TermChip x={400} y={102} w={200}>
            {text(lang, "Secret ballots", "Geheime Wahl", "Tajne głosowanie")}
          </TermChip>
          <TermChip x={400} y={162} w={200}>
            {text(lang, "No pressure", "Kein Druck", "Bez nacisku")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}
