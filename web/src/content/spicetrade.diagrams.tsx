import { Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const label = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const INK = "var(--color-ink)";

function PepperSack({ x, y, size = 72 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 72})`}>
      <path
        d="M10 18 Q36 6 62 18 L57 63 Q36 70 15 63Z"
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M10 18 Q36 30 62 18" fill="none" stroke={INK} strokeWidth="4" />
      {[26, 37, 48, 31, 43].map((cx, index) => (
        <circle key={cx} cx={cx} cy={40 + (index % 2) * 11} r="4" fill={INK} />
      ))}
    </g>
  );
}

function SoupBowl() {
  return (
    <g>
      <ellipse
        cx="322"
        cy="200"
        rx="72"
        ry="24"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M250 200 Q322 252 394 200"
        fill="var(--color-accent-tint)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M362 172 Q390 143 408 114"
        fill="none"
        stroke="var(--color-ink-muted)"
        strokeWidth="5"
      />
      <circle cx="290" cy="188" r="7" fill="var(--color-accent)" />
      <circle cx="322" cy="180" r="7" fill="var(--color-teal)" />
      <circle cx="348" cy="190" r="7" fill="var(--color-accent)" />
    </g>
  );
}

function Boat({ x = 0, y = 0, flip = false }: { x?: number; y?: number; flip?: boolean }) {
  const transform = flip ? `translate(${x + 110} ${y}) scale(-1 1)` : `translate(${x} ${y})`;
  return (
    <g transform={transform}>
      <path
        d="M8 92 L106 92 L84 120 L28 120Z"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M53 25 V92" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <path d="M56 30 Q100 50 56 84Z" fill="var(--color-surface)" stroke={INK} strokeWidth="4" />
      <path
        d="M0 127 Q28 112 55 127 T110 127"
        fill="none"
        stroke="var(--color-sea)"
        strokeWidth="7"
      />
    </g>
  );
}

function Warehouse() {
  return (
    <g>
      <path
        d="M210 86 L320 28 L430 86 V224 H210Z"
        fill="var(--color-accent-tint)"
        stroke={INK}
        strokeWidth="4"
      />
      <path
        d="M198 88 H442 L320 24Z"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {[238, 292, 346, 400].map((x) => (
        <rect
          key={x}
          x={x}
          y="112"
          width="26"
          height="36"
          rx="4"
          fill="var(--color-sun-tint)"
          stroke={INK}
          strokeWidth="3"
        />
      ))}
      <rect
        x="292"
        y="164"
        width="56"
        height="60"
        rx="8"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="4"
      />
      <path d="M170 238 H470" stroke="var(--color-sea)" strokeWidth="12" strokeLinecap="round" />
    </g>
  );
}

export function KitchenDiagram({ lang, step }: DiagramProps) {
  const name = label(lang, "Anjali", "Mia", "Maja");
  return (
    <DiagramCanvas
      label={label(
        lang,
        "A child cooks soup with pepper from far away.",
        "Ein Kind kocht Suppe mit Pfeffer von weit weg.",
        "Dziecko gotuje zupę z pieprzem z daleka.",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-surface-sunken)" />
      {step >= 1 && <Villager who="Mira" name={name} x={44} y={88} size={138} mood="happy" />}
      {step >= 2 && (
        <Pop>
          <SoupBowl />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={476} y={132}>
          <PepperSack x={0} y={0} />
          <path d="M18 82 H57" stroke="var(--color-teal)" strokeWidth="5" strokeLinecap="round" />
          <path d="M38 64 V100" stroke="var(--color-teal)" strokeWidth="5" strokeLinecap="round" />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function RouteDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "Pepper travels through many places before it reaches a kitchen.",
        "Pfeffer reist durch viele Orte, bevor er eine Küche erreicht.",
        "Pieprz podróżuje przez wiele miejsc, zanim trafi do kuchni.",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-surface-sunken)" />
      {step >= 1 && (
        <Pop>
          <PepperSack x={58} y={126} size={92} />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Pop x={230} y={102}>
            <rect
              width="116"
              height="94"
              rx="20"
              fill="var(--color-sun-tint)"
              stroke={INK}
              strokeWidth="4"
            />
            <path
              d="M14 68 H102"
              stroke="var(--color-accent)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <circle cx="28" cy="78" r="11" fill="var(--color-teal)" />
            <circle cx="88" cy="78" r="11" fill="var(--color-teal)" />
          </Pop>
          <Arrow from={[162, 172]} to={[220, 150]} color="var(--color-teal)" />
        </>
      )}
      {step >= 3 && (
        <>
          <Villager who="Bea" name="" x={480} y={102} size={126} mood="happy" />
          <Arrow from={[350, 150]} to={[470, 150]} color="var(--color-teal)" />
          <TermChip x={230} y={212} w={180}>
            {label(lang, "trade", "Handel", "handel")}
          </TermChip>
        </>
      )}
    </DiagramCanvas>
  );
}

export function MonsoonDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "Sailors use seasonal winds across the Indian Ocean.",
        "Seeleute nutzen saisonale Winde auf dem Indischen Ozean.",
        "Żeglarze używają sezonowych wiatrów na Oceanie Indyjskim.",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-teal-tint)" />
      {step >= 1 && (
        <Pop>
          <Boat x={252} y={100} />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={210} y={20} w={220}>
          {label(lang, "monsoon", "Monsun", "monsun")}
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[86, 96]} to={[236, 112]} color="var(--color-sea)" />
          <Arrow from={[86, 174]} to={[236, 160]} color="var(--color-sea)" />
          <Arrow from={[550, 104]} to={[410, 120]} color="var(--color-accent)" />
          <Arrow from={[550, 182]} to={[410, 165]} color="var(--color-accent)" />
        </>
      )}
      {step >= 4 && (
        <>
          <circle cx="68" cy="226" r="18" fill="var(--color-sun)" stroke={INK} strokeWidth="3" />
          <circle cx="570" cy="226" r="18" fill="var(--color-sun)" stroke={INK} strokeWidth="3" />
          <path
            d="M96 226 H538"
            stroke={INK}
            strokeDasharray="10 12"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}
    </DiagramCanvas>
  );
}

export function MonopolyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "A ruler gives one company special trading rights.",
        "Ein Herrscher gibt einer Firma besondere Handelsrechte.",
        "Władca daje jednej firmie szczególne prawa handlowe.",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-surface-sunken)" />
      {step >= 1 && (
        <>
          <Pop>
            <Boat x={48} y={118} />
          </Pop>
          <Pop>
            <Boat x={474} y={118} flip />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <Pop x={270} y={36}>
          <path
            d="M14 46 L0 10 L24 24 L42 0 L60 24 L84 10 L70 46Z"
            fill="var(--color-sun)"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <rect
            x="11"
            y="46"
            width="62"
            height="18"
            rx="8"
            fill="var(--color-accent)"
            stroke={INK}
            strokeWidth="4"
          />
        </Pop>
      )}
      {step >= 3 && (
        <TermChip x={210} y={102} w={220}>
          {label(lang, "monopoly", "Monopol", "monopol")}
        </TermChip>
      )}
      {step >= 4 && (
        <>
          <path
            d="M490 100 L556 180 M556 100 L490 180"
            stroke="var(--color-accent)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <Arrow from={[270, 186]} to={[162, 180]} color="var(--color-teal)" />
        </>
      )}
    </DiagramCanvas>
  );
}

export function WarehouseDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={label(
        lang,
        "Ships bring goods to a port warehouse.",
        "Schiffe bringen Waren zu einem Hafenlager.",
        "Statki przywożą towary do magazynu w porcie.",
      )}
    >
      <rect width="640" height="280" rx="32" fill="var(--color-teal-tint)" />
      {step >= 1 && (
        <Pop>
          <Boat x={46} y={118} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop>
          <Warehouse />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[160, 178]} to={[206, 176]} color="var(--color-teal)" />
          <Pop>
            <PepperSack x={164} y={196} size={48} />
          </Pop>
        </>
      )}
      {step >= 4 && <Villager who="Bea" name="" x={494} y={122} size={104} mood="think" />}
    </DiagramCanvas>
  );
}
