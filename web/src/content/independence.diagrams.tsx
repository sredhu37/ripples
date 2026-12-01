import { CastPerson } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import { Box, Coin, NoSign } from "../components/icons";
import type { DiagramProps } from "../lesson/types";

const copy = {
  saltLaw: { en: "Salt law", de: "Salzgesetz", pl: "Prawo solne" },
  nonViolence: { en: "Non-violence", de: "Gewaltfreiheit", pl: "Bez przemocy" },
  civil: {
    en: "Civil disobedience",
    de: "Ziviler Ungehorsam",
    pl: "Obywatelskie nieposłuszeństwo",
  },
  charkha: { en: "Charkha", de: "Charkha", pl: "Charkha" },
  selfReliance: { en: "Self-reliance", de: "Eigenständigkeit", pl: "Samowystarczalność" },
  constitution: { en: "Constitution", de: "Verfassung", pl: "Konstytucja" },
} as const;

function SaltPan({ x, y, size = 100 }: { x: number; y: number; size?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size / 100})`}>
      <path d="M6 66 C16 48 84 48 94 66 L82 90 H18 Z" fill="var(--color-surface)" />
      <path d="M6 66 C24 77 76 77 94 66" fill="none" stroke="var(--color-ink)" strokeWidth="4" />
      <path
        d="M20 70 H80"
        stroke="var(--color-river-light)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M30 47 L40 31 L50 47 L60 26 L72 47"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Coast({ showSun = true }: { showSun?: boolean }) {
  return (
    <>
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      {showSun && <circle cx="560" cy="54" r="28" fill="var(--color-sun)" />}
      <path
        d="M0 182 C140 154 275 198 420 174 C510 160 570 164 640 149 V280 H0 Z"
        fill="var(--color-ground)"
      />
      <path
        d="M0 205 C180 185 325 223 470 194 C550 178 598 184 640 174 V280 H0 Z"
        fill="var(--color-river-light)"
      />
      <path
        d="M0 236 C180 216 345 248 505 220 C566 210 610 214 640 207"
        fill="none"
        stroke="var(--color-sea)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </>
  );
}

export function CharkhaWheel({
  x = 0,
  y = 0,
  size = 100,
  turns = 0,
}: {
  x?: number;
  y?: number;
  size?: number;
  turns?: number;
}) {
  return (
    <Box x={x} y={y} size={size}>
      <rect x="12" y="69" width="76" height="12" rx="6" fill="var(--color-accent)" />
      <rect x="66" y="47" width="25" height="8" rx="4" fill="var(--color-ink-muted)" />
      <g transform={`rotate(${turns * 45} 42 48)`}>
        <circle
          cx="42"
          cy="48"
          r="29"
          fill="var(--color-sun-tint)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        <circle cx="42" cy="48" r="5" fill="var(--color-accent)" />
        <path
          d="M42 19 V77 M13 48 H71 M21 27 L63 69 M63 27 L21 69"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M67 50 C76 38 84 41 89 50"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function SaltLawDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Salt pans by the sea">
      <Coast />
      {step >= 1 && (
        <Pop x={78} y={104}>
          <SaltPan x={0} y={0} size={155} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={362} y={126}>
          <CastPerson who="Mira" mood="think" size={130} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={270} y={72}>
          <NoSign size={102} />
        </Pop>
      )}
      {step >= 3 && (
        <Label x={320} y={201}>
          {copy.saltLaw[lang]}
        </Label>
      )}
      {step >= 4 && (
        <Pop x={490} y={132}>
          <CastPerson who="Pip" mood="think" size={120} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function PeacefulProtestDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="People choosing a peaceful protest">
      <rect width="640" height="280" rx="28" fill="var(--color-surface-sunken)" />
      <path d="M0 218 C145 194 360 230 640 204 V280 H0 Z" fill="var(--color-meadow)" />
      {step >= 1 && (
        <Pop x={95} y={106}>
          <CastPerson who="Maya" mood="think" size={130} />
        </Pop>
      )}
      {step >= 1 && (
        <TermChip x={56} y={42} w={208}>
          {copy.nonViolence[lang]}
        </TermChip>
      )}
      {step >= 2 && (
        <Pop x={398} y={112}>
          <CastPerson who="Clara" mood="happy" size={128} />
        </Pop>
      )}
      {step >= 2 && <Arrow from={[258, 152]} to={[375, 152]} color="var(--color-teal)" />}
      {step >= 3 && (
        <TermChip x={262} y={42} w={270}>
          {copy.civil[lang]}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={500} y={130}>
          <Coin size={82} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function SaltMarchDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Walk towards Dandi by the sea">
      <Coast />
      <path
        d="M45 205 C178 166 310 204 468 163"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="14"
        strokeLinecap="round"
        opacity="0.84"
      />
      {step >= 1 && (
        <Pop x={52} y={125}>
          <CastPerson who="Sam" mood="happy" size={118} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={214} y={108}>
          <CastPerson who="Finn" mood="happy" size={125} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={340} y={124}>
          <CastPerson who="Bea" mood="happy" size={118} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={498} y={104}>
          <SaltPan x={0} y={0} size={122} />
        </Pop>
      )}
      {step >= 3 && (
        <Label x={553} y={218}>
          Dandi
        </Label>
      )}
      {step >= 4 && <Arrow from={[443, 168]} to={[494, 155]} color="var(--color-accent)" />}
      {step >= 4 && (
        <Label x={363} y={76}>
          {copy.saltLaw[lang]}
        </Label>
      )}
    </DiagramCanvas>
  );
}

export function CharkhaDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Charkha spinning wheel and thread">
      <rect width="640" height="280" rx="28" fill="var(--color-sun-tint)" />
      <path d="M0 214 C170 188 395 234 640 203 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <Pop x={112} y={82}>
          <CharkhaWheel size={180} />
        </Pop>
      )}
      {step >= 1 && (
        <TermChip x={84} y={36} w={190}>
          {copy.charkha[lang]}
        </TermChip>
      )}
      {step >= 2 && (
        <Pop x={375} y={112}>
          <CastPerson who="Mira" mood="happy" size={128} />
        </Pop>
      )}
      {step >= 2 && (
        <path
          className="pop"
          d="M278 136 C324 112 354 124 390 145"
          fill="none"
          stroke="var(--color-teal)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      )}
      {step >= 3 && (
        <TermChip x={346} y={44} w={220}>
          {copy.selfReliance[lang]}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={484} y={135}>
          <Coin size={72} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function ConstitutionDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A constitution and people discussing laws">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 216 C150 195 386 231 640 204 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <Pop x={74} y={80}>
          <CastPerson who="Moss" mood="happy" size={132} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={251} y={62}>
          <rect
            width="170"
            height="150"
            rx="18"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="4"
          />
          <path
            d="M38 46 H132 M38 76 H132 M38 106 H104"
            stroke="var(--color-teal)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </Pop>
      )}
      {step >= 2 && (
        <TermChip x={238} y={30} w={196}>
          {copy.constitution[lang]}
        </TermChip>
      )}
      {step >= 3 && (
        <Pop x={452} y={108}>
          <CastPerson who="Pim" mood="think" size={125} />
        </Pop>
      )}
      {step >= 4 && <Arrow from={[429, 144]} to={[451, 149]} color="var(--color-accent)" />}
    </DiagramCanvas>
  );
}
