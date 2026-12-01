import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BumperDiagram,
  DroughtDiagram,
  ExchangeDiagram,
  GrainSiloDiagram,
  OtherCommoditiesDiagram,
} from "./commodities.diagrams";
import { CommoditiesToy } from "./commodities.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <CommoditiesToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <CommoditiesToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "commodities",
  takeaway: T(
    "Weather can change wheat supply. Fewer sacks usually cost more coins.",
    "Das Wetter kann das Weizenangebot ändern. Weniger Säcke kosten meist mehr Münzen.",
    "Pogoda może zmienić ilość pszenicy. Mniej worków zwykle kosztuje więcej monet.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Maya grows wheat near Ripple Town.",
          "Maya baut Weizen bei Ripple Town an.",
          "Maja uprawia pszenicę koło Ripple Town.",
        ),
        T(
          "After harvest, Maya takes sacks to the town silo.",
          "Nach der Ernte bringt Maya Säcke zum Stadtsilo.",
          "Po żniwach Maja wiezie worki do silosu.",
        ),
        T(
          "A sack from Maya works like any other good sack.",
          "Ein Sack von Maya ist wie jeder andere gute Sack.",
          "Worek od Mai jest taki jak każdy dobry worek.",
        ),
        T(
          "These matching raw goods are called *commodities*.",
          "Solche gleichen Rohstoffe heißen *Rohstoffe*.",
          "Takie jednakowe towary to *surowce*.",
        ),
      ],
      GrainSiloDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea needs wheat to bake bread for town.",
          "Bea braucht Weizen für Brot in der Stadt.",
          "Bea potrzebuje pszenicy, by piec chleb dla miasta.",
        ),
        T(
          "She can use Maya's sack or another good sack.",
          "Sie kann Mayas Sack oder einen anderen guten Sack nehmen.",
          "Może wziąć worek Mai albo inny dobry worek.",
        ),
        T(
          "Buyers and sellers meet at an *exchange*.",
          "Käufer und Verkäufer treffen sich an einer *Börse*.",
          "Kupujący i sprzedający spotykają się na *giełdzie*.",
        ),
        T(
          "There, matching sacks get the same price.",
          "Dort haben gleiche Säcke denselben Preis.",
          "Tam jednakowe worki mają tę samą cenę.",
        ),
      ],
      ExchangeDiagram,
    ),
    animatedBeat(
      [
        T(
          "One summer, almost no rain falls.",
          "In einem Sommer fällt fast kein Regen.",
          "Pewnego lata prawie nie pada deszcz.",
        ),
        T(
          "The dry soil grows only a few wheat sacks.",
          "Im trockenen Boden wachsen nur wenige Weizensäcke.",
          "Na suchej ziemi wyrasta tylko kilka worków pszenicy.",
        ),
        T(
          "Bea still needs flour for bread.",
          "Bea braucht weiter Mehl für Brot.",
          "Bea nadal potrzebuje mąki na chleb.",
        ),
        T(
          "With fewer sacks, wheat costs more coins.",
          "Bei weniger Säcken kostet Weizen mehr Münzen.",
          "Gdy worków jest mniej, pszenica kosztuje więcej monet.",
        ),
      ],
      DroughtDiagram,
    ),
    animatedBeat(
      [
        T(
          "Next year, rain and sun help the wheat grow.",
          "Im nächsten Jahr helfen Regen und Sonne dem Weizen.",
          "W następnym roku deszcz i słońce pomagają pszenicy rosnąć.",
        ),
        T(
          "The farmers bring many sacks to the silo.",
          "Die Bauern bringen viele Säcke zum Silo.",
          "Rolnicy przywożą wiele worków do silosu.",
        ),
        T(
          "Bea can find plenty of flour for bread.",
          "Bea findet nun viel Mehl für Brot.",
          "Bea może znaleźć dużo mąki na chleb.",
        ),
        T(
          "With more sacks, wheat costs fewer coins.",
          "Bei mehr Säcken kostet Weizen weniger Münzen.",
          "Gdy worków jest więcej, pszenica kosztuje mniej monet.",
        ),
      ],
      BumperDiagram,
    ),
    animatedBeat(
      [
        T(
          "Wheat is not the only commodity.",
          "Weizen ist nicht der einzige Rohstoff.",
          "Pszenica nie jest jedynym surowcem.",
        ),
        T(
          "Copper helps make wires for lights.",
          "Kupfer hilft bei Kabeln für Lampen.",
          "Miedź pomaga robić przewody do lamp.",
        ),
        T(
          "Oil can help make fuel and plastic.",
          "Öl kann Treibstoff und Plastik machen.",
          "Ropa może pomóc zrobić paliwo i plastik.",
        ),
        T(
          "For each kind, matching goods share one price.",
          "Bei jeder Sorte teilen gleiche Waren einen Preis.",
          "W każdym rodzaju jednakowe towary mają jedną cenę.",
        ),
      ],
      OtherCommoditiesDiagram,
    ),
  ],
  toyIntro: T(
    "Change the weather. Watch the silo and wheat price change together.",
    "Ändere das Wetter. Schau auf Silo und Weizenpreis zusammen.",
    "Zmień pogodę. Obserwuj silos i cenę pszenicy razem.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why can Bea use wheat from different farms?",
        "Warum kann Bea Weizen von verschiedenen Höfen nehmen?",
        "Dlaczego Bea może użyć pszenicy z różnych gospodarstw?",
      ),
      options: [
        {
          text: T(
            "The sacks match in quality",
            "Die Säcke haben gleiche Qualität",
            "Worki mają taką samą jakość",
          ),
          correct: true,
        },
        {
          text: T(
            "Every sack has a secret name",
            "Jeder Sack hat einen Geheimnamen",
            "Każdy worek ma tajne imię",
          ),
        },
        {
          text: T(
            "Wheat only grows on Sundays",
            "Weizen wächst nur sonntags",
            "Pszenica rośnie tylko w niedziele",
          ),
        },
      ],
      hint: T(
        "Think about whether the bread changes with a different good sack.",
        "Überlege, ob sich das Brot mit einem anderen guten Sack ändert.",
        "Pomyśl, czy chleb zmienia się z innym dobrym workiem.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Choose normal rain for 50 sacks at 4 coins.",
        "Wähle normalen Regen für 50 Säcke und 4 Münzen.",
        "Wybierz zwykły deszcz dla 50 worków i 4 monet.",
      ),
      Widget,
      hint: T(
        "Normal rain fills the silo halfway and gives the middle price.",
        "Normaler Regen füllt das Silo zur Hälfte und bringt den mittleren Preis.",
        "Zwykły deszcz napełnia silos do połowy i daje średnią cenę.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What usually happens after a dry wheat harvest?",
        "Was passiert meist nach einer trockenen Weizenernte?",
        "Co zwykle dzieje się po suchej pszenicznej żniwie?",
      ),
      options: [
        {
          text: T(
            "Wheat becomes free",
            "Weizen wird kostenlos",
            "Pszenica staje się darmowa",
          ),
        },
        {
          text: T(
            "The price rises with fewer sacks",
            "Der Preis steigt bei weniger Säcken",
            "Cena rośnie, gdy worków jest mniej",
          ),
          correct: true,
        },
        {
          text: T(
            "Every silo gets bigger",
            "Jedes Silo wird größer",
            "Każdy silos staje się większy",
          ),
        },
      ],
      hint: T(
        "Bakers still need flour. They compete for the few sacks.",
        "Bäcker brauchen weiter Mehl. Sie kämpfen um die wenigen Säcke.",
        "Piekarze nadal potrzebują mąki. Rywalizują o nieliczne worki.",
      ),
    },
  ],
  askDad: T(
    "Ask Dad: Which raw materials help make things in our home?",
    "Frag Papa: Welche Rohstoffe helfen bei Dingen in unserem Zuhause?",
    "Zapytaj Tatę: Jakie surowce pomagają robić rzeczy w naszym domu?",
  ),
  realLife: {
    title: T(
      "Commodity exchanges and mandis in India",
      "Rohstoffhandel und Energiebörsen in Deutschland",
      "Giełdy towarowe i handel surowcami w Polsce",
    ),
    body: T(
      "In India, agricultural commodities like wheat, pulses, and spices are traded on dedicated commodity exchanges such as the National Commodity and Derivatives Exchange (NCDEX), while industrial metals and crude oil trade on the Multi Commodity Exchange (MCX). These platforms are regulated by the Securities and Exchange Board of India (SEBI) to provide transparent standardized prices for farmers and industries.",
      "Deutsche Industrien sind stark auf importierte und heimische Rohstoffe wie Kupfer, Getreide und Gas angewiesen. Energie und Rohstoffe werden an spezialisierten Börsen wie der European Energy Exchange (EEX) in Leipzig gehandelt, wo sich Preise täglich transparent nach Angebot und Nachfrage bilden.",
      "W Polsce kluczowym rynkiem obrotu surowcami jest Towarowa Giełda Energii (TGE) w Warszawie, na której handluje się energią elektryczną i gazem. Z kolei Polska jest jednym z największych na świecie producentów miedzi i srebra dzięki koncernowi KGHM Polska Miedź, którego produkty spełniają rygorystyczne normy giełdowe i są sprzedawane na giełdach w Londynie i Nowym Jorku.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Commodities are standardized, fungible raw materials traded on specialized exchanges without individual brand differentiation.",
          "Rohstoffe sind standardisierte, austauschbare Grundstoffe, die an spezialisierten Warenbörsen ohne Markenunterschiede gehandelt werden.",
          "Towary masowe (surowce) to ustandaryzowane, zamienne dobra podstawowe handlowane na wyspecjalizowanych giełdach bez względu na markę producenta.",
        ),
        source: "https://www.tge.pl/slownik-pojec",
      },
      {
        text: T(
          "Agricultural commodity prices experience high volatility driven by seasonal climatic variations, crop yields, and rainfall distribution.",
          "Agrarrohstoffpreise unterliegen starken Schwankungen durch Witterungsverläufe, Erntemengen und saisonale Wetterereignisse.",
          "Ceny surowców rolnych cechują się wysoką zmiennością wynikającą z warunków pogodowych, suszy oraz wielkości zbiorów raportowanych przez GUS.",
        ),
        source:
          "https://stat.gov.pl/obszary-tematyczne/rolnictwo-lesnictwo/uprawy-rolne-i-ogrodnicze/",
      },
      {
        text: T(
          "Organized commodity exchanges operate standardized grading systems to ensure every unit delivered meets verifiable physical criteria.",
          "Warenbörsen definieren verbindliche Qualitätsstandards, damit gehandelte Einheiten stets verifizierbare Anforderungen erfüllen.",
          "Giełdy towarowe i izby rozliczeniowe definiują ścisłe standardy jakościowe, gwarantujące jednolitość parametrów dostarczanego surowca.",
        ),
        source: "https://www.irgit.pl/",
      },
      {
        text: T(
          "Commodity clearinghouses act as central counterparties, mitigating settlement risk for both raw material producers and industrial consumers.",
          "Zentrale Clearinghäuser treten als Kontrahent zwischen Käufer und Verkäufer und sichern Erzeuger wie Abnehmer gegen Ausfallrisiken ab.",
          "Izba Rozliczeniowa Giełd Towarowych (IRGiT) pełni rolę centralnego kontrahenta, eliminując ryzyko niewypłacalności stron transakcji.",
        ),
        source:
          "https://www.knf.gov.pl/podmioty/Podmioty_rynku_kapitalowego/izby_rozliczeniowe",
      },
      {
        text: T(
          "National energy and market regulators oversee commodity trading to prevent fraudulent market manipulation and ensure fair transparency.",
          "Regulierungsbehörden wie die Bundesnetzagentur und BaFin überwachen Rohstoffmärkte zur Verhinderung von Marktmanipulation.",
          "Urząd Regulacji Energetyki (URE) oraz KNF nadzorują handel surowcami energetycznymi w celu zapobiegania manipulacjom rynkowym.",
        ),
        source: "https://www.ure.gov.pl/",
      },
    ],
    simplified: [
      T(
        "The story treats each good wheat sack as identical to show why buyers can swap them.",
        "Die Geschichte behandelt gute Weizensäcke als gleich, um ihre Austauschbarkeit zu zeigen.",
        "Historia traktuje dobre worki pszenicy jako takie same, by pokazać ich zamienność.",
      ),
      T(
        "The toy links weather straight to price. Real prices also depend on storage, transport, and buyers.",
        "Das Spiel verbindet Wetter direkt mit dem Preis. Echte Preise hängen auch von Lagerung, Transport und Käufern ab.",
        "Zabawa łączy pogodę prosto z ceną. Prawdziwe ceny zależą też od magazynów, transportu i kupujących.",
      ),
      T(
        "The exchange uses one price to make the idea clear. Real exchanges have detailed quality rules.",
        "Die Börse nutzt einen Preis zur Erklärung. Echte Börsen haben genaue Qualitätsregeln.",
        "Giełda używa jednej ceny dla jasności. Prawdziwe giełdy mają dokładne zasady jakości.",
      ),
    ],
  },
};
