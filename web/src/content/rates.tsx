import { useEffect, useState } from "react";
import { KitIcon } from "../components/KitIcon";
import { CheckButton, Slider, Stage, ToyButton, animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import type { Lang } from "../progress";
import {
  BusyTownDiagram,
  CentralBankDiagram,
  FamilyDiagram,
  KeyRateDiagram,
  LowerRateDiagram,
  RaiseRateDiagram,
  SlowDiagram,
} from "./rates.diagrams";
import "./rates.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

export interface Sim {
  rate: number;
  felt: number;
  heat: number;
}

export type Zone = "hot" | "right" | "cold";
export const START_SIM: Sim = { rate: 1, felt: 1, heat: 85 };
const NEUTRAL_RATE = 3;
const TICK_MS = 400;

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function stepSim(sim: Sim): Sim {
  const felt = sim.felt + (sim.rate - sim.felt) * 0.2;
  const target = clamp(50 - 12 * (felt - NEUTRAL_RATE), 0, 100);
  return { ...sim, felt, heat: sim.heat + (target - sim.heat) * 0.1 };
}

export function zoneOf(heat: number): Zone {
  if (heat > 60) return "hot";
  if (heat < 40) return "cold";
  return "right";
}

export function jobsOf(heat: number): number {
  return clamp(90 - Math.max(0, 45 - heat) * 2, 0, 100);
}

function useSim() {
  const [sim, setSim] = useState<Sim>(START_SIM);
  useEffect(() => {
    const id = window.setInterval(() => setSim((current) => stepSim(current)), TICK_MS);
    return () => window.clearInterval(id);
  }, []);
  return [sim, setSim] as const;
}

const copy: Record<Lang, Record<string, string>> = {
  en: {
    stage: "Town dial",
    rate: "Key rate",
    low: "cheaper loans",
    high: "costlier loans",
    hot: "Too hot",
    right: "Just right",
    cold: "Too cold",
    prices: "Prices",
    jobs: "Jobs",
    wait: "The town changes slowly.",
    reset: "Start again",
  },
  de: {
    stage: "Stadt-Regler",
    rate: "Leitzins",
    low: "Kredite billiger",
    high: "Kredite teurer",
    hot: "Zu heiß",
    right: "Genau richtig",
    cold: "Zu kalt",
    prices: "Preise",
    jobs: "Arbeit",
    wait: "Die Stadt ändert sich langsam.",
    reset: "Von vorn",
  },
  pl: {
    stage: "Pokrętło miasta",
    rate: "Główna stopa",
    low: "tańsze kredyty",
    high: "droższe kredyty",
    hot: "Za gorąco",
    right: "W sam raz",
    cold: "Za zimno",
    prices: "Ceny",
    jobs: "Praca",
    wait: "Miasto zmienia się powoli.",
    reset: "Od nowa",
  },
};

function TownDial({ lang, sim, setSim }: { lang: Lang; sim: Sim; setSim: (sim: Sim) => void }) {
  const words = copy[lang];
  const zone = zoneOf(sim.heat);
  const jobs = jobsOf(sim.heat);
  const notice = zone === "hot" ? words.hot : zone === "cold" ? words.cold : words.right;
  return (
    <Stage label={words.stage}>
      <div className={`rates-toy rates-${zone}`}>
        <div className="rates-toy-scene" aria-live="polite">
          <div className="rates-dial" aria-label={`${words.rate}: ${sim.rate}%`}>
            <span className="rates-dial-value">{sim.rate}%</span>
            <span className="rates-dial-label">{words.rate}</span>
          </div>
          <div className="rates-town-card">
            <KitIcon
              name={zone === "hot" ? "arrow-up" : zone === "cold" ? "arrow-down" : "check"}
              size={42}
            />
            <strong>{notice}</strong>
            <span>{words.wait}</span>
          </div>
        </div>
        <div className="rates-controls">
          <Slider
            label={words.rate}
            min={0}
            max={8}
            step={1}
            value={sim.rate}
            onChange={(rate) => setSim({ ...sim, rate })}
            left={words.low}
            right={words.high}
          />
          <div className="rates-meters">
            <Meter label={words.prices} value={sim.heat} />
            <Meter label={words.jobs} value={jobs} />
          </div>
          <ToyButton onClick={() => setSim(START_SIM)}>
            <KitIcon name="restart" size={22} label={words.reset} />
          </ToyButton>
        </div>
      </div>
    </Stage>
  );
}

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div className="rates-meter">
      <span>{label}</span>
      <div
        className="rates-meter-track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(value)}
      >
        <span className="rates-meter-fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function Toy({ lang, onDone }: ToyProps) {
  const [sim, setSim] = useSim();
  return (
    <TownDial
      lang={lang}
      sim={sim}
      setSim={(next) => {
        setSim(next);
        onDone?.();
      }}
    />
  );
}

function CoolTownWidget({ lang, onAnswer }: WidgetProps) {
  const [sim, setSim] = useSim();
  return (
    <>
      <TownDial lang={lang} sim={sim} setSim={setSim} />
      <div className="row nav">
        <CheckButton lang={lang} onClick={() => onAnswer(zoneOf(sim.heat) === "right")} />
      </div>
    </>
  );
}

export const lesson: Lesson = {
  id: "rates",
  takeaway: T(
    "When Ripple Town gets too hot, a higher key rate helps people buy less.",
    "Wird Ripple Town zu heiß, hilft ein höherer Leitzins: Die Leute kaufen weniger.",
    "Gdy Ripple Town jest zbyt rozgrzane, wyższa stopa sprawia, że ludzie kupują mniej.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Ripple Town is very busy today.",
          "In Ripple Town ist heute viel los.",
          "W Ripple Town jest dziś bardzo tłoczno.",
        ),
        T(
          "Bea sells bread. Sam sells shoes.",
          "Bea verkauft Brot. Sam verkauft Schuhe.",
          "Bea sprzedaje chleb. Sam sprzedaje buty.",
        ),
        T(
          "Many people want to buy now.",
          "Viele Leute wollen jetzt kaufen.",
          "Wiele osób chce teraz kupować.",
        ),
        T(
          "Prices rise quickly. The town feels too hot.",
          "Die Preise steigen schnell. Die Stadt fühlt sich zu heiß an.",
          "Ceny rosną szybko. Miasto jest zbyt rozgrzane.",
        ),
      ],
      BusyTownDiagram,
    ),
    animatedBeat(
      [
        T(
          "People keep coins in banks.",
          "Menschen bewahren Münzen bei Banken auf.",
          "Ludzie trzymają monety w bankach.",
        ),
        T("Banks have a bank too.", "Auch Banken haben eine Bank.", "Banki też mają swój bank."),
        T(
          "It is called the *central bank*.",
          "Sie heißt *Zentralbank*.",
          "Nazywa się *bank centralny*.",
        ),
      ],
      CentralBankDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "The central bank chooses a special rate.",
          "Die Zentralbank wählt einen besonderen Zinssatz.",
          "Bank centralny wybiera szczególną stopę.",
        ),
        T("It is called the *key rate*.", "Er heißt *Leitzins*.", "Nazywa się *główna stopa*."),
        T(
          "Other banks watch this rate.",
          "Andere Banken achten auf diesen Zinssatz.",
          "Inne banki obserwują tę stopę.",
        ),
      ],
      KeyRateDiagram,
    ),
    animatedBeat(
      [
        T(
          "A hot town needs to slow down.",
          "Eine heiße Stadt muss langsamer werden.",
          "Rozgrzane miasto musi zwolnić.",
        ),
        T(
          "The central bank raises the key rate.",
          "Die Zentralbank erhöht den Leitzins.",
          "Bank centralny podnosi główną stopę.",
        ),
        T(
          "New loans cost more. People borrow less.",
          "Neue Kredite kosten mehr. Menschen leihen weniger.",
          "Nowe kredyty kosztują więcej. Ludzie pożyczają mniej.",
        ),
        T(
          "People buy less, so prices calm down.",
          "Die Leute kaufen weniger. So beruhigen sich Preise.",
          "Ludzie kupują mniej, więc ceny się uspokajają.",
        ),
      ],
      RaiseRateDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sometimes the town is too quiet.",
          "Manchmal ist die Stadt zu still.",
          "Czasem miasto jest zbyt ciche.",
        ),
        T(
          "Shops sell little. Some people lose work.",
          "Läden verkaufen wenig. Manche Menschen verlieren Arbeit.",
          "Sklepy mało sprzedają. Niektórzy tracą pracę.",
        ),
        T(
          "The central bank can lower the key rate.",
          "Die Zentralbank kann den Leitzins senken.",
          "Bank centralny może obniżyć główną stopę.",
        ),
        T(
          "Loans cost less. Buying and work can return.",
          "Kredite kosten weniger. Einkäufe und Arbeit können zurückkommen.",
          "Kredyty kosztują mniej. Zakupy i praca mogą wrócić.",
        ),
      ],
      LowerRateDiagram,
    ),
    animatedBeat(
      [
        T(
          "Rate changes take time to reach families.",
          "Zinsänderungen brauchen Zeit bis zu Familien.",
          "Zmiany stóp potrzebują czasu, aby dotrzeć do rodzin.",
        ),
        T(
          "The change can take many months.",
          "Die Änderung kann viele Monate dauern.",
          "Zmiana może trwać wiele miesięcy.",
        ),
        T(
          "That is why central banks must wait.",
          "Darum müssen Zentralbanken warten.",
          "Dlatego banki centralne muszą czekać.",
        ),
      ],
      SlowDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "A family wants a loan for a house.",
          "Eine Familie möchte einen Kredit für ein Haus.",
          "Rodzina chce kredyt na dom.",
        ),
        T(
          "With high rates, a new loan costs more.",
          "Bei hohen Zinsen kostet ein neuer Kredit mehr.",
          "Przy wysokich stopach nowy kredyt kosztuje więcej.",
        ),
        T(
          "High rates can also pay more for saving.",
          "Hohe Zinsen können auch mehr fürs Sparen zahlen.",
          "Wysokie stopy mogą też dawać więcej za oszczędzanie.",
        ),
      ],
      FamilyDiagram,
    ),
  ],
  toyIntro: T(
    "Move the key rate. Watch prices and jobs change slowly.",
    "Bewege den Leitzins. Schau, wie Preise und Arbeit langsam ändern.",
    "Zmień główną stopę. Obserwuj powolną zmianę cen i pracy.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Shops are empty and people lose work. What may help?",
        "Läden sind leer und Menschen verlieren Arbeit. Was kann helfen?",
        "Sklepy są puste, a ludzie tracą pracę. Co może pomóc?",
      ),
      options: [
        { text: T("Raise the key rate", "Den Leitzins erhöhen", "Podnieść główną stopę") },
        {
          text: T("Lower the key rate", "Den Leitzins senken", "Obniżyć główną stopę"),
          correct: true,
        },
        { text: T("Hide all coins", "Alle Münzen verstecken", "Schować wszystkie monety") },
      ],
      hint: T(
        "A quiet town needs cheaper new loans. A lower key rate can help.",
        "Eine stille Stadt braucht billigere neue Kredite. Ein niedrigerer Leitzins kann helfen.",
        "Ciche miasto potrzebuje tańszych nowych kredytów. Niższa stopa może pomóc.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The town is too hot. Set a key rate that cools it.",
        "Die Stadt ist zu heiß. Stelle einen Leitzins zum Abkühlen ein.",
        "Miasto jest zbyt gorące. Ustaw stopę, która je ochłodzi.",
      ),
      Widget: CoolTownWidget,
      hint: T(
        "Try a higher key rate. Then wait until prices reach the middle.",
        "Versuche einen höheren Leitzins. Warte dann, bis Preise die Mitte erreichen.",
        "Spróbuj wyższej stopy. Potem czekaj, aż ceny dotrą do środka.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "The key rate rises. What usually happens to a new loan?",
        "Der Leitzins steigt. Was passiert meist mit einem neuen Kredit?",
        "Główna stopa rośnie. Co zwykle dzieje się z nowym kredytem?",
      ),
      options: [
        { text: T("It costs less", "Er kostet weniger", "Kosztuje mniej") },
        { text: T("It costs more", "Er kostet mehr", "Kosztuje więcej"), correct: true },
        { text: T("It becomes free", "Er wird kostenlos", "Staje się darmowy") },
      ],
      hint: T(
        "Banks usually charge more interest on new loans after a higher key rate.",
        "Banken verlangen nach einem höheren Leitzins meist mehr Zinsen für neue Kredite.",
        "Po wyższej stopie banki zwykle naliczają więcej odsetek za nowe kredyty.",
      ),
    },
  ],
  askDad: T(
    "Ask Dad: What might change for a family when a new loan costs more?",
    "Frag Papa: Was könnte sich ändern, wenn ein neuer Kredit mehr kostet?",
    "Zapytaj Tatę: Co może się zmienić, gdy nowy kredyt kosztuje więcej?",
  ),
  realLife: {
    title: T(
      "Who sets interest rates in India?",
      "Wer bestimmt die Zinsen in Deutschland?",
      "Kto ustala stopy procentowe w Polsce?",
    ),
    body: T(
      "In India, the Reserve Bank of India (RBI) sets the policy repo rate through its Monetary Policy Committee (MPC). The MPC meets regularly to decide whether to raise, lower, or hold rates to keep inflation around 4 percent while supporting economic growth.",
      "In Deutschland nutzen wir den Euro, deshalb legt die Europäische Zentralbank (EZB) in Frankfurt die Leitzinsen fest. Die Deutsche Bundesbank entscheidet mit. Die EZB möchte, dass die Preise um etwa 2 Prozent im Jahr steigen. Von Juli 2022 bis September 2023 hat sie ihre Zinsen 10 Mal erhöht, weil die Preise zu schnell stiegen.",
      "W Polsce stopy procentowe ustala Rada Polityki Pieniężnej (RPP), która działa przy Narodowym Banku Polskim (NBP). RPP spotyka się co miesiąc, by ustalić stopę referencyjną. Jej celem jest utrzymanie inflacji na poziomie 2,5 procent z dopuszczalnym przedziałem wahań, dbając o stabilność złotego.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "The ECB is the central bank for the euro, and the Bundesbank participates in its decisions; its main objective is price stability.",
          "Die EZB ist die Zentralbank für den Euro; ihr vorrangiges Ziel ist die Gewährleistung von Preisstabilität im Euroraum.",
          "Narodowy Bank Polski wraz z Radą Polityki Pieniężnej odpowiada za stabilność złotego i poziom stóp procentowych.",
        ),
        source:
          "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/five_things.en.html",
      },
      {
        text: T(
          "The central bank sets key policy rates, which influence bank lending rates and deposit rates across the economy.",
          "Die Zentralbank legt die Leitzinsen fest, an denen sich Kredit- und Sparzinsen orientieren.",
          "Bank centralny ustala stopy referencyjne, które wpływają na kredyty i depozyty.",
        ),
        source:
          "https://www.ecb.europa.eu/ecb-and-you/explainers/html/interest-rates-changes.en.html",
      },
      {
        text: T(
          "Raising interest rates cools demand and lowers inflation, while cutting rates stimulates borrowing and spending.",
          "Höhere Leitzinsen dämpfen Nachfrage und Inflation; Senkungen fördern Kredite und Konsum.",
          "Podwyżka stóp chłodzi popyt, a obniżka pobudza kredyty i wydatki.",
        ),
        source:
          "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/five_things.en.html",
      },
      {
        text: T(
          "Monetary policy works with delays, so rate changes can take several quarters to affect inflation.",
          "Geldpolitik wirkt mit Verzögerungen, daher können Zinsänderungen erst nach Quartalen wirken.",
          "Polityka pieniężna działa z opóźnieniem, więc zmiany stóp potrzebują kwartałów.",
        ),
        source: "https://www.ecb.europa.eu/mopo/intro/transmission/html/index.en.html",
      },
      {
        text: T(
          "Central banks aim for moderate inflation, such as 2% for the ECB and 2.5% for the NBP.",
          "Zentralbanken streben eine moderate Zielinflation an, etwa 2 Prozent bei der EZB.",
          "Banki centralne dążą do umiarkowanej inflacji, na przykład 2,5 procent w NBP.",
        ),
        source: "https://www.ecb.europa.eu/mopo/strategy/pricestab/html/index.en.html",
      },
    ],
    simplified: [
      T(
        "The town thermostat is a metaphor. Central banks influence rates, not each shop price.",
        "Das Stadt-Thermostat ist ein Bild. Zentralbanken beeinflussen Zinsen, nicht jeden Ladenpreis.",
        "Termostat miasta to metafora. Bank centralny wpływa na stopy, nie na każdą cenę.",
      ),
      T(
        "The toy uses a simple delay. Real economies have more causes and surprises.",
        "Das Spiel zeigt eine einfache Verzögerung. Echte Wirtschaft hat mehr Ursachen und Überraschungen.",
        "Zabawka pokazuje proste opóźnienie. Prawdziwa gospodarka ma więcej przyczyn i niespodzianek.",
      ),
    ],
  },
};
