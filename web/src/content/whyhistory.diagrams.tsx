import { CastPerson } from "../components/cast";
import { Arrow, Bubble, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import { Box, Clock, Magnifier, NoSign, Shoe } from "../components/icons";
import type { DiagramProps } from "../lesson/types";

const copy = {
  history: { en: "History", de: "Geschichte", pl: "Historia" },
  primary: { en: "Primary source", de: "Primärquelle", pl: "Źródło pierwotne" },
  remember: {
    en: "Erinnerungskultur",
    de: "Erinnerungskultur",
    pl: "Erinnerungskultur",
  },
  longAgo: { en: "Long ago", de: "Früher", pl: "Dawniej" },
  today: { en: "Today", de: "Heute", pl: "Dziś" },
  madeThen: { en: "Made then", de: "Von damals", pl: "Z tamtych lat" },
  madeLater: { en: "Made later", de: "Später gemacht", pl: "Zrobione później" },
  worked: { en: "Worked well", de: "Hat geklappt", pl: "Udało się" },
  trouble: { en: "Trouble", de: "Ärger", pl: "Kłopoty" },
  wise: { en: "Wiser choices", de: "Klügere Wahl", pl: "Mądry wybór" },
  yourPage: { en: "Your page", de: "Deine Seite", pl: "Twoja strona" },
} as const;

/* Small pictures in the kit style: flat shapes, ink outline, kit colour tokens. */

type PictureProps = { x?: number; y?: number; size?: number };

export function DiaryPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <rect
        x="20"
        y="10"
        width="60"
        height="80"
        rx="8"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect x="70" y="12" width="8" height="76" fill="var(--color-accent-shadow)" />
      <rect x="30" y="24" width="36" height="26" rx="4" fill="var(--color-sun-tint)" />
      <path
        d="M36 33 H60 M36 42 H52"
        stroke="var(--color-ink)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        x="30"
        y="62"
        width="36"
        height="9"
        rx="4.5"
        fill="var(--color-sun)"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
      />
    </Box>
  );
}

export function MapPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <path
        d="M8 26 L35 16 L65 28 L92 18 V74 L65 84 L35 72 L8 82 Z"
        fill="var(--color-sun-tint)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M35 16 V72 M65 28 V84" stroke="var(--color-ink-muted)" strokeWidth="2.5" />
      <path
        d="M16 66 C28 44 44 66 56 48 S72 42 78 36"
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 9"
      />
      <path
        d="M72 28 L84 40 M84 28 L72 40"
        stroke="var(--color-accent)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function SealPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <rect
        x="40"
        y="8"
        width="20"
        height="34"
        rx="9"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect
        x="26"
        y="40"
        width="48"
        height="14"
        rx="7"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <circle
        cx="50"
        cy="76"
        r="17"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <circle cx="50" cy="76" r="9" fill="none" stroke="var(--color-sun-tint)" strokeWidth="3" />
    </Box>
  );
}

export function BookPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <path
        d="M6 28 C26 18 42 22 50 30 C58 22 74 18 94 28 V82 C74 72 58 76 50 84 C42 76 26 72 6 82 Z"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M12 32 C28 25 42 28 47 34 V76 C42 71 28 69 12 76 Z M53 34 C58 28 72 25 88 32 V76 C72 69 58 71 53 76 Z"
        fill="var(--color-surface)"
      />
      <path
        d="M20 42 H40 M20 52 H40 M60 42 H80 M60 52 H80"
        stroke="var(--color-ink-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Box>
  );
}

export function FilmPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <rect
        x="12"
        y="40"
        width="76"
        height="46"
        rx="6"
        fill="var(--color-teal-shadow)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <rect
        x="12"
        y="20"
        width="76"
        height="18"
        rx="5"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M30 20 L22 38 M48 20 L40 38 M66 20 L58 38 M84 20 L76 38"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <path d="M44 51 V75 L66 63 Z" fill="var(--color-sun)" />
    </Box>
  );
}

export function TickPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <circle
        cx="50"
        cy="50"
        r="40"
        fill="var(--color-teal)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <path
        d="M30 52 L45 66 L72 36"
        fill="none"
        stroke="var(--color-surface)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Box>
  );
}

function BridgePicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <path
        d="M2 62 C22 30 78 30 98 62 V78 H74 C74 54 26 54 26 78 H2 Z"
        fill="var(--color-stone-locked)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M10 56 C28 36 72 36 90 56"
        fill="none"
        stroke="var(--color-ink-muted)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M2 88 C18 82 30 94 50 88 S82 82 98 88"
        fill="none"
        stroke="var(--color-river)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Box>
  );
}

function MemorialPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <path
        d="M50 56 C16 36 26 8 44 14 C48 15 50 20 50 20 C50 20 52 15 56 14 C74 8 84 36 50 56 Z"
        fill="var(--color-accent)"
        stroke="var(--color-ink)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect
        x="26"
        y="58"
        width="48"
        height="30"
        rx="6"
        fill="var(--color-stone-locked)"
        stroke="var(--color-ink)"
        strokeWidth="4"
      />
      <path
        d="M36 68 H64 M36 78 H54"
        stroke="var(--color-ink-muted)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="16" y="86" width="68" height="8" rx="4" fill="var(--color-ink-muted)" />
    </Box>
  );
}

function FlowerPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <path d="M50 94 V48" stroke="var(--color-teal)" strokeWidth="6" strokeLinecap="round" />
      <path d="M50 78 C36 76 30 68 28 60 C42 60 48 68 50 78 Z" fill="var(--color-teal)" />
      <g fill="var(--color-accent)" stroke="var(--color-ink)" strokeWidth="3">
        <circle cx="50" cy="24" r="12" />
        <circle cx="68" cy="38" r="12" />
        <circle cx="32" cy="38" r="12" />
      </g>
      <circle
        cx="50"
        cy="38"
        r="11"
        fill="var(--color-sun)"
        stroke="var(--color-ink)"
        strokeWidth="3"
      />
    </Box>
  );
}

function CompassPicture(pos: PictureProps) {
  return (
    <Box {...pos}>
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="var(--color-surface)"
        stroke="var(--color-ink)"
        strokeWidth="5"
      />
      <path
        d="M50 12 V20 M50 80 V88 M12 50 H20 M80 50 H88"
        stroke="var(--color-ink-muted)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M50 20 L60 50 L40 50 Z" fill="var(--color-accent)" />
      <path d="M50 80 L60 50 L40 50 Z" fill="var(--color-teal)" />
      <circle cx="50" cy="50" r="5" fill="var(--color-ink)" />
    </Box>
  );
}

/** A speech bubble holding three short lines of writing: one person's story. */
function StoryLines({ x, y, w = 120 }: { x: number; y: number; w?: number }) {
  return (
    <Bubble x={x} y={y} w={w} h={62} tail="bottom-left">
      <path
        d={`M20 20 H${w - 20} M20 34 H${w - 20} M20 48 H${w - 50}`}
        stroke="var(--color-ink-muted)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Bubble>
  );
}

function MuseumBackdrop() {
  return (
    <>
      <rect width="640" height="280" rx="28" fill="var(--color-sun-tint)" />
      <rect
        x="330"
        y="22"
        width="92"
        height="68"
        rx="8"
        fill="var(--color-surface)"
        stroke="var(--color-choice-shadow)"
        strokeWidth="5"
      />
      <path d="M342 76 L366 50 L384 66 L398 56 L410 76 Z" fill="var(--color-river-light)" />
      <rect
        x="470"
        y="34"
        width="76"
        height="54"
        rx="8"
        fill="var(--color-surface)"
        stroke="var(--color-choice-shadow)"
        strokeWidth="5"
      />
      <circle cx="508" cy="60" r="14" fill="var(--color-meadow)" />
      <path d="M0 222 C150 204 400 238 640 210 V280 H0 Z" fill="var(--color-ground)" />
    </>
  );
}

/** Beat 1: a child finds an old box in the museum. */
export function MuseumBoxDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A visitor finds old things in a museum">
      <MuseumBackdrop />
      {step >= 1 && (
        <Pop x={30} y={86}>
          <CastPerson who="Mira" mood="happy" size={164} />
        </Pop>
      )}
      <rect x="210" y="206" width="250" height="16" rx="8" fill="var(--color-sun-shadow)" />
      {step >= 2 && (
        <>
          <Pop x={224} y={120}>
            <DiaryPicture size={86} />
          </Pop>
          <Pop x={316} y={124}>
            <Shoe size={86} />
          </Pop>
          <Pop x={394} y={120}>
            <MapPicture size={86} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Pop x={520} y={112}>
          <Clock size={76} />
        </Pop>
      )}
      {step >= 3 && (
        <Label x={558} y={236}>
          {copy.longAgo[lang]}
        </Label>
      )}
      {step >= 4 && (
        <Bubble x={150} y={20} w={84} h={64} thought tail="bottom-left">
          <text x="42" y="48" textAnchor="middle" className="diagram-name" fontSize="38">
            ?
          </text>
        </Bubble>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: history connects people long ago with people today. */
export function HistoryDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="History links people long ago with today">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 222 C150 204 400 238 640 210 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <TermChip x={210} y={20} w={220}>
          {copy.history[lang]}
        </TermChip>
      )}
      {step >= 2 && (
        <Pop x={30} y={70}>
          <CastPerson who="Moss" mood="happy" size={164} />
        </Pop>
      )}
      {step >= 2 && (
        <Label x={112} y={268}>
          {copy.longAgo[lang]}
        </Label>
      )}
      {step >= 3 && (
        <Pop x={246} y={120}>
          <BridgePicture size={148} />
        </Pop>
      )}
      {step >= 3 && <Arrow from={[190, 170]} to={[238, 170]} color="var(--color-teal)" />}
      {step >= 4 && (
        <Pop x={450} y={70}>
          <CastPerson who="Mira" mood="happy" size={164} />
        </Pop>
      )}
      {step >= 4 && (
        <Label x={532} y={268}>
          {copy.today[lang]}
        </Label>
      )}
      {step >= 4 && <Arrow from={[404, 170]} to={[452, 170]} color="var(--color-teal)" />}
    </DiagramCanvas>
  );
}

/** Beat 3: primary sources are made at the time. */
export function PrimarySourceDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="Clues made at the time are primary sources">
      <rect width="640" height="280" rx="28" fill="var(--color-surface-sunken)" />
      <path d="M0 226 C150 208 400 242 640 214 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <TermChip x={150} y={20} w={340}>
          {copy.primary[lang]}
        </TermChip>
      )}
      {step >= 2 && (
        <>
          <Pop x={50} y={104}>
            <DiaryPicture size={104} />
          </Pop>
          <Pop x={168} y={108}>
            <Shoe size={100} />
          </Pop>
          <Pop x={116} y={90}>
            <TickPicture size={52} />
          </Pop>
          <Label x={160} y={254}>
            {copy.madeThen[lang]}
          </Label>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={350} y={108}>
            <BookPicture size={104} />
          </Pop>
          <Pop x={350} y={108}>
            <NoSign size={104} />
          </Pop>
          <Label x={402} y={254}>
            {copy.madeLater[lang]}
          </Label>
        </>
      )}
      {step >= 4 && (
        <Pop x={490} y={96}>
          <CastPerson who="Moss" mood="think" size={140} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={474} y={126}>
          <Magnifier size={70} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: historians compare clues from different people. */
export function CompareDiagram({ step }: DiagramProps) {
  const people = [
    { who: "Pip", x: 46, bubble: 100 },
    { who: "Maya", x: 240, bubble: 294 },
    { who: "Luca", x: 434, bubble: 488 },
  ] as const;
  return (
    <DiagramCanvas label="Three people tell their stories and historians compare them">
      <rect width="640" height="280" rx="28" fill="var(--color-meadow)" />
      <path d="M0 226 C150 208 400 242 640 214 V280 H0 Z" fill="var(--color-ground)" />
      {people.map((person, index) =>
        step >= (index === 0 ? 1 : 2) ? (
          <g key={person.who}>
            <Pop x={person.x} y={88}>
              <CastPerson who={person.who} mood="think" size={160} />
            </Pop>
            <StoryLines x={person.bubble} y={22} w={110} />
            {step >= 3 && (
              <Pop x={person.bubble + 82} y={0}>
                <TickPicture size={46} />
              </Pop>
            )}
          </g>
        ) : null,
      )}
      {step >= 4 && (
        <Pop x={172} y={150}>
          <Magnifier size={92} />
        </Pop>
      )}
      {step >= 4 && (
        <Pop x={366} y={150}>
          <Magnifier size={92} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: remembering good and sad times honestly. */
export function RememberDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="People remember proud and sad times together">
      <rect width="640" height="280" rx="28" fill="var(--color-accent-tint)" />
      <path d="M0 226 C150 208 400 242 640 214 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <>
          <Pop x={4} y={92}>
            <CastPerson who="Clara" mood="happy" size={156} />
          </Pop>
          <Pop x={104} y={92}>
            <CastPerson who="Pip" mood="sad" size={156} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <TermChip x={170} y={18} w={300}>
          {copy.remember[lang]}
        </TermChip>
      )}
      {step >= 3 && (
        <>
          <Pop x={300} y={84}>
            <MemorialPicture size={150} />
          </Pop>
          <Pop x={242} y={158}>
            <FlowerPicture size={74} />
          </Pop>
        </>
      )}
      {step >= 4 && (
        <Pop x={484} y={88}>
          <CastPerson who="Mira" mood="think" size={160} />
        </Pop>
      )}
      {step >= 4 && <Arrow from={[452, 168]} to={[490, 168]} color="var(--color-teal)" />}
    </DiagramCanvas>
  );
}

/** Beat 6: history as a compass for choices. */
export function CompassDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A compass points to the choices that worked and the ones that led to trouble">
      <rect width="640" height="280" rx="28" fill="var(--color-teal-tint)" />
      <path d="M0 226 C150 208 400 242 640 214 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 1 && (
        <>
          <Pop x={24} y={88}>
            <CastPerson who="Mira" mood={step >= 4 ? "happy" : "think"} size={164} />
          </Pop>
          <Pop x={196} y={70}>
            <CompassPicture size={136} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Arrow from={[344, 116]} to={[452, 66]} color="var(--color-teal)" />
          <Pop x={470} y={14}>
            <TickPicture size={66} />
          </Pop>
          <Label x={503} y={110}>
            {copy.worked[lang]}
          </Label>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[344, 152]} to={[452, 196]} color="var(--color-accent)" />
          <Pop x={470} y={150}>
            <NoSign size={66} />
          </Pop>
          <Label x={503} y={246}>
            {copy.trouble[lang]}
          </Label>
        </>
      )}
      {step >= 4 && (
        <Label x={264} y={256} term>
          {copy.wise[lang]}
        </Label>
      )}
    </DiagramCanvas>
  );
}

/** Beat 7: what you do ripples forward. */
export function RipplesDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A kind act spreads in ripples to people in the future">
      <rect width="640" height="280" rx="28" fill="var(--color-river-light)" opacity="0.55" />
      <path d="M0 232 C150 214 400 246 640 220 V280 H0 Z" fill="var(--color-ground)" />
      {step >= 2 && (
        <g
          fill="none"
          stroke="var(--color-sea)"
          strokeWidth="5"
          strokeLinecap="round"
          className="pop"
        >
          <ellipse cx="300" cy="226" rx="60" ry="14" />
          <ellipse cx="300" cy="226" rx="130" ry="24" opacity="0.7" />
          <ellipse cx="300" cy="226" rx="210" ry="34" opacity="0.4" />
        </g>
      )}
      {step >= 1 && (
        <Pop x={226} y={86}>
          <CastPerson who="Mira" mood="happy" size={150} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={40} y={70}>
            <DiaryPicture size={110} />
          </Pop>
          <Label x={95} y={206}>
            {copy.yourPage[lang]}
          </Label>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop x={440} y={104}>
            <CastPerson who="Pip" mood="happy" size={118} />
          </Pop>
          <Pop x={534} y={104}>
            <CastPerson who="Pim" mood="happy" size={118} />
          </Pop>
          <Arrow from={[386, 168]} to={[438, 168]} color="var(--color-teal)" />
        </>
      )}
    </DiagramCanvas>
  );
}
