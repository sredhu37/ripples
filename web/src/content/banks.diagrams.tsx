import { CastPerson, Villager } from "../components/cast";
import { Arrow, DiagramCanvas, Pop, TermChip } from "../components/diagram";
import { NoSign } from "../components/icons";
import type { DiagramProps } from "../lesson/types";
import bankUrl from "../kit/objects/bank.svg";
import breadUrl from "../kit/objects/bread.svg";
import coinUrl from "../kit/objects/coin.svg";

const INK = "var(--color-ink)";
const PAPER = "var(--color-surface)";
const TEAL = "var(--color-teal)";
const RED = "var(--color-accent)";
const SUN = "var(--color-sun)";
const alt = (en: string, de: string, pl: string, lang: DiagramProps["lang"]) =>
  lang === "pl" ? pl : lang === "de" ? de : en;

function Coin({ x, y, size = 48 }: { x: number; y: number; size?: number }) {
  return (
    <image
      href={coinUrl}
      x={x}
      y={y}
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}
function Bank({ x, y, size = 170 }: { x: number; y: number; size?: number }) {
  return (
    <image
      href={bankUrl}
      x={x}
      y={y}
      width={size}
      height={size}
      aria-hidden="true"
    />
  );
}
function Oven({ x, y, lit = false }: { x: number; y: number; lit?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="116"
        height="116"
        rx="22"
        fill={RED}
        stroke={INK}
        strokeWidth="5"
      />
      <rect x="25" y="43" width="66" height="55" rx="28" fill={INK} />
      <path
        d="M58 88c-18-13-9-33 3-43 0 13 15 18 6 43Z"
        fill={lit ? SUN : "var(--color-surface-sunken)"}
      />
      <path
        d="M22 23h72"
        stroke={PAPER}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="32" cy="23" r="5" fill={INK} />
      <circle cx="58" cy="23" r="5" fill={INK} />
      <circle cx="84" cy="23" r="5" fill={INK} />
    </g>
  );
}
function Bed({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="8"
        y="65"
        width="184"
        height="34"
        rx="12"
        fill="var(--color-river)"
        stroke={INK}
        strokeWidth="5"
      />
      <rect
        x="8"
        y="32"
        width="50"
        height="66"
        rx="12"
        fill={TEAL}
        stroke={INK}
        strokeWidth="5"
      />
      <rect
        x="58"
        y="48"
        width="134"
        height="27"
        rx="13"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <path
        d="M25 99v25m150-25v25"
        stroke={INK}
        strokeWidth="8"
        strokeLinecap="round"
      />
    </g>
  );
}
function Safe({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="118"
        height="118"
        rx="20"
        fill={TEAL}
        stroke={INK}
        strokeWidth="5"
      />
      <circle
        cx="59"
        cy="59"
        r="30"
        fill={PAPER}
        stroke={INK}
        strokeWidth="5"
      />
      <circle cx="59" cy="59" r="9" fill={SUN} />
      <path d="M59 25v68M25 59h68" stroke={INK} strokeWidth="5" />
    </g>
  );
}
function Card({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="120"
        height="76"
        rx="14"
        fill={TEAL}
        stroke={INK}
        strokeWidth="5"
      />
      <path d="M4 29h112" stroke={INK} strokeWidth="9" />
      <rect x="17" y="47" width="28" height="14" rx="4" fill={SUN} />
    </g>
  );
}

export function SafeHomeDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn hides coins under a bed, which is not a safe home.",
        "Finn versteckt Münzen unter einem Bett. Das ist kein sicheres Zuhause.",
        "Finn chowa monety pod łóżkiem. To nie jest bezpieczny dom.",
        lang,
      )}
    >
      {step >= 1 && (
        <Villager who="Finn" x={30} mood={step > 2 ? "think" : "happy"} />
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Bed x={290} y={98} />
          </Pop>
          <Pop>
            <Coin x={365} y={210} />
            <Coin x={418} y={210} />
            <Coin x={471} y={210} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <Pop x={520} y={140}>
          <CastPerson who="Pip" mood="think" size={88} />
          <text className="diagram-name" x="44" y="112" textAnchor="middle">
            ?
          </text>
        </Pop>
      )}
      {step >= 4 && (
        <Pop>
          <NoSign x={360} y={103} size={110} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
export function LendDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Bea needs four coins for an oven. The bank lends coins, then Bea bakes bread and pays them back.",
        "Bea braucht vier Münzen für einen Ofen. Die Bank leiht sie und Bea zahlt sie zurück.",
        "Bea potrzebuje czterech monet na piec. Bank je pożycza, a Bea je oddaje.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Bea" x={18} mood="think" />
          <Pop>
            <Oven x={410} y={52} />
          </Pop>
          <Pop>
            <Coin x={390} y={185} />
            <Coin x={440} y={185} />
            <Coin x={490} y={185} />
            <Coin x={540} y={185} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <>
          <Pop>
            <Bank x={238} y={60} />
          </Pop>
          <Arrow from={[250, 162]} to={[165, 162]} color={TEAL} />
        </>
      )}
      {step >= 3 && (
        <>
          <Pop>
            <Oven x={410} y={52} lit />
          </Pop>
          <Pop>
            <image
              href={breadUrl}
              x="523"
              y="104"
              width="75"
              height="75"
              aria-hidden="true"
            />
          </Pop>
        </>
      )}
      {step >= 4 && <Arrow from={[160, 220]} to={[294, 220]} color={TEAL} />}
    </DiagramCanvas>
  );
}
export function DepositDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn brings coins to the bank as a deposit. The bank records that the coins are his.",
        "Finn bringt Münzen als Einzahlung zur Bank. Die Bank notiert, dass sie ihm gehören.",
        "Finn przynosi monety do banku jako wpłatę. Bank zapisuje, że należą do niego.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Bank x={398} y={52} />
          </Pop>
          <TermChip x={420} y={6} w={180}>
            {alt("bank", "Bank", "bank", lang)}
          </TermChip>
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Finn" x={20} />
          <Pop>
            <Coin x={188} y={145} />
            <Coin x={240} y={145} />
            <Coin x={292} y={145} />
          </Pop>
          <Arrow from={[155, 170]} to={[386, 170]} color={TEAL} />
        </>
      )}
      {step >= 3 && (
        <TermChip x={175} y={222} w={230}>
          {alt("deposit", "Einzahlung", "wpłata", lang)}
        </TermChip>
      )}
      {step >= 4 && (
        <Pop x={230} y={34}>
          <rect
            width="130"
            height="80"
            rx="15"
            fill={PAPER}
            stroke={INK}
            strokeWidth="5"
          />
          <path
            d="M22 28h86m-86 20h86m-86 20h54"
            stroke={TEAL}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <text x="105" y="69" className="diagram-name">
            Finn
          </text>
        </Pop>
      )}
    </DiagramCanvas>
  );
}
export function ReadyDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Finn can ask for coins back, so the bank keeps some ready in a safe.",
        "Finn kann Münzen zurückfordern. Darum hält die Bank einige im Tresor bereit.",
        "Finn może poprosić o zwrot monet, więc bank trzyma część w sejfie.",
        lang,
      )}
    >
      {step >= 1 && <Villager who="Finn" x={24} mood="think" />}
      {step >= 2 && (
        <>
          <Pop>
            <Bank x={248} y={58} />
          </Pop>
          <Pop>
            <Safe x={480} y={105} />
          </Pop>
          <Pop>
            <Coin x={495} y={73} />
            <Coin x={540} y={73} />
            <Coin x={585} y={73} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <>
          <Arrow from={[260, 205]} to={[170, 205]} color={TEAL} />
          <Pop>
            <Coin x={185} y={166} />
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
export function RunDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Many savers arrive at the bank together. This is a bank run.",
        "Viele Sparer kommen zusammen zur Bank. Das ist ein Bankansturm.",
        "Wielu oszczędzających przychodzi razem do banku. To panika bankowa.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Pop>
            <Bank x={275} y={54} />
          </Pop>
          {(["Pim", "Pip", "Sam", "Finn"] as const).map((who, index) => (
            <Pop key={who} x={12 + index * 74} y={145}>
              <CastPerson who={who} mood="sad" size={74} />
            </Pop>
          ))}
        </>
      )}
      {step >= 2 && (
        <>
          <Villager who="Bea" x={510} y={128} size={100} />
          <Pop>
            <Coin x={530} y={220} />
            <Coin x={574} y={220} />
          </Pop>
        </>
      )}
      {step >= 3 && (
        <TermChip x={130} y={4} w={380}>
          {alt("bank run", "Bankansturm", "panika bankowa", lang)}
        </TermChip>
      )}
    </DiagramCanvas>
  );
}
export function ProtectDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Deposit protection shields a saver’s bank money up to a legal limit.",
        "Einlagensicherung schützt Geld auf der Bank bis zur gesetzlichen Grenze.",
        "Ochrona depozytów zabezpiecza pieniądze w banku do limitu ustawowego.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Finn" x={28} />
          <Pop>
            <Bank x={400} y={65} />
          </Pop>
          <Arrow from={[170, 165]} to={[380, 165]} color={TEAL} />
        </>
      )}
      {step >= 2 && (
        <>
          <Pop x={252} y={28}>
            <path
              d="M58 0 112 20v52c0 35-25 62-54 76C29 134 4 107 4 72V20Z"
              fill={TEAL}
              stroke={INK}
              strokeWidth="5"
            />
            <path
              d="m30 73 19 18 37-43"
              fill="none"
              stroke={PAPER}
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Pop>
          <TermChip x={155} y={220} w={300}>
            {alt(
              "deposit protection",
              "Einlagensicherung",
              "ochrona depozytów",
              lang,
            )}
          </TermChip>
        </>
      )}
      {step >= 3 && (
        <Pop>
          <Coin x={284} y={95} size={62} />
        </Pop>
      )}
    </DiagramCanvas>
  );
}
export function CardDiagram({ lang, step }: DiagramProps) {
  return (
    <DiagramCanvas
      label={alt(
        "Sam pays Bea by card. The bank changes their numbers without moving coins.",
        "Sam bezahlt Bea mit Karte. Die Bank ändert Zahlen ohne Münzen zu bewegen.",
        "Sam płaci Bei kartą. Bank zmienia liczby bez przenoszenia monet.",
        lang,
      )}
    >
      {step >= 1 && (
        <>
          <Villager who="Sam" x={20} />
          <Villager who="Bea" x={488} />
          <Arrow from={[160, 160]} to={[470, 160]} color={TEAL} />
          <Pop>
            <Card x={260} y={118} />
          </Pop>
        </>
      )}
      {step >= 2 && (
        <Pop>
          <Bank x={250} y={4} size={130} />
        </Pop>
      )}
      {step >= 3 && (
        <>
          <Pop x={130} y={212}>
            <rect
              width="170"
              height="55"
              rx="16"
              fill={PAPER}
              stroke={INK}
              strokeWidth="4"
            />
            <text x="20" y="36" className="diagram-name">
              Sam
            </text>
            <text x="136" y="37" className="diagram-name">
              10 → 8
            </text>
          </Pop>
          <Pop x={340} y={212}>
            <rect
              width="170"
              height="55"
              rx="16"
              fill={PAPER}
              stroke={INK}
              strokeWidth="4"
            />
            <text x="20" y="36" className="diagram-name">
              Bea
            </text>
            <text x="132" y="37" className="diagram-name">
              5 → 7
            </text>
          </Pop>
        </>
      )}
    </DiagramCanvas>
  );
}
