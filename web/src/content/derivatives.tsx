import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BeaWorryDiagram,
  DroughtDiagram,
  FloodDiagram,
  HedgingDiagram,
  MayaWorryDiagram,
  PromiseDiagram,
} from "./derivatives.diagrams";
import { DerivativesToy } from "./derivatives.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <DerivativesToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <DerivativesToy lang={lang} mode="quiz" onCheck={onAnswer} />;
}

export const lesson: Lesson = {
  id: "derivatives",
  takeaway: T(
    "A derivative is a promise about a price, made early. Maya and Bea knew their price in spring, so the weather could not hurt them.",
    "Ein Derivat ist ein früh gegebenes Versprechen über einen Preis. Maya und Bea kannten ihren Preis schon im Frühling, das Wetter konnte ihnen nichts anhaben.",
    "Instrument pochodny to obietnica o cenie, dana z wyprzedzeniem. Maya i Bea znały swoją cenę już wiosną, więc pogoda nie mogła im zaszkodzić.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Maya is a farmer. In spring she plants wheat.",
          "Maya ist Bäuerin. Im Frühling sät sie Weizen.",
          "Maya jest rolniczką. Wiosną sieje pszenicę.",
        ),
        T(
          "Growing one sack of wheat costs her three coins.",
          "Einen Sack Weizen anzubauen kostet sie drei Münzen.",
          "Wyhodowanie jednego worka pszenicy kosztuje ją trzy monety.",
        ),
        T(
          "But in autumn, wheat might be cheap. Then Maya gets less than she spent.",
          "Aber im Herbst könnte Weizen billig sein. Dann bekommt Maya weniger, als sie ausgegeben hat.",
          "Ale jesienią pszenica może być tania. Wtedy Maya dostanie mniej, niż wydała.",
        ),
      ],
      MayaWorryDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Bea is a baker. Her job is to bake bread.",
          "Bea ist Bäckerin. Ihr Job ist es, Brot zu backen.",
          "Bea jest piekarką. Jej praca to pieczenie chleba.",
        ),
        T(
          "She needs flour, and flour is made from wheat.",
          "Sie braucht Mehl, und Mehl wird aus Weizen gemacht.",
          "Potrzebuje mąki, a mąka powstaje z pszenicy.",
        ),
        T(
          "But in autumn, wheat might be very expensive. Then baking bread costs too much.",
          "Aber im Herbst könnte Weizen sehr teuer sein. Dann lohnt sich das Backen nicht mehr.",
          "Ale jesienią pszenica może być bardzo droga. Wtedy pieczenie chleba przestaje się opłacać.",
        ),
      ],
      BeaWorryDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "In spring, Maya and Bea sit down together at one table.",
          "Im Frühling setzen sich Maya und Bea an einen Tisch.",
          "Wiosną Maya i Bea siadają razem przy jednym stole.",
        ),
        T(
          "They make a promise: in autumn, Maya brings fifty sacks of wheat.",
          "Sie geben sich ein Versprechen: Im Herbst bringt Maya fünfzig Säcke Weizen.",
          "Obiecują sobie: jesienią Maya przyniesie pięćdziesiąt worków pszenicy.",
        ),
        T(
          "Bea will pay four coins for each sack, whatever the weather does.",
          "Bea zahlt für jeden Sack vier Münzen, egal wie das Wetter wird.",
          "Bea zapłaci cztery monety za każdy worek, bez względu na pogodę.",
        ),
        T(
          "This promise is a contract. It is called a *derivative*.",
          "Dieses Versprechen ist ein Vertrag. Er heißt *Derivat*.",
          "Ta obietnica to umowa. Nazywa się *instrument pochodny*.",
        ),
        T(
          "Its value comes from real wheat.",
          "Sein Wert kommt vom echten Weizen.",
          "Jego wartość pochodzi od prawdziwej pszenicy.",
        ),
      ],
      PromiseDiagram,
    ),
    animatedBeat(
      [
        T(
          "In autumn, a drought dries up wheat fields everywhere.",
          "Im Herbst trocknet eine Dürre überall die Weizenfelder aus.",
          "Jesienią susza wysusza pola pszenicy wszędzie wokół.",
        ),
        T(
          "Wheat is rare now. On the open market, a sack costs eight coins.",
          "Weizen ist jetzt knapp. Auf dem freien Markt kostet ein Sack acht Münzen.",
          "Pszenicy jest mało. Na wolnym rynku worek kosztuje osiem monet.",
        ),
        T(
          "Other bakers cannot pay that. They switch off their ovens.",
          "Andere Bäcker können das nicht bezahlen. Sie schalten ihre Öfen aus.",
          "Inni piekarze nie mogą tyle zapłacić. Wyłączają piece.",
        ),
        T(
          "Bea shows her promise. She pays only four coins and keeps baking.",
          "Bea zeigt ihr Versprechen. Sie zahlt nur vier Münzen und backt weiter.",
          "Bea pokazuje swoją obietnicę. Płaci tylko cztery monety i piecze dalej.",
        ),
      ],
      DroughtDiagram,
    ),
    animatedBeat(
      [
        T(
          "Next year, the harvest is huge. There is wheat everywhere.",
          "Im nächsten Jahr ist die Ernte riesig. Es gibt überall Weizen.",
          "W następnym roku zbiory są ogromne. Pszenicy jest pod dostatkiem.",
        ),
        T(
          "On the open market, a sack costs only one coin.",
          "Auf dem freien Markt kostet ein Sack nur eine Münze.",
          "Na wolnym rynku worek kosztuje tylko jedną monetę.",
        ),
        T(
          "Other farmers lose coins, because growing a sack cost three.",
          "Andere Bauern verlieren Münzen, denn ein Sack hat sie drei gekostet.",
          "Inni rolnicy tracą monety, bo wyhodowanie worka kosztowało ich trzy.",
        ),
        T(
          "Maya still gets four coins from Bea. One coin is left over for each sack.",
          "Maya bekommt von Bea trotzdem vier Münzen. Für jeden Sack bleibt ihr eine Münze übrig.",
          "Maya i tak dostaje od Bei cztery monety. Na każdym worku zostaje jej jedna moneta.",
        ),
      ],
      FloodDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sometimes the open market would have paid one of them more.",
          "Manchmal hätte der freie Markt einer von beiden mehr gebracht.",
          "Czasem wolny rynek byłby lepszy dla jednej z nich.",
        ),
        T(
          "But in spring, both knew their price and could plan.",
          "Aber schon im Frühling kannten beide ihren Preis und konnten planen.",
          "Ale już wiosną obie znały swoją cenę i mogły planować.",
        ),
        T(
          "Protecting yourself from price jumps like this is called *hedging*.",
          "Sich so vor Preissprüngen zu schützen, heißt *Hedging*.",
          "Ochrona przed skokami cen w ten sposób nazywa się *hedging*.",
        ),
        T(
          "Airlines do it too. They lock in fuel prices months before flights.",
          "Fluggesellschaften machen das auch. Sie sichern Spritpreise Monate vor dem Flug.",
          "Linie lotnicze robią to samo. Ustalają cenę paliwa na wiele miesięcy przed lotem.",
        ),
      ],
      HedgingDiagram,
    ),
  ],
  toyIntro: T(
    "Pick the weather. Then switch Maya and Bea's promise on or off and watch their coins.",
    "Such das Wetter aus. Schalte dann das Versprechen von Maya und Bea ein oder aus und schau auf ihre Münzen.",
    "Wybierz pogodę. Potem włącz albo wyłącz obietnicę Mayi i Bei i patrz na ich monety.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why do Maya and Bea make their promise in spring?",
        "Warum geben sich Maya und Bea ihr Versprechen schon im Frühling?",
        "Dlaczego Maya i Bea składają obietnicę już wiosną?",
      ),
      options: [
        {
          text: T(
            "So the wheat grows faster in summer",
            "Damit der Weizen im Sommer schneller wächst",
            "Żeby pszenica rosła szybciej latem",
          ),
        },
        {
          text: T(
            "So both know the price before the harvest",
            "Damit beide den Preis vor der Ernte kennen",
            "Żeby obie znały cenę przed żniwami",
          ),
          correct: true,
        },
        {
          text: T(
            "So Bea gets all the wheat for free",
            "Damit Bea den ganzen Weizen umsonst bekommt",
            "Żeby Bea dostała całą pszenicę za darmo",
          ),
        },
      ],
      hint: T(
        "They agree on four coins early. Then neither one has to fear the autumn price.",
        "Sie einigen sich früh auf vier Münzen. Dann muss keine den Herbstpreis fürchten.",
        "Umawiają się wcześnie na cztery monety. Wtedy żadna nie musi bać się jesiennej ceny.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Where does the value of a derivative come from?",
        "Woher kommt der Wert eines Derivats?",
        "Skąd bierze się wartość instrumentu pochodnego?",
      ),
      options: [
        {
          text: T(
            "From the colour of the contract paper",
            "Von der Farbe des Vertragspapiers",
            "Z koloru papieru, na którym jest umowa",
          ),
        },
        {
          text: T(
            "From how many ovens the town has",
            "Davon, wie viele Backöfen es im Ort gibt",
            "Z tego, ile pieców jest w mieście",
          ),
        },
        {
          text: T(
            "From a real thing, like wheat or fuel",
            "Von etwas Echtem, wie Weizen oder Treibstoff",
            "Z czegoś prawdziwego, jak pszenica czy paliwo",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Maya and Bea's promise is about real wheat and its price.",
        "Das Versprechen von Maya und Bea handelt von echtem Weizen und seinem Preis.",
        "Obietnica Mayi i Bei dotyczy prawdziwej pszenicy i jej ceny.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "A drought pushed wheat to eight coins. Switch the promise on so Bea pays four, then check.",
        "Eine Dürre treibt Weizen auf acht Münzen. Schalte das Versprechen ein, damit Bea vier zahlt, und prüfe.",
        "Susza podniosła cenę pszenicy do ośmiu monet. Włącz obietnicę, żeby Bea płaciła cztery, i sprawdź.",
      ),
      Widget,
      hint: T(
        "The promise is still off, so Bea pays the market price. Press the promise button, then check again.",
        "Das Versprechen ist noch aus, also zahlt Bea den Marktpreis. Tippe auf den Versprechen-Knopf und prüfe noch einmal.",
        "Obietnica jest wyłączona, więc Bea płaci cenę rynkową. Naciśnij przycisk obietnicy i sprawdź jeszcze raz.",
      ),
    },
  ],
  askDad: T(
    "Papa, how do airlines know what price to charge for holiday flights when jet fuel prices change every single day?",
    "Papa, woher wissen Fluggesellschaften die Ticketpreise, wenn sich die Treibstoffpreise täglich ändern?",
    "Tato, skąd linie lotnicze wiedzą, ile zażądać za bilet na wakacje, skoro ceny paliwa lotniczego zmieniają się każdego dnia?",
  ),
  realLife: {
    title: {
      en: "Commodity Derivatives and Risk Hedging in India",
      de: "Preisabsicherung in der deutschen Wirtschaft",
      pl: "Zabezpieczanie ryzyka cenowego na giełdach w Polsce",
    },
    body: {
      en: "In India, airlines like Air India and agricultural enterprises use commodity derivatives traded on exchanges like the Multi Commodity Exchange of India (MCX) and NSE. Regulated by SEBI, futures contracts allow farmers, millers, and airlines to lock in fuel and food prices months ahead, shielding consumers from sudden global inflation.",
      de: "Deutsche Fluggesellschaften, Landwirte und Stadtwerke nutzen täglich Derivate an regulierten Börsen wie der Eurex und EEX. So sichert sich etwa die Lufthansa Kerosinpreise Monate im Voraus ab, um Ticketpreise vor plötzlichen Ölpreissprüngen zu schützen.",
      pl: "W Polsce przedsiębiorstwa energetyczne, producenci rolni i linie lotnicze (np. PLL LOT) korzystają z kontraktów terminowych (futures) notowanych na Towarowej Giełdzie Energii (TGE) oraz na GPW. Pod nadzorem KNF hedging pozwala producentom zablokować ceny prądu, gazu czy paliwa lotniczego z wielomiesięcznym wyprzedzeniem, chroniąc klientów przed nagłymi skokami cen.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Securities trading acts legally define financial derivatives as contracts whose price depends directly on an underlying asset, rate, or index.",
          de: "Das Wertpapierhandelsgesetz (WpHG § 2) definiert Derivate als Finanzinstrumente, deren Wert sich von Basiswerten ableitet.",
          pl: "Ustawa o obrocie instrumentami finansowymi (art. 2) klasyfikuje jako instrumenty pochodne kontrakty opcyjne, terminowe (futures/forward), swapy i inne prawa majątkowe zależne od instrumentów bazowych.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20051831538",
      },
      {
        text: {
          en: "Economic principles distinguish price hedging from speculation, recognizing hedging as risk management designed to reduce commercial exposure.",
          de: "Ökonomische Lehrwerke definieren Hedging als Risikomanagement zur neutralisierenden Absicherung gegen ungünstige Marktbewegungen.",
          pl: "KNF i literatura bankowa definiują hedging jako transakcję zabezpieczającą, której celem jest ograniczenie ryzyka strat wynikających ze zmian cen rynkowych, kursów walut lub stóp procentowych.",
        },
        source: "https://www.knf.gov.pl/dla_konsumenta/edukacja_finansowa",
      },
      {
        text: {
          en: "Regulated commodity exchange acts establish transparent clearing and delivery mechanisms for physical agricultural and energy goods.",
          de: "Die EEX und Terminbörsen bieten regulierte Handelsplätze mit zentralem Kontrahenten (Clearinghouse) für Energie und Rohstoffe.",
          pl: "Ustawa o giełdach towarowych reguluje obrót towarami giełdowymi (w tym energią, prawami majątkowymi i produktami rolnymi) na licencjonowanych rynkach prowadzonych przez TGE.",
        },
        source: "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20001031099",
      },
      {
        text: {
          en: "International airline and shipping trade organizations document that major commercial carriers routinely hedge jet fuel to ensure operational stability.",
          de: "Luftfahrtverbände und Geschäftsberichte belegen, dass Airlines Treibstoffkosten über Terminverträge absichern.",
          pl: "Raporty branżowe IATA oraz sprawozdania przewoźników lotniczych potwierdzają powszechne stosowanie instrumentów pochodnych na paliwo lotnicze dla stabilizacji kosztów operacyjnych.",
        },
        source: "https://www.iata.org/en/publications/economics/",
      },
      {
        text: {
          en: "Financial supervisory authorities enforce margin requirements and reporting obligations under derivatives market regulations (EMIR) to prevent systemic defaults.",
          de: "Die Europäische Marktinfrastrukturverordnung (EMIR) und BaFin überwachen Risikominderungsverfahren für OTC-Derivate.",
          pl: "Rozporządzenie EMIR oraz KNF nakładają na uczestników rynku wymogi zabezpieczeń depozytowych (margins) i raportowania transakcji pochodnych w celu ochrony stabilności finansowej.",
        },
        source: "https://www.knf.gov.pl/dla_rynku/rynek_kapitalowy/rozporzadzenie_emir",
      },
    ],
    simplified: [
      {
        en: "We explain derivatives as an advance handshake agreement locking in autumn harvest prices so both farm and bakery are protected.",
        de: "Wir erklären Derivate als Vorab-Handschlagvertrag, der Erntepreise sichert, damit Hof und Bäckerei geschützt sind.",
        pl: "Wyjaśniamy istotę derywatów jako zawartą wiosną umowę gwarantującą cenę jesiennych zbiorów, co chroni zarówno rolnika, jak i piekarnię.",
      },
      {
        en: "We avoid speculative day-trading concepts and focus squarely on the foundational economic role of risk hedging.",
        de: "Wir verzichten auf Spekulationsbegriffe und konzentrieren uns ganz auf die wirtschaftliche Schutzfunktion von Hedging.",
        pl: "Unikamy spekulacyjnego żargonu giełdowego i skupiamy się na podstawowej roli instrumentów pochodnych: zabezpieczeniu przed ryzykiem.",
      },
      {
        en: "We show how price stability in raw inputs protects everyday public goods like affordable bread and reliable transport.",
        de: "Wir zeigen, wie Preisstabilität bei Rohstoffen alltägliche Güter wie bezahlbares Brot und Fahrkarten sichert.",
        pl: "Pokazujemy, jak stabilność cen surowców chroni dobra codziennego użytku, takie jak tani chleb i bilety komunikacyjne.",
      },
    ],
  },
};
