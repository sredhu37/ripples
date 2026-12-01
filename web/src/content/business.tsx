import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BuildCartDiagram,
  FinnSavingsDiagram,
  HireLeoDiagram,
  OwnerRiskSummaryDiagram,
  ProfitScaleDiagram,
  RainStormDiagram,
  RainyLossDiagram,
  SunnySalesDiagram,
} from "./business.diagrams";
import { BusinessCartToy } from "./business.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <BusinessCartToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <BusinessCartToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "business",
  takeaway: T(
    "Finn opens an ice cream cart. The owner can keep a profit or carry a loss.",
    "Finn eröffnet einen Eiswagen. Der Inhaber kann Gewinn behalten oder Verlust tragen.",
    "Finn otwiera wózek z lodami. Właściciel może zatrzymać zysk albo ponieść stratę.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Finn saved ten coins from jobs around Ripple Town.",
          "Finn sparte zehn Münzen durch Jobs in Ripple Town.",
          "Finn odłożył dziesięć monet z prac w Ripple Town.",
        ),
        T(
          "Finn wants to use them to make something useful.",
          "Finn möchte damit etwas Nützliches machen.",
          "Finn chce użyć ich do stworzenia czegoś przydatnego.",
        ),
      ],
      FinnSavingsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn buys wood, wheels, ice, and cream.",
          "Finn kauft Holz, Räder, Eis und Sahne.",
          "Finn kupuje drewno, koła, lód i śmietankę.",
        ),
        T(
          "Finn builds an ice cream cart.",
          "Finn baut einen Eiswagen.",
          "Finn buduje wózek z lodami.",
        ),
        T(
          "A person who runs a business is an *owner*.",
          "Wer ein Geschäft führt, ist ein *Inhaber*.",
          "Osoba prowadząca firmę to *właściciel*.",
        ),
      ],
      BuildCartDiagram,
    ),
    animatedBeat(
      [
        T(
          "The park is busy and sunny.",
          "Der Park ist voll und sonnig.",
          "Park jest pełny i słoneczny.",
        ),
        T(
          "Finn asks Leo to scoop ice cream.",
          "Finn bittet Leo, Eis zu verkaufen.",
          "Finn prosi Lea o nakładanie lodów.",
        ),
        T(
          "Leo is an *employee* with agreed pay.",
          "Leo ist ein *Angestellter* mit vereinbartem Lohn.",
          "Leo jest *pracownikiem* z ustaloną wypłatą.",
        ),
      ],
      HireLeoDiagram,
    ),
    animatedBeat(
      [
        T(
          "They sell thirty scoops and collect thirty coins.",
          "Sie verkaufen dreißig Kugeln und sammeln dreißig Münzen.",
          "Sprzedają trzydzieści gałek i zbierają trzydzieści monet.",
        ),
        T(
          "Cream costs six coins. Leo earns four coins.",
          "Sahne kostet sechs Münzen. Leo verdient vier Münzen.",
          "Śmietanka kosztuje sześć monet. Leo dostaje cztery monety.",
        ),
        T(
          "Twenty coins remain. That is *profit*.",
          "Zwanzig Münzen bleiben übrig. Das ist *Gewinn*.",
          "Zostaje dwadzieścia monet. To jest *zysk*.",
        ),
      ],
      SunnySalesDiagram,
    ),
    animatedBeat(
      [
        T(
          "Leo gets the agreed pay for helping.",
          "Leo bekommt den vereinbarten Lohn fürs Helfen.",
          "Leo dostaje ustaloną wypłatę za pomoc.",
        ),
        T(
          "Finn keeps the profit because Finn owns the cart.",
          "Finn behält den Gewinn, weil Finn den Wagen besitzt.",
          "Finn zatrzymuje zysk, bo jest właścicielem wózka.",
        ),
      ],
      ProfitScaleDiagram,
    ),
    animatedBeat(
      [
        T(
          "The next day is cold and rainy.",
          "Am nächsten Tag ist es kalt und regnerisch.",
          "Następnego dnia jest zimno i deszczowo.",
        ),
        T(
          "Nobody buys ice cream. The cream goes bad.",
          "Niemand kauft Eis. Die Sahne wird schlecht.",
          "Nikt nie kupuje lodów. Śmietanka się psuje.",
        ),
      ],
      RainStormDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Finn still pays Leo four coins.",
          "Finn zahlt Leo trotzdem vier Münzen.",
          "Finn nadal płaci Leowi cztery monety.",
        ),
        T(
          "Finn loses six coins. That is a *loss*.",
          "Finn verliert sechs Münzen. Das ist ein *Verlust*.",
          "Finn traci sześć monet. To jest *strata*.",
        ),
      ],
      RainyLossDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "An *employee* gets agreed pay for work.",
          "Ein *Angestellter* bekommt vereinbarten Lohn für Arbeit.",
          "*Pracownik* dostaje ustaloną zapłatę za pracę.",
        ),
        T(
          "An *owner* takes the risk of *loss* and can keep *profit*.",
          "Ein *Inhaber* trägt das Risiko eines *Verlusts* und kann *Gewinn* behalten.",
          "*Właściciel* ryzykuje *stratę* i może zatrzymać *zysk*.",
        ),
      ],
      OwnerRiskSummaryDiagram,
    ),
  ],
  toyIntro: T(
    "Test Finn's ice cream cart in sunshine and rain. Watch how profit and loss change!",
    "Teste Finns Eiswagen bei Sonne und Regen. Sieh, wie sich Gewinn und Verlust verändern!",
    "Wypróbuj wózek Finna w słońcu i deszczu. Zobacz, jak zmieniają się zysk i strata!",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "What do we call the money left over after paying all costs and helper wages?",
        "Wie nennt man das Geld, das nach Abzug aller Kosten und Löhne übrig bleibt?",
        "Jak nazywamy pieniądze, które zostają po opłaceniu wszystkich kosztów i pensji pomocnika?",
      ),
      options: [
        { text: T("Costs", "Kosten", "Koszty") },
        { text: T("Profit", "Gewinn", "Zysk"), correct: true },
        { text: T("Loan", "Schulden", "Pożyczka") },
      ],
      hint: T(
        "Costs are what you pay out. Profit is the reward an owner keeps when sales are higher than costs.",
        "Kosten sind Ausgaben. Gewinn ist die Belohnung für den Inhaber, wenn die Einnahmen höher sind.",
        "Koszty to wydatki. Zysk to nagroda dla właściciela, gdy przychód jest wyższy niż koszty.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why did Finn suffer a loss on the rainy day while Leo still received his pay?",
        "Warum machte Finn am Regentag Verlust, während Leo trotzdem seinen Lohn bekam?",
        "Dlaczego Finn poniósł stratę w deszczowy dzień, podczas gdy Leo i tak dostał pensję?",
      ),
      options: [
        {
          text: T(
            "Leo is an employee with guaranteed pay, but Finn the owner takes the risk.",
            "Leo ist Angestellter mit festem Lohn, während Finn als Inhaber das Verlustrisiko trägt.",
            "Leo jest pracownikiem z pewną pensją, a Finn jako właściciel ponosi ryzyko straty.",
          ),
          correct: true,
        },
        {
          text: T(
            "Employees only get paid when the sun shines in Ripple Town.",
            "Angestellte bekommen nur dann Geld, wenn in Ripple Town die Sonne scheint.",
            "Pracownicy dostają wypłatę tylko wtedy, gdy świeci słońce.",
          ),
        },
      ],
      hint: T(
        "Employees trade their time for agreed wages. Owners take the entrepreneurial risk of profit or loss.",
        "Angestellte tauschen Zeit gegen festen Lohn. Unternehmer tragen das Risiko für Gewinn oder Verlust.",
        "Pracownicy wymieniają czas na stałą płacę. Przedsiębiorcy ponoszą ryzyko zysku lub straty.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Set the cart to a sunny day with helper Leo. Sell scoops to make at least 10 coins of profit!",
        "Stelle den Wagen auf einen sonnigen Tag mit Helfer Leo und verkaufe genug Kugeln für mindestens 10 Münzen Gewinn!",
        "Ustaw wózek na słoneczny dzień z pomocnikiem Leo i sprzedaj dość gałek, by osiągnąć co najmniej 10 monet zysku!",
      ),
      Widget,
      hint: T(
        "Choose sunny weather, keep helper Leo, and move the scoop slider up until profit is 10 coins or more.",
        "Wähle Sonnenschein, behalte Helfer Leo und schiebe den Regler hoch, bis der Gewinn mindestens 10 Münzen beträgt.",
        "Wybierz słoneczną pogodę, zachowaj pomocnika Leo i przesuń suwak gałek tak, aby zysk wyniósł co najmniej 10 monet.",
      ),
    },
  ],
  askDad: T(
    "Papa, what is the difference between earning a steady salary as an employee and taking the risk of starting your own business?",
    "Papa, was ist der Unterschied zwischen einem festen Monatsgehalt als Angestellter und dem Risiko eines eigenen Geschäfts?",
    "Tato, czym różni się stała comiesięczna pensja na etacie od ryzyka i zysków z prowadzenia własnej firmy?",
  ),
  realLife: {
    title: T(
      "Small businesses in Germany",
      "Kleine Unternehmen in Deutschland",
      "Małe firmy w Niemczech",
    ),
    body: T(
      "People in Germany can start a small business, such as a shop or a food stand. They must register it with the local trade office. Owners pay business costs and keep any profit after costs.",
      "Menschen in Deutschland können ein kleines Geschäft eröffnen, etwa einen Laden oder Imbissstand. Sie melden es beim Gewerbeamt an. Inhaber zahlen Kosten und behalten möglichen Gewinn.",
      "W Niemczech można założyć małą firmę, na przykład sklep lub stoisko z jedzeniem. Trzeba ją zgłosić w urzędzie działalności gospodarczej. Właściciele płacą koszty i zatrzymują ewentualny zysk.",
    ),
  },
  factCard: {
    claims: [
      {
        text: {
          en: "In economics, profit is the residual surplus remaining after total business operating expenses, material costs, and wages are subtracted from revenue.",
          de: "Der unternehmerische Gewinn ist der Überschuss der Erträge über die Aufwendungen einer Abrechnungsperiode.",
          pl: "Zysk przedsiębiorstwa stanowi dodatnią różnicę między uzyskanymi przychodami a poniesionymi kosztami działalności.",
        },
        source: "https://wirtschaftslexikon.gabler.de/definition/gewinn-33630",
      },
      {
        text: {
          en: "Labor laws require employers to pay agreed contractual employee wages regardless of whether the business generated a profit or suffered a trading loss.",
          de: "Das Arbeitsrecht verpflichtet Arbeitgeber zur Lohnzahlung unabhängig davon, ob das Unternehmen in der Periode Gewinn oder Verlust erzielt.",
          pl: "Kodeks pracy nakłada na pracodawcę obowiązek terminowej wypłaty wynagrodzenia pracownikom niezależnie od wyniku finansowego firmy.",
        },
        source: "https://www.gesetze-im-internet.de/bgb/__611a.html",
      },
      {
        text: {
          en: "Commercial codes define an entrepreneur as an individual or legal entity that independently engages in economic activity while bearing financial risk.",
          de: "Als Unternehmer gilt nach Handels- und Zivilrecht jede natürliche oder juristische Person, die selbstständig am Markt wirtschaftlich handelt und das Verlustrisiko trägt.",
          pl: "Ustawa Prawo przedsiębiorców definiuje przedsiębiorcę jako podmiot wykonujący działalność gospodarczą we własnym imieniu w sposób zorganizowany i ciągły.",
        },
        source: "https://www.gesetze-im-internet.de/bgb/__14.html",
      },
      {
        text: {
          en: "Economic data shows that small enterprises must balance fixed operational overhead against variable demand driven by seasonality and consumer trends.",
          de: "Statistische Ämter erfassen Kostenstrukturen und Umsätze von Kleinbetrieben, um den Einfluss von Fixkosten und saisonalen Schwankungen abzubilden.",
          pl: "Główny Urząd Statystyczny (GUS) bada strukturę kosztów i przychodów małych przedsiębiorstw, wskazując na wpływ kosztów stałych na rentowność.",
        },
        source: "https://www.destatis.de/DE/Themen/Wirtschaft/Unternehmen/_inhalt.html",
      },
      {
        text: {
          en: "Central banking and development agencies emphasize that healthy business profit provides the vital retained capital needed to reinvest in productivity.",
          de: "Wirtschaftsforschungsinstitute betonen, dass nachhaltige Gewinne von Unternehmen unabdingbar sind, um Investitionen zu finanzieren und Rücklagen zu bilden.",
          pl: "Instytucje finansowe podkreślają, że wypracowany zysk stanowi podstawowe źródło kapitału własnego na inwestycje i zabezpieczenie przed kryzysem.",
        },
        source: "https://www.ecb.europa.eu/ecb/educational/html/index.en.html",
      },
    ],
    simplified: [
      {
        en: "In the lesson, costs and wages are shown as simple round coin amounts per day. Real businesses handle variable tax rates, utility bills, and multi-week pay cycles.",
        de: "In der Geschichte werden Löhne und Kosten in runden Münzbeträgen pro Tag dargestellt. Echte Unternehmen haben komplexe Abrechnungszeiträume und Steuern.",
        pl: "W lekcji koszty i pensje przedstawiono w uproszczeniu jako równe kwoty monet za jeden dzień. Prawdziwe firmy rozliczają podatki i składki ubezpieczeniowe.",
      },
      {
        en: "Complex legal business entities (such as limited liability corporations) are omitted here to focus directly on the contrast between an employee wage and entrepreneurial profit.",
        de: "Rechtsformen wie GmbH oder AG werden hier noch weggelassen, um den Grundunterschied zwischen Lohnarbeit und unternehmerischem Gewinn hervorzuheben.",
        pl: "Skomplikowane formy prawne spółek pominięto na tym etapie, aby skupić się na podstawowej różnicy między pensją pracownika a zyskiem przedsiębiorcy.",
      },
    ],
  },
};
