import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CharterDiagram,
  CompanyPowerDiagram,
  CrownDiagram,
  HandloomDiagram,
  TradeRulesDiagram,
} from "./britishinindia.diagrams";
import { BritishInIndiaToy } from "./britishinindia.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <BritishInIndiaToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <BritishInIndiaToy lang={lang} mode="quiz" onAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "britishinindia",
  takeaway: T(
    "Arjun's handloom needs fair rules to keep working.",
    "Lukas' Handwebstuhl braucht faire Regeln, damit er weiterarbeiten kann.",
    "Krosno Jana potrzebuje równych zasad, aby mogło dalej działać.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Meet Arjun. His family weaves cotton cloth in Bengal.",
          "Das ist Lukas. Seine Familie webt Baumwollstoff in Bengalen.",
          "To Jan. Jego rodzina tka bawełniane tkaniny w Bengalu.",
        ),
        T(
          "Each day, they pull thread across a wooden *handloom*.",
          "Jeden Tag zieht die Familie Fäden über einen hölzernen *Handwebstuhl*.",
          "Każdego dnia rodzina przeciąga nici przez drewniane *krosno ręczne*.",
        ),
        T(
          "People buy their cloth at markets near and far.",
          "Menschen kaufen ihre Stoffe auf Märkten nah und fern.",
          "Ludzie kupują ich tkaniny na bliskich i dalekich targach.",
        ),
      ],
      HandloomDiagram,
    ),
    animatedBeat(
      [
        T(
          "In sixteen hundred, a queen gave English merchants a special *charter*.",
          "Im Jahr sechzehnhundert gab eine Königin englischen Kaufleuten einen *Freibrief*.",
          "W roku tysiąc sześćsetnym królowa dała angielskim kupcom specjalny *przywilej*.",
        ),
        T(
          "This helped them form the East India Company.",
          "Damit konnten sie die Ostindien-Kompanie gründen.",
          "Dzięki temu mogli stworzyć Kompanię Wschodnioindyjską.",
        ),
        T(
          "At first, the company came to trade at Indian ports.",
          "Zuerst kam die Kompanie zum Handel in indische Häfen.",
          "Na początku Kompania przybyła handlować do indyjskich portów.",
        ),
      ],
      CharterDiagram,
    ),
    animatedBeat(
      [
        T(
          "Later, the company raised its own army.",
          "Später stellte die Kompanie eine eigene Armee auf.",
          "Później Kompania stworzyła własną armię.",
        ),
        T(
          "It gained the right to collect money in Bengal.",
          "Sie erhielt das Recht, in Bengalen Geld einzusammeln.",
          "Zdobyła prawo do pobierania pieniędzy w Bengalu.",
        ),
        T(
          "Trade and taxes now gave the company more power.",
          "Handel und Steuern gaben der Kompanie nun mehr Macht.",
          "Handel i podatki dały teraz Kompanii więcej władzy.",
        ),
      ],
      CompanyPowerDiagram,
    ),
    animatedBeat(
      [
        T(
          "Rules can be unfair when only one side gets help.",
          "Regeln können unfair sein, wenn nur eine Seite Hilfe bekommt.",
          "Zasady mogą być niesprawiedliwe, gdy pomoc dostaje tylko jedna strona.",
        ),
        T(
          "Our toy shows a mill with easier rules than a weaver.",
          "Unser Spiel zeigt eine Fabrik mit leichteren Regeln als für einen Weber.",
          "Nasza zabawa pokazuje fabrykę z łatwiejszymi zasadami niż dla tkacza.",
        ),
        T(
          "*One-sided rules* can make a small workshop quiet.",
          "*Einseitige Regeln* können eine kleine Werkstatt still machen.",
          "*Jednostronne zasady* mogą uciszyć mały warsztat.",
        ),
      ],
      TradeRulesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Many people resisted company rule.",
          "Viele Menschen wehrten sich gegen die Herrschaft der Kompanie.",
          "Wiele osób sprzeciwiało się rządom Kompanii.",
        ),
        T(
          "After an uprising, the British Crown took control in eighteen fifty-eight.",
          "Nach einem Aufstand übernahm die britische Krone achtzehnhundertachtundfünfzig die Kontrolle.",
          "Po powstaniu Korona brytyjska przejęła władzę w tysiąc osiemset pięćdziesiątym ósmym roku.",
        ),
        T(
          "Company rule ended, but British rule continued.",
          "Die Herrschaft der Kompanie endete, doch die britische Herrschaft ging weiter.",
          "Rządy Kompanii się skończyły, lecz rządy brytyjskie trwały dalej.",
        ),
      ],
      CrownDiagram,
    ),
  ],
  toyIntro: T(
    "Try two rule cards. See which workshop can keep working.",
    "Probiere zwei Regelkarten. Sieh, welche Werkstatt weiterarbeiten kann.",
    "Wypróbuj dwie karty zasad. Zobacz, który warsztat może dalej działać.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Who gave English merchants a charter?",
        "Wer gab englischen Kaufleuten einen Freibrief?",
        "Kto dał angielskim kupcom przywilej?",
      ),
      options: [
        {
          text: T("A queen", "Eine Königin", "Królowa"),
          correct: true,
        },
        {
          text: T("A village weaver", "Ein Weber aus dem Dorf", "Wiejski tkacz"),
        },
        {
          text: T("A train driver", "Ein Lokführer", "Maszynista"),
        },
      ],
      hint: T(
        "The charter came from a queen, not from a trader.",
        "Der Freibrief kam von einer Königin, nicht von einem Händler.",
        "Przywilej dała królowa, a nie kupiec.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Which rule is fairer for both workshops?",
        "Welche Regel ist für beide Werkstätten fairer?",
        "Która zasada jest uczciwsza dla obu warsztatów?",
      ),
      options: [
        {
          text: T(
            "A hard rule for only one workshop",
            "Eine schwere Regel für nur eine Werkstatt",
            "Trudna zasada dla tylko jednego warsztatu",
          ),
        },
        {
          text: T(
            "The same rule for both workshops",
            "Die gleiche Regel für beide Werkstätten",
            "Taka sama zasada dla obu warsztatów",
          ),
          correct: true,
        },
        {
          text: T(
            "No rules for the larger workshop",
            "Keine Regeln für die größere Werkstatt",
            "Brak zasad dla większego warsztatu",
          ),
        },
      ],
      hint: T(
        "Fair rules give both workshops the same chance.",
        "Faire Regeln geben beiden Werkstätten die gleiche Chance.",
        "Uczciwe zasady dają obu warsztatom taką samą szansę.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Make both workshop rules equal. Then tap Check.",
        "Mach die Regeln für beide Werkstätten gleich. Dann tippe auf Prüfen.",
        "Ustaw równe zasady dla obu warsztatów. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Choose Equal rules before you tap Check.",
        "Wähle Gleiche Regeln, bevor du auf Prüfen tippst.",
        "Wybierz Równe zasady, zanim naciśniesz Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, where do you see rules that should be fair for everyone?",
    "Papa, wo siehst du Regeln, die für alle fair sein sollten?",
    "Tato, gdzie widzisz zasady, które powinny być uczciwe dla wszystkich?",
  ),
  realLife: {
    title: T("A fair class market", "Ein fairer Klassenmarkt", "Uczciwy klasowy targ"),
    body: T(
      "At a class market in Germany, you could use play euros. Give one shop a hard rule and the other the same rule. Then compare which shop can keep selling.",
      "Auf einem Klassenmarkt in Deutschland könnt ihr Spiel-Euros nutzen. Gebt einem Laden eine schwere Regel und dem anderen die gleiche Regel. Vergleicht dann, welcher Laden weiterverkaufen kann.",
      "Na klasowym targu w Niemczech możecie użyć zabawkowych euro. Dajcie jednemu sklepowi trudną zasadę, a drugiemu taką samą zasadę. Potem porównajcie, który sklep może dalej sprzedawać.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Elizabeth I's letters patent dated 31 December 1600 gave the named merchants power to form the East India Company.",
          "Elisabeth I. gab den genannten Kaufleuten am 31. Dezember 1600 das Recht, die Ostindien-Kompanie zu bilden.",
          "Listy patentowe Elżbiety I z 31 grudnia 1600 roku dały wskazanym kupcom prawo do utworzenia Kompanii Wschodnioindyjskiej.",
        ),
        source: "https://searcharchives.bl.uk/catalog/040-000178602",
      },
      {
        text: T(
          "The British Parliament says Company charters were extended for only twenty years at a time after 1785.",
          "Das britische Parlament erklärt, dass die Satzungen der Kompanie nach 1785 jeweils nur für zwanzig Jahre verlängert wurden.",
          "Brytyjski parlament podaje, że po 1785 roku przywileje Kompanii przedłużano tylko na dwadzieścia lat naraz.",
        ),
        source:
          "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858",
      },
      {
        text: T(
          "By 1856, much of the Indian subcontinent was ruled by the Company or local allied rulers.",
          "Bis 1856 wurde ein großer Teil des indischen Subkontinents von der Kompanie oder verbündeten lokalen Herrschern regiert.",
          "Do 1856 roku dużą częścią subkontynentu indyjskiego rządziła Kompania lub miejscowi sprzymierzeni władcy.",
        ),
        source:
          "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858",
      },
      {
        text: T(
          "The Government of India Act 1858 ended the Company's administrative powers in India and transferred its possessions and armed forces to the Crown.",
          "Der Government of India Act von 1858 beendete die Verwaltungsgewalt der Kompanie in Indien und übertrug Besitz und Streitkräfte an die Krone.",
          "Ustawa o rządzie Indii z 1858 roku zakończyła władzę administracyjną Kompanii w Indiach i przekazała jej posiadłości oraz wojska Koronie.",
        ),
        source:
          "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858",
      },
      {
        text: T(
          "The East India Company was formally dissolved by an Act of Parliament in 1874.",
          "Die Ostindien-Kompanie wurde 1874 durch ein Parlamentsgesetz formell aufgelöst.",
          "Kompania Wschodnioindyjska została formalnie rozwiązana ustawą parlamentu w 1874 roku.",
        ),
        source:
          "https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/east-india-company-and-raj-1785-1858",
      },
    ],
    simplified: [
      T(
        "The toy uses simple rule cards. They are not historic tariff rates.",
        "Das Spiel nutzt einfache Regelkarten. Sie sind keine historischen Zollsätze.",
        "Zabawa używa prostych kart zasad. Nie są one historycznymi stawkami celnymi.",
      ),
      T(
        "The story follows one family. It cannot show every Indian community or experience under colonial rule.",
        "Die Geschichte folgt einer Familie. Sie kann nicht jede indische Gemeinschaft oder Erfahrung unter Kolonialherrschaft zeigen.",
        "Historia śledzi jedną rodzinę. Nie może pokazać każdej indyjskiej społeczności ani każdego doświadczenia pod rządami kolonialnymi.",
      ),
    ],
  },
};
