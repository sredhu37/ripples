import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});
const objectUrl = (name: "bank" | "coin" | "coins") => OBJECTS[`../kit/objects/${name}.svg`];
const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

function Coins({ x, y }: { x: number; y: number }) {
  return <image href={objectUrl("coins")} x={x} y={y} width="76" height="76" />;
}
function Paper({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="178"
        height="100"
        rx="14"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M24 30 H154 M24 54 H140 M24 78 H116"
        stroke="var(--color-ink-muted)"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </Pop>
  );
}

export function HarborWallDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A wall needs coins", "Eine Mauer braucht Münzen", "Mur potrzebuje monet")}
    >
      {step >= 1 && <CastPerson who="Moss" mood="think" x={54} y={105} size={118} />}
      {step >= 1 && <path d="M218 165 H580 V240 H218 Z" fill="var(--color-river)" />}
      {step >= 2 && <Coins x={118} y={48} />}
      {step >= 2 && <Arrow from={[190, 86]} to={[285, 150]} />}
      {step >= 3 && <path d="M270 150 H550 V220 H270 Z" fill="var(--color-stone-locked)" />}
      {step >= 4 && (
        <TermChip x={217} y={220} w={205}>
          {text(lang, "town project", "Stadtprojekt", "projekt miasta")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function LoanDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "A town loan", "Ein Stadtkredit", "Pożyczka dla miasta")}>
      {step >= 1 && <CastPerson who="Sam" mood="happy" x={48} y={112} size={112} />}
      {step >= 1 && <Coins x={165} y={145} />}
      {step >= 2 && <Arrow from={[235, 180]} to={[350, 180]} />}
      {step >= 2 && <CastPerson who="Moss" mood="happy" x={430} y={112} size={112} />}
      {step >= 3 && <Paper x={230} y={45} />}
      {step >= 4 && (
        <TermChip x={245} y={220} w={150}>
          {text(lang, "bond", "Anleihe", "obligacja")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CouponDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Interest arrives each year",
        "Zinsen kommen jedes Jahr",
        "Odsetki co roku",
      )}
    >
      {step >= 1 && <Paper x={235} y={30} />}
      {step >= 2 && (
        <Pop x={276} y={145}>
          <rect
            width="90"
            height="45"
            rx="9"
            fill="var(--color-accent-tint)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
          <text className="chip-text" x="45" y="30" textAnchor="middle">
            {text(lang, "5 coins", "5 Münzen", "5 monet")}
          </text>
        </Pop>
      )}
      {step >= 3 && <Arrow from={[275, 190]} to={[171, 210]} />}
      {step >= 3 && <CastPerson who="Sam" mood="happy" x={62} y={130} size={108} />}
      {step >= 4 && (
        <TermChip x={225} y={220} w={190}>
          {text(lang, "interest payment", "Zinszahlung", "wypłata odsetek")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function MaturityDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Coins come back", "Münzen kommen zurück", "Monety wracają")}>
      {step >= 1 && <CastPerson who="Sam" mood="think" x={57} y={116} size={112} />}
      {step >= 1 && (
        <Bubble x={230} y={40} w={165} h={70} tail="bottom-left">
          <text className="bubble-text" x="83" y="43" textAnchor="middle">
            {text(lang, "Three years", "Drei Jahre", "Trzy lata")}
          </text>
        </Bubble>
      )}
      {step >= 2 && <CastPerson who="Moss" mood="happy" x={472} y={116} size={112} />}
      {step >= 2 && <Arrow from={[470, 180]} to={[186, 180]} />}
      {step >= 3 && <Coins x={285} y={154} />}
      {step >= 4 && (
        <TermChip x={220} y={220} w={205}>
          {text(lang, "maturity", "Laufzeitende", "termin wykupu")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function PriceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Rates and bond prices",
        "Zinsen und Anleihepreise",
        "Stopy i ceny obligacji",
      )}
    >
      {step >= 1 && <image href={objectUrl("bank")} x={46} y={82} width="135" height="135" />}
      {step >= 2 && (
        <Pop x={236} y={50}>
          <circle
            cx="85"
            cy="85"
            r="75"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="5"
          />
          <path
            d="M85 85 L130 40"
            stroke="var(--color-accent)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <text className="chip-text" x="85" y="154" textAnchor="middle">
            {text(lang, "rate up", "Zins steigt", "stopa rośnie")}
          </text>
        </Pop>
      )}
      {step >= 3 && <Arrow from={[408, 126]} to={[520, 168]} />}
      {step >= 3 && <image href={objectUrl("coin")} x="520" y="145" width="65" height="65" />}
      {step >= 4 && (
        <TermChip x={217} y={220} w={210}>
          {text(lang, "price goes down", "Preis sinkt", "cena spada")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function RiskDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A promise has risk", "Ein Versprechen hat Risiko", "Obietnica ma ryzyko")}
    >
      {step >= 1 && <CastPerson who="Sam" mood="think" x={62} y={124} size={108} />}
      {step >= 1 && <Paper x={230} y={45} />}
      {step >= 2 && <CastPerson who="Moss" mood="think" x={473} y={124} size={108} />}
      {step >= 2 && <Arrow from={[405, 151]} to={[470, 167]} />}
      {step >= 3 && (
        <Bubble x={220} y={177} w={205} h={42} tail="bottom-left">
          <text className="bubble-text" x="102" y="28" textAnchor="middle">
            {text(
              lang,
              "Promises can break",
              "Versprechen können brechen",
              "Obietnice mogą pęknąć",
            )}
          </text>
        </Bubble>
      )}
      {step >= 4 && (
        <TermChip x={220} y={220} w={205}>
          {text(lang, "risk", "Risiko", "ryzyko")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
