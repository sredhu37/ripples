import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});
const objectUrl = (name: "coin" | "coins" | "apple" | "piggy-bank") =>
  OBJECTS[`../kit/objects/${name}.svg`];
const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

function Mill() {
  return (
    <g>
      <rect
        x="220"
        y="86"
        width="210"
        height="126"
        rx="22"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M196 104 L325 34 L454 104 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="302" y="145" width="50" height="67" rx="12" fill="var(--color-sun)" />
    </g>
  );
}

export function CiderPressDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Maya's juice mill", "Mayas Saftmühle", "Tłocznia soku Mai")}>
      {step >= 1 && <CastPerson who="Maya" mood="happy" x={54} y={115} size={122} />}
      {step >= 1 && <Mill />}
      {step >= 2 && <image href={objectUrl("coins")} x="454" y="112" width="102" height="102" />}
      {step >= 2 && (
        <Label x={504} y={238}>
          {text(lang, "100 coins", "100 Münzen", "100 monet")}
        </Label>
      )}
      {step >= 3 && <image href={objectUrl("piggy-bank")} x="78" y="36" width="96" height="96" />}
      {step >= 4 && (
        <TermChip x={202} y={220} w={236}>
          {text(lang, "10 shares", "10 Aktien", "10 akcji")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ShareTilesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Sharing the mill", "Die Mühle teilen", "Podział tłoczni")}>
      {step >= 1 && <Mill />}
      {step >= 2 && <Arrow from={[318, 218]} to={[318, 252]} />}
      {step >= 2 && (
        <Pop x={146} y={222}>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={(i % 5) * 72}
              y={Math.floor(i / 5) * 27}
              width="58"
              height="19"
              rx="7"
              fill={i < 2 ? "var(--color-sun)" : "var(--color-surface)"}
              stroke="var(--color-ink)"
              strokeWidth="3"
            />
          ))}
        </Pop>
      )}
      {step >= 3 && <CastPerson who="Pim" mood="happy" x={42} y={84} size={108} />}
      {step >= 3 && <Arrow from={[147, 144]} to={[213, 190]} />}
      {step >= 4 && (
        <TermChip x={208} y={18} w={224}>
          {text(lang, "co-owner", "Miteigentümer", "współwłaściciel")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function DividendFlowDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Profit shared with owners",
        "Gewinn für Eigentümer",
        "Zysk dla właścicieli",
      )}
    >
      {step >= 1 && <Mill />}
      {step >= 1 && <image href={objectUrl("apple")} x="248" y="118" width="62" height="62" />}
      {step >= 2 && <image href={objectUrl("coins")} x="355" y="114" width="86" height="86" />}
      {step >= 2 && (
        <Label x={400} y={225}>
          {text(lang, "profit", "Gewinn", "zysk")}
        </Label>
      )}
      {step >= 3 && <Arrow from={[355, 194]} to={[156, 210]} />}
      {step >= 3 && <Arrow from={[421, 194]} to={[498, 210]} />}
      {step >= 3 && <CastPerson who="Pim" mood="happy" x={70} y={143} size={86} />}
      {step >= 3 && <CastPerson who="Mira" mood="happy" x={470} y={143} size={86} />}
      {step >= 4 && (
        <TermChip x={214} y={18} w={212}>
          {text(lang, "dividend", "Dividende", "dywidenda")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function SharePriceFluctuationDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Share prices can change",
        "Aktienkurse ändern sich",
        "Ceny akcji się zmieniają",
      )}
    >
      {step >= 1 && <CastPerson who="Maya" mood="happy" x={54} y={122} size={100} />}
      {step >= 1 && <Mill />}
      {step >= 2 && <Arrow from={[338, 158]} to={[497, 80]} color="var(--color-teal)" />}
      {step >= 2 && (
        <Label x={518} y={72}>
          {text(lang, "good news", "gute Nachrichten", "dobre wieści")}
        </Label>
      )}
      {step >= 2 && <image href={objectUrl("coin")} x="496" y="88" width="54" height="54" />}
      {step >= 3 && <Arrow from={[338, 176]} to={[497, 242]} color="var(--color-accent)" />}
      {step >= 3 && (
        <Label x={518} y={230}>
          {text(lang, "frost", "Frost", "mróz")}
        </Label>
      )}
      {step >= 3 && (
        <image href={objectUrl("apple")} x="496" y="174" width="54" height="54" opacity="0.5" />
      )}
      {step >= 4 && (
        <TermChip x={211} y={16} w={218}>
          {text(lang, "share price", "Aktienkurs", "cena akcji")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function StockExchangeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "People trade shares",
        "Menschen handeln Aktien",
        "Ludzie handlują akcjami",
      )}
    >
      {step >= 1 && <CastPerson who="Pim" mood="happy" x={48} y={126} size={98} />}
      {step >= 1 && <CastPerson who="Mira" mood="happy" x={494} y={126} size={98} />}
      {step >= 2 && <Mill />}
      {step >= 2 && <Arrow from={[150, 176]} to={[218, 176]} />}
      {step >= 2 && <Arrow from={[425, 176]} to={[492, 176]} />}
      {step >= 3 && <image href={objectUrl("coin")} x="286" y="121" width="64" height="64" />}
      {step >= 4 && (
        <TermChip x={196} y={18} w={248}>
          {text(lang, "stock exchange", "Wertpapierbörse", "giełda")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
