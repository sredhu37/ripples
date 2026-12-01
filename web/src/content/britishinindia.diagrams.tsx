import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const label = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

function Loom({ quiet = false }: { quiet?: boolean }) {
  return (
    <g>
      <rect x="170" y="122" width="210" height="92" rx="16" fill="var(--color-surface)" />
      <path d="M188 214 V102 H362 V214" fill="none" stroke="var(--color-ink)" strokeWidth="8" />
      {[214, 242, 270, 298, 326].map((x) => (
        <line
          key={x}
          x1={x}
          y1="108"
          x2={x}
          y2="202"
          stroke={quiet ? "var(--color-disabled)" : "var(--color-teal)"}
          strokeWidth="6"
        />
      ))}
      <path
        d="M188 158 H362"
        stroke={quiet ? "var(--color-disabled)" : "var(--color-accent)"}
        strokeWidth="12"
        strokeLinecap="round"
      />
    </g>
  );
}

function Mill() {
  return (
    <g>
      <rect x="406" y="116" width="168" height="112" rx="20" fill="var(--color-surface)" />
      <path d="M394 128 L490 72 L586 128 Z" fill="var(--color-accent)" />
      <rect x="428" y="96" width="28" height="56" rx="8" fill="var(--color-ink-muted)" />
      <circle
        cx="472"
        cy="174"
        r="23"
        fill="var(--color-teal-tint)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <circle
        cx="528"
        cy="174"
        r="23"
        fill="var(--color-teal-tint)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
    </g>
  );
}

export function HandloomDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(lang, "A family handloom", "Ein Familienwebstuhl", "Rodzinne krosno")}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-sun-tint)" />
      {step >= 1 && <CastPerson who="Pip" mood="happy" x={42} y={108} size={138} />}
      {step >= 2 && <Loom />}
      {step >= 3 && (
        <>
          <path
            d="M390 110 C424 70 478 70 510 110"
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="9"
          />
          <TermChip x={370} y={212} w={170}>
            {label(lang, "handloom", "Handwebstuhl", "krosno ręczne")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function CharterDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label={label(lang, "A trade charter", "Ein Handelsbrief", "Przywilej handlowy")}>
      <rect width="640" height="280" rx="32" fill="var(--color-teal-tint)" />
      {step >= 1 && <Loom />}
      {step >= 2 && (
        <Pop x={382} y={36}>
          <path
            d="M20 12 H154 L176 34 V194 H20 Z"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path d="M132 12 V40 H176" fill="none" stroke="var(--color-ink)" strokeWidth="6" />
          <path
            d="M48 76 H146 M48 106 H146 M48 136 H112"
            stroke="var(--color-ink-muted)"
            strokeWidth="8"
          />
          <circle cx="134" cy="162" r="23" fill="var(--color-accent)" />
        </Pop>
      )}
      {step >= 3 && <Arrow from={[370, 146]} to={[314, 146]} />}
      {step >= 3 && (
        <TermChip x={402} y={220} w={156}>
          {label(lang, "charter", "Freibrief", "przywilej")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CompanyPowerDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "The company gains power",
        "Die Kompanie gewinnt Macht",
        "Kompania zdobywa władzę",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-surface-sunken)" />
      {step >= 1 && (
        <>
          <rect x="60" y="92" width="180" height="128" rx="20" fill="var(--color-surface)" />
          <path d="M48 106 L150 48 L252 106 Z" fill="var(--color-teal)" />
          <text className="diagram-name" x="150" y="174" textAnchor="middle">
            {label(lang, "company", "Kompanie", "kompania")}
          </text>
        </>
      )}
      {step >= 2 && (
        <>
          <CastPerson who="Sam" mood="think" x={300} y={114} size={126} />
          <CastPerson who="Maya" mood="think" x={402} y={114} size={126} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[245, 156]} to={[298, 156]} />
          <Arrow from={[245, 184]} to={[400, 184]} />
          <TermChip x={442} y={36} w={150}>
            {label(lang, "revenue", "Steuern", "podatki")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function TradeRulesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "Unequal trade rules",
        "Ungleiche Handelsregeln",
        "Nierówne zasady handlu",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-sun-tint)" />
      {step >= 1 && <Loom quiet={step >= 3} />}
      {step >= 2 && <Mill />}
      {step >= 3 && (
        <>
          <Arrow from={[374, 164]} to={[404, 164]} color="var(--color-accent)" />
          <path
            d="M146 60 H314"
            stroke="var(--color-accent)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path d="M378 60 H548" stroke="var(--color-teal)" strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      {step >= 3 && (
        <TermChip x={212} y={218} w={216}>
          {label(lang, "one-sided rules", "einseitige Regeln", "jednostronne zasady")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function CrownDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "The British Crown takes control",
        "Die britische Krone übernimmt",
        "Korona brytyjska przejmuje władzę",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-teal-tint)" />
      {step >= 1 && <CastPerson who="Pip" mood="think" x={78} y={108} size={136} />}
      {step >= 2 && (
        <Pop x={254} y={52}>
          <path
            d="M26 104 L10 42 L48 70 L76 18 L104 70 L142 42 L126 104 Z"
            fill="var(--color-sun)"
            stroke="var(--color-ink)"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <rect x="18" y="102" width="116" height="34" rx="16" fill="var(--color-accent)" />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[216, 164]} to={[310, 164]} />
          <TermChip x={368} y={190} w={154}>
            {label(
              lang,
              "eighteen fifty-eight",
              "achtzehnhundertachtundfünfzig",
              "tysiąc osiemset pięćdziesiąt osiem",
            )}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}
