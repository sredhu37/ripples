import { CastPerson, Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { Clock } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import { ArrowIcon, Boat, Calendar, GradCap } from "./work.icons";

/** Animated diagrams for the Work and pay lesson, one per story beat. `step` is how many taps so far. */

const INK = "var(--color-ink)";

const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

/** The boat fixer in this lesson's story. Her name changes with the language. */
export const fixerName = (lang: Lang) => alt("Anjali", "Lena", "Maja", lang);

const OBJECT_URLS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

/** Width and height of each kit object file (the viewBox). */
const OBJECT_BOX = {
  coin: [48, 48],
  bread: [80, 56],
  fish: [84, 44],
  shoe: [80, 52],
  "piggy-bank": [84, 64],
} as const;

export type ObjectName = keyof typeof OBJECT_BOX;

export function objectUrl(name: ObjectName): string {
  return OBJECT_URLS[`../kit/objects/${name}.svg`];
}

/** A kit object (coin, bread, fish, shoe, piggy bank) with its top left corner at (x, y), `w` wide. */
export function KitObject({
  name,
  x = 0,
  y = 0,
  w,
}: {
  name: ObjectName;
  x?: number;
  y?: number;
  w: number;
}) {
  const [bw, bh] = OBJECT_BOX[name];
  return (
    <image
      href={objectUrl(name)}
      x={x}
      y={y}
      width={w}
      height={(w * bh) / bw}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    />
  );
}

/** Coins stacked downwards from (x, y). Each coin pops in. */
function CoinStack({
  x,
  y,
  n,
  size = 38,
  gap = 36,
}: {
  x: number;
  y: number;
  n: number;
  size?: number;
  gap?: number;
}) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <Pop key={i}>
          <KitObject name="coin" x={x} y={y + i * gap} w={size} />
        </Pop>
      ))}
    </>
  );
}

/** A small cluster of coins: rows of 3 then the rest, starting at (x, y). */
function CoinCluster({ x, y, n, size = 32 }: { x: number; y: number; n: number; size?: number }) {
  const step = size + 2;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const row = Math.floor(i / 3);
        const inRow = Math.min(3, n - row * 3);
        const col = i % 3;
        const off = ((3 - inRow) * step) / 2;
        return (
          <Pop key={i}>
            <KitObject name="coin" x={x + off + col * step} y={y + row * step} w={size} />
          </Pop>
        );
      })}
    </>
  );
}

/** Beat 1: Finn, Bea and Sam each have a job. */
export function JobsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn catches fish, Bea bakes bread, Sam makes shoes. The work a person does is called a job.",
        "Finn fängt Fische, Bea backt Brot, Sam macht Schuhe. Die Arbeit eines Menschen heißt Beruf.",
        "Finn łowi ryby, Bea piecze chleb, Sam robi buty. Praca wykonywana przez człowieka nazywa się zawodem.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Finn" x={20} />
          <Pop>
            <KitObject name="fish" x={152} y={184} w={64} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Bea" x={230} />
          <Pop>
            <KitObject name="bread" x={362} y={182} w={58} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Villager who="Sam" x={440} />
          <Pop>
            <KitObject name="shoe" x={572} y={186} w={58} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <TermChip x={200} y={8} w={240}>
          {alt("job", "Beruf", "zawód", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Pip pays Bea coins for bread. Those coins are pay. */
export function PayDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Pip gives Bea 3 coins and gets bread. The coins Bea earns for her work are called pay.",
        "Pip gibt Bea 3 Münzen und bekommt Brot. Die Münzen, die Bea für ihre Arbeit bekommt, heißen Lohn.",
        "Pip daje Bei 3 monety i dostaje chleb. Monety, które Bea zarabia za swoją pracę, to płaca.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Bea" x={490} />
          <Pop x={440} y={0}>
            <rect x="0" y="214" width="190" height="16" rx="8" fill="var(--color-sun-shadow)" />
            {[0, 1, 2, 3].map((i) => (
              <KitObject key={i} name="bread" x={10 + i * 44} y={178} w={42} />
            ))}
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Pip" x={20} />
          <Pop>
            <KitObject name="coin" x={228} y={64} w={44} />
          </Pop>
          <Pop>
            <KitObject name="coin" x={290} y={64} w={44} />
          </Pop>
          <Pop>
            <KitObject name="coin" x={352} y={64} w={44} />
          </Pop>
          <Arrow from={[170, 128]} to={[420, 128]} color={INK} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={200} y={4} w={240}>
          {alt("pay", "Lohn", "płaca", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <>
          <Pop>
            <KitObject name="bread" x={282} y={160} w={72} />
          </Pop>
          <Arrow from={[430, 214]} to={[165, 214]} color={INK} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: Bea gets 3 coins per hour and works 4 hours: 12 coins. */
export function HoursDiagram({ lang, step }: DiagramProps) {
  const cx = (i: number) => 190 + i * 85;
  return (
    <DiagramCanvas
      label={alt(
        "Bea works 4 hours and gets 3 coins for each hour. That makes 12 coins.",
        "Bea arbeitet 4 Stunden und bekommt 3 Münzen pro Stunde. Das sind 12 Münzen.",
        "Bea pracuje 4 godziny i dostaje 3 monety za każdą godzinę. To razem 12 monet.",
        lang,
      )}
    >
      <Villager who="Bea" x={20} />
      {step >= 1 && (
        <>
          <Pop>
            <Clock x={cx(0)} y={14} size={60} />
          </Pop>
          <CoinStack x={cx(0) + 10} y={84} n={3} size={40} gap={42} />
        </>
      )}
      {step >= 2 &&
        [1, 2, 3].map((i) => (
          <Pop key={i}>
            <Clock x={cx(i)} y={14} size={60} />
          </Pop>
        ))}
      {step >= 3 &&
        [1, 2, 3].map((i) => <CoinStack key={i} x={cx(i) + 10} y={84} n={3} size={40} gap={42} />)}
      {step >= 4 && (
        <Pop x={535} y={100}>
          <rect width="95" height="64" rx="32" fill="var(--color-sun)" />
          <text
            className="chip-text"
            x="47.5"
            y="42"
            textAnchor="middle"
            style={{ fill: "var(--color-ink)" }}
          >
            = 12
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: Bea 3 coins an hour, Sam 5 coins an hour. Why? */
export function WhyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea gets 3 coins for each hour, Sam gets 5. Why does one job pay more than another?",
        "Bea bekommt 3 Münzen pro Stunde, Sam 5. Warum zahlt ein Beruf mehr als ein anderer?",
        "Bea dostaje 3 monety za godzinę, a Sam 5. Dlaczego jeden zawód płaci więcej niż inny?",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Bea" x={40} size={120} mood={step >= 3 ? "think" : "happy"} />
          <Pop>
            <Clock x={200} y={16} size={44} />
          </Pop>
          <CoinStack x={201} y={70} n={3} />
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Sam" x={380} size={120} />
          <Pop>
            <Clock x={560} y={16} size={44} />
          </Pop>
          <CoinStack x={561} y={70} n={5} />
        </>
      )}
      {step >= 3 && (
        <Bubble x={266} y={4} w={110} h={64} thought tail="bottom-left">
          <text
            x="55"
            y="48"
            textAnchor="middle"
            className="chip-text"
            style={{ fill: "var(--color-ink)", fontSize: 40 }}
          >
            ?
          </text>
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: reason one, learning time. */
export function LearnDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam practiced for three years to make good shoes. The longer a job takes to learn, the more it usually pays.",
        "Sam hat drei Jahre geübt, um gute Schuhe zu machen. Je länger man einen Beruf lernt, desto mehr zahlt er meistens.",
        "Sam ćwiczył trzy lata, żeby robić dobre buty. Im dłużej uczy się zawodu, tym więcej zwykle za niego płacą.",
        lang,
      )}
    >
      <Villager who="Sam" x={20} />
      {step >= 1 && (
        <Bubble x={30} y={4} w={112} h={66} thought tail="bottom-left">
          <GradCap x={27} y={4} size={58} />
        </Bubble>
      )}
      {step >= 2 && (
        <>
          {[1, 2, 3].map((n) => (
            <Pop key={n}>
              <Calendar n={n} x={150 + (n - 1) * 78} y={112} size={70} />
            </Pop>
          ))}
          <Pop>
            <KitObject name="shoe" x={392} y={124} w={70} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <ArrowIcon dir="up" x={478} y={118} size={48} />
          </Pop>
          <CoinCluster x={532} y={104} n={5} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 6: reason two, how many people can do the job. */
export function FewManyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "One boat fixer can earn a lot of coins. When many people fix boats, each one gets fewer coins.",
        "Eine Bootsreparierin kann viele Münzen verdienen. Wenn viele Leute Boote reparieren, bekommt jeder weniger Münzen.",
        "Jedna naprawiaczka łodzi może zarobić dużo monet. Gdy wielu ludzi naprawia łodzie, każdy dostaje mniej monet.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Maya" x={20} y={90} size={120} name={fixerName(lang)} />
          <Pop>
            <Boat x={166} y={140} size={110} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <Pop key={i}>
              <KitObject name="coin" x={30 + i * 38} y={22} w={34} />
            </Pop>
          ))}
          <Pop>
            <ArrowIcon dir="up" x={232} y={16} size={44} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <path
              d="M320 20 V260"
              stroke={INK}
              strokeWidth="3"
              strokeDasharray="8 8"
              opacity="0.4"
            />
          </Pop>
          {[0, 1, 2, 3, 4].map((i) => (
            <Pop key={i}>
              <CastPerson who="Maya" x={322 + i * 54} y={118} size={118} />
            </Pop>
          ))}
          <Pop>
            <KitObject name="coin" x={360} y={72} w={34} />
          </Pop>
          <Pop>
            <ArrowIcon dir="down" x={410} y={66} size={44} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: reason three, demand. */
export function DemandDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "When lots of boats need fixing, the demand is high and the boat fixer earns more coins.",
        "Wenn viele Boote repariert werden müssen, ist die Nachfrage hoch und die Bootsreparierin verdient mehr Münzen.",
        "Gdy wiele łodzi wymaga naprawy, popyt jest wysoki i naprawiaczka łodzi zarabia więcej monet.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Maya" x={20} y={90} size={120} name={fixerName(lang)} />
          <Pop>
            <Boat x={150} y={150} size={80} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <TermChip x={200} y={4} w={240}>
          {alt("demand", "Nachfrage", "popyt", lang)}
        </TermChip>
      )}
      {step >= 3 &&
        [1, 2, 3].map((i) => (
          <Pop key={i}>
            <Boat x={150 + i * 85} y={150} size={80} />
          </Pop>
        ))}
      {step >= 4 && (
        <>
          <Pop>
            <ArrowIcon dir="up" x={505} y={62} size={46} />
          </Pop>
          <CoinCluster x={494} y={122} n={5} />
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 8: the coins you earn are yours: spend them or keep some. */
export function KeepDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "The coins you earn are yours. You can spend them on bread or keep some in a piggy bank.",
        "Die Münzen, die du verdienst, gehören dir. Du kannst Brot davon kaufen oder etwas im Sparschwein aufheben.",
        "Monety, które zarabiasz, należą do ciebie. Możesz je wydać na chleb albo odłożyć do skarbonki.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Pip" x={20} />
          {[0, 1, 2, 3].map((i) => (
            <Pop key={i}>
              <KitObject name="coin" x={20 + i * 38} y={34} w={36} />
            </Pop>
          ))}
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[170, 130]} to={[330, 130]} color={INK} />
          <Pop>
            <KitObject name="bread" x={344} y={96} w={96} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[170, 214]} to={[450, 214]} color={INK} />
          <Pop>
            <KitObject name="piggy-bank" x={470} y={150} w={120} />
          </Pop>
          <Pop>
            <KitObject name="coin" x={508} y={112} w={40} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
