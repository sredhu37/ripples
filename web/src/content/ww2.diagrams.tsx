import { CastPerson, type CastName } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import { Box, Magnifier, type Mood } from "../components/icons";
import type { DiagramProps } from "../lesson/types";

const copy = {
  stolperstein: { en: "Stolperstein", de: "Stolperstein", pl: "Stolperstein" },
  dictatorship: { en: "Dictatorship", de: "Diktatur", pl: "Dyktatura" },
  propaganda: { en: "Propaganda", de: "Propaganda", pl: "Propaganda" },
  whiteRose: { en: "White Rose", de: "Weiße Rose", pl: "Biała Róża" },
  courage: { en: "Civil courage", de: "Zivilcourage", pl: "Odwaga cywilna" },
  un: { en: "United Nations", de: "Vereinte Nationen", pl: "Narody Zjednoczone" },
  rights: { en: "Human rights", de: "Menschenrechte", pl: "Prawa człowieka" },
  basicLaw: { en: "Basic Law", de: "Grundgesetz", pl: "Ustawa Zasadnicza" },
  article1: { en: "Article 1", de: "Artikel 1", pl: "Artykuł 1" },
  dignity: { en: "Dignity", de: "Würde", pl: "Godność" },
} as const;

/** Width of a term chip for a label: the chip text is large, so grow the pill with the word. */
function chipWidth(text: string): number {
  return Math.max(160, text.length * 15 + 56);
}

interface PictureProps {
  x?: number;
  y?: number;
  size?: number;
}

/* ---------- pictures (flat, kit tokens, drawn in a 100 x 100 box) ---------- */

/** A small brass square set in a stone pavement slab. */
export function BrassStone({
  x = 0,
  y = 0,
  size = 100,
  engraved = false,
}: PictureProps & { engraved?: boolean }) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="6"
        y="14"
        width="88"
        height="72"
        rx="8"
        fill="var(--color-stone-locked)"
        stroke="var(--color-stone-locked-shadow)"
        strokeWidth="4"
      />
      <rect
        x="24"
        y="26"
        width="52"
        height="48"
        rx="4"
        fill="var(--color-sun)"
        stroke="var(--color-sun-shadow)"
        strokeWidth="4"
      />
      {engraved && (
        <path
          d="M33 40 H67 M33 50 H67 M33 60 H55"
          stroke="var(--color-ink)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      )}
    </Box>
  );
}

export function House({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="16"
        y="42"
        width="68"
        height="46"
        fill="var(--color-accent-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M8 46 L50 12 L92 46 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="42"
        y="60"
        width="16"
        height="28"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <rect
        x="22"
        y="52"
        width="14"
        height="14"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <rect
        x="64"
        y="52"
        width="14"
        height="14"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
    </Box>
  );
}

export function Newspaper({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="12"
        y="18"
        width="76"
        height="64"
        rx="6"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="22" y="28" width="56" height="12" rx="3" fill="var(--color-teal)" />
      <path
        d="M22 52 H46 M22 62 H46 M22 72 H46 M56 52 H78 M56 62 H78 M56 72 H78"
        stroke="var(--color-ink-muted)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function Radio({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <path d="M30 34 L70 8" stroke="var(--color-ink)" strokeWidth="4" strokeLinecap="round" />
      <rect
        x="10"
        y="32"
        width="80"
        height="52"
        rx="10"
        fill="var(--color-accent-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <circle
        cx="36"
        cy="58"
        r="14"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <circle cx="36" cy="58" r="4" fill="var(--color-ink)" />
      <path
        d="M62 48 H80 M62 58 H80 M62 68 H80"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function BallotBox({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="14"
        y="36"
        width="72"
        height="50"
        rx="6"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="32" y="44" width="36" height="7" rx="3.5" fill="var(--color-ink)" />
      <rect
        x="32"
        y="8"
        width="36"
        height="36"
        rx="3"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <path
        d="M40 26 L47 33 L60 16"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
}

/** A big "no" drawn over a picture, in the kit accent colour. */
function Cross({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-accent)" strokeWidth="9" />
      <path d="M22 22 L78 78" stroke="var(--color-accent)" strokeWidth="9" strokeLinecap="round" />
    </Box>
  );
}

export function Megaphone({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <path
        d="M14 38 H34 L74 14 V86 L34 62 H14 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M34 62 L40 88 H54 L48 66"
        fill="var(--color-ink-muted)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M82 34 Q92 50 82 66"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** Broken walls: what is left of buildings after the war. */
export function Ruins({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <path
        d="M6 90 V54 L22 40 V62 L34 50 V90 Z"
        fill="var(--color-stone-locked)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M40 90 V30 L56 18 L58 44 L70 36 V90 Z"
        fill="var(--color-stone-locked-shadow)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M76 90 V58 L94 66 V90 Z"
        fill="var(--color-stone-locked)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="46" y="52" width="12" height="12" fill="var(--color-ground)" />
    </Box>
  );
}

export function Globe({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="var(--color-river)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M30 30 C42 24 52 34 46 44 C40 54 28 50 26 42 Z M58 56 C70 52 76 62 70 72 C62 78 54 70 58 56 Z"
        fill="var(--color-meadow)"
      />
      <ellipse
        cx="50"
        cy="50"
        rx="18"
        ry="40"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="2.5"
      />
      <path d="M10 50 H90" stroke="var(--color-surface)" strokeWidth="2.5" />
    </Box>
  );
}

export function Rose({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <path d="M50 52 V94" stroke="var(--color-teal)" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M50 80 C62 70 74 74 76 66 C66 62 54 68 50 80 Z"
        fill="var(--color-teal)"
        stroke="var(--color-teal-shadow)"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {[
        [50, 20],
        [72, 34],
        [64, 58],
        [36, 58],
        [28, 34],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          cx={cx}
          cy={cy}
          r="17"
          fill="var(--color-surface)"
          stroke="var(--color-ink)"
          strokeWidth="3.5"
        />
      ))}
      <circle
        cx="50"
        cy="42"
        r="13"
        fill="var(--color-surface-sunken)"
        stroke="var(--color-ink)"
        strokeWidth="3.5"
      />
      <path
        d="M44 42 C46 36 54 36 56 42 C54 47 46 47 44 42 Z"
        fill="none"
        stroke="var(--color-ink-muted)"
        strokeWidth="2.5"
      />
    </Box>
  );
}

export function Leaflet({
  x = 0,
  y = 0,
  size = 100,
  rotate = 0,
}: PictureProps & { rotate?: number }) {
  return (
    <Box x={x} y={y} size={size}>
      <g transform={`rotate(${rotate} 50 50)`}>
        <rect
          x="22"
          y="12"
          width="56"
          height="76"
          rx="5"
          fill="var(--color-surface)"
          stroke="var(--color-ink)"
          strokeWidth="4"
        />
        <path
          d="M32 30 H68 M32 42 H68 M32 54 H68 M32 66 H54"
          stroke="var(--color-ink-muted)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </Box>
  );
}

/** A list of rights with ticks. */
export function Scroll({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="16"
        y="14"
        width="68"
        height="72"
        rx="8"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M28 30 L34 36 L44 24 M28 52 L34 58 L44 46 M28 74 L34 80 L44 68"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M54 30 H72 M54 52 H72 M54 74 H72"
        stroke="var(--color-ink-muted)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function Book({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <rect
        x="16"
        y="10"
        width="68"
        height="80"
        rx="6"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="16" y="10" width="12" height="80" fill="var(--color-teal-shadow)" />
      <rect
        x="38"
        y="24"
        width="34"
        height="22"
        rx="4"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
      <path
        d="M40 62 H72 M40 74 H62"
        stroke="var(--color-sun-tint)"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </Box>
  );
}

/** The shield of human dignity, with a heart. */
export function Shield({
  x = 0,
  y = 0,
  size = 100,
  glow = false,
}: PictureProps & { glow?: boolean }) {
  return (
    <Box x={x} y={y} size={size}>
      {glow && <circle cx="50" cy="50" r="52" fill="var(--color-sun-tint)" />}
      <path
        d="M50 8 L86 20 V50 C86 70 70 84 50 92 C30 84 14 70 14 50 V20 Z"
        fill="var(--color-sun)"
        stroke="var(--color-sun-shadow)"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M50 68 C34 56 34 40 44 38 C48 37 50 40 50 42 C50 40 52 37 56 38 C66 40 66 56 50 68 Z"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </Box>
  );
}

export function Scales({ x = 0, y = 0, size = 100 }: PictureProps) {
  return (
    <Box x={x} y={y} size={size}>
      <path
        d="M50 14 V86 M30 88 H70"
        stroke="var(--color-ink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M16 30 H84" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M16 30 L6 56 H26 Z M84 30 L74 56 H94 Z"
        fill="var(--color-sun)"
        stroke="var(--color-ink)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </Box>
  );
}

/** A year on a plaque, for a timeline. */
function Plaque({
  x,
  y,
  w = 130,
  children,
}: {
  x: number;
  y: number;
  w?: number;
  children: string;
}) {
  return (
    <Pop x={x} y={y}>
      <rect
        width={w}
        height="56"
        rx="16"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <text className="diagram-name" x={w / 2} y="37" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

function Flag({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <Pop x={x} y={y}>
      <path d="M0 0 V70" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M2 4 H46 L38 20 L46 36 H2 Z"
        fill={color}
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
    </Pop>
  );
}

function Term({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <TermChip x={x} y={y} w={chipWidth(text)}>
      {text}
    </TermChip>
  );
}

/** A cast person standing on the ground: `foot` is the y of the feet. */
function Stand({
  who,
  x,
  foot,
  size,
  mood = "happy",
}: {
  who: CastName;
  x: number;
  foot: number;
  size: number;
  mood?: Mood;
}) {
  return (
    <Pop x={x} y={foot - size}>
      <CastPerson who={who} mood={mood} size={size} />
    </Pop>
  );
}

/* ---------- story diagrams ---------- */

export function StolpersteinDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A girl finds a brass stone in the pavement">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 196 H640 V280 H0 Z" fill="var(--color-stone-locked)" />
      <path d="M0 196 H640" stroke="var(--color-stone-locked-shadow)" strokeWidth="6" />
      {step >= 3 && (
        <Pop x={414} y={34}>
          <House size={200} />
        </Pop>
      )}
      {step >= 1 && <Stand who="Mira" x={36} foot={262} size={210} />}
      {step >= 2 && (
        <Pop x={236} y={172}>
          <BrassStone size={124} engraved={step >= 3} />
        </Pop>
      )}
      {step >= 2 && <Term x={196} y={30} text={copy.stolperstein[lang]} />}
      {step >= 4 && (
        <Pop x={282} y={96}>
          <Magnifier size={120} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

export function RiseDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Hard times, big promises, and an end to voting">
      <rect width="640" height="280" rx="28" fill="var(--color-surface-sunken)" />
      <path d="M0 228 C150 208 380 244 640 218 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && <Stand who="Pim" x={4} foot={262} size={200} mood="sad" />}
      {step >= 1 && <Stand who="Pip" x={98} foot={264} size={180} mood="sad" />}
      {step >= 2 && (
        <Pop x={246} y={150}>
          <Megaphone size={116} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={250} y={34}>
          <path
            d="M0 0 H100 a18 18 0 0 1 18 18 V50 a18 18 0 0 1 -18 18 H44 L30 100 L26 68 H0 a18 18 0 0 1 -18 -18 V18 a18 18 0 0 1 18 -18 Z"
            transform="translate(18 0)"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M68 14 L75 31 L93 33 L80 45 L84 62 L68 53 L52 62 L56 45 L43 33 L61 31 Z"
            fill="var(--color-sun)"
            stroke="var(--color-sun-shadow)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={462} y={100}>
          <BallotBox size={150} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={488} y={118}>
          <Cross size={100} />
        </Pop>
      )}
      {step >= 4 && <Term x={394} y={12} text={copy.dictatorship[lang]} />}
    </DiagramCanvas>
  );
}

export function OneVoiceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Closed newspapers, one-sided radio, and lost rights">
      <rect width="640" height="280" rx="28" fill="var(--color-sun-tint)" />
      <path d="M0 230 C160 212 400 246 640 220 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 4 && (
        <Pop x={414} y={188}>
          <path
            d="M0 22 H214 M14 4 V46 M62 4 V46 M110 4 V46 M158 4 V46 M202 4 V46"
            stroke="var(--color-ink)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </Pop>
      )}
      {step >= 1 && (
        <Pop x={30} y={84}>
          <Newspaper size={150} />
        </Pop>
      )}
      {step >= 1 && (
        <Pop x={50} y={104}>
          <Cross size={110} />
        </Pop>
      )}
      {step >= 2 && (
        <Pop x={216} y={100}>
          <Radio size={140} />
        </Pop>
      )}
      {step >= 2 && (
        <path
          className="pop"
          d="M366 126 Q386 156 366 186 M386 112 Q416 156 386 200"
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      )}
      {step >= 3 && <Term x={200} y={18} text={copy.propaganda[lang]} />}
      {step >= 4 && <Stand who="Maya" x={418} foot={252} size={180} mood="sad" />}
      {step >= 4 && <Stand who="Leo" x={514} foot={254} size={170} mood="sad" />}
    </DiagramCanvas>
  );
}

export function WarDiagram({ step }: DiagramProps) {
  return (
    <DiagramCanvas label="A timeline from 1939 to 1945 with ruined buildings">
      <rect width="640" height="280" rx="28" fill="var(--color-surface-sunken)" />
      <path d="M0 232 C180 218 420 248 640 224 V280 H0 Z" fill="var(--color-stone-locked)" />
      {step >= 1 && (
        <Plaque x={46} y={20}>
          1939
        </Plaque>
      )}
      {step >= 5 && (
        <Plaque x={464} y={20}>
          1945
        </Plaque>
      )}
      {step >= 5 && <Arrow from={[190, 48]} to={[452, 48]} color="var(--color-accent)" />}
      {step >= 2 && (
        <Pop x={30} y={104}>
          <Globe size={140} />
        </Pop>
      )}
      {step >= 3 && (
        <Pop x={190} y={88}>
          <Ruins size={200} />
        </Pop>
      )}
      {step >= 4 && <Stand who="Pip" x={392} foot={262} size={190} mood="sad" />}
      {step >= 4 && <Stand who="Pim" x={494} foot={264} size={180} mood="sad" />}
    </DiagramCanvas>
  );
}

export function WhiteRoseDiagram({ lang, step }: DiagramProps) {
  const mood = step >= 2 ? "think" : "happy";
  return (
    <DiagramCanvas label="Two students make a secret group and print leaflets">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 226 C150 208 400 242 640 214 V280 H0 Z" fill="var(--color-meadow)" />
      {step >= 1 && <Stand who="Pip" x={8} foot={246} size={200} mood={mood} />}
      {step >= 1 && <Stand who="Clara" x={104} foot={248} size={190} mood={mood} />}
      {step >= 1 && (
        <Label x={104} y={272}>
          Hans
        </Label>
      )}
      {step >= 1 && (
        <Label x={200} y={272}>
          Sophie
        </Label>
      )}
      {step >= 3 && (
        <Pop x={282} y={72}>
          <Rose size={170} />
        </Pop>
      )}
      {step >= 3 && (
        <Label x={367} y={272}>
          {copy.whiteRose[lang]}
        </Label>
      )}
      {step >= 4 && (
        <Pop x={462} y={78}>
          <Leaflet size={110} rotate={-12} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={532} y={110}>
          <Leaflet size={104} rotate={10} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={480} y={150}>
          <Leaflet size={96} rotate={4} />
        </Pop>
      )}
      {step >= 5 && <Term x={190} y={8} text={copy.courage[lang]} />}
    </DiagramCanvas>
  );
}

export function UnitedNationsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Countries meet, found the United Nations and write human rights">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 232 C170 214 410 248 640 222 V280 H0 Z" fill="var(--color-meadow)" />
      {step >= 2 && <Flag x={26} y={150} color="var(--color-accent)" />}
      {step >= 2 && <Flag x={526} y={142} color="var(--color-teal)" />}
      {step >= 2 && <Flag x={584} y={156} color="var(--color-sun)" />}
      {step >= 1 && (
        <Pop x={236} y={92}>
          <Globe size={168} />
        </Pop>
      )}
      {step >= 3 && <Term x={8} y={14} text={copy.un[lang]} />}
      {step >= 4 && (
        <Pop x={404} y={138}>
          <Scroll size={120} />
        </Pop>
      )}
      {step >= 5 && <Stand who="Mira" x={74} foot={262} size={170} />}
      {step >= 5 && <Stand who="Leo" x={146} foot={264} size={160} />}
      {step >= 5 && <Term x={350} y={14} text={copy.rights[lang]} />}
    </DiagramCanvas>
  );
}

export function BasicLawDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="The Basic Law, human dignity, and the brass stone">
      <rect width="640" height="280" rx="28" fill="var(--color-sun-tint)" />
      <path d="M0 220 H640 V280 H0 Z" fill="var(--color-stone-locked)" />
      <path d="M0 220 H640" stroke="var(--color-stone-locked-shadow)" strokeWidth="6" />
      {step >= 1 && (
        <Pop x={30} y={86}>
          <Book size={140} />
        </Pop>
      )}
      {step >= 1 && (
        <Label x={100} y={256}>
          {copy.basicLaw[lang]}
        </Label>
      )}
      {step >= 2 && (
        <Pop x={216} y={70}>
          <Shield size={156} glow={step >= 5} />
        </Pop>
      )}
      {step >= 2 && (
        <Label x={294} y={256}>
          {copy.article1[lang]}
        </Label>
      )}
      {step >= 3 && <Term x={196} y={10} text={copy.dignity[lang]} />}
      {step >= 4 && <Stand who="Mira" x={380} foot={246} size={200} />}
      {step >= 4 && (
        <Pop x={514} y={158}>
          <BrassStone size={110} engraved />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
