import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BeaAloneDiagram,
  HireLeoDiagram,
  ReserveDiagram,
  RiskDiagram,
  StormDayDiagram,
  SunnyDayDiagram,
} from "./hiring.diagrams";
import { HiringToy } from "./hiring.toy";
import "./hiring.css";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <HiringToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <HiringToy lang={lang} isWidget onWidgetAnswer={onAnswer} />;
}

export const lesson: Lesson = {
  id: "hiring",
  takeaway: T(
    "Bea hires Leo and pays him a wage, even on stormy days. A reserve of saved coins helps her pay it.",
    "Bea stellt Leo ein und zahlt ihm auch an Sturmtagen ein Gehalt. Eine Rücklage aus gesparten Münzen hilft ihr dabei.",
    "Bea zatrudnia Leo i płaci mu także w burzowe dni. Rezerwa z odłożonych monet pomaga jej w tym.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Bea bakes bread in Ripple Town.",
          "Bea backt Brot in Ripple Town.",
          "Bea piecze chleb w Ripple Town.",
        ),
        T(
          "Alone, she can bake only 4 loaves a day.",
          "Allein schafft sie nur 4 Brote am Tag.",
          "Sama upiecze tylko 4 bochenki dziennie.",
        ),
        T(
          "A long line of hungry villagers waits.",
          "Eine lange Schlange hungriger Leute wartet.",
          "Czeka długa kolejka głodnych mieszkańców.",
        ),
      ],
      BeaAloneDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea needs a helper.",
          "Bea braucht Hilfe.",
          "Bea potrzebuje pomocnika.",
        ),
        T(
          "She wants to *hire* Leo. Then Leo works in her bakery.",
          "Sie will Leo *einstellen*. Dann arbeitet Leo in ihrer Bäckerei.",
          "Chce *zatrudnić* Leo. Wtedy Leo pracuje w jej piekarni.",
        ),
        T(
          "Together they bake 8 loaves a day.",
          "Zusammen backen sie 8 Brote am Tag.",
          "Razem pieką 8 bochenków dziennie.",
        ),
        T(
          "Bea pays Leo a *wage*: 5 coins every day.",
          "Bea zahlt Leo ein *Gehalt*: jeden Tag 5 Münzen.",
          "Bea płaci Leo *płacę*: codziennie 5 monet.",
        ),
      ],
      HireLeoDiagram,
    ),
    animatedBeat(
      [
        T(
          "On a sunny day, everyone wants bread.",
          "An einem Sonnentag will jeder Brot.",
          "W słoneczny dzień każdy chce chleb.",
        ),
        T(
          "Bea sells 8 loaves and gets 32 coins.",
          "Bea verkauft 8 Brote und bekommt 32 Münzen.",
          "Bea sprzedaje 8 bochenków i dostaje 32 monety.",
        ),
        T(
          "Flour costs 16 coins. Leo's wage is 5. Bea keeps 11 coins!",
          "Mehl kostet 16 Münzen. Leos Gehalt sind 5. Bea behält 11 Münzen!",
          "Mąka kosztuje 16 monet. Płaca Leo to 5. Bei zostaje 11 monet!",
        ),
      ],
      SunnyDayDiagram,
    ),
    animatedBeat(
      [
        T(
          "The next day, a storm comes.",
          "Am nächsten Tag kommt ein Sturm.",
          "Następnego dnia przychodzi burza.",
        ),
        T(
          "Everyone stays home, warm and dry.",
          "Alle bleiben zu Hause, warm und trocken.",
          "Wszyscy siedzą w domu, w cieple i suchu.",
        ),
        T(
          "Bea and Leo sell only 2 loaves.",
          "Bea und Leo verkaufen nur 2 Brote.",
          "Bea i Leo sprzedają tylko 2 bochenki.",
        ),
      ],
      StormDayDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Leo still worked all day.",
          "Leo hat trotzdem den ganzen Tag gearbeitet.",
          "Leo i tak pracował cały dzień.",
        ),
        T(
          "Bea sold bread for 8 coins and spent 4 on flour.",
          "Bea hat Brot für 8 Münzen verkauft und 4 für Mehl ausgegeben.",
          "Bea sprzedała chleb za 8 monet i wydała 4 na mąkę.",
        ),
        T(
          "Leo's wage is still 5 coins. Bea ends with 1 coin less.",
          "Leos Gehalt bleibt 5 Münzen. Bea hat am Ende 1 Münze weniger.",
          "Płaca Leo nadal wynosi 5 monet. Bea kończy dzień z 1 monetą mniej.",
        ),
        T(
          "Paying a wage on slow days is a *risk*.",
          "Ein Gehalt auch an ruhigen Tagen zu zahlen, ist ein *Risiko*.",
          "Wypłacanie płacy w spokojne dni to *ryzyko*.",
        ),
      ],
      RiskDiagram,
    ),
    animatedBeat(
      [
        T(
          "On sunny days, Bea puts spare coins in a piggy bank.",
          "An Sonnentagen legt Bea übrige Münzen ins Sparschwein.",
          "W słoneczne dni Bea wrzuca zbędne monety do skarbonki.",
        ),
        T(
          "Savings for slow days are a *reserve*.",
          "Das Ersparte für ruhige Tage ist eine *Rücklage*.",
          "Oszczędności na spokojne dni to *rezerwa*.",
        ),
        T(
          "On a stormy day, the reserve pays what is missing.",
          "An einem Sturmtag zahlt die Rücklage, was fehlt.",
          "W burzowy dzień rezerwa pokrywa to, czego brakuje.",
        ),
      ],
      ReserveDiagram,
      "happy",
    ),
  ],
  toyIntro: T(
    "Hire Leo and try a sunny day and a stormy day. Watch Bea's coins!",
    "Stell Leo ein und probiere einen Sonnentag und einen Sturmtag aus. Schau auf Beas Münzen!",
    "Zatrudnij Leo i wypróbuj słoneczny i burzowy dzień. Patrz na monety Bei!",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T("What is a wage?", "Was ist ein Gehalt?", "Czym jest płaca?"),
      options: [
        {
          text: T(
            "The price of a bag of flour",
            "Der Preis für einen Sack Mehl",
            "Cena worka mąki",
          ),
        },
        {
          text: T(
            "Coins Bea pays Leo for his work",
            "Münzen, die Bea Leo für seine Arbeit zahlt",
            "Monety, które Bea płaci Leo za pracę",
          ),
          correct: true,
        },
        {
          text: T(
            "A present for a birthday",
            "Ein Geschenk zum Geburtstag",
            "Prezent na urodziny",
          ),
        },
      ],
      hint: T(
        "A wage is what Leo gets for his work, every day Bea agreed.",
        "Ein Gehalt bekommt Leo für seine Arbeit, so wie Bea es vereinbart hat.",
        "Płacę Leo dostaje za swoją pracę, tak jak ustaliła z nim Bea.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Why is hiring Leo a risk for Bea?",
        "Warum ist es für Bea ein Risiko, Leo einzustellen?",
        "Dlaczego zatrudnienie Leo to dla Bei ryzyko?",
      ),
      options: [
        {
          text: T(
            "Leo might eat all the bread",
            "Leo könnte das ganze Brot essen",
            "Leo mógłby zjeść cały chleb",
          ),
        },
        {
          text: T(
            "Two bakers cannot share one oven",
            "Zwei Bäcker passen nicht an einen Ofen",
            "Dwóch piekarzy nie zmieści się przy jednym piecu",
          ),
        },
        {
          text: T(
            "She pays his wage even when few people buy",
            "Sie zahlt sein Gehalt, auch wenn kaum jemand kauft",
            "Płaci mu, nawet gdy prawie nikt nie kupuje",
          ),
          correct: true,
        },
      ],
      hint: T(
        "On the stormy day Bea sold little, but Leo's 5 coins were still due.",
        "Am Sturmtag hat Bea wenig verkauft, aber Leos 5 Münzen waren trotzdem fällig.",
        "W burzowy dzień Bea sprzedała mało, ale 5 monet dla Leo trzeba było zapłacić.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Stormy day: Leo needs 5 coins. Add the missing coins from the piggy bank, then press Check.",
        "Sturmtag: Leo braucht 5 Münzen. Nimm die fehlenden Münzen aus dem Sparschwein und tippe auf Prüfen.",
        "Burzowy dzień: Leo potrzebuje 5 monet. Dodaj brakujące monety ze skarbonki i naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Today's sales left 4 coins. Leo needs 5, so the piggy bank adds 1 coin.",
        "Vom Verkauf sind 4 Münzen übrig. Leo braucht 5, also gibt das Sparschwein 1 Münze dazu.",
        "Ze sprzedaży zostały 4 monety. Leo potrzebuje 5, więc skarbonka dokłada 1 monetę.",
      ),
    },
  ],
  askDad: T(
    "Papa, how does a shop owner decide when it is safe to hire an assistant without risking running out of money?",
    "Papa, wie entscheidet eine Ladenbesitzerin, wann es sicher ist, jemanden einzustellen, ohne dass das Geld ausgeht?",
    "Tato, skąd właściciel sklepu wie, kiedy może bezpiecznie zatrudnić pracownika, by nie zabrakło mu pieniędzy na pensje?",
  ),
  realLife: {
    title: {
      en: "Employment contracts and labor law in India",
      de: "Arbeitsverträge und Betriebsrisiko in Deutschland",
      pl: "Umowy o pracę i ryzyko pracodawcy w Polsce",
    },
    body: {
      en: "In India, employment contracts and workers' rights are governed by laws such as the Code on Wages, 2019, Minimum Wages Act, and Industrial Disputes regulations. When a business hires employees, wages must be paid reliably regardless of business cycles or rainy seasons. Responsible employers keep cash reserves and working capital to ensure workers receive timely pay and statutory benefits.",
      de: "In Deutschland garantieren Arbeitsverträge Beschäftigten ihren Lohn, selbst wenn vorübergehend Kundschaft ausbleibt (sogenanntes Betriebsrisiko). Zudem gilt in Deutschland ein gesetzlicher Mindestlohn, damit alle Arbeitnehmer fair für ihre Zeit bezahlt werden.",
      pl: "W Polsce prawa pracowników reguluje Kodeks pracy. Zgodnie z art. 81 Kodeksu pracy pracownikowi za czas gotowości do pracy przysługuje wynagrodzenie, nawet jeśli z powodu braku klientów czy przestoju nie mógł jej wykonywać (tzw. ryzyko gospodarcze pracodawcy). Ponadto obowiązuje ustawowa płaca minimalna, gwarantująca godną zapłatę za przepracowane godziny.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "Labor ministries oversee the statutory minimum wage regulations ensuring fair guaranteed compensation for working time.",
          de: "Das Bundesministerium für Arbeit und Soziales überwacht den gesetzlichen Mindestlohn zur Sicherung angemessener Mindestentgelte.",
          pl: "Ministerstwo Rodziny, Pracy i Polityki Społecznej ustala ustawowe wynagrodzenie minimalne, gwarantując minimalną stawkę za pracę.",
        },
        source:
          "https://www.gov.pl/web/rodzina/minimalne-wynagrodzenie-za-prace",
      },
      {
        text: {
          en: "Labor courts and statutory labor codes establish established jurisprudence placing economic and operational business risk on employers.",
          de: "Das Bundesarbeitsgericht weist das Betriebs- und Wirtschaftsrisiko der Unternehmensführung rechtlich den Arbeitgebern zu.",
          pl: "Kodeks pracy (art. 81) i orzecznictwo Sądu Najwyższego obciążają pracodawcę ryzykiem gospodarczym, nakazując wypłatę pensji za czas przestoju.",
        },
        source:
          "https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/kodeks-pracy-16785942/art-81",
      },
      {
        text: {
          en: "Labor research institutes study employment creation, minimum wage effects, and enterprise labor liquidity across the economy.",
          de: "Das Institut für Arbeitsmarkt- und Berufsforschung (IAB) untersucht Beschäftigungseffekte, Lohnentwicklungen und unternehmerische Liquidität.",
          pl: "Instytut Badań Strukturalnych (IBS) bada tworzenie miejsc pracy, wpływ płacy minimalnej oraz stabilność zatrudnienia w gospodarce.",
        },
        source: "https://ibs.org.pl/",
      },
      {
        text: {
          en: "Public development and enterprise agencies advise small businesses on maintaining liquidity cushions against seasonal downswings.",
          de: "Die Förderbank KfW überwacht im Mittelstandspanel Liquiditätspuffer und Beschäftigungspläne kleiner Unternehmen.",
          pl: "Polska Agencja Rozwoju Przedsiębiorczości (PARP) doradza małym i średnim firmom w zakresie zarządzania płynnością finansową i buforami rezerwowymi.",
        },
        source: "https://www.parp.gov.pl/",
      },
      {
        text: {
          en: "Central banking authorities monitor business savings and liquidity buffers maintained by firms to withstand cyclical contractions.",
          de: "Die Deutsche Bundesbank analysiert die Ersparnisse und Liquiditätsreserven der Unternehmen zur Krisenbewältigung.",
          pl: "Narodowy Bank Polski (NBP) monitoruje kondycję finansową sektora przedsiębiorstw oraz rezerwy płynnościowe firm na wypadek kryzysu.",
        },
        source: "https://nbp.pl/publikacje/materialy-i-studia/",
      },
    ],
    simplified: [
      {
        en: "In the lesson, Bea keeps a simple coin jar. In real businesses, companies maintain bank credit lines, payroll insurance, and formal reserves.",
        de: "In der Lektion nutzt Bea ein einfaches Münzglas. In echten Unternehmen sichern Firmenkredite und Rücklagen die Gehaltszahlungen ab.",
        pl: "W lekcji Bea odkłada monety do słoika. W rzeczywistości przedsiębiorstwa utrzymują linie kredytowe, kapitał obrotowy i formalne rezerwy finansowe.",
      },
      {
        en: "Employment regulations in Europe and India also include mandatory social security contributions (pension, health, and accident protections) shared by employers and employees.",
        de: "Arbeitsverhältnisse beinhalten gesetzliche Sozialabgaben (Kranken-, Renten- und Arbeitslosenversicherung), die sich Betrieb und Beschäftigte teilen.",
        pl: "Zatrudnienie w Polsce wiąże się także z obowiązkowymi składkami na ubezpieczenia społeczne ZUS (emerytalne, rentowe, chorobowe i wypadkowe) dzielonymi między pracownika a firmę.",
      },
    ],
  },
};
