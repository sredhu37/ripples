import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import coin from "../kit/objects/coin.svg";
import coins from "../kit/objects/coins.svg";
import bread from "../kit/objects/bread.svg";

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];
function Vault() {
  return (
    <>
      <rect
        x="420"
        y="55"
        width="160"
        height="155"
        rx="28"
        fill="var(--color-stone-locked)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <circle
        cx="500"
        cy="130"
        r="48"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
    </>
  );
}
function Bar({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y} ${x + 85},${y} ${x + 100},${y + 32} ${x - 12},${y + 32}`}
        fill="var(--color-sun)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <polygon
        points={`${x - 12},${y + 32} ${x + 100},${y + 32} ${x + 86},${y + 51} ${x},${y + 51}`}
        fill="var(--color-amber)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
    </g>
  );
}
export function GoldDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Gold in a vault", "Gold im Tresor", "Złoto w skarbcu")}>
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      {step >= 1 && <CastPerson who="Pim" mood="think" x={62} y={105} size={150} />}{" "}
      {step >= 2 && <Vault />}
      {step >= 3 && <Bar x={456} y={106} />}{" "}
      {step >= 4 && (
        <TermChip x={215} y={193} w={202}>
          {text(lang, "store of value", "Wertspeicher", "magazyn wartości")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function CalmDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A busy bakery", "Eine fleißige Bäckerei", "Ruchliwa piekarnia")}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-sun-tint)" />
      {step >= 1 && <CastPerson who="Bea" mood="happy" x={80} y={110} size={150} />}
      {step >= 2 && <image href={bread} x="270" y="112" width="92" height="92" />}
      {step >= 3 && (
        <>
          <image href={coins} x="438" y="112" width="100" height="100" />
          <Arrow from={[370, 158]} to={[435, 158]} />
        </>
      )}
    </DiagramCanvas>
  );
}
export function StormDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A storm worries town", "Ein Sturm sorgt", "Burza martwi miasto")}
    >
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-teal-tint)" />
      {step >= 1 && <CastPerson who="Sam" mood="sad" x={72} y={110} size={150} />}{" "}
      {step >= 2 && <image href={coin} x="290" y="120" width="76" height="76" />}
      {step >= 3 && (
        <>
          <path
            d="M410 82 C470 42 535 75 550 125"
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M425 160 L470 105 L455 105 L500 62"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="9"
          />
        </>
      )}
    </DiagramCanvas>
  );
}
export function HarborDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "A safe harbor", "Ein sicherer Hafen", "Bezpieczna przystań")}>
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-river-light)" />
      {step >= 1 && <image href={coins} x="74" y="126" width="92" height="92" />}
      {step >= 2 && (
        <>
          <Arrow from={[175, 170]} to={[290, 170]} />
          <Vault />
        </>
      )}
      {step >= 3 && (
        <path
          d="M66 95 C110 50 170 50 215 95"
          fill="none"
          stroke="var(--color-teal)"
          strokeWidth="15"
        />
      )}
      {step >= 4 && (
        <TermChip x={216} y={48} w={210}>
          {text(lang, "safe harbor", "sicherer Hafen", "bezpieczna przystań")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function ReserveDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={text(lang, "Gold reserves", "Goldreserven", "Rezerwy złota")}>
      <rect x="30" y="28" width="580" height="212" rx="34" fill="var(--color-surface-sunken)" />
      {step >= 1 && <CastPerson who="Moss" mood="think" x={72} y={110} size={150} />}{" "}
      {step >= 2 && <Vault />}
      {step >= 3 && (
        <Pop x={455} y={103}>
          <Bar x={0} y={0} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
