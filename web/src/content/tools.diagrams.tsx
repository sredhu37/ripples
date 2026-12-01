import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import type { DiagramProps } from "../lesson/types";

const txt = (lang: DiagramProps["lang"], en: string, de: string, pl: string) =>
  lang === "en" ? en : lang === "de" ? de : pl;

const stroke = {
  stroke: "var(--color-ink)",
  strokeWidth: 3,
  strokeLinejoin: "round",
} as const;

/** The grass strip along the bottom of a scene. */
export function Ground({ x = 0, y = 238, w = 640 }: { x?: number; y?: number; w?: number }) {
  return <rect x={x} y={y} width={w} height={280 - y} rx="16" fill="var(--color-meadow)" />;
}

/** A sun, 52 x 52. */
export function Sun({ x = 0, y = 0 }: { x?: number; y?: number }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x} ${y})`}>
      {rays.map((a) => (
        <line
          key={a}
          x1="26"
          y1="2"
          x2="26"
          y2="9"
          stroke="var(--color-sun-shadow)"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${a} 26 26)`}
        />
      ))}
      <circle cx="26" cy="26" r="14" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A snowflake, 40 x 40. */
export function Snowflake({ x = 0, y = 0 }: { x?: number; y?: number }) {
  const arms = [0, 60, 120];
  return (
    <g transform={`translate(${x} ${y})`}>
      {arms.map((a) => (
        <line
          key={a}
          x1="3"
          y1="20"
          x2="37"
          y2="20"
          stroke="var(--color-teal)"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${a} 20 20)`}
        />
      ))}
    </g>
  );
}

/** A flame, 40 x 50. */
export function Flame({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M20 2 Q34 20 32 34 Q30 48 20 48 Q10 48 8 34 Q6 24 14 16 Q14 26 20 28 Q24 16 20 2 Z"
        fill="var(--color-accent)"
        {...stroke}
      />
      <path
        d="M20 28 Q28 36 26 42 Q24 46 20 46 Q16 46 14 42 Q13 36 20 28 Z"
        fill="var(--color-sun)"
      />
    </g>
  );
}

/** A water drop, 24 x 32. */
export function Drop({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M12 2 Q22 16 22 22 A10 10 0 0 1 2 22 Q2 16 12 2 Z"
      fill="var(--color-river)"
      {...stroke}
    />
  );
}

/** A lump of coal, 30 x 24. */
export function Coal({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon
        points="4,22 2,10 12,2 24,4 30,14 26,22"
        fill="var(--color-ink-muted)"
        {...stroke}
        strokeWidth={2.5}
      />
      <path
        d="M10 8 L16 6"
        stroke="var(--color-surface-sunken)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** A puff of steam or smoke. Drawn around (0, 0), about 40 wide. */
export function Puff({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  const blobs = [
    [0, 0, 14],
    [15, -4, 11],
    [-14, -2, 10],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {blobs.map(([cx, cy, r]) => (
        <circle key={`o${cx}`} cx={cx} cy={cy} r={r} fill="var(--canvas)" {...stroke} />
      ))}
      {blobs.map(([cx, cy, r]) => (
        <circle key={`i${cx}`} cx={cx} cy={cy} r={r - 1.5} fill="var(--canvas)" />
      ))}
    </g>
  );
}

/** A gear drawn around (0, 0). */
export function Gear({ r = 30, teeth = 8 }: { r?: number; teeth?: number }) {
  return (
    <g>
      {Array.from({ length: teeth }, (_, i) => (
        <rect
          key={i}
          x={-5}
          y={-r - 7}
          width={10}
          height={14}
          rx={2}
          fill="var(--color-sun)"
          {...stroke}
          transform={`rotate(${(i * 360) / teeth})`}
        />
      ))}
      <circle r={r} fill="var(--color-sun)" {...stroke} />
      <circle r={r * 0.35} fill="var(--canvas)" {...stroke} />
    </g>
  );
}

/** A wheel with spokes drawn around (0, 0). */
export function SpokedWheel({ r = 40, color = "var(--color-ink-muted)" }) {
  return (
    <g>
      <circle r={r} fill="var(--canvas)" stroke={color} strokeWidth="7" />
      {[0, 45, 90, 135].map((a) => (
        <line
          key={a}
          x1={-r}
          y1="0"
          x2={r}
          y2="0"
          stroke={color}
          strokeWidth="4"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="8" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A wooden plow, 120 x 72. The tip of the blade is at the bottom. */
export function Plow({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M30 36 L10 6"
        stroke="var(--color-accent-shadow)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M16 34 L118 46"
        stroke="var(--color-accent-shadow)"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <polygon points="58,44 86,48 72,70" fill="var(--color-sun-shadow)" {...stroke} />
    </g>
  );
}

/** An ox facing right, 134 x 84. */
export function Ox({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[24, 42, 86, 104].map((lx) => (
        <rect
          key={lx}
          x={lx}
          y="52"
          width="10"
          height="30"
          rx="3"
          fill="var(--color-accent-shadow)"
          {...stroke}
          strokeWidth={2.5}
        />
      ))}
      <path d="M14 30 Q0 34 4 56" fill="none" {...stroke} strokeLinecap="round" />
      <rect x="12" y="22" width="102" height="40" rx="18" fill="var(--color-amber)" {...stroke} />
      <ellipse cx="118" cy="42" rx="14" ry="17" fill="var(--color-amber)" {...stroke} />
      <path d="M112 28 Q106 10 124 12" fill="none" {...stroke} strokeLinecap="round" />
      <circle cx="123" cy="38" r="2.5" fill="var(--color-ink)" />
    </g>
  );
}

/** A river band with waves. Frozen water is pale with cracks. */
export function River({
  x = 0,
  y = 218,
  w = 330,
  frozen = false,
}: {
  x?: number;
  y?: number;
  w?: number;
  frozen?: boolean;
}) {
  const marks = Array.from({ length: Math.floor(w / 60) }, (_, i) => 20 + i * 60);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={280 - y}
        fill={frozen ? "var(--color-teal-tint)" : "var(--color-river)"}
      />
      {marks.map((mx) =>
        frozen ? (
          <path
            key={mx}
            d={`M${mx} 12 L${mx + 12} 24 L${mx + 2} 32 L${mx + 14} 44`}
            fill="none"
            stroke="var(--color-teal)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            key={mx}
            d={`M${mx} 22 Q${mx + 10} 14 ${mx + 20} 22 T${mx + 40} 22`}
            fill="none"
            stroke="var(--canvas)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ),
      )}
    </g>
  );
}

/** A waterwheel drawn around (0, 0), radius about 64. */
export function Waterwheel() {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={-9}
          y={-64}
          width={18}
          height={16}
          rx={2}
          fill="var(--color-amber)"
          {...stroke}
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="48" fill="none" stroke="var(--color-accent-shadow)" strokeWidth="7" />
      {[0, 45, 90, 135].map((a) => (
        <line
          key={a}
          x1="-48"
          y1="0"
          x2="48"
          y2="0"
          stroke="var(--color-accent-shadow)"
          strokeWidth="5"
          transform={`rotate(${a})`}
        />
      ))}
      <circle r="10" fill="var(--color-sun)" {...stroke} />
    </g>
  );
}

/** A windmill, 110 wide and 150 high. */
export function Windmill({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M30 150 L42 52 L68 52 L80 150 Z" fill="var(--color-sun-tint)" {...stroke} />
      <rect x="48" y="116" width="14" height="34" fill="var(--color-accent-shadow)" {...stroke} />
      <g transform="translate(55 42) rotate(20)">
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <rect x="-4" y="-52" width="22" height="46" fill="var(--canvas)" {...stroke} />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-52"
              stroke="var(--color-accent-shadow)"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        ))}
        <circle r="8" fill="var(--color-sun)" {...stroke} />
      </g>
    </g>
  );
}

/** A crossed-out mark, 36 x 36. It says "this has stopped". */
export function NoMark({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <Pop x={x} y={y}>
      <circle
        cx="18"
        cy="18"
        r="16"
        fill="var(--canvas)"
        stroke="var(--color-accent)"
        strokeWidth="5"
      />
      <line
        x1="8"
        y1="28"
        x2="28"
        y2="8"
        stroke="var(--color-accent)"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </Pop>
  );
}

/** A round badge with a green check, holding a weather picture. 56 x 56. */
function WeatherBadge({ x, y, kind }: { x: number; y: number; kind: "sun" | "snow" }) {
  return (
    <Pop x={x} y={y}>
      <circle cx="28" cy="28" r="27" fill="var(--color-surface)" {...stroke} />
      {kind === "sun" ? <Sun x={2} y={2} /> : <Snowflake x={8} y={8} />}
      <circle cx="46" cy="46" r="11" fill="var(--color-teal)" {...stroke} />
      <path
        d="M41 46 L45 50 L52 42"
        fill="none"
        stroke="var(--canvas)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Pop>
  );
}

/** The furnace of a steam engine, 100 wide and 80 high. */
export function Furnace({ fire = true }: { fire?: boolean }) {
  return (
    <g>
      <rect width="100" height="80" rx="8" fill="var(--color-stone-locked)" {...stroke} />
      <rect x="22" y="26" width="56" height="42" rx="6" fill="var(--color-ink)" />
      {fire && <Flame x={30} y={24} s={0.85} />}
    </g>
  );
}

/** The boiler, 200 wide and 100 high. Water shows as a blue band. */
export function Boiler({ water = false }: { water?: boolean }) {
  return (
    <g>
      <rect width="200" height="100" rx="34" fill="var(--canvas)" {...stroke} />
      {water && (
        <path
          d="M6 52 L194 52 L194 66 Q194 94 164 94 L36 94 Q6 94 6 66 Z"
          fill="var(--color-river)"
        />
      )}
      <rect width="200" height="100" rx="34" fill="none" {...stroke} />
    </g>
  );
}

/** The cylinder with its piston, 100 wide and 40 high, with a rod out to the right. */
export function Cylinder() {
  return (
    <g>
      <line
        x1="54"
        y1="20"
        x2="150"
        y2="20"
        stroke="var(--color-ink-muted)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect width="100" height="40" rx="6" fill="var(--color-stone-locked)" {...stroke} />
      <rect x="40" y="4" width="14" height="32" rx="3" fill="var(--color-ink-muted)" {...stroke} />
    </g>
  );
}

/** A small old engine, 110 wide and 120 high. */
function MiniEngine({ x, y }: { x: number; y: number }) {
  return (
    <Pop x={x} y={y}>
      <rect x="52" y="14" width="16" height="42" fill="var(--color-teal-shadow)" {...stroke} />
      <rect x="0" y="50" width="86" height="64" rx="20" fill="var(--canvas)" {...stroke} />
      <Flame x={8} y={70} s={0.75} />
      <rect
        x="88"
        y="62"
        width="20"
        height="46"
        rx="4"
        fill="var(--color-stone-locked)"
        {...stroke}
      />
      <Puff x={60} y={4} s={0.8} />
    </Pop>
  );
}

function CoalPile({ x, y, count }: { x: number; y: number; count: number }) {
  return (
    <Pop x={x} y={y}>
      {Array.from({ length: count }, (_, i) => (
        <Coal key={i} x={i * 30} y={0} />
      ))}
    </Pop>
  );
}

function Pill({ x, y, w, children }: { x: number; y: number; w: number; children: string }) {
  return (
    <Pop x={x} y={y}>
      <rect width={w} height="44" rx="22" fill="var(--color-sun-tint)" {...stroke} />
      <text className="diagram-name" x={w / 2} y="30" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

function SmallLabel({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <Pop x={x} y={y}>
      <text className="diagram-name" textAnchor="middle">
        {children}
      </text>
    </Pop>
  );
}

export function MuscleDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "Pim pushes a plow, and an ox helps. Both get tired.",
        "Pim schiebt einen Pflug, und ein Ochse hilft. Beide werden müde.",
        "Pim pcha pług, a wół pomaga. Obaj się męczą.",
      )}
    >
      <Ground />
      <Pop x={0} y={0}>
        <Plow x={150} y={168} />
      </Pop>
      {step >= 2 && (
        <Pop x={88} y={92}>
          <CastPerson who="Pim" size={146} mood={step >= 4 ? "sad" : "happy"} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={278} y={156}>
            <Ox />
          </Pop>
          <path
            d="M268 214 L290 206"
            stroke="var(--color-accent-shadow)"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </>
      )}
      {step >= 4 && (
        <Pop x={196} y={98}>
          <Drop x={0} y={0} />
          <Drop x={30} y={-14} />
        </Pop>
      )}
      {step >= 5 && (
        <TermChip x={380} y={24} w={240}>
          {txt(lang, "muscle power", "Muskelkraft", "siła mięśni")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function WaterWindDiagram({ lang, step }: DiagramProps) {
  const frozen = step >= 4;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A waterwheel turns in a river and a windmill turns in the wind. In winter the river freezes.",
        "Ein Wasserrad dreht sich im Fluss, eine Windmühle im Wind. Im Winter friert der Fluss zu.",
        "Koło wodne kręci się w rzece, a wiatrak na wietrze. Zimą rzeka zamarza.",
      )}
    >
      <Ground x={330} y={230} w={310} />
      <Pop x={0} y={0}>
        <River frozen={frozen} />
      </Pop>
      {step >= 1 && (
        <g transform="translate(100 176)">
          <g opacity={frozen ? 0.55 : 1}>
            <Waterwheel />
          </g>
        </g>
      )}
      {step >= 1 && (
        <TermChip x={20} y={12} w={260}>
          {txt(lang, "waterwheel", "Wasserrad", "koło wodne")}
        </TermChip>
      )}
      {step >= 2 && (
        <>
          <Pop x={180} y={130}>
            <rect x="0" y="22" width="112" height="70" fill="var(--color-sun-tint)" {...stroke} />
            <path d="M-6 24 L56 0 L118 24 Z" fill="var(--color-accent)" {...stroke} />
            <rect x="42" y="50" width="28" height="42" fill="var(--color-teal)" {...stroke} />
          </Pop>
          <Villager who="Bea" x={296} y={104} size={130} name="" />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop x={470} y={80}>
            <Windmill />
          </Pop>
          {[0, 1, 2].map((i) => (
            <Pop key={i} x={400} y={110 + i * 22}>
              <path
                d={`M0 0 Q14 -8 28 0 T${56 - i * 6} 0`}
                fill="none"
                stroke="var(--color-teal)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </Pop>
          ))}
        </>
      )}
      {step >= 4 && (
        <g transform="translate(240 224) scale(1.2)">
          <Snowflake />
        </g>
      )}
      {step >= 4 && <NoMark x={146} y={200} />}
      {step >= 5 && <NoMark x={560} y={40} />}
    </DiagramCanvas>
  );
}

export function KettleDiagram({ lang, step }: DiagramProps) {
  const lift = step >= 3 ? -26 : 0;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A pot of water boils on a fire. The steam pushes the lid up.",
        "Ein Topf Wasser kocht auf dem Feuer. Der Dampf drückt den Deckel hoch.",
        "Garnek z wodą wrze na ogniu. Para unosi pokrywkę.",
      )}
    >
      <Ground y={250} />
      {step >= 1 && <Villager who="Bea" x={60} y={82} size={160} name="" />}
      {step >= 1 && (
        <Pop x={235} y={0}>
          <rect
            x="0"
            y="238"
            width="150"
            height="20"
            rx="6"
            fill="var(--color-stone-locked)"
            {...stroke}
          />
          {[18, 56, 94].map((fx) => (
            <Flame key={fx} x={fx + 6} y={198} s={0.8} />
          ))}
          <g transform="translate(20 120)">
            <rect
              x="0"
              y="22"
              width="110"
              height="58"
              rx="12"
              fill="var(--color-sea)"
              {...stroke}
            />
            <rect
              x="-12"
              y="34"
              width="14"
              height="9"
              rx="3"
              fill="var(--color-ink-muted)"
              {...stroke}
            />
            <rect
              x="108"
              y="34"
              width="14"
              height="9"
              rx="3"
              fill="var(--color-ink-muted)"
              {...stroke}
            />
            <g transform={`translate(0 ${lift}) ${step >= 3 ? "rotate(-6 55 18)" : ""}`}>
              <rect
                x="-4"
                y="12"
                width="118"
                height="12"
                rx="6"
                fill="var(--color-river-light)"
                {...stroke}
              />
              <circle cx="55" cy="6" r="6" fill="var(--color-river-light)" {...stroke} />
            </g>
          </g>
        </Pop>
      )}
      {step >= 2 && (
        <>
          <Pop x={296} y={70}>
            <Puff s={1.1} />
          </Pop>
          <Pop x={340} y={48}>
            <Puff s={0.9} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[268, 124]} to={[268, 92]} color="var(--color-teal)" />
          <Arrow from={[372, 124]} to={[372, 92]} color="var(--color-teal)" />
        </>
      )}
      {step >= 4 && (
        <TermChip x={380} y={140} w={240}>
          {txt(lang, "steam engine", "Dampfmaschine", "maszyna parowa")}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}

export function EngineDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A steam engine: coal burns in the furnace, the boiler holds water, steam pushes the piston and turns a wheel.",
        "Eine Dampfmaschine: Kohle brennt im Ofen, der Kessel hält Wasser, Dampf schiebt den Kolben und dreht ein Rad.",
        "Maszyna parowa: węgiel pali się w piecu, kocioł trzyma wodę, para pcha tłok i kręci koło.",
      )}
    >
      <Ground y={252} />
      {step >= 1 && (
        <>
          <Pop x={40} y={150}>
            <Furnace fire={step >= 2} />
          </Pop>
          <Pop x={140} y={130}>
            <Boiler water={step >= 3} />
          </Pop>
          <Pop x={236} y={70}>
            <rect width="26" height="64" fill="var(--color-teal-shadow)" {...stroke} />
          </Pop>
          <SmallLabel x={90} y={274}>
            {txt(lang, "furnace", "Ofen", "piec")}
          </SmallLabel>
          <SmallLabel x={240} y={274}>
            {txt(lang, "boiler", "Kessel", "kocioł")}
          </SmallLabel>
        </>
      )}
      {step >= 2 && (
        <Pop x={56} y={100}>
          <Coal x={0} y={0} />
          <Coal x={32} y={-6} />
          <Coal x={16} y={-26} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={246} y={50}>
            <Puff s={1} />
          </Pop>
          <path
            d="M340 168 L366 168"
            stroke="var(--color-ink-muted)"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </>
      )}
      {step >= 4 && (
        <>
          <Pop x={366} y={148}>
            <Cylinder />
          </Pop>
          <Pop x={520} y={168}>
            <SpokedWheel r={44} />
          </Pop>
          <Arrow from={[430, 130]} to={[480, 130]} color="var(--color-teal)" width={5} head={13} />
          <SmallLabel x={416} y={218}>
            {txt(lang, "piston", "Kolben", "tłok")}
          </SmallLabel>
        </>
      )}
      {step >= 5 && (
        <>
          <WeatherBadge x={14} y={10} kind="sun" />
          <WeatherBadge x={80} y={10} kind="snow" />
        </>
      )}
    </DiagramCanvas>
  );
}

export function InventorsDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A flooded coal mine, Newcomen's pump engine, Watt's engine that uses less coal and turns a wheel, and a factory.",
        "Eine überflutete Kohlegrube, Newcomens Pumpmaschine, Watts Maschine mit weniger Kohle und Drehrad, und eine Fabrik.",
        "Zalana kopalnia węgla, pompa Newcomena, maszyna Watta z mniejszym zużyciem węgla i kołem oraz fabryka.",
      )}
    >
      <Ground y={252} />
      {step >= 1 && (
        <Pop x={10} y={118}>
          <path
            d="M0 134 L0 60 Q0 2 56 2 Q112 2 112 60 L112 134 Z"
            fill="var(--color-ink-muted)"
            {...stroke}
          />
          <rect
            x="6"
            y={step >= 2 ? 100 : 54}
            width="100"
            height={step >= 2 ? 34 : 80}
            fill="var(--color-river)"
          />
        </Pop>
      )}
      {step >= 2 && (
        <>
          <MiniEngine x={132} y={100} />
          <Pop x={0} y={0}>
            <path
              d="M40 225 L40 60 L192 60 L192 108"
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth="13"
              strokeLinejoin="round"
            />
            <path
              d="M40 225 L40 60 L192 60 L192 108"
              fill="none"
              stroke="var(--color-stone-locked)"
              strokeWidth="7"
              strokeLinejoin="round"
            />
          </Pop>
          <SmallLabel x={186} y={274}>
            Newcomen
          </SmallLabel>
        </>
      )}
      {step >= 3 && (
        <>
          <MiniEngine x={272} y={100} />
          <SmallLabel x={327} y={274}>
            Watt
          </SmallLabel>
          <CoalPile x={146} y={222} count={3} />
          <CoalPile x={290} y={222} count={1} />
        </>
      )}
      {step >= 4 && (
        <>
          <g transform="translate(420 170)">
            <Pop x={0} y={0}>
              <SpokedWheel r={34} />
            </Pop>
          </g>
          <TermChip x={372} y={10} w={260}>
            {txt(lang, "rotary motion", "Drehbewegung", "ruch obrotowy")}
          </TermChip>
        </>
      )}
      {step >= 5 && (
        <>
          <Pop x={0} y={0}>
            <line
              x1="454"
              y1="170"
              x2="540"
              y2="206"
              stroke="var(--color-ink)"
              strokeWidth="4"
              strokeDasharray="8 6"
            />
            <path
              d="M500 190 L500 150 L526 168 L526 150 L552 168 L552 150 L578 168 L578 150 L626 190 Z"
              fill="var(--color-accent-tint)"
              {...stroke}
            />
            <rect
              x="500"
              y="190"
              width="126"
              height="62"
              fill="var(--color-sun-tint)"
              {...stroke}
            />
            <rect
              x="598"
              y="106"
              width="18"
              height="50"
              fill="var(--color-teal-shadow)"
              {...stroke}
            />
          </Pop>
          <g transform="translate(540 218)">
            <Pop x={0} y={0}>
              <Gear r={18} teeth={8} />
            </Pop>
          </g>
        </>
      )}
    </DiagramCanvas>
  );
}

function Wheels({ xs, r = 14 }: { xs: number[]; r?: number }) {
  return (
    <>
      {xs.map((wx) => (
        <g key={wx} transform={`translate(${wx} 216)`}>
          <circle r={r} fill="var(--color-ink-muted)" {...stroke} />
        </g>
      ))}
    </>
  );
}

export function TrainDiagram({ lang, step }: DiagramProps) {
  const rail = 236;
  return (
    <DiagramCanvas
      label={txt(
        lang,
        "A steam locomotive pulls wagons with coal, grain and people between two towns.",
        "Eine Dampflokomotive zieht Wagen mit Kohle, Getreide und Menschen zwischen zwei Städten.",
        "Parowóz ciągnie wagony z węglem, zbożem i ludźmi między dwoma miastami.",
      )}
    >
      <Ground y={rail} />
      <line x1="0" y1={rail} x2="640" y2={rail} stroke="var(--color-ink)" strokeWidth="5" />
      {step >= 1 && (
        <Pop x={430} y={0}>
          <rect x="0" y="108" width="62" height="92" fill="var(--color-accent)" {...stroke} />
          <rect
            x="-4"
            y="100"
            width="70"
            height="12"
            rx="4"
            fill="var(--color-accent-shadow)"
            {...stroke}
          />
          <rect
            x="14"
            y="122"
            width="30"
            height="26"
            rx="4"
            fill="var(--color-river-light)"
            {...stroke}
          />
          <rect
            x="62"
            y="130"
            width="130"
            height="62"
            rx="26"
            fill="var(--color-teal)"
            {...stroke}
          />
          <path d="M150 130 L156 96 L186 96 L192 130 Z" fill="var(--color-ink)" {...stroke} />
          <polygon points="192,192 214,214 192,214" fill="var(--color-ink-muted)" {...stroke} />
          {[34, 100, 160].map((wx) => (
            <g key={wx} transform={`translate(${wx} 210)`}>
              <circle r="22" fill="var(--color-ink-muted)" {...stroke} />
              <circle r="7" fill="var(--color-sun)" {...stroke} />
            </g>
          ))}
          <Puff x={170} y={70} s={0.9} />
          <Puff x={196} y={44} s={1.1} />
        </Pop>
      )}
      {step >= 1 && step < 3 && (
        <TermChip x={20} y={12} w={260}>
          {txt(lang, "locomotive", "Lokomotive", "lokomotywa")}
        </TermChip>
      )}
      {step >= 2 && (
        <>
          <Pop x={20} y={0}>
            <rect
              x="0"
              y="176"
              width="120"
              height="30"
              fill="var(--color-accent-shadow)"
              {...stroke}
            />
            <Coal x={14} y={154} />
            <Coal x={46} y={146} />
            <Coal x={78} y={154} />
            <Wheels xs={[24, 96]} />
          </Pop>
          <Pop x={150} y={0}>
            <rect
              x="0"
              y="176"
              width="120"
              height="30"
              fill="var(--color-sun-shadow)"
              {...stroke}
            />
            {[16, 52, 88].map((sx) => (
              <ellipse
                key={sx}
                cx={sx + 8}
                cy="166"
                rx="16"
                ry="14"
                fill="var(--color-sun-tint)"
                {...stroke}
              />
            ))}
            <Wheels xs={[24, 96]} />
          </Pop>
          <Pop x={280} y={0}>
            <rect
              x="0"
              y="112"
              width="130"
              height="94"
              rx="6"
              fill="var(--color-sun-tint)"
              {...stroke}
            />
            <rect
              x="-4"
              y="102"
              width="138"
              height="14"
              rx="4"
              fill="var(--color-accent)"
              {...stroke}
            />
            <CastPerson who="Bea" x={2} y={118} size={84} />
            <CastPerson who="Finn" x={64} y={118} size={84} />
            <Wheels xs={[24, 96]} />
          </Pop>
        </>
      )}
      {step === 3 && (
        <>
          <Pill x={30} y={10} w={200}>
            {txt(lang, "Nuremberg", "Nürnberg", "Norymberga")}
          </Pill>
          <Arrow from={[246, 32]} to={[384, 32]} color="var(--color-teal)" />
          <Pill x={400} y={10} w={200}>
            Fürth
          </Pill>
        </>
      )}
      {step >= 4 && (
        <>
          <WeatherBadge x={250} y={8} kind="sun" />
          <WeatherBadge x={330} y={8} kind="snow" />
        </>
      )}
    </DiagramCanvas>
  );
}
