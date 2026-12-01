import { useEffect, useState } from "react";
import { DiagramCanvas, Pop } from "../components/diagram";
import { ActionPrompt, CheckButton, Stage, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { Computer, FullPicture, Packet } from "./internet.diagrams";
import "./internet.css";

export function calcPacketRouting(north: boolean, central: boolean, south: boolean) {
  const deliveredCount = (north ? 1 : 0) + (central ? 1 : 0) + (south ? 1 : 0);
  const isComplete = deliveredCount === 3;
  const latencyMs = isComplete ? 28 : deliveredCount === 2 ? 65 : deliveredCount === 1 ? 120 : 0;
  const status = isComplete ? ("delivered" as const) : ("routing" as const);
  const assembledMessage = isComplete
    ? "HELLO RIPPLES!"
    : deliveredCount === 2
      ? "HEL... RIP..."
      : deliveredCount === 1
        ? "H... ..."
        : "...";

  return { deliveredCount, isComplete, latencyMs, status, assembledMessage };
}

type Copy = Record<Lang, string>;

type InternetToyProps = {
  lang: Lang;
  mode?: "toy" | "quiz";
  onDone?: () => void;
  onAnswer?: (correct: boolean) => void;
};

const copy = {
  stage: {
    en: "Three packets take separate routes",
    de: "Drei Pakete nehmen getrennte Wege",
    pl: "Trzy pakiety wybierają osobne drogi",
  },
  sent: { en: "Packets sent", de: "Gesendete Pakete", pl: "Wysłane pakiety" },
  send: { en: "Send next packet", de: "Nächstes Paket senden", pl: "Wyślij następny pakiet" },
  sentOne: {
    en: "Packet 1 is on its way.",
    de: "Paket 1 ist unterwegs.",
    pl: "Pakiet 1 jest w drodze.",
  },
  sentTwo: {
    en: "Packet 2 takes another path.",
    de: "Paket 2 nimmt einen anderen Weg.",
    pl: "Pakiet 2 wybiera inną drogę.",
  },
  complete: {
    en: "All three packets arrived. The picture is whole again.",
    de: "Alle drei Pakete sind da. Das Bild ist wieder ganz.",
    pl: "Wszystkie trzy pakiety dotarły. Obrazek znów jest cały.",
  },
  prompt: {
    en: "Tap the button three times. Each packet uses its own route.",
    de: "Tippe dreimal. Jedes Paket nutzt seinen eigenen Weg.",
    pl: "Dotknij trzy razy. Każdy pakiet używa własnej drogi.",
  },
  choose: { en: "Choose a packet", de: "Wähle ein Paket", pl: "Wybierz pakiet" },
  packet: { en: "Packet", de: "Paket", pl: "Pakiet" },
  checkPrompt: {
    en: "Which packet should leave first?",
    de: "Welches Paket soll zuerst losgehen?",
    pl: "Który pakiet powinien ruszyć pierwszy?",
  },
  checkChoice: {
    en: "Check packet",
    de: "Paket prüfen",
    pl: "Sprawdź pakiet",
  },
  waiting: {
    en: "Choose one packet before checking.",
    de: "Wähle erst ein Paket aus.",
    pl: "Najpierw wybierz jeden pakiet.",
  },
} as const satisfies Record<string, Copy>;

const routes = [74, 140, 206] as const;

function Router({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M13 0 L7 -13 M39 0 L45 -13" className="internet-line" />
      <rect width="52" height="32" rx="10" className="internet-router" />
      <circle cx="15" cy="16" r="4" className="internet-light" />
      <circle cx="26" cy="16" r="4" className="internet-light" />
      <circle cx="37" cy="16" r="4" className="internet-light" />
    </g>
  );
}

function NetworkScene({ sent, selected }: { sent: number; selected: number | null }) {
  return (
    <DiagramCanvas label="Three packets travel along different routes">
      <rect width="640" height="280" rx="28" className="internet-sky" />
      {routes.map((y, index) => (
        <g key={y}>
          <path d={`M126 152 L292 ${y + 16} M344 ${y + 16} L514 152`} className="internet-route" />
          <Router x={292} y={y} />
          {(index < sent || selected === index + 1) && (
            <Pop x={index < sent ? 464 : 184} y={index < sent ? 122 : y - 10}>
              <Packet n={(index + 1) as 1 | 2 | 3} w={38} h={52} />
            </Pop>
          )}
        </g>
      ))}
      <Computer x={26} y={118} w={100}>
        <FullPicture x={8} y={10} w={28} h={44} />
      </Computer>
      <Computer x={514} y={118} w={100}>
        {sent === 3 ? (
          <FullPicture x={8} y={10} w={28} h={44} />
        ) : (
          <g className="internet-ghost-picture">
            <rect x={8} y={10} width={28} height={44} rx={3} />
            <rect x={36} y={10} width={28} height={44} rx={3} />
            <rect x={64} y={10} width={28} height={44} rx={3} />
          </g>
        )}
      </Computer>
    </DiagramCanvas>
  );
}

export function InternetToy({ lang, mode = "toy", onDone, onAnswer }: InternetToyProps) {
  const [sent, setSent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (mode === "toy" && sent === 3) onDone?.();
  }, [mode, onDone, sent]);

  const status =
    sent === 3 ? copy.complete[lang] : sent === 2 ? copy.sentTwo[lang] : copy.sentOne[lang];
  const choosePacket = (packet: number) => {
    setSelected(packet);
    setChecked(false);
  };

  return (
    <div className="internet-toy">
      <Stage label={copy.stage[lang]}>
        <NetworkScene sent={sent} selected={mode === "quiz" ? selected : null} />
      </Stage>

      {mode === "toy" ? (
        <div className="internet-toy-controls">
          <div className="internet-progress" aria-live="polite">
            <span>{copy.sent[lang]}</span>
            <strong>{sent} / 3</strong>
          </div>
          <ActionPrompt lang={lang}>
            {sent === 3 ? copy.complete[lang] : copy.prompt[lang]}
          </ActionPrompt>
          {sent < 3 && (
            <div className="row nav">
              <ToyButton onClick={() => setSent((current) => Math.min(3, current + 1))} hint>
                {copy.send[lang]}
              </ToyButton>
            </div>
          )}
          {sent > 0 && <p className="internet-status">{status}</p>}
        </div>
      ) : (
        <div className="internet-toy-controls">
          <ActionPrompt lang={lang}>{copy.checkPrompt[lang]}</ActionPrompt>
          <div className="internet-packet-choices" role="group" aria-label={copy.choose[lang]}>
            {[1, 2, 3].map((packet) => (
              <button
                key={packet}
                type="button"
                className={`internet-packet-choice ${selected === packet ? "is-selected" : ""}`}
                onClick={() => choosePacket(packet)}
                aria-label={`${copy.packet[lang]} ${packet}`}
                aria-pressed={selected === packet}
              >
                <Packet n={packet as 1 | 2 | 3} w={36} h={48} />
                <span>{packet}</span>
              </button>
            ))}
          </div>
          <div className="row nav">
            <CheckButton
              lang={lang}
              onClick={() => {
                const correct = selected === 1;
                setChecked(true);
                onAnswer?.(correct);
              }}
            />
          </div>
          {checked && selected === null && <p className="internet-status">{copy.waiting[lang]}</p>}
        </div>
      )}
    </div>
  );
}
