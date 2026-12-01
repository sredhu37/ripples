import type { ReactNode } from "react";
import { CastPerson } from "../components/cast";
import {
  Arrow,
  DiagramCanvas,
  Label,
  Pop,
  TermChip,
} from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const OBJECTS = import.meta.glob<string>("../kit/objects/*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});

const objectUrl = (name: "bread" | "bread-gone" | "coin") =>
  OBJECTS[`../kit/objects/${name}.svg`];

const text = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  ({ en, de, pl })[lang];

const INK = "var(--color-ink)";

/** A grain sack, drawn from (0, 0) in a 56 x 64 box. */
function Sack({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <path
        d="M14 6 H42 L50 22 C58 36 56 56 46 60 Q28 66 10 60 C0 56 -2 36 6 22 Z"
        fill="var(--color-sun)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M12 10 Q28 20 44 10" stroke={INK} strokeWidth="4" fill="none" />
      <path
        d="M28 28 V50 M22 34 L28 28 L34 34 M22 42 L28 36 L34 42"
        stroke="var(--color-sun-shadow)"
        strokeWidth="3.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

/** One ear of wheat, stem bottom at (0, 0), about 36 high. */
function Ear({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 0 V-34"
        stroke="var(--color-teal)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse
        cx="-5"
        cy="-30"
        rx="4"
        ry="8"
        fill="var(--color-sun)"
        transform="rotate(-25 -5 -30)"
      />
      <ellipse
        cx="5"
        cy="-30"
        rx="4"
        ry="8"
        fill="var(--color-sun)"
        transform="rotate(25 5 -30)"
      />
      <ellipse
        cx="-5"
        cy="-20"
        rx="4"
        ry="8"
        fill="var(--color-sun-shadow)"
        transform="rotate(-25 -5 -20)"
      />
      <ellipse
        cx="5"
        cy="-20"
        rx="4"
        ry="8"
        fill="var(--color-sun-shadow)"
        transform="rotate(25 5 -20)"
      />
      <ellipse cx="0" cy="-38" rx="4" ry="8" fill="var(--color-sun)" />
    </g>
  );
}

/** A grain silo, 100 wide and 190 tall from (0, 0). `level` is 0 to 1. */
function Silo({ x, y, level }: { x: number; y: number; level: number }) {
  const inner = 150;
  const fill = inner * level;
  return (
    <Pop x={x} y={y}>
      <path
        d="M-6 44 Q50 -8 106 44 Z"
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="0"
        y="40"
        width="100"
        height="150"
        rx="10"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      <rect
        x="8"
        y={180 - fill}
        width="84"
        height={fill}
        rx="4"
        fill="var(--color-sun)"
      />
      <path
        d="M0 80 H100 M0 120 H100 M0 160 H100"
        stroke={INK}
        strokeWidth="2"
        opacity="0.18"
      />
      <rect
        x="0"
        y="40"
        width="100"
        height="150"
        rx="10"
        fill="none"
        stroke={INK}
        strokeWidth="4"
      />
    </Pop>
  );
}

/** A price pill: a coin and a number. */
function PriceTag({
  x,
  y,
  price,
  children,
}: {
  x: number;
  y: number;
  price: number;
  children?: ReactNode;
}) {
  return (
    <Pop x={x} y={y}>
      <rect
        width="132"
        height="60"
        rx="30"
        fill="var(--color-surface)"
        stroke={INK}
        strokeWidth="4"
      />
      <image href={objectUrl("coin")} x="10" y="8" width="44" height="44" />
      <text
        x="76"
        y="43"
        fill={INK}
        fontFamily="Fredoka, sans-serif"
        fontSize="34"
        fontWeight="700"
        textAnchor="middle"
      >
        {price}
      </text>
      {children}
    </Pop>
  );
}

function UpDown({ x, y, up }: { x: number; y: number; up: boolean }) {
  return (
    <Pop x={x} y={y}>
      <path
        d={
          up ? "M20 40 V6 M6 20 L20 6 L34 20" : "M20 0 V34 M6 20 L20 34 L34 20"
        }
        stroke={up ? "var(--color-accent)" : "var(--color-teal)"}
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

export function GrainSiloDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Farm sacks go to a silo",
        "Säcke gehen ins Silo",
        "Worki jadą do silosu",
      )}
    >
      {step >= 1 && (
        <>
          <rect
            x="14"
            y="214"
            width="250"
            height="40"
            rx="16"
            fill="var(--color-meadow)"
          />
          {[44, 84, 124, 164, 204, 244].map((x) => (
            <Ear key={x} x={x} y={238} />
          ))}
          <CastPerson who="Maya" mood="happy" x={30} y={86} size={130} />
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[200, 168]} to={[440, 168]} color={INK} />
          <Silo x={460} y={50} level={0.7} />
        </>
      )}
      {step >= 3 && (
        <>
          <Sack x={236} y={22} />
          <Pop x={306} y={34}>
            <path
              d="M0 8 H34 M0 28 H34"
              stroke={INK}
              strokeWidth="7"
              strokeLinecap="round"
            />
          </Pop>
          <Sack x={354} y={22} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={188} y={206} w={250}>
          {text(lang, "commodities", "Rohstoffe", "surowce")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function ExchangeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "One price for every sack",
        "Ein Preis für jeden Sack",
        "Jedna cena za worek",
      )}
    >
      {step >= 1 && (
        <>
          <CastPerson who="Bea" mood="happy" x={20} y={70} size={150} />
          <image
            href={objectUrl("bread")}
            x="150"
            y="176"
            width="84"
            height="60"
          />
        </>
      )}
      {step >= 2 && (
        <>
          <Sack x={274} y={52} />
          <Sack x={274} y={142} />
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[344, 100]} to={[412, 128]} color={INK} />
          <Arrow from={[344, 188]} to={[412, 160]} color={INK} />
          <PriceTag x={420} y={112} price={4} />
        </>
      )}
      {step >= 4 && (
        <TermChip x={400} y={206} w={200}>
          {text(lang, "exchange", "Börse", "giełda")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function DroughtDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A dry summer", "Ein trockener Sommer", "Suche lato")}
    >
      {step >= 1 && (
        <>
          <g>
            <circle
              cx="72"
              cy="72"
              r="34"
              fill="var(--color-sun)"
              stroke={INK}
              strokeWidth="4"
            />
            <path
              d="M72 14 V26 M72 118 V130 M14 72 H26 M118 72 H130 M31 31 L40 40 M104 104 L113 113 M31 113 L40 104 M104 40 L113 31"
              stroke="var(--color-sun-shadow)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <rect
            x="14"
            y="214"
            width="150"
            height="40"
            rx="16"
            fill="var(--color-sun-tint)"
          />
          <path
            d="M34 226 L50 240 L40 252 M90 220 L100 236 L114 244 M130 232 L144 246"
            stroke="var(--color-sun-shadow)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {step >= 2 && (
        <>
          <Silo x={196} y={36} level={0.2} />
          <Label x={246} y={268}>
            {text(lang, "20 sacks", "20 Säcke", "20 worków")}
          </Label>
        </>
      )}
      {step >= 3 && (
        <CastPerson who="Bea" mood="sad" x={330} y={96} size={130} />
      )}
      {step >= 4 && (
        <>
          <PriceTag x={474} y={40} price={8} />
          <UpDown x={520} y={116} up />
          <image
            href={objectUrl("bread-gone")}
            x="504"
            y="176"
            width="90"
            height="64"
          />
        </>
      )}
    </DiagramCanvas>
  );
}

export function BumperDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(lang, "A big harvest", "Eine große Ernte", "Wielkie zbiory")}
    >
      {step >= 1 && (
        <>
          <g>
            <path
              d="M30 70 A26 26 0 0 1 56 40 A34 34 0 0 1 120 48 A24 24 0 0 1 128 94 H44 A22 22 0 0 1 30 70 Z"
              fill="var(--color-river-light)"
              stroke={INK}
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M56 110 L48 134 M84 110 L76 134 M112 110 L104 134"
              stroke="var(--color-sea)"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <rect
            x="14"
            y="214"
            width="150"
            height="40"
            rx="16"
            fill="var(--color-meadow)"
          />
          {[40, 76, 112, 148].map((x) => (
            <Ear key={x} x={x} y={238} />
          ))}
        </>
      )}
      {step >= 2 && (
        <>
          <Silo x={196} y={36} level={0.95} />
          <Label x={246} y={268}>
            {text(lang, "90 sacks", "90 Säcke", "90 worków")}
          </Label>
        </>
      )}
      {step >= 3 && (
        <CastPerson who="Bea" mood="think" x={330} y={96} size={130} />
      )}
      {step >= 4 && (
        <>
          <PriceTag x={474} y={40} price={2} />
          <UpDown x={520} y={116} up={false} />
          <image
            href={objectUrl("bread")}
            x="494"
            y="184"
            width="84"
            height="60"
          />
        </>
      )}
    </DiagramCanvas>
  );
}

function Tile({
  x,
  label,
  step,
  children,
}: {
  x: number;
  label: string;
  step: number;
  children: ReactNode;
}) {
  return (
    step >= 0 && (
      <Pop x={x} y={22}>
        <rect
          width="170"
          height="164"
          rx="26"
          fill="var(--color-surface)"
          stroke={INK}
          strokeWidth="4"
        />
        {children}
        <text className="diagram-name" x="85" y="148" textAnchor="middle">
          {label}
        </text>
      </Pop>
    )
  );
}

export function OtherCommoditiesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={text(
        lang,
        "Wheat, copper and oil",
        "Weizen, Kupfer und Öl",
        "Pszenica, miedź i ropa",
      )}
    >
      {step >= 1 && (
        <Tile
          x={24}
          step={step}
          label={text(lang, "wheat", "Weizen", "pszenica")}
        >
          <g transform="translate(56 24) scale(1.1)">
            <Sack x={0} y={0} />
          </g>
        </Tile>
      )}
      {step >= 2 && (
        <Tile
          x={235}
          step={step}
          label={text(lang, "copper", "Kupfer", "miedź")}
        >
          <path
            d="M34 98 H136 L124 66 H46 Z"
            fill="var(--color-accent)"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M50 66 H120 L112 48 H58 Z"
            fill="var(--color-amber)"
            stroke={INK}
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M44 84 H126"
            stroke="var(--color-accent-tint)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </Tile>
      )}
      {step >= 3 && (
        <Tile x={446} step={step} label={text(lang, "oil", "Öl", "ropa")}>
          <path
            d="M85 24 C60 62 52 78 52 94 C52 114 66 128 85 128 C104 128 118 114 118 94 C118 78 110 62 85 24 Z"
            fill={INK}
          />
          <path
            d="M68 96 C68 108 74 114 80 116"
            stroke="var(--color-surface)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </Tile>
      )}
      {step >= 4 && (
        <TermChip x={160} y={208} w={320}>
          {text(
            lang,
            "one kind, one price",
            "eine Sorte, ein Preis",
            "jeden rodzaj, jedna cena",
          )}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
