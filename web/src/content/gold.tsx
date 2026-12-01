import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import { GoldToy } from "./gold.toy";
import {
  CalmDiagram,
  GoldDiagram,
  HarborDiagram,
  ReserveDiagram,
  StormDiagram,
} from "./gold.diagrams";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <GoldToy lang={lang} onDone={onDone} />;
}
function Widget({ lang, onAnswer }: WidgetProps) {
  return <GoldToy lang={lang} mode="quiz" onDone={() => onAnswer(true)} />;
}

export const lesson: Lesson = {
  id: "gold",
  takeaway: T(
    "Gold is scarce and lasts a long time. In a storm, people may use it as a safe harbor.",
    "Gold ist selten und hält lange. Im Sturm nutzen Menschen es manchmal als sicheren Hafen.",
    "Złoto jest rzadkie i trwałe. Podczas burzy ludzie mogą traktować je jak bezpieczną przystań.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Otto finds a small gold bar in Ripple Town's harbor vault.",
          "Otto findet einen kleinen Goldbarren im Hafentresor von Ripple Town.",
          "Otto znajduje małą sztabkę złota w porcie Ripple Town.",
        ),
        T(
          "Gold is a yellow metal that does not rust.",
          "Gold ist ein gelbes Metall, das nicht rostet.",
          "Złoto to żółty metal, który nie rdzewieje.",
        ),
        T(
          "It can last a very long time.",
          "Es kann sehr lange halten.",
          "Może przetrwać bardzo długo.",
        ),
        T(
          "People call this a *store of value*.",
          "Das nennt man einen *Wertspeicher*.",
          "To nazywamy *magazynem wartości*.",
        ),
      ],
      GoldDiagram,
    ),
    animatedBeat(
      [
        T(
          "On sunny days, Bea sells bread and earns coins.",
          "An sonnigen Tagen verkauft Bea Brot und verdient Münzen.",
          "W słoneczne dni Bea sprzedaje chleb i zarabia monety.",
        ),
        T(
          "Her bakery makes useful things for the town.",
          "Ihre Bäckerei macht nützliche Dinge für die Stadt.",
          "Jej piekarnia robi potrzebne rzeczy dla miasta.",
        ),
        T(
          "Many people choose busy shops over gold then.",
          "Dann wählen viele Menschen lieber geschäftige Läden als Gold.",
          "Wtedy wiele osób wybiera ruchliwe sklepy zamiast złota.",
        ),
      ],
      CalmDiagram,
    ),
    animatedBeat(
      [
        T(
          "Then a storm makes people worry about their coins.",
          "Dann macht ein Sturm den Menschen Sorgen um ihre Münzen.",
          "Potem burza martwi ludzi o ich monety.",
        ),
        T(
          "They want something solid to keep safely.",
          "Sie möchten etwas Festes sicher aufbewahren.",
          "Chcą bezpiecznie przechować coś trwałego.",
        ),
        T(
          "Gold is limited, so people cannot simply make more.",
          "Gold ist begrenzt, deshalb kann man nicht einfach mehr machen.",
          "Złota jest mało, więc nie można po prostu zrobić więcej.",
        ),
      ],
      StormDiagram,
    ),
    animatedBeat(
      [
        T(
          "Some people move coins into gold during a storm.",
          "Manche Menschen tauschen im Sturm Münzen gegen Gold.",
          "Niektórzy ludzie zamieniają monety na złoto podczas burzy.",
        ),
        T(
          "They hope it will be a *safe harbor* for savings.",
          "Sie hoffen auf einen *sicheren Hafen* für ihre Ersparnisse.",
          "Mają nadzieję, że będzie to *bezpieczna przystań* dla oszczędności.",
        ),
        T(
          "A harbor protects boats while waves crash outside.",
          "Ein Hafen schützt Boote, während draußen Wellen brechen.",
          "Port chroni łodzie, gdy na zewnątrz rozbijają się fale.",
        ),
        T(
          "Gold does not bake bread or pay interest.",
          "Gold backt kein Brot und zahlt keine Zinsen.",
          "Złoto nie piecze chleba ani nie płaci odsetek.",
        ),
      ],
      HarborDiagram,
    ),
    animatedBeat(
      [
        T(
          "Central banks also keep gold in guarded vaults.",
          "Auch Zentralbanken bewahren Gold in bewachten Tresoren auf.",
          "Banki centralne też trzymają złoto w strzeżonych skarbcach.",
        ),
        T(
          "They keep it as one part of their reserves.",
          "Sie halten es als einen Teil ihrer Reserven.",
          "Trzymają je jako część swoich rezerw.",
        ),
        T(
          "Gold helps us see why scarce things can earn trust.",
          "Gold zeigt uns, warum seltene Dinge Vertrauen gewinnen können.",
          "Złoto pokazuje, dlaczego rzadkie rzeczy mogą budzić zaufanie.",
        ),
      ],
      ReserveDiagram,
    ),
  ],
  toyIntro: T(
    "Try calm and stormy weather. Put coins in the vault when the storm begins.",
    "Probiere ruhiges und stürmisches Wetter. Lege Münzen in den Tresor, wenn der Sturm beginnt.",
    "Wypróbuj spokojną i burzową pogodę. Gdy zacznie się burza, włóż monety do skarbca.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why can gold last a long time?",
        "Warum kann Gold lange halten?",
        "Dlaczego złoto może długo przetrwać?",
      ),
      options: [
        {
          text: T("It does not rust easily", "Es rostet nicht leicht", "Nie rdzewieje łatwo"),
          correct: true,
        },
        { text: T("It grows in gardens", "Es wächst in Gärten", "Rośnie w ogrodach") },
        { text: T("It is made from bread", "Es wird aus Brot gemacht", "Robi się je z chleba") },
      ],
      hint: T(
        "Gold is a metal that does not rust easily.",
        "Gold ist ein Metall, das nicht leicht rostet.",
        "Złoto to metal, który nie rdzewieje łatwo.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What does safe harbor mean here?",
        "Was bedeutet hier sicherer Hafen?",
        "Co znaczy tu bezpieczna przystań?",
      ),
      options: [
        {
          text: T(
            "A place to protect savings",
            "Ein Ort zum Schutz von Ersparnissen",
            "Miejsce, które chroni oszczędności",
          ),
          correct: true,
        },
        { text: T("A shop that sells boats", "Ein Laden für Boote", "Sklep sprzedający łodzie") },
        {
          text: T(
            "A gold bar that swims",
            "Ein Goldbarren, der schwimmt",
            "Sztabka złota, która pływa",
          ),
        },
      ],
      hint: T(
        "Like boats in a harbor, people seek protection in a storm.",
        "Wie Boote im Hafen suchen Menschen im Sturm Schutz.",
        "Tak jak łodzie w porcie, ludzie szukają ochrony podczas burzy.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Start a storm and secure three coins.",
        "Starte einen Sturm und sichere drei Münzen.",
        "Wywołaj burzę i zabezpiecz trzy monety.",
      ),
      Widget,
      hint: T(
        "Choose storm, place three coins inside, then check.",
        "Wähle Sturm, lege drei Münzen hinein und prüfe.",
        "Wybierz burzę, włóż trzy monety i sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, why might someone keep gold and a savings account?",
    "Papa, warum könnte jemand Gold und ein Sparkonto haben?",
    "Tato, dlaczego ktoś może trzymać złoto i konto oszczędnościowe?",
  ),
  realLife: {
    title: T("Gold at the Bundesbank", "Gold bei der Bundesbank", "Złoto w Bundesbanku"),
    body: T(
      "The Deutsche Bundesbank holds gold as part of Germany's reserves. It checks bars and records them carefully. Gold does not pay interest, so it is only one part of a country's reserves.",
      "Die Deutsche Bundesbank hält Gold als Teil der deutschen Reserven. Sie prüft Barren und dokumentiert sie sorgfältig. Gold zahlt keine Zinsen und ist nur ein Teil der Reserven eines Landes.",
      "Deutsche Bundesbank trzyma złoto jako część rezerw Niemiec. Bank dokładnie sprawdza i zapisuje sztabki. Złoto nie płaci odsetek, więc jest tylko częścią rezerw kraju.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "The Deutsche Bundesbank holds gold as part of Germany's currency reserves.",
          "Die Deutsche Bundesbank hält Gold als Teil der deutschen Währungsreserven.",
          "Deutsche Bundesbank trzyma złoto jako część niemieckich rezerw walutowych.",
        ),
        source: "https://www.bundesbank.de/en/tasks/topics/gold-reserves-665280",
      },
      {
        text: T(
          "The Bundesbank checks and documents its gold bars regularly.",
          "Die Bundesbank prüft und dokumentiert ihre Goldbarren regelmäßig.",
          "Bundesbank regularnie sprawdza i dokumentuje swoje sztabki złota.",
        ),
        source: "https://www.bundesbank.de/en/tasks/topics/gold-reserves/gold-inspections-664858",
      },
      {
        text: T(
          "Gold has no issuer and therefore no issuer default risk.",
          "Gold hat keinen Emittenten und daher kein Emittentenausfallrisiko.",
          "Złoto nie ma emitenta, więc nie niesie ryzyka niewypłacalności emitenta.",
        ),
        source:
          "https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html",
      },
      {
        text: T(
          "Gold is scarce, durable and has long been used as money and a store of value.",
          "Gold ist selten, haltbar und wurde lange als Geld und Wertspeicher genutzt.",
          "Złoto jest rzadkie, trwałe i od dawna służyło jako pieniądz oraz magazyn wartości.",
        ),
        source: "https://www.britannica.com/topic/gold-chemical-element",
      },
      {
        text: T(
          "Physical gold does not pay interest or dividends.",
          "Physisches Gold zahlt keine Zinsen oder Dividenden.",
          "Fizyczne złoto nie płaci odsetek ani dywidend.",
        ),
        source:
          "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/gold-als-geldanlage-das-sollten-sie-wissen-11633",
      },
    ],
    simplified: [
      T(
        "The story treats gold as protection in a storm. Its price can still rise and fall.",
        "Die Geschichte zeigt Gold als Schutz im Sturm. Sein Preis kann trotzdem steigen und fallen.",
        "Historia pokazuje złoto jako ochronę w burzy. Jego cena może jednak rosnąć i spadać.",
      ),
      T(
        "The harbor is a picture for seeking safety, not a promise that gold is always safe.",
        "Der Hafen ist ein Bild für Schutz und kein Versprechen, dass Gold immer sicher ist.",
        "Port jest obrazem szukania ochrony, a nie obietnicą, że złoto zawsze jest bezpieczne.",
      ),
    ],
  },
};
