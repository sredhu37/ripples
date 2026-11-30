import { useState } from "react";
import { animatedBeat, CheckButton, ToyButton } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import { KitIcon } from "../components/KitIcon";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

const SKY = "#DDF0F2";
const GROUND = "#EFE3C4";
const STALL_STRIPE_A = "#E8735A";
const STALL_STRIPE_B = "#FFF6E8";
const WOOD = "#8A5A3B";
const COUNTER = "#C98B4E";
const APPLE_RED = "#D2453A";
const FUR = "#C8A882";
const MUZZLE = "#E8D2B0";
const INK = "#2E231C";

const OTTER_X = [44, 96, 148, 200, 252, 304, 356, 408, 460, 512];
const OTTER_Y = 230;
const APPLE_X = [130, 158, 186, 214, 242, 130, 158, 186, 214, 242];
const APPLE_Y = [130, 130, 130, 130, 130, 148, 148, 148, 148, 148];

function Apple({ x, y, gone = false }: { x: number; y: number; gone?: boolean }) {
  if (gone) {
    return (
      <circle
        cx={x}
        cy={y}
        r={12}
        fill="none"
        stroke="#B5A47C"
        strokeWidth={2}
        strokeDasharray="4 3"
      />
    );
  }
  return (
    <g>
      <circle cx={x} cy={y} r={12} fill={APPLE_RED} />
      <path
        d={`M${x + 1} ${y - 10} C${x + 4} ${y - 15} ${x + 9} ${y - 14} ${x + 10} ${y - 11} C${x + 7} ${y - 8} ${x + 3} ${y - 9} ${x + 1} ${y - 10}Z`}
        fill="#6FA765"
      />
      <ellipse cx={x - 4} cy={y - 2} rx={2.5} ry={4} fill="white" opacity={0.3} />
    </g>
  );
}

function Otter({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  const mir = flip ? `translate(${x * 2 + 28} 0) scale(-1 1)` : "";
  return (
    <g transform={`translate(${x} ${y}) ${mir}`}>
      <ellipse cx={14} cy={22} rx={12} ry={8} fill={FUR} />
      <ellipse cx={14} cy={13} rx={11} ry={9} fill={FUR} />
      <circle cx={6} cy={4} r={4} fill={FUR} />
      <circle cx={22} cy={4} r={4} fill={FUR} />
      <ellipse cx={14} cy={17} rx={7} ry={5} fill={MUZZLE} />
      <circle cx={10} cy={11} r={1.6} fill={INK} />
      <circle cx={18} cy={11} r={1.6} fill={INK} />
      <ellipse cx={14} cy={15} rx={2.4} ry={1.6} fill={INK} />
    </g>
  );
}

function Stall() {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const x = 110 + i * 24;
        const c = i % 2 === 0 ? STALL_STRIPE_A : STALL_STRIPE_B;
        return (
          <g key={i}>
            <rect x={x} y={80} width={24.5} height={22} fill={c} />
            <path d={`M${x} 102 a12 10 0 0 0 24 0 Z`} fill={c} />
          </g>
        );
      })}
      <rect x={108} y={76} width={150} height={8} rx={4} fill="#B8452A" />
      <rect x={108} y={76} width={6} height={130} rx={3} fill={WOOD} />
      <rect x={252} y={76} width={6} height={130} rx={3} fill={WOOD} />
      <rect x={108} y={156} width={150} height={9} rx={4} fill="#A86B32" />
      <rect x={112} y={165} width={142} height={46} rx={6} fill={COUNTER} />
      <line x1={112} y1={180} x2={254} y2={180} stroke="#B07640" strokeWidth={2} />
      <line x1={112} y1={196} x2={254} y2={196} stroke="#B07640" strokeWidth={2} />
    </g>
  );
}

function SellerOtter() {
  return (
    <g transform="translate(170 88) scale(1.5)">
      <ellipse cx={14} cy={14} rx={11} ry={9} fill={FUR} />
      <circle cx={6} cy={6} r={4} fill={FUR} />
      <circle cx={22} cy={6} r={4} fill={FUR} />
      <ellipse cx={14} cy={18} rx={8} ry={5} fill={MUZZLE} />
      <circle cx={10} cy={12} r={1.6} fill={INK} />
      <circle cx={18} cy={12} r={1.6} fill={INK} />
      <ellipse cx={14} cy={16} rx={2.4} ry={1.6} fill={INK} />
      <path d="M20 4 C22 0 28 1 29 3 C26 6 22 6 20 4Z" fill="#6FA765" />
    </g>
  );
}

function PriceTag({ coins, arrow }: { coins: number; arrow?: "up" | "down" }) {
  return (
    <g>
      <line x1={310} y1={88} x2={320} y2={108} stroke={INK} strokeWidth={1.5} />
      <rect
        x={278}
        y={108}
        width={84}
        height={52}
        rx={10}
        fill="#FFFDF7"
        stroke={INK}
        strokeWidth={2}
      />
      <circle cx={318} cy={116} r={3} fill={INK} />
      <text
        x={318}
        y={148}
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontSize={20}
        fontWeight={700}
        fill={INK}
      >
        {coins}
      </text>
      <text
        x={318}
        y={163}
        textAnchor="middle"
        fontFamily="Fredoka, sans-serif"
        fontSize={11}
        fill="#5A4A3A"
      >
        coins
      </text>
      {arrow === "up" && (
        <g>
          <circle cx={372} cy={130} r={18} fill="#FBEFCB" stroke={INK} strokeWidth={1.5} />
          <path
            d="M372 141 V119 M364 127 l8 -9 8 9"
            stroke={INK}
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
      {arrow === "down" && (
        <g>
          <circle cx={372} cy={130} r={18} fill="#E3F1F3" stroke="#1F6B7A" strokeWidth={1.5} />
          <path
            d="M372 119 V141 M364 133 l8 9 8 -9"
            stroke="#1F6B7A"
            strokeWidth={2.5}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
}

function StormCloud() {
  return (
    <g>
      <rect x={0} y={0} width={580} height={270} fill="#3E4F6E" opacity={0.28} />
      <circle cx={560} cy={56} r={14} fill="#FFF6E8" />
      <circle cx={566} cy={50} r={13} fill="#7E8FA8" />
      <path
        d="M82 98 C62 98 58 76 74 72 C76 52 102 46 110 60 C118 46 144 48 146 66 C166 62 174 86 156 98Z"
        fill="#8E9AA6"
      />
      <path
        d="M124 94 L116 110 L123 110 L117 124 L131 106 L123 106 L127 94Z"
        fill="#F2C14E"
        stroke={INK}
        strokeWidth={1}
        strokeLinejoin="round"
      />
      {[112, 132, 152, 172, 192].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${72 + (i % 2) * 6} l -6 20`}
          stroke="#6E9BBE"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeDasharray="6 8"
        />
      ))}
    </g>
  );
}

interface SceneState {
  showStall: boolean;
  apples: number;
  ghostSpots: number;
  otters: number;
  price: number | null;
  arrow?: "up" | "down";
  storm?: boolean;
  supplyLabel?: boolean;
  demandLabel?: boolean;
}

function StallScene({ state }: { state: SceneState }) {
  const { showStall, apples, ghostSpots, otters, price, arrow, storm, supplyLabel, demandLabel } =
    state;
  return (
    <svg
      viewBox="0 0 580 270"
      preserveAspectRatio="xMidYMid meet"
      style={{ display: "block", width: "100%", height: "100%" }}
      role="img"
      aria-label="Apple stall scene"
    >
      <rect width={580} height={270} fill={SKY} />
      <g fill="white" opacity={0.8}>
        <ellipse cx={280} cy={40} rx={36} ry={13} />
        <ellipse cx={300} cy={30} rx={22} ry={13} />
        <ellipse cx={440} cy={62} rx={28} ry={10} />
      </g>
      {!storm && <circle cx={520} cy={48} r={24} fill="#F2C14E" opacity={0.9} />}
      <path
        d="M0 190 C100 174 220 184 320 188 C420 192 510 180 580 184 L580 270 L0 270Z"
        fill={GROUND}
      />
      {showStall && <Stall />}
      {showStall && <SellerOtter />}
      {showStall &&
        Array.from({ length: 10 }, (_, i) => {
          if (i < apples) return <Apple key={i} x={APPLE_X[i]} y={APPLE_Y[i]} />;
          if (i < apples + ghostSpots) return <Apple key={i} x={APPLE_X[i]} y={APPLE_Y[i]} gone />;
          return null;
        })}
      {showStall && price !== null && <PriceTag coins={price} arrow={arrow} />}
      {supplyLabel && (
        <text
          x={183}
          y={158}
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontSize={13}
          fontWeight={700}
          fill="#1F6B7A"
        >
          supply
        </text>
      )}
      {demandLabel && (
        <text
          x={280}
          y={260}
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontSize={13}
          fontWeight={700}
          fill="#C44525"
        >
          demand
        </text>
      )}
      {Array.from({ length: otters }, (_, i) => (
        <Otter key={i} x={OTTER_X[i]} y={OTTER_Y} flip={i % 3 === 1} />
      ))}
      {storm && <StormCloud />}
    </svg>
  );
}

function Beat1Diagram({ step }: { step: number }) {
  return (
    <StallScene
      state={{ showStall: true, apples: step >= 2 ? 10 : 0, ghostSpots: 0, otters: 0, price: null }}
    />
  );
}

function Beat2Diagram({ step }: { step: number }) {
  return (
    <StallScene
      state={{
        showStall: true,
        apples: 10,
        ghostSpots: 0,
        otters: step >= 2 ? 10 : 0,
        price: step >= 3 ? 10 : null,
      }}
    />
  );
}

function Beat3Diagram({ step }: { step: number }) {
  if (step <= 2)
    return (
      <StallScene
        state={{ showStall: false, apples: 0, ghostSpots: 0, otters: 0, price: null, storm: true }}
      />
    );
  return (
    <StallScene
      state={{ showStall: true, apples: 3, ghostSpots: 7, otters: step >= 5 ? 10 : 0, price: null }}
    />
  );
}

function Beat4Diagram({ step }: { step: number }) {
  return (
    <StallScene
      state={{
        showStall: true,
        apples: 3,
        ghostSpots: step >= 2 ? 7 : 0,
        otters: 10,
        price: step >= 4 ? 33 : null,
        arrow: step >= 4 ? "up" : undefined,
        supplyLabel: step >= 2,
        demandLabel: step >= 3,
      }}
    />
  );
}

function Beat5Diagram({ step }: { step: number }) {
  return (
    <StallScene
      state={{
        showStall: true,
        apples: step >= 2 ? 6 : 3,
        ghostSpots: step >= 2 ? 4 : 7,
        otters: 10,
        price: step >= 2 ? 17 : 33,
        arrow: step >= 2 ? "down" : "up",
      }}
    />
  );
}

function Toy({ lang, onDone }: ToyProps) {
  const [apples, setApples] = useState(10);
  const [otters, setOtters] = useState(10);
  const price = Math.round(10 * (otters / apples));
  const isShortage = otters > apples;
  const isSurplus = apples > otters;
  const tl: Record<
    string,
    { a: string; o: string; shortage: string; surplus: string; balanced: string }
  > = {
    en: {
      a: "Apples at the stall",
      o: "Otters who want an apple",
      shortage: "Not enough apples: price goes up!",
      surplus: "More than enough apples: price comes down.",
      balanced: "One apple for every otter. Price is steady.",
    },
    de: {
      a: "\u00c4pfel am Stand",
      o: "Otter, die einen Apfel wollen",
      shortage: "Zu wenig \u00c4pfel: Preis steigt!",
      surplus: "Mehr als genug \u00c4pfel: Preis sinkt.",
      balanced: "Ein Apfel pro Otter. Preis stabil.",
    },
    pl: {
      a: "Jab\u0142ka na straganie",
      o: "Wydry chc\u0105ce jab\u0142ko",
      shortage: "Za ma\u0142o jab\u0142ek: cena ro\u015bnie!",
      surplus: "Wi\u0119cej ni\u017c wystarczy: cena spada.",
      balanced: "Jedno jab\u0142ko na wydr\u0119. Cena stabilna.",
    },
  };
  const lab = tl[lang] ?? tl.en;
  const coinWord: Record<string, string> = { en: "coins", de: "M\u00fcnzen", pl: "monet" };
  const statusText = isShortage ? lab.shortage : isSurplus ? lab.surplus : lab.balanced;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        alignItems: "center",
        padding: "0 8px",
      }}
    >
      <p style={{ margin: 0, fontWeight: 700, fontSize: "1.1rem" }}>
        {price} {coinWord[lang] ?? "coins"}
      </p>
      <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", justifyContent: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
            {lab.a}: {apples}
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <ToyButton
              onClick={() => {
                const n = Math.max(1, apples - 1);
                setApples(n);
                if (otters > n) onDone?.();
              }}
            >
              <KitIcon name="minus" size={16} label="Fewer" />
            </ToyButton>
            <ToyButton
              onClick={() => {
                const n = Math.min(15, apples + 1);
                setApples(n);
                if (n > otters) onDone?.();
              }}
            >
              <KitIcon name="plus" size={16} label="More" />
            </ToyButton>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>
            {lab.o}: {otters}
          </span>
          <div style={{ display: "flex", gap: "8px" }}>
            <ToyButton
              onClick={() => {
                const n = Math.max(1, otters - 1);
                setOtters(n);
                if (apples > n) onDone?.();
              }}
            >
              <KitIcon name="minus" size={16} label="Fewer" />
            </ToyButton>
            <ToyButton
              onClick={() => {
                const n = Math.min(15, otters + 1);
                setOtters(n);
                if (n > apples) onDone?.();
              }}
            >
              <KitIcon name="plus" size={16} label="More" />
            </ToyButton>
          </div>
        </div>
      </div>
      <div
        style={{
          padding: "10px 14px",
          background: isShortage ? "#FFF3BF" : isSurplus ? "#E3F1F3" : "#D3F9D8",
          borderRadius: 10,
          textAlign: "center",
          fontSize: "0.9rem",
          maxWidth: 360,
        }}
      >
        {statusText}
      </div>
    </div>
  );
}

function StallWidget({ lang, onAnswer }: WidgetProps) {
  const [answered, setAnswered] = useState<"up" | "down" | "same" | null>(null);
  const [checked, setChecked] = useState(false);
  const tl: Record<
    string,
    { q: string; before: string; after: string; up: string; down: string; same: string }
  > = {
    en: {
      q: "What happens to the price of an apple?",
      before: "Before the storm",
      after: "After the storm",
      up: "It goes up",
      down: "It goes down",
      same: "It stays the same",
    },
    de: {
      q: "Was passiert mit dem Preis eines Apfels?",
      before: "Vor dem Sturm",
      after: "Nach dem Sturm",
      up: "Er steigt",
      down: "Er sinkt",
      same: "Er bleibt gleich",
    },
    pl: {
      q: "Co dzieje si\u0119 z cen\u0105 jab\u0142ka?",
      before: "Przed burz\u0105",
      after: "Po burzy",
      up: "Ro\u015bnie",
      down: "Spada",
      same: "Pozostaje bez zmian",
    },
  };
  const lab = tl[lang] ?? tl.en;
  const apples: Record<string, string> = { en: "apples", de: "\u00c4pfel", pl: "jab\u0142ek" };
  const otters: Record<string, string> = { en: "otters", de: "Otter", pl: "wyder" };
  const coins: Record<string, string> = { en: "coins", de: "M\u00fcnzen", pl: "monet" };
  return (
    <div className="apple-stall-scenario">
      <p style={{ fontWeight: 700, textAlign: "center", margin: "0 0 10px" }}>{lab.q}</p>
      <div
        style={{
          display: "flex",
          gap: 12,
          justifyContent: "center",
          marginBottom: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ textAlign: "center", minWidth: 90 }}>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, marginBottom: 4 }}>{lab.before}</div>
          <div style={{ fontWeight: 600, fontSize: "0.82rem" }}>10 {apples[lang] ?? "apples"}</div>
          <div style={{ fontSize: "0.78rem" }}>10 {otters[lang] ?? "otters"}</div>
          <div style={{ fontWeight: 700, fontSize: "0.82rem", marginTop: 4 }}>
            10 {coins[lang] ?? "coins"}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 20 }}>&#10132;</div>
        <div style={{ textAlign: "center", minWidth: 90 }}>
          <div style={{ fontSize: "0.78rem", fontWeight: 600, marginBottom: 4 }}>{lab.after}</div>
          <div style={{ fontWeight: 600, fontSize: "0.82rem" }}>3 {apples[lang] ?? "apples"}</div>
          <div style={{ fontSize: "0.78rem" }}>10 {otters[lang] ?? "otters"}</div>
          <div style={{ fontWeight: 700, fontSize: "0.82rem", marginTop: 4 }}>
            ? {coins[lang] ?? "coins"}
          </div>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 8,
          justifyContent: "center",
          marginBottom: 12,
          flexWrap: "wrap",
        }}
      >
        {(["up", "down", "same"] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            className={`choice${answered === choice ? " choice-tried" : ""}${checked && choice === "up" ? " choice-right" : ""}`}
            disabled={checked}
            onClick={() => setAnswered(choice)}
            aria-pressed={answered === choice}
          >
            {lab[choice]}
          </button>
        ))}
      </div>
      {!checked && answered !== null && (
        <CheckButton
          lang={lang}
          onClick={() => {
            setChecked(answered === "up");
            onAnswer(answered === "up");
          }}
        />
      )}
    </div>
  );
}

export const lesson: Lesson = {
  id: "supply_demand",
  takeaway: T(
    "Anjali asks for more coins because she has fewer apples to sell.",
    "Lena verlangt mehr Münzen, weil sie weniger Äpfel zu verkaufen hat.",
    "Maja prosi o więcej monet, bo ma mniej jabłek na sprzedaż.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Anjali. She sells apples.",
          "Das ist Lena. Sie verkauft \u00c4pfel.",
          "To Maja. Sprzedaje jab\u0142ka.",
        ),
        T(
          "This morning, she has 10 apples to sell.",
          "Heute Morgen hat sie 10 \u00c4pfel zu verkaufen.",
          "Dzi\u015b rano ma 10 jab\u0142ek na sprzeda\u017c.",
        ),
        T(
          "Ten otters line up. Each wants one apple.",
          "Zehn Otter stellen sich an. Jeder m\u00f6chte einen Apfel.",
          "Dziesi\u0119\u0107 wyder ustawia si\u0119 w kolejce. Ka\u017cda chce jedno jab\u0142ko.",
        ),
      ],
      Beat1Diagram,
    ),
    animatedBeat(
      [
        T(
          "Is there an apple for every otter?",
          "Ist f\u00fcr jeden Otter ein Apfel da?",
          "Czy dla ka\u017cdej wydry wystarczy jab\u0142ek?",
        ),
        T(
          "Yes! There is one apple for each otter.",
          "Ja! F\u00fcr jeden Otter ist ein Apfel da.",
          "Tak! Dla ka\u017cdej wydry jest po jednym jab\u0142ku.",
        ),
        T(
          "One apple costs 10 coins.",
          "Ein Apfel kostet 10 M\u00fcnzen.",
          "Jedno jab\u0142ko kosztuje 10 monet.",
        ),
      ],
      Beat2Diagram,
    ),
    animatedBeat(
      [
        T(
          "That night, a storm blows through Anjali's orchard.",
          "In der Nacht zieht ein Sturm durch Lenas Obstgarten.",
          "W nocy przez sad Mai przechodzi burza.",
        ),
        T(
          "The wind knocks apples off the trees.",
          "Der Wind rei\u00dft \u00c4pfel von den B\u00e4umen.",
          "Wiatr str\u0105ca jab\u0142ka z drzew.",
        ),
        T(
          "Many of the fallen apples are too bruised to sell.",
          "Viele \u00c4pfel sind jetzt kaputt. Lena kann sie nicht mehr verkaufen.",
          "Wiele jab\u0142ek si\u0119 poobi\u017ca\u0142o. Maja nie mo\u017ce ich sprzeda\u0107.",
        ),
        T(
          "The next morning, Anjali has only 3 apples to sell.",
          "Am n\u00e4chsten Morgen hat Lena nur noch 3 \u00c4pfel zu verkaufen.",
          "Nast\u0119pnego ranka Maja ma na sprzeda\u017c tylko 3 jab\u0142ka.",
        ),
        T(
          "The same ten otters come back. They each want an apple again.",
          "Dieselben zehn Otter kommen wieder. Jeder m\u00f6chte wieder einen Apfel.",
          "Te same wydry wracaj\u0105. Ka\u017cda znowu chce jedno jab\u0142ko.",
        ),
      ],
      Beat3Diagram,
    ),
    animatedBeat(
      [
        T(
          "Three apples aren't enough for ten otters.",
          "Drei \u00c4pfel reichen nicht f\u00fcr zehn Otter.",
          "Trzy jab\u0142ka nie wystarczą dla dziesi\u0119ciu wyder.",
        ),
        T(
          "Anjali has fewer apples to sell. That's less *supply*.",
          "Lena hat weniger \u00c4pfel zu verkaufen. Das *Angebot* ist kleiner.",
          "Maja ma mniej jab\u0142ek na sprzeda\u017c. To mniejsza *poda\u017c*.",
        ),
        T(
          "Just as many otters still want apples. The *demand* hasn't changed.",
          "Genauso viele Otter wollen noch immer \u00c4pfel. Die *Nachfrage* bleibt gleich.",
          "Nadal tyle samo wyder chce jab\u0142ek. *Popyt* si\u0119 nie zmieni\u0142.",
        ),
        T(
          "Anjali changes the price tag. Now one apple costs 33 coins.",
          "Lena tauscht das Preisschild aus. Jetzt kostet ein Apfel 33 M\u00fcnzen.",
          "Maja zmienia cen\u0119 na tabliczce. Jab\u0142ko kosztuje teraz 33 monety.",
        ),
      ],
      Beat4Diagram,
    ),
    animatedBeat(
      [
        T(
          "Anjali asks for more coins because she has fewer apples to sell.",
          "Lena verlangt mehr M\u00fcnzen, weil sie weniger \u00c4pfel zu verkaufen hat.",
          "Maja prosi o wi\u0119cej monet, bo ma mniej jab\u0142ek na sprzeda\u017c.",
        ),
        T(
          "What might happen to the price if Anjali finds more apples?",
          "Was k\u00f6nnte mit dem Preis passieren, wenn Lena mehr \u00c4pfel findet?",
          "Co mo\u017ce si\u0119 sta\u0107 z cen\u0105, je\u015bli Maja znajdzie wi\u0119cej jab\u0142ek?",
        ),
      ],
      Beat5Diagram,
    ),
  ],
  toyIntro: T(
    "Change the number of apples or otters and watch the price move.",
    "Ver\u00e4ndere die Anzahl der \u00c4pfel oder Otter und beobachte, wie sich der Preis \u00e4ndert.",
    "Zmieniaj liczb\u0119 jab\u0142ek lub wyder i obserwuj, jak zmienia si\u0119 cena.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What happens to the price when fewer apples are available but the same otters want one?",
        "Was passiert mit dem Preis, wenn es weniger \u00c4pfel gibt, aber genauso viele Otter einen wollen?",
        "Co dzieje si\u0119 z cen\u0105, gdy jab\u0142ek jest mniej, ale tyle samo wyder chce je kupi\u0107?",
      ),
      options: [
        {
          text: T(
            "The price goes up because not everyone can get one",
            "Der Preis steigt, weil nicht alle einen bekommen",
            "Cena ro\u015bnie, bo nie ka\u017cda wydra dostanie jab\u0142ko",
          ),
          correct: true,
        },
        {
          text: T(
            "The price stays the same because the otters are the same",
            "Der Preis bleibt gleich, weil die Otter dieselben sind",
            "Cena pozostaje taka sama, bo wydry s\u0105 te same",
          ),
        },
        {
          text: T(
            "The price goes down because there is less to sell",
            "Der Preis sinkt, weil es weniger zu verkaufen gibt",
            "Cena spada, bo jest mniej do sprzedania",
          ),
        },
      ],
      hint: T(
        "Look again: fewer apples and the same ten otters. Some otters cannot get one.",
        "Schau noch einmal: weniger \u00c4pfel, dieselben zehn Otter. Manche gehen leer aus.",
        "Sp\u00f3jrz jeszcze raz: mniej jab\u0142ek, te same dziesi\u0119\u0107 wyder. Niekt\u00f3re nic nie dostan\u0105.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "If Anjali brings 20 apples but only 5 otters come, what will happen to the price?",
        "Wenn Lena 20 \u00c4pfel mitbringt, aber nur 5 Otter kommen, was passiert mit dem Preis?",
        "Je\u015bli Maja przyniesie 20 jab\u0142ek, ale przyjdzie tylko 5 wyder, co stanie si\u0119 z cen\u0105?",
      ),
      options: [
        {
          text: T(
            "The price will drop because there are more apples than otters",
            "Der Preis sinkt, weil es mehr \u00c4pfel als Otter gibt",
            "Cena spadnie, bo jab\u0142ek jest wi\u0119cej ni\u017c wyder",
          ),
          correct: true,
        },
        {
          text: T(
            "The price will rise because she has more apples to sell",
            "Der Preis steigt, weil sie mehr \u00c4pfel hat",
            "Cena wzro\u015bnie, bo ma wi\u0119cej jab\u0142ek",
          ),
        },
        {
          text: T(
            "The price stays the same no matter what",
            "Der Preis bleibt immer gleich",
            "Cena zawsze pozostaje taka sama",
          ),
        },
      ],
      hint: T(
        "20 apples, 5 otters: many more apples than otters who want one.",
        "20 \u00c4pfel, 5 Otter: viel mehr \u00c4pfel als Otter.",
        "20 jab\u0142ek, 5 wyder: jab\u0142ek jest du\u017co wi\u0119cej ni\u017c wyder.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Before the storm: 10 apples, 10 otters. After the storm: 3 apples, still 10 otters. What happens to the price?",
        "Vor dem Sturm: 10 \u00c4pfel, 10 Otter. Nach dem Sturm: 3 \u00c4pfel, immer noch 10 Otter. Was passiert?",
        "Przed burz\u0105: 10 jab\u0142ek, 10 wyder. Po burzy: 3 jab\u0142ka, nadal 10 wyder. Co si\u0119 dzieje z cen\u0105?",
      ),
      Widget: StallWidget,
      hint: T(
        "Fewer apples and the same ten otters: not everyone can get one.",
        "Weniger \u00c4pfel, dieselben zehn Otter: nicht alle bekommen einen.",
        "Mniej jab\u0142ek i te same dziesi\u0119\u0107 wyder: nie wszystkie dostan\u0105.",
      ),
    },
  ],
  askDad: T(
    "Ask your parent: Have you ever seen the price of concert tickets or airline flights jump when everyone wanted them at once?",
    "Frage deine Eltern: Habt ihr schon erlebt, wie Konzertkarten oder Fl\u00fcge teurer wurden, als alle gleichzeitig buchen wollten?",
    "Zapytaj rodzic\u00f3w: Czy widzieli\u015bcie, jak bilety na koncert lub loty dro\u017ca\u0142y, gdy wszyscy chcieli je kupi\u0107 w tym samym czasie?",
  ),
  realLife: {
    title: T(
      "Real world: Sneaker drops and diamond vaults",
      "Echte Welt: Sneaker-Drops und Diamantentresore",
      "Prawdziwy \u015bwiat: Dropy sneakers\u00f3w i skarbce diament\u00f3w",
    ),
    body: T(
      "When streetwear brands announce a limited sneaker drop, thousands of buyers register online for the chance to buy one pair. Seconds after selling out, pairs appear on resale platforms at triple the original retail price because supply was capped while demand remained intense.",
      "Wenn Modemarken limitierte Sneaker herausbringen, registrieren sich Tausende f\u00fcr wenige Paare. Sekunden nach Verkaufsstart werden sie im Internet zum dreifachen Preis weiterverkauft, weil das Angebot k\u00fcnstlich knapp gehalten wurde.",
      "Gdy znane marki og\u0142aszaj\u0105 limitowany drop but\u00f3w, tysi\u0105ce ch\u0119tnych zapisuje si\u0119 na losowanie. Chwil\u0119 po wyprzedaniu pary trafiaj\u0105 na portale aukcyjne za trzykrotno\u015b\u0107 ceny sklepowej.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Adam Smith detailed market price determination through supply and effectual demand in The Wealth of Nations (1776).",
          "Adam Smith beschrieb die Preisbildung durch Angebot und Nachfrage im Wohlstand der Nationen (1776).",
          "Adam Smith opisa\u0142 kszta\u0142towanie cen przez poda\u017c i popyt w Bogactwie Narod\u00f3w (1776).",
        ),
        source: "https://www.gutenberg.org/ebooks/3300",
      },
      {
        text: T(
          "Thorstein Veblen introduced the concept of conspicuous consumption and prestige goods in 1899.",
          "Thorstein Veblen pr\u00e4gte 1899 das Konzept des demonstrativen Konsums und der Prestigeg\u00fcter.",
          "Thorstein Veblen wprowadzi\u0142 poj\u0119cie ostentacyjnej konsumpcji i d\u00f3br presti\u017cowych w 1899 roku.",
        ),
        source: "https://www.gutenberg.org/ebooks/833",
      },
      {
        text: T(
          "The De Beers diamond cartel controlled over 80% of world rough diamond distribution during the 20th century to regulate supply.",
          "Das De-Beers-Kartell kontrollierte im 20. Jahrhundert \u00fcber 80 Prozent des weltweiten Rohdiamantenhandels.",
          "Kartel De Beers kontrolowa\u0142 w XX wieku ponad 80 procent \u015bwiatowego handlu surowymi diamentami.",
        ),
        source: "https://www.justice.gov/archive/atr/public/press_releases/2004/204732.htm",
      },
      {
        text: T(
          "The US Federal Trade Commission enforces rules against deceptive artificial scarcity claims under Section 5 of the FTC Act.",
          "Die US-Wettbewerbsbeh\u00f6rde FTC verbietet irref\u00fchrende falsche Verknappungshinweise im Onlinehandel.",
          "Ameryka\u0144ska FTC \u015bciga wprowadzaj\u0105ce w b\u0142\u0105d deklaracje o sztucznej rzadko\u015bci na mocy art. 5 ustawy FTC Act.",
        ),
        source: "https://www.ftc.gov/legal-library/browse/statutes/federal-trade-commission-act",
      },
      {
        text: T(
          "The global athletic footwear resale market grew past six billion dollars by 2021 driven by limited-edition drops.",
          "Der weltweite Zweitmarkt f\u00fcr Sammlersneaker \u00fcberschritt 2021 sechs Milliarden Dollar durch limitierte Drops.",
          "\u015awiatowy rynek wt\u00f3rny rzadkich but\u00f3w sportowych przekroczy\u0142 6 miliard\u00f3w dolar\u00f3w do 2021 roku.",
        ),
        source:
          "https://www.statista.com/statistics/1109968/sneaker-resale-market-value-worldwide/",
      },
    ],
    simplified: [
      T(
        "The apple stall story is a teaching example, not a real historical event. Real prices depend on many factors.",
        "Die Apfelstand-Geschichte ist ein Lehrbeispiel, kein echtes Ereignis. Echte Preise h\u00e4ngen von vielen Faktoren ab.",
        "Historia ze straganem z jab\u0142kami to przyk\u0142ad dydaktyczny. Rzeczywiste ceny zale\u017c\u0105 od wielu czynnik\u00f3w.",
      ),
    ],
  },
};
