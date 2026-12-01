import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BothThriveDiagram,
  GrandHarborFactoryDiagram,
  LeatherDiagram,
  MayaBulkOrderDiagram,
  MossCustomOrderDiagram,
  SamWorkshopDiagram,
  ScaleTermDiagram,
} from "./scale.diagrams";
import { ScaleToy } from "./scale.toy";
import "./scale.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <ScaleToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <ScaleToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "scale",
  takeaway: T(
    "Making many boots makes each one cheaper. Sam makes special boots, so the town needs both.",
    "Viele Stiefel zu machen macht jeden einzelnen günstiger. Sam macht besondere Stiefel, deshalb braucht der Ort beide.",
    "Gdy robi się dużo butów, każda para jest tańsza. Sam robi wyjątkowe buty, więc miasteczko potrzebuje obu.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Sam is a shoemaker. Sam makes boots by hand.",
          "Sam ist Schuster. Sam macht Stiefel von Hand.",
          "Sam jest szewcem. Sam szyje buty ręcznie.",
        ),
        T(
          "Sam measures every foot. One pair takes a whole week.",
          "Sam misst jeden Fuß aus. Ein Paar dauert eine ganze Woche.",
          "Sam mierzy każdą stopę. Jedna para zajmuje cały tydzień.",
        ),
        T(
          "So Sam makes 1 pair of boots each week.",
          "So macht Sam 1 Paar Stiefel pro Woche.",
          "Sam robi więc 1 parę butów na tydzień.",
        ),
      ],
      SamWorkshopDiagram,
    ),
    animatedBeat(
      [
        T(
          "Across the bay, a boot factory opens.",
          "Auf der anderen Seite der Bucht eröffnet eine Stiefelfabrik.",
          "Po drugiej stronie zatoki otwiera się fabryka butów.",
        ),
        T(
          "Its machines make 100 boots every day.",
          "Die Maschinen dort machen jeden Tag 100 Stiefel.",
          "Jej maszyny robią 100 butów każdego dnia.",
        ),
        T(
          "Every boot looks exactly the same.",
          "Jeder Stiefel sieht genau gleich aus.",
          "Każdy but wygląda tak samo.",
        ),
      ],
      GrandHarborFactoryDiagram,
    ),
    animatedBeat(
      [
        T(
          "Boots need leather. A tanner makes leather and sells it.",
          "Stiefel brauchen Leder. Ein Gerber macht Leder und verkauft es.",
          "Do butów potrzeba skóry. Garbarz wyrabia skórę i ją sprzedaje.",
        ),
        T(
          "Sam buys 1 sheet at a time. Each sheet costs 2 coins.",
          "Sam kauft 1 Stück auf einmal. Jedes Stück kostet 2 Münzen.",
          "Sam kupuje po 1 płacie naraz. Każdy płat kosztuje 2 monety.",
        ),
        T(
          "The factory buys 100 sheets in one big order.",
          "Die Fabrik kauft 100 Stücke in einer großen Bestellung.",
          "Fabryka kupuje 100 płatów w jednym dużym zamówieniu.",
        ),
        T(
          "For a big order, the tanner charges only 1 coin each.",
          "Für eine große Bestellung verlangt der Gerber nur 1 Münze pro Stück.",
          "Za duże zamówienie garbarz bierze tylko 1 monetę za płat.",
        ),
      ],
      LeatherDiagram,
    ),
    animatedBeat(
      [
        T(
          "Big orders make each sheet cheaper.",
          "Große Bestellungen machen jedes Stück günstiger.",
          "Duże zamówienia sprawiają, że każdy płat jest tańszy.",
        ),
        T(
          "Making many boots makes each boot cheaper too.",
          "Viele Stiefel zu machen macht auch jeden Stiefel günstiger.",
          "Gdy robi się dużo butów, każdy but wychodzi taniej.",
        ),
        T(
          "This has a name. It is called *economies of scale*.",
          "Dafür gibt es ein Wort. Es heißt *Skaleneffekt*.",
          "Ma to swoją nazwę. To *korzyści skali*.",
        ),
      ],
      ScaleTermDiagram,
    ),
    animatedBeat(
      [
        T(
          "Maya needs 40 pairs of boots for her orchard workers.",
          "Maya braucht 40 Paar Stiefel für ihre Helfer im Obstgarten.",
          "Maya potrzebuje 40 par butów dla pracowników w sadzie.",
        ),
        T(
          "Sam makes 1 pair a week. That would take 40 weeks!",
          "Sam macht 1 Paar pro Woche. Das würde 40 Wochen dauern!",
          "Sam robi 1 parę na tydzień. To zajęłoby 40 tygodni!",
        ),
        T(
          "The factory makes 100 boots a day. Maya's boots are ready fast.",
          "Die Fabrik macht 100 Stiefel am Tag. Mayas Stiefel sind schnell fertig.",
          "Fabryka robi 100 butów dziennie. Buty Mai są szybko gotowe.",
        ),
        T(
          "A plain pair costs only 3 coins. Maya saves coins too.",
          "Ein einfaches Paar kostet nur 3 Münzen. Maya spart auch Münzen.",
          "Zwykła para kosztuje tylko 3 monety. Maya oszczędza też monety.",
        ),
      ],
      MayaBulkOrderDiagram,
    ),
    animatedBeat(
      [
        T(
          "Mayor Moss wants special boots with a carved buckle.",
          "Bürgermeister Moss möchte besondere Stiefel mit einer verzierten Schnalle.",
          "Burmistrz Moss chce wyjątkowych butów z rzeźbioną klamrą.",
        ),
        T(
          "The factory only makes the same plain boot again and again.",
          "Die Fabrik macht immer nur denselben einfachen Stiefel.",
          "Fabryka robi w kółko ten sam zwykły but.",
        ),
        T(
          "Sam can make one-of-a-kind boots, made just for Moss.",
          "Sam kann Unikate machen, nur für Moss gemacht.",
          "Sam potrafi zrobić unikaty, tylko dla Mossa.",
        ),
        T(
          "They cost 12 coins, and Moss is happy to pay.",
          "Sie kosten 12 Münzen, und Moss zahlt gern.",
          "Kosztują 12 monet, a Moss chętnie płaci.",
        ),
      ],
      MossCustomOrderDiagram,
    ),
    animatedBeat(
      [
        T(
          "Does the factory close Sam's workshop? No!",
          "Muss Sams Werkstatt wegen der Fabrik schließen? Nein!",
          "Czy fabryka zamknie warsztat Sama? Nie!",
        ),
        T(
          "The factory makes many plain boots at a low price.",
          "Die Fabrik macht viele einfache Stiefel zu einem niedrigen Preis.",
          "Fabryka robi dużo zwykłych butów w niskiej cenie.",
        ),
        T(
          "Sam makes boots that fit one person, and mends old ones.",
          "Sam macht Stiefel, die einem Menschen passen, und flickt alte.",
          "Sam robi buty dopasowane do jednej osoby i naprawia stare.",
        ),
        T(
          "Big and small businesses both help the town.",
          "Große und kleine Betriebe helfen beide dem Ort.",
          "Duże i małe firmy pomagają miasteczku.",
        ),
      ],
      BothThriveDiagram,
    ),
  ],
  toyIntro: T(
    "Make the leather order bigger and watch the price of each sheet. Then try both boot orders.",
    "Mach die Lederbestellung größer und schau, was ein Stück kostet. Probiere dann beide Stiefelaufträge aus.",
    "Powiększ zamówienie na skórę i patrz, ile kosztuje jeden płat. Potem sprawdź oba zamówienia na buty.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does the tanner charge the factory only 1 coin a sheet?",
        "Warum verlangt der Gerber von der Fabrik nur 1 Münze pro Stück?",
        "Dlaczego garbarz bierze od fabryki tylko 1 monetę za płat?",
      ),
      options: [
        {
          text: T(
            "The leather is not as good.",
            "Das Leder ist nicht so gut.",
            "Ta skóra jest gorsza.",
          ),
        },
        {
          text: T(
            "It is a big order, so each sheet costs less.",
            "Es ist eine große Bestellung, deshalb kostet jedes Stück weniger.",
            "To duże zamówienie, więc każdy płat kosztuje mniej.",
          ),
          correct: true,
        },
        {
          text: T(
            "The factory is close to the tanner.",
            "Die Fabrik liegt nah beim Gerber.",
            "Fabryka jest blisko garbarza.",
          ),
        },
      ],
      hint: T(
        "The tanner sells a lot at once, so each sheet can cost less. That is economies of scale.",
        "Der Gerber verkauft viel auf einmal, deshalb kann jedes Stück weniger kosten. Das ist der Skaleneffekt.",
        "Garbarz sprzedaje dużo naraz, więc każdy płat może kosztować mniej. To korzyści skali.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why can Sam's workshop still do well next to the factory?",
        "Warum kann Sams Werkstatt neben der Fabrik trotzdem gut laufen?",
        "Dlaczego warsztat Sama dobrze sobie radzi obok fabryki?",
      ),
      options: [
        {
          text: T(
            "The factory is not allowed to sell boots.",
            "Die Fabrik darf keine Stiefel verkaufen.",
            "Fabryka nie może sprzedawać butów.",
          ),
        },
        {
          text: T(
            "Sam gets his leather for free.",
            "Sam bekommt sein Leder geschenkt.",
            "Sam dostaje skórę za darmo.",
          ),
        },
        {
          text: T(
            "Sam makes special boots that fit one person.",
            "Sam macht besondere Stiefel, die einem Menschen passen.",
            "Sam robi wyjątkowe buty dopasowane do jednej osoby.",
          ),
          correct: true,
        },
      ],
      hint: T(
        "The factory makes the same plain boot every time. Some people want a pair made just for them.",
        "Die Fabrik macht immer denselben einfachen Stiefel. Manche wollen ein Paar nur für sich.",
        "Fabryka robi zawsze ten sam zwykły but. Niektórzy chcą pary zrobionej tylko dla nich.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Mayor Moss wants one special pair with a carved buckle. Who should make it?",
        "Bürgermeister Moss möchte ein besonderes Paar mit verzierter Schnalle. Wer soll es machen?",
        "Burmistrz Moss chce jednej wyjątkowej pary z rzeźbioną klamrą. Kto ma ją zrobić?",
      ),
      Widget,
      hint: T(
        "The factory only makes plain boots, all the same. A one-of-a-kind pair is Sam's work.",
        "Die Fabrik macht nur einfache Stiefel, alle gleich. Ein Unikat ist Sams Arbeit.",
        "Fabryka robi tylko zwykłe buty, wszystkie takie same. Unikat to praca Sama.",
      ),
    },
  ],
  askDad: T(
    "Papa, can a small company ever grow into a giant factory, or is it better to stay a small specialist?",
    "Papa, kann ein kleiner Betrieb zu einer riesigen Fabrik heranwachsen, oder ist es besser, ein Spezialist zu bleiben?",
    "Tato, czy mała firma może wyrosnąć na wielką fabrykę, czy lepiej pozostać małym specjalistą?",
  ),
  realLife: {
    title: {
      en: "MSMEs and industrial scale in India",
      de: "Der deutsche Mittelstand und industrielle Fabriken",
      pl: "Polskie MŚP i wielki przemysł produkcyjny",
    },
    body: {
      en: "In India, micro, small, and medium enterprises (MSMEs) form the backbone of employment, handicraft traditions, and local services. At the same time, large industrial manufacturing clusters produce automobiles, pharmaceuticals, and steel at massive scale for the nation and global export. Both handcrafted artistry and industrial mass manufacturing are vital to India's thriving economy.",
      de: "Deutschlands Wirtschaft stützt sich stark auf den Mittelstand: Hunderttausende kleiner und mittlerer Familienunternehmen, die weltweit führend in Spezialbereichen sind. Gleichzeitig fertigen große Industriefabriken Fahrzeuge und Maschinen effizient in riesigen Serien.",
      pl: "W Polsce małe i średnie przedsiębiorstwa (sektor MŚP) wytwarzają blisko połowę krajowego PKB i zatrudniają miliony osób, oferując elastyczność, rzemiosło i usługi dopasowane do potrzeb. Obok nich funkcjonują nowoczesne fabryki i zakłady przemysłowe, które dzięki korzyściom skali produkują tysiące części i towarów w niskich cenach dla odbiorców w całej Europie.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Enterprise research institutes define and document the economic contribution and employment share of small and medium enterprises (SMEs).",
          de: "Das Institut für Mittelstandsforschung (IfM Bonn) dokumentiert den Beitrag und die Beschäftigungskraft kleiner und mittlerer Unternehmen.",
          pl: "Polska Agencja Rozwoju Przedsiębiorczości (PARP) analizuje w corocznych raportach wkład sektora MŚP w tworzenie miejsc pracy i polskie PKB.",
        },
        source:
          "https://www.parp.gov.pl/storage/publications/pdf/Raport_o_stanie_sektora_MSP_w_Polsce.pdf",
      },
      {
        text: {
          en: "National statistical offices categorize business activity across micro-enterprises, small firms, and large industrial manufacturers.",
          de: "Das Statistische Bundesamt (Destatis) erfasst Unternehmensregister nach Größenklassen von Kleinstbetrieben bis zu Industrieunternehmen.",
          pl: "Główny Urząd Statystyczny (GUS) klasyfikuje podmioty gospodarcze w rejestrze REGON od mikroprzedsiębiorstw po wielkie zakłady przemysłowe.",
        },
        source:
          "https://stat.gov.pl/obszary-tematyczne/podmioty-gospodarcze-wyniki-finansowe/przedsiebiorstwa-niefinansowe/",
      },
      {
        text: {
          en: "Economic and development ministries establish structural policy frameworks supporting agile artisan businesses alongside industrial manufacturing scale.",
          de: "Wirtschaftsministerien gestalten Rahmenbedingungen zur Förderung innovativer mittelständischer Betriebe und industrieller Großserien.",
          pl: "Ministerstwo Rozwoju i Technologii tworzy ramy prawne i programy wspierające rzemiosło oraz rozwój nowoczesnego przemysłu w Polsce.",
        },
        source: "https://www.gov.pl/web/rozwoj-technologia/przedsiebiorcy",
      },
      {
        text: {
          en: "Industry confederations represent manufacturers achieving economies of scale through automation, robotics, and integrated supply networks.",
          de: "Industrieverbände (BDI) vertreten produzierende Großunternehmen, die durch Automatisierung und Fabriken globale Größenvorteile erzielen.",
          pl: "Konfederacja Lewiatan reprezentuje zakłady produkcyjne osiągające korzyści skali dzięki automatyzacji i integracji łańcuchów dostaw.",
        },
        source: "https://fcpp.org.pl/",
      },
      {
        text: {
          en: "Chambers of Craft and Commerce highlight the complementary economic roles of bespoke regional craftsmanship and automated mass production.",
          de: "Handwerkskammern und Industrie- und Handelskammern betonen das Zusammenwirken von lokalem Maßhandwerk und industrieller Serienfertigung.",
          pl: "Związek Rzemiosła Polskiego podkreśla kluczową rolę rzemiosła i usług na zamówienie uzupełniających zautomatyzowaną produkcję seryjną.",
        },
        source: "https://zrp.pl/",
      },
    ],
    simplified: [
      {
        en: "In the lesson, Sam makes custom boots while a single factory makes standard ones. In reality, modern companies often combine automated production with modular customization.",
        de: "In der Lektion fertigt Sam Maßstiefel, während eine Fabrik Standardstiefel baut. In Wirklichkeit kombinieren Betriebe oft Automatisierung mit modularer Anpassung.",
        pl: "W lekcji Sam szyje buty na zamówienie, a jedna fabryka robi buty seryjne. W rzeczywistości nowoczesne firmy często łączą zautomatyzowaną produkcję z modułowym dopasowaniem do klienta.",
      },
      {
        en: "Economies of scale also involve transport logistics, specialized software, and capital financing beyond simple bulk material discounts.",
        de: "Größenvorteile entstehen auch durch Transportlogistik, spezialisierte Software und günstige Finanzierungskonditionen.",
        pl: "Korzyści skali wynikają także z logistyki transportowej, zaawansowanego oprogramowania i dostępu do tańszego finansowania.",
      },
    ],
  },
};
