import type { ReactNode } from "react";
import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Label, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";
import type { Lang } from "../progress";

type Words = Record<Lang, string>;

const copy = {
  days: { en: "Days", de: "Tage", pl: "Dni" },
  packet: { en: "Packet", de: "Paket", pl: "Pakiet" },
  packetSwitching: {
    en: "Packet switching",
    de: "Paketvermittlung",
    pl: "Komutacja pakietów",
  },
  router: { en: "Router", de: "Router", pl: "Router" },
  web: { en: "World Wide Web", de: "World Wide Web", pl: "World Wide Web" },
  browser: { en: "Browser", de: "Browser", pl: "Przeglądarka" },
  webLabel: { en: "Web", de: "Web", pl: "Web" },
  internetLabel: { en: "Internet", de: "Internet", pl: "Internet" },
  fiber: { en: "Optical fiber", de: "Glasfaser", pl: "Światłowód" },
  anjali: { en: "Anjali", de: "Lena", pl: "Maja" },
  friend: { en: "Arjun", de: "Jonas", pl: "Jan" },
} as const satisfies Record<string, Words>;

/** Names of the story friends, shared with the toy. */
export const GIRL_NAME: Words = copy.anjali;
export const FRIEND_NAME: Words = copy.friend;

const INK = "var(--color-ink)";

function Scene({ tint = "var(--color-teal-tint)" }: { tint?: string }) {
  return <rect width="640" height="280" rx="28" fill={tint} />;
}

/** One third of the story drawing: sun, tree or house on a meadow. `n` is 1, 2 or 3. */
export function PicTile({
  x = 0,
  y = 0,
  w = 44,
  h = 60,
  n,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  n: 1 | 2 | 3;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={4} fill="var(--color-surface)" />
      <rect width={w} height={h * 0.72} rx={4} fill="var(--color-teal-tint)" />
      <rect y={h * 0.72} width={w} height={h * 0.28} fill="var(--color-meadow)" />
      {n === 1 && <circle cx={w * 0.55} cy={h * 0.3} r={h * 0.16} fill="var(--color-sun)" />}
      {n === 2 && (
        <g>
          <rect
            x={w * 0.44}
            y={h * 0.5}
            width={w * 0.12}
            height={h * 0.26}
            fill="var(--color-accent-shadow)"
          />
          <circle cx={w * 0.5} cy={h * 0.42} r={w * 0.28} fill="var(--color-teal)" />
        </g>
      )}
      {n === 3 && (
        <g>
          <rect
            x={w * 0.2}
            y={h * 0.5}
            width={w * 0.6}
            height={h * 0.28}
            fill="var(--color-accent-tint)"
            stroke={INK}
            strokeWidth={1.5}
          />
          <path
            d={`M${w * 0.14} ${h * 0.5} L${w * 0.5} ${h * 0.26} L${w * 0.86} ${h * 0.5} Z`}
            fill="var(--color-accent)"
          />
        </g>
      )}
      <rect width={w} height={h} rx={4} fill="none" stroke={INK} strokeWidth={2} />
    </g>
  );
}

/** The whole drawing: three tiles side by side. */
export function FullPicture({
  x = 0,
  y = 0,
  w = 44,
  h = 60,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <PicTile x={0} y={0} w={w} h={h} n={1} />
      <PicTile x={w} y={0} w={w} h={h} n={2} />
      <PicTile x={w * 2} y={0} w={w} h={h} n={3} />
    </g>
  );
}

/** A packet: one tile with its number on a round badge. */
export function Packet({
  x = 0,
  y = 0,
  n,
  w = 44,
  h = 60,
  numbered = true,
}: {
  x?: number;
  y?: number;
  n: 1 | 2 | 3;
  w?: number;
  h?: number;
  numbered?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <PicTile w={w} h={h} n={n} />
      {numbered && (
        <g>
          <circle cx={4} cy={4} r={11} fill="var(--color-accent)" stroke={INK} strokeWidth={2} />
          <text className="internet-num" x={4} y={9.5} textAnchor="middle">
            {n}
          </text>
        </g>
      )}
    </g>
  );
}

/** A small address tag with a house on it. */
function AddressTag({ x, y, w = 44 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={20}
        rx={6}
        fill="var(--color-sun-tint)"
        stroke={INK}
        strokeWidth={1.5}
      />
      <path
        d={`M${w / 2 - 7} 11 L${w / 2} 4 L${w / 2 + 7} 11 V16 H${w / 2 - 7} Z`}
        fill="var(--color-accent)"
        stroke={INK}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A desktop computer. Draw the screen picture as children, in the screen's own coordinates. */
export function Computer({
  x = 0,
  y = 0,
  w = 96,
  children,
}: {
  x?: number;
  y?: number;
  w?: number;
  children?: ReactNode;
}) {
  const h = w * 0.72;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={w * 0.43} y={h} width={w * 0.14} height={10} fill="var(--color-ink-muted)" />
      <rect x={w * 0.27} y={h + 8} width={w * 0.46} height={8} rx={4} fill={INK} />
      <rect width={w} height={h} rx={10} fill={INK} />
      <rect x={6} y={6} width={w - 12} height={h - 12} rx={5} fill="var(--color-surface)" />
      {children}
    </g>
  );
}

function Router({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M14 0 L8 -14 M42 0 L48 -14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      <rect width={56} height={34} rx={10} fill="var(--color-teal)" stroke={INK} strokeWidth={3} />
      <circle cx={16} cy={17} r={4} fill="var(--color-sun)" />
      <circle cx={28} cy={17} r={4} fill="var(--color-sun)" />
      <circle cx={40} cy={17} r={4} fill="var(--color-sun)" />
    </g>
  );
}

function Room({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx={18}
        fill="var(--color-surface)"
        stroke="var(--color-choice-border)"
        strokeWidth={4}
      />
      <rect
        x={0}
        y={h - 40}
        width={w}
        height={40}
        rx={18}
        fill="var(--color-surface-sunken)"
        stroke="none"
      />
    </g>
  );
}

function Reel({ x, y, size = 60 }: { x: number; y: number; size?: number }) {
  const r = size / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x={-size * 0.62}
        y={-size * 0.62}
        width={size * 1.24}
        height={size * 1.24}
        rx={10}
        fill="var(--color-accent-tint)"
        stroke={INK}
        strokeWidth={3}
      />
      <circle r={r} fill={INK} />
      <circle r={r * 0.62} fill="var(--color-ground)" />
      <circle r={r * 0.2} fill={INK} />
      <path
        d={`M0 ${-r * 0.62} V${r * 0.62} M${-r * 0.62} 0 H${r * 0.62}`}
        stroke={INK}
        strokeWidth={3}
      />
    </g>
  );
}

function Clock({ x, y, r = 24 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--color-surface)" stroke={INK} strokeWidth={4} />
      <path
        d={`M0 ${-r * 0.6} V0 L${r * 0.45} ${r * 0.25}`}
        fill="none"
        stroke={INK}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function PageIcon({ x, y, w = 38, h = 48 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={6} fill="var(--color-surface)" stroke={INK} strokeWidth={3} />
      <path
        d={`M8 12 H${w - 8} M8 22 H${w - 8} M8 32 H${w - 16}`}
        stroke="var(--color-ink-subtle)"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  );
}

function Cross({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={15} fill="var(--color-surface)" stroke="var(--color-accent)" strokeWidth={4} />
      <path
        d="M-6 -6 L6 6 M6 -6 L-6 6"
        stroke="var(--color-accent)"
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  );
}

/** Beat 1: two computers in separate rooms, a tape reel in the post, days passing. */
export function SeparateRoomsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A child, a picture, two computers and a tape reel">
      <Scene tint="var(--color-sun-tint)" />
      {step === 1 && (
        <>
          <Villager who="Mira" x={72} y={76} size={126} name={copy.anjali[lang]} />
          <Computer x={232} y={94} w={160}>
            <FullPicture x={12} y={14} w={45} h={72} />
          </Computer>
        </>
      )}
      {step >= 2 && (
        <>
          <Room x={24} y={48} w={240} h={196} />
          <Room x={376} y={48} w={240} h={196} />
          <Computer x={89} y={110} w={110}>
            <FullPicture x={8} y={10} w={30} h={48} />
          </Computer>
          <Computer x={441} y={110} w={110} />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={320} y={168}>
            <Reel x={0} y={0} size={50} />
          </Pop>
          <Arrow from={[272, 222]} to={[368, 222]} color="var(--color-teal)" width={6} head={14} />
          <Pop x={320} y={78}>
            <Clock x={0} y={0} r={22} />
          </Pop>
          <Label x={320} y={122}>
            {copy.days[lang]}
          </Label>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 2: Anjali's drawing is cut into numbered packets with an address. */
export function PacketsDiagram({ lang, step }: DiagramProps) {
  const xs = [292, 366, 440];
  const tiles = [1, 2, 3] as const;
  return (
    <DiagramCanvas label="A drawing is cut into three numbered packets">
      <Scene />
      <Villager who="Mira" x={10} y={70} size={120} name={copy.anjali[lang]} />
      <Computer x={128} y={96} w={110}>
        <FullPicture x={9} y={11} w={30.7} h={48} />
      </Computer>
      {step >= 2 && (
        <>
          <Arrow from={[244, 128]} to={[282, 128]} color="var(--color-teal)" width={5} head={13} />
          {tiles.map((n, i) => (
            <Pop key={n} x={xs[i]} y={92}>
              <Packet n={n} numbered={step >= 3} />
            </Pop>
          ))}
        </>
      )}
      {step >= 3 &&
        tiles.map((n, i) => (
          <Pop key={n} x={xs[i]} y={162}>
            <AddressTag x={0} y={0} />
          </Pop>
        ))}
      {step >= 2 && step < 4 && (
        <TermChip x={250} y={206} w={190}>
          {copy.packet[lang]}
        </TermChip>
      )}
      {step >= 4 && (
        <TermChip x={246} y={206} w={300}>
          {copy.packetSwitching[lang]}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

const ROUTER_Y = [70, 134, 198] as const;
const SENDER: [number, number] = [112, 152];
const RECEIVER: [number, number] = [528, 152];

/** A point `t` (0 to 1) along cable `i` from the sender to its router. */
function onCable(i: number, t: number): [number, number] {
  const ry = ROUTER_Y[i] + 17;
  return [SENDER[0] + (296 - SENDER[0]) * t, SENDER[1] + (ry - SENDER[1]) * t];
}

/** Beat 3: routers pass the packets on, a broken cable is avoided, the pieces join up. */
export function RoutersDiagram({ lang, step }: DiagramProps) {
  const tiles = [0, 1, 2] as const;
  const rerouted = step >= 3 && step < 4;
  const place = (i: number): [number, number] => {
    if (!rerouted) return onCable(i, 0.5);
    if (i === 1) return onCable(2, 0.25);
    if (i === 2) return onCable(2, 0.75);
    return onCable(0, 0.5);
  };
  return (
    <DiagramCanvas label="Packets travel over three cables through routers to a computer">
      <Scene />
      {tiles.map((i) => {
        const ry = ROUTER_Y[i] + 17;
        const broken = step >= 3 && i === 1;
        return (
          <g key={i}>
            <path
              d={`M${SENDER[0]} ${SENDER[1]} L296 ${ry} M360 ${ry} L${RECEIVER[0]} ${RECEIVER[1]}`}
              stroke={broken ? "var(--color-stone-locked-shadow)" : "var(--color-ink-muted)"}
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray={broken ? "2 11" : undefined}
              fill="none"
            />
          </g>
        );
      })}
      <Computer x={20} y={122} w={92}>
        <FullPicture x={7} y={9} w={26} h={40} />
      </Computer>
      <Computer x={528} y={122} w={92}>
        {step >= 4 ? (
          <FullPicture x={7} y={9} w={26} h={40} />
        ) : (
          <g fill="none" stroke="var(--color-stone-locked-shadow)" strokeWidth={2.5}>
            <rect x={7} y={9} width={26} height={40} rx={3} strokeDasharray="4 4" />
            <rect x={33} y={9} width={26} height={40} rx={3} strokeDasharray="4 4" />
            <rect x={59} y={9} width={26} height={40} rx={3} strokeDasharray="4 4" />
          </g>
        )}
      </Computer>
      {tiles.map((i) => (
        <Router key={i} x={296} y={ROUTER_Y[i]} />
      ))}
      {step >= 3 && <Cross x={onCable(1, 0.5)[0]} y={onCable(1, 0.5)[1]} />}
      {step >= 2 &&
        step < 4 &&
        tiles.map((i) => {
          const [px, py] = place(i);
          return (
            <Pop key={`${i}-${rerouted}`} x={px - 15} y={py - 21}>
              <Packet n={(i + 1) as 1 | 2 | 3} w={30} h={42} />
            </Pop>
          );
        })}
      {step >= 2 && (
        <TermChip x={235} y={8} w={170}>
          {copy.router[lang]}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

/** Beat 4: CERN, the first web of pages, a browser, and the web on top of the internet. */
export function WebDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas label="A science lab, linked web pages and a browser window">
      <Scene tint="var(--color-sun-tint)" />
      <g>
        <rect
          x={26}
          y={92}
          width={96}
          height={100}
          rx={10}
          fill="var(--color-surface)"
          stroke={INK}
          strokeWidth={4}
        />
        <path d="M18 94 L74 56 L130 94 Z" fill="var(--color-teal)" stroke={INK} strokeWidth={4} />
        <rect x={62} y={146} width={24} height={46} rx={4} fill="var(--color-accent)" />
        <rect x={38} y={110} width={20} height={20} rx={3} fill="var(--color-river-light)" />
        <rect x={90} y={110} width={20} height={20} rx={3} fill="var(--color-river-light)" />
      </g>
      <Label x={74} y={226}>
        CERN
      </Label>
      {step >= 1 && (
        <Pop x={74} y={26}>
          <rect
            x={-44}
            y={-2}
            width={88}
            height={36}
            rx={18}
            fill="var(--color-sun)"
            stroke={INK}
            strokeWidth={3}
          />
          <text className="diagram-name" x={0} y={24} textAnchor="middle">
            1989
          </text>
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Pop x={150} y={74}>
            <path
              d="M45 28 L110 70 M110 70 L45 112 M110 70 L170 30 M170 30 L170 108 M110 70 L170 108"
              stroke="var(--color-teal)"
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />
            <PageIcon x={10} y={4} />
            <PageIcon x={10} y={88} />
            <PageIcon x={92} y={46} />
            <PageIcon x={152} y={4} />
            <PageIcon x={152} y={88} />
          </Pop>
          <TermChip x={120} y={8} w={250}>
            {copy.web[lang]}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={404} y={66}>
            <rect
              width={206}
              height={122}
              rx={14}
              fill="var(--color-surface)"
              stroke={INK}
              strokeWidth={4}
            />
            <path
              d="M0 30 V16 Q0 0 16 0 H190 Q206 0 206 16 V30 Z"
              fill="var(--color-teal-tint)"
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <circle cx={18} cy={15} r={4.5} fill="var(--color-accent)" />
            <circle cx={34} cy={15} r={4.5} fill="var(--color-sun)" />
            <circle cx={50} cy={15} r={4.5} fill="var(--color-teal)" />
            <rect
              x={64}
              y={6}
              width={128}
              height={18}
              rx={9}
              fill="var(--color-surface)"
              stroke={INK}
              strokeWidth={2}
            />
            <PageIcon x={22} y={50} w={44} h={56} />
            <path
              d="M82 62 H178 M82 78 H150"
              stroke="var(--color-ink-subtle)"
              strokeWidth={5}
              strokeLinecap="round"
            />
            <path
              d="M82 96 H160"
              stroke="var(--color-teal)"
              strokeWidth={5}
              strokeLinecap="round"
              strokeDasharray="1 0"
            />
            <path d="M82 102 H160" stroke="var(--color-teal)" strokeWidth={2} />
          </Pop>
          <TermChip x={404} y={8} w={206}>
            {copy.browser[lang]}
          </TermChip>
        </>
      )}
      {step >= 4 && (
        <>
          <Pop x={0} y={0}>
            <path
              d="M150 212 H610"
              stroke="var(--color-ink-muted)"
              strokeWidth={6}
              strokeLinecap="round"
            />
            {[190, 300, 410, 520].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy={212}
                r={10}
                fill="var(--color-teal)"
                stroke={INK}
                strokeWidth={3}
              />
            ))}
          </Pop>
          <Label x={300} y={256}>
            {copy.internetLabel[lang]}
          </Label>
          <Label x={250} y={198}>
            {copy.webLabel[lang]}
          </Label>
        </>
      )}
    </DiagramCanvas>
  );
}

/** Beat 5: a cable on the ocean floor, glass inside it, light flashes, two friends. */
export function CablesDiagram({ lang, step }: DiagramProps) {
  const cable = "M150 196 C250 250 390 250 490 196";
  return (
    <DiagramCanvas label="A fiber optic cable on the ocean floor joins two friends">
      <Scene />
      <rect y={118} width={640} height={162} fill="var(--color-river-light)" />
      <path d="M0 238 C160 228 480 228 640 238 V280 H0 Z" fill="var(--color-ground)" />
      <path
        d="M0 120 H152 C170 150 176 190 196 280 H0 Z M640 120 H488 C470 150 464 190 444 280 H640 Z"
        fill="var(--color-meadow)"
      />
      <Computer x={96} y={74} w={62}>
        <FullPicture x={5} y={5} w={17} h={34} />
      </Computer>
      <Computer x={482} y={74} w={62}>
        {step >= 4 && <FullPicture x={5} y={5} w={17} h={34} />}
      </Computer>
      <CastPerson who="Mira" x={14} y={22} size={96} mood="happy" />
      <CastPerson who="Luca" x={532} y={22} size={96} mood={step >= 4 ? "happy" : "think"} />
      <Label x={62} y={152}>
        {copy.anjali[lang]}
      </Label>
      <Label x={580} y={152}>
        {copy.friend[lang]}
      </Label>
      <path d={cable} fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path
        d={cable}
        fill="none"
        stroke="var(--color-teal)"
        strokeWidth={6}
        strokeLinecap="round"
      />
      {step >= 2 && (
        <>
          <Pop x={320} y={104}>
            <circle r={44} fill="var(--color-surface)" stroke={INK} strokeWidth={4} />
            <circle r={31} fill="var(--color-teal)" stroke={INK} strokeWidth={3} />
            {[
              [-12, -10],
              [12, -10],
              [0, 8],
              [-14, 12],
              [14, 12],
            ].map(([cx, cy]) => (
              <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={5.5} fill="var(--color-sun-tint)" />
            ))}
          </Pop>
          <path
            d="M320 148 V228"
            stroke={INK}
            strokeWidth={3}
            strokeDasharray="3 8"
            strokeLinecap="round"
          />
          <TermChip x={205} y={6} w={230}>
            {copy.fiber[lang]}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <path
          className="internet-flash"
          d={cable}
          fill="none"
          stroke="var(--color-sun)"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="10 52"
        />
      )}
    </DiagramCanvas>
  );
}
