import type { ReactNode } from "react";
import { CastPerson, Villager } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";
import {
  Clock,
  Door,
  FALL,
  IceCream,
  Jar,
  Milk,
  PriceTagShape,
  Sugar,
  Trend,
} from "./inflation.icons";
import { Coin, KitObj } from "./inflation.kit";
import "./inflation.css";

/** Animated diagrams for the Inflation lesson, one per story beat. `step` is how many taps so far. */

const alt = (en: string, de: string, pl: string, lang: Lang) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

const INK = "var(--color-ink)";

/** The ice cream seller: Mira next to the kit ice cream cart, popping in as one group. */
function Seller({
  x = 440,
  y = 90,
  mood = "happy",
}: {
  x?: number;
  y?: number;
  mood?: "happy" | "sad" | "think";
}) {
  return (
    <Pop x={x} y={y}>
      <CastPerson who="Mira" y={20} size={100} mood={mood} />
      <KitObj name="ice-cream-cart" x={84} y={0} w={116} h={116} />
    </Pop>
  );
}

/** A price tag holding 1 or 2 coins, or an arrow (a price that rises or falls). */
function PriceTag({
  x,
  y,
  size = 100,
  coins,
  trend,
}: {
  x: number;
  y: number;
  size?: number;
  coins?: 1 | 2;
  trend?: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <PriceTagShape size={size}>
        {coins === 1 && <Coin x={46} y={30} size={38} />}
        {coins === 2 && (
          <>
            <Coin x={32} y={34} size={29} />
            <Coin x={60} y={34} size={29} />
          </>
        )}
        {trend}
      </PriceTagShape>
    </Pop>
  );
}

const upInTag = <Trend x={44} y={30} size={40} />;
const smallUp = <Trend x={42} y={26} size={48} />;
const smallDown = <Trend down x={42} y={26} size={48} />;

/** Beat 1: Finn buys a scoop for 1 coin last summer. */
export function LastSummerDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn loves ice cream. Last summer one scoop cost 1 coin.",
        "Finn liebt Eis. Letzten Sommer kostete eine Kugel 1 Münze.",
        "Finn uwielbia lody. Zeszłego lata jedna gałka kosztowała 1 monetę.",
        lang,
      )}
    >
      {step >= 1 && <Villager who="Finn" x={20} />}
      {step === 1 && (
        <Bubble x={150} y={30} w={110} h={66} thought tail="bottom-left">
          <IceCream x={26} y={4} size={58} />
        </Bubble>
      )}
      {step >= 2 && <Seller />}
      {step >= 3 && <PriceTag x={270} y={0} size={110} coins={1} />}
      {step >= 4 && (
        <>
          <Arrow from={[165, 150]} to={[420, 150]} color={INK} />
          <Pop>
            <Coin x={274} y={112} size={36} />
          </Pop>
          <Arrow from={[420, 226]} to={[165, 226]} color={INK} />
          <Pop>
            <IceCream x={270} y={180} size={46} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: this summer a scoop costs 2 coins, so Finn's 1 coin buys half a scoop. */
export function TwoCoinsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "A scoop now costs 2 coins. Finn's 1 coin buys only half a scoop.",
        "Eine Kugel kostet jetzt 2 Münzen. Finns 1 Münze reicht nur für eine halbe Kugel.",
        "Gałka kosztuje teraz 2 monety. 1 moneta Finna wystarcza tylko na pół gałki.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Seller />
          <PriceTag x={310} y={0} size={110} coins={2} />
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Finn" x={20} mood={step >= 3 ? "sad" : "think"} />
          <Pop>
            <Coin x={160} y={110} size={46} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[215, 134]} to={[262, 134]} color={INK} />
          <Pop>
            <IceCream half x={272} y={92} size={84} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 3: reason one, lots of people want ice cream but there is only so much. */
export function ManyWantDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Everybody wants ice cream, but the seller can only make so much, so the price rises.",
        "Alle wollen Eis, aber der Verkäufer kann nur so viel machen, also steigt der Preis.",
        "Wszyscy chcą lodów, ale sprzedawca może zrobić tylko ograniczoną ilość, więc cena rośnie.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <PriceTag x={330} y={4} size={80} coins={1} />
          {step === 1 ? (
            <Pop x={426} y={14}>
              <text
                x="22"
                y="46"
                textAnchor="middle"
                style={{ font: "800 54px var(--font-heading)", fill: "var(--color-accent)" }}
              >
                ?
              </text>
            </Pop>
          ) : (
            <Pop x={420} y={14}>
              <Trend size={56} />
            </Pop>
          )}
          <PriceTag x={500} y={4} size={80} coins={2} />
        </>
      )}
      {step >= 2 && (
        <>
          <Bubble x={20} y={8} w={250} h={68} thought tail="bottom-left">
            {[0, 1, 2].map((i) => (
              <IceCream key={i} x={28 + i * 72} y={6} size={56} />
            ))}
          </Bubble>
          <Villager who="Finn" x={0} y={116} size={96} name="" />
          <Villager who="Bea" x={100} y={116} size={96} name="" />
          <Villager who="Sam" x={200} y={116} size={96} name="" />
        </>
      )}
      {step >= 3 && (
        <>
          <Seller x={400} y={110} />
          <Pop>
            <IceCream x={352} y={150} size={56} />
          </Pop>
          <Pop>
            <IceCream x={316} y={170} size={56} opacity={0.18} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: reason two, milk and sugar cost the seller more. */
export function CostsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Milk and sugar cost the seller more, so a scoop costs more too.",
        "Milch und Zucker kosten den Verkäufer mehr, also kostet auch eine Kugel mehr.",
        "Mleko i cukier kosztują sprzedawcę więcej, więc gałka lodów również kosztuje więcej.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Milk x={50} y={30} size={100} />
          </Pop>
          <Pop>
            <Sugar x={170} y={30} size={100} />
          </Pop>
          <Arrow from={[290, 82]} to={[372, 82]} color={INK} />
          <Pop>
            <IceCream x={390} y={14} size={120} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <PriceTag x={50} y={156} size={100} trend={upInTag} />
          <PriceTag x={170} y={156} size={100} trend={upInTag} />
        </>
      )}
      {step >= 3 && (
        <>
          <PriceTag x={390} y={156} size={100} coins={2} />
          <Pop>
            <Trend x={506} y={170} size={64} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: more prices rise, this is inflation. */
export function InflationDiagram({ lang, step }: DiagramProps) {
  const word = alt("inflation", "Inflation", "inflacja", lang);
  return (
    <DiagramCanvas
      label={alt(
        "Ice cream, bread and shoes all cost more. This is called inflation: the same coin buys less.",
        "Eis, Brot und Schuhe kosten alle mehr. Das heißt Inflation: Dieselbe Münze kauft weniger.",
        "Lody, chleb i buty kosztują więcej. To nazywa się inflacja: ta sama moneta kupuje mniej.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <IceCream x={90} y={22} size={96} />
          </Pop>
          <Pop>
            <KitObj name="bread" x={262} y={34} w={110} h={77} />
          </Pop>
          <Pop>
            <KitObj name="shoe" x={434} y={36} w={110} h={72} />
          </Pop>
          <PriceTag x={160} y={72} size={64} trend={smallUp} />
          <PriceTag x={344} y={76} size={64} trend={smallUp} />
          <PriceTag x={516} y={76} size={64} trend={smallUp} />
        </>
      )}
      {step >= 2 && (
        <TermChip x={200} y={140} w={240}>
          {word}
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Coin x={186} y={204} size={60} />
          </Pop>
          <Arrow from={[262, 234]} to={[330, 234]} color={INK} />
          <Pop>
            <IceCream half x={346} y={194} size={76} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}

const fading = (list: number[], x0: number, y: number, size: number, gap: number, key: string) =>
  list.map((o, i) => (
    <Pop key={`${key}${i}`}>
      <IceCream opacity={o} x={x0 + i * gap} y={y} size={size} />
    </Pop>
  ));

/** Beat 6: Sam still gets 10 coins; a little inflation is normal, a lot is hard. */
export function SamDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam gets 10 coins a day. With a little inflation they buy a bit less, with a lot they buy much less.",
        "Sam bekommt 10 Münzen am Tag. Bei ein bisschen Inflation kaufen sie etwas weniger, bei viel deutlich weniger.",
        "Sam dostaje 10 monet dziennie. Przy małej inflacji kupują one nieco mniej, przy dużej znacznie mniej.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Sam" x={10} y={70} size={110} />
          <Pop>
            <KitObj name="shoe" x={116} y={150} w={64} h={42} />
          </Pop>
          {[0, 1].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <Pop key={`${r}${c}`}>
                <Coin x={196 + c * 38} y={64 + r * 42} size={36} />
              </Pop>
            )),
          )}
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[390, 106]} to={[436, 106]} color={INK} />
          {step === 2 && fading([1, 1, 1, 0.5], 446, 80, 42, 46, "a")}
          {step === 2 && <PriceTag x={496} y={150} size={72} trend={smallUp} />}
        </>
      )}
      {step >= 3 && (
        <>
          {fading([1, 0.55, 0.28, 0.1], 446, 80, 42, 46, "b")}
          {[0, 1, 2].map((i) => (
            <PriceTag key={i} x={452 + i * 62} y={150} size={62} trend={smallUp} />
          ))}
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: coins in a jar buy fewer scoops next year; interest must keep up with prices. */
export function JarDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn keeps 10 coins in a jar. If prices rise, next year they buy fewer scoops. Interest only helps if it is as big as the price rise.",
        "Finn hebt 10 Münzen in einem Glas auf. Steigen die Preise, kaufen sie nächstes Jahr weniger Kugeln. Zinsen helfen nur, wenn sie so groß sind wie der Preisanstieg.",
        "Finn trzyma 10 monet w słoiku. Gdy ceny rosną, w przyszłym roku kupią one mniej gałek. Odsetki pomagają tylko wtedy, gdy dorównują wzrostowi cen.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Finn" x={10} y={100} size={110} />
          <Pop>
            <Jar x={140} y={130} size={100} />
          </Pop>
          <Pop x={190} y={254}>
            <text className="diagram-name" textAnchor="middle">
              10
            </text>
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Clock x={262} y={112} size={56} />
          </Pop>
          <Arrow from={[250, 196]} to={[330, 196]} color={INK} />
          {[0, 1].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <Pop key={`${r}${c}`}>
                <IceCream
                  opacity={r * 5 + c >= 7 ? 0.18 : 1}
                  x={346 + c * 54}
                  y={96 + r * 62}
                  size={50}
                />
              </Pop>
            )),
          )}
        </>
      )}
      {step >= 3 && (
        <Bubble x={150} y={6} w={280} h={70} thought tail="bottom-left">
          <Coin x={16} y={12} size={42} />
          <Trend size={50} x={62} y={10} color={FALL} />
          <text x="140" y="46" textAnchor="middle" className="diagram-name">
            =
          </text>
          <PriceTagShape x={168} y={6} size={56} />
          <Trend x={222} y={10} size={50} />
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

/** Beat 8: deflation, prices fall, shops earn less, workers may be let go. */
export function DeflationDiagram({ lang, step }: DiagramProps) {
  const word = alt("deflation", "Deflation", "deflacja", lang);
  return (
    <DiagramCanvas
      label={alt(
        "Deflation: prices fall. Shops earn less and may let workers go.",
        "Deflation: Die Preise sinken. Läden verdienen weniger und müssen vielleicht Leute entlassen.",
        "Deflacja: ceny spadają. Sklepy zarabiają mniej i mogą zwalniać pracowników.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <TermChip x={200} y={4} w={240}>
            {word}
          </TermChip>
          <Pop>
            <IceCream x={100} y={70} size={66} />
          </Pop>
          <Pop>
            <KitObj name="bread" x={262} y={78} w={86} h={60} />
          </Pop>
          <Pop>
            <KitObj name="shoe" x={450} y={80} w={86} h={56} />
          </Pop>
          <PriceTag x={150} y={100} size={52} trend={smallDown} />
          <PriceTag x={324} y={104} size={52} trend={smallDown} />
          <PriceTag x={512} y={104} size={52} trend={smallDown} />
        </>
      )}
      {step >= 2 && <Seller x={20} y={150} mood="sad" />}
      {step >= 3 && (
        <>
          <Villager who="Pip" x={380} y={152} size={100} mood="sad" name="" />
          <Arrow from={[490, 206]} to={[548, 206]} color={INK} />
          <Pop>
            <Door x={556} y={150} size={90} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
