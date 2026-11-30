import { useState } from "react";
import { CheckButton, animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  BigOvenDiagram,
  BuyOvenDiagram,
  CarefulDiagram,
  ExtraDiagram,
  LoanDiagram,
  PayBackDiagram,
  ReasonsDiagram,
  TinyOvenDiagram,
} from "./loans.diagrams";
import { LoanBoard, OVEN_COST, Toy as LoanToy, plan } from "./loans.toy";

export { OVEN_COST, SALES_PER_WEEK, plan } from "./loans.toy";
export type { Plan } from "./loans.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <LoanToy lang={lang} onDone={onDone} />;
}

function PayWeeklyWidget({ lang, onAnswer }: WidgetProps) {
  const [coins, setCoins] = useState(20);
  const [weeks, setWeeks] = useState(4);
  const check = () => onAnswer(coins === OVEN_COST && plan(coins, weeks).covered);
  return (
    <>
      <LoanBoard lang={lang} coins={coins} weeks={weeks} onCoins={setCoins} onWeeks={setWeeks} />
      <div className="row nav">
        <CheckButton lang={lang} onClick={check} />
      </div>
    </>
  );
}

export const lesson: Lesson = {
  id: "loans",
  takeaway: T(
    "Bea borrows 40 coins from Pim for an oven. She pays them back every week, plus a little extra.",
    "Bea leiht sich 40 Münzen von Pim für einen Ofen. Sie zahlt jede Woche zurück, dazu ein kleines Extra.",
    "Bea pożycza od Pim 40 monet na piec. Co tydzień je oddaje i dodaje jeszcze mały dodatek.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "This is Bea. Bea is a baker. That means her job is to bake bread.",
          "Das ist Bea. Bea ist Bäckerin. Das heißt, ihr Beruf ist Brotbacken.",
          "To Bea. Bea jest piekarką. To znaczy, że jej praca to pieczenie chleba.",
        ),
        T(
          "Bea bakes her bread in a tiny oven.",
          "Bea backt ihr Brot in einem winzigen Ofen.",
          "Bea piecze chleb w malutkim piecu.",
        ),
        T(
          "The tiny oven bakes only a few loaves a day.",
          "Der winzige Ofen backt nur ein paar Brote am Tag.",
          "Malutki piec piecze tylko kilka bochenków dziennie.",
        ),
        T(
          "Finn and Sam want more bread, but there is not enough.",
          "Finn und Sam wollen mehr Brot, aber es reicht nicht.",
          "Finn i Sam chcą więcej chleba, ale go brakuje.",
        ),
      ],
      TinyOvenDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea has a dream. She wants a big oven.",
          "Bea hat einen Traum. Sie wünscht sich einen großen Ofen.",
          "Bea ma marzenie. Chce mieć duży piec.",
        ),
        T(
          "A big oven bakes lots of bread. Bea could sell much more.",
          "Ein großer Ofen backt viel Brot. Bea könnte viel mehr verkaufen.",
          "Duży piec piecze mnóstwo chleba. Bea mogłaby sprzedawać dużo więcej.",
        ),
        T(
          "But a big oven costs 40 coins.",
          "Aber ein großer Ofen kostet 40 Münzen.",
          "Ale duży piec kosztuje 40 monet.",
        ),
        T(
          "Bea has only 5 coins. That is far too few.",
          "Bea hat nur 5 Münzen. Das ist viel zu wenig.",
          "Bea ma tylko 5 monet. To znacznie za mało.",
        ),
      ],
      BigOvenDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "This is Pim. Pim has saved lots of coins in a jar.",
          "Das ist Pim. Pim hat viele Münzen in einem Glas gespart.",
          "To Pim. Pim zaoszczędziła mnóstwo monet w słoiku.",
        ),
        T(
          "Pim says: Bea, I can lend you 40 coins. Give them back later.",
          "Pim sagt: Bea, ich kann dir 40 Münzen leihen. Gib sie mir später zurück.",
          "Pim mówi: Bea, mogę ci pożyczyć 40 monet. Oddasz mi je później.",
        ),
        T(
          "Bea takes the coins and promises to give them back. That is called *borrowing*.",
          "Bea nimmt die Münzen und verspricht, sie zurückzugeben. Das nennt man *leihen*.",
          "Bea bierze monety i obiecuje je oddać. To się nazywa *pożyczanie*.",
        ),
        T(
          "What Bea gets is a *loan*. A loan is money you must give back.",
          "Was Bea bekommt, ist ein *Darlehen*. Ein Darlehen ist Geld, das man zurückgeben muss.",
          "To, co dostaje Bea, to *pożyczka*. Pożyczka to pieniądze, które trzeba oddać.",
        ),
      ],
      LoanDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea buys the big oven with the 40 coins.",
          "Bea kauft den großen Ofen mit den 40 Münzen.",
          "Bea kupuje duży piec za 40 monet.",
        ),
        T(
          "Now she bakes lots more bread every day.",
          "Jetzt backt sie jeden Tag viel mehr Brot.",
          "Teraz piecze codziennie dużo więcej chleba.",
        ),
        T(
          "She sells the bread to the people of Ripple Town and earns coins.",
          "Sie verkauft das Brot an die Leute in Ripple Town und verdient Münzen.",
          "Sprzedaje chleb mieszkańcom Ripple Town i zarabia monety.",
        ),
      ],
      BuyOvenDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "Every week Bea pays some coins back to Pim.",
          "Jede Woche zahlt Bea ein paar Münzen an Pim zurück.",
          "Co tydzień Bea oddaje Pim trochę monet.",
        ),
        T(
          "She pays with the coins her bread earns.",
          "Sie zahlt mit den Münzen, die ihr Brot einbringt.",
          "Płaci monetami, które zarabia na chlebie.",
        ),
        T(
          "Little by little, she gives back everything she borrowed.",
          "Nach und nach gibt sie alles zurück, was sie geliehen hat.",
          "Krok po kroku oddaje wszystko, co pożyczyła.",
        ),
      ],
      PayBackDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pim wants back a little more than 40 coins. She has three reasons.",
          "Pim möchte etwas mehr als 40 Münzen zurück. Dafür hat sie drei Gründe.",
          "Pim chce odzyskać trochę więcej niż 40 monet. Ma trzy powody.",
        ),
        T(
          "One: Pim has to wait. Her coins are away for many weeks.",
          "Eins: Pim muss warten. Ihre Münzen sind viele Wochen weg.",
          "Pierwszy: Pim musi czekać. Jej monety są z dala przez wiele tygodni.",
        ),
        T(
          "Two: Bea might not be able to pay. That is a *risk*. Things could go wrong.",
          "Zwei: Bea kann vielleicht nicht zahlen. Das ist ein *Risiko*. Es kann etwas schiefgehen.",
          "Drugi: Bea może nie dać rady zapłacić. To jest *ryzyko*. Coś może pójść nie tak.",
        ),
        T(
          "Three: Pim could have bought a warm coat with her coins.",
          "Drei: Pim hätte mit ihren Münzen einen warmen Mantel kaufen können.",
          "Trzeci: Pim mogła za swoje monety kupić ciepły płaszcz.",
        ),
      ],
      ReasonsDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "So Pim asks for a little extra when Bea pays back.",
          "Darum bittet Pim um ein kleines Extra, wenn Bea zurückzahlt.",
          "Dlatego Pim prosi o mały dodatek, gdy Bea spłaca pożyczkę.",
        ),
        T(
          "Bea gives back the 40 coins, plus a few extra coins.",
          "Bea gibt die 40 Münzen zurück und noch ein paar Münzen dazu.",
          "Bea oddaje 40 monet i jeszcze kilka monet ekstra.",
        ),
        T(
          "The extra is the price of the loan. Bea pays it for using Pim's coins.",
          "Das Extra ist der Preis für das Darlehen. Bea zahlt es dafür, dass sie Pims Münzen nutzt.",
          "Ten dodatek to cena pożyczki. Bea płaci go za to, że używa monet Pim.",
        ),
      ],
      ExtraDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "Careful! Bea must pay every week, even when bread sells badly.",
          "Vorsicht! Bea muss jede Woche zahlen, auch wenn sich das Brot schlecht verkauft.",
          "Uwaga! Bea musi płacić co tydzień, nawet gdy chleb sprzedaje się słabo.",
        ),
        T(
          "If Bea borrows too much, each payment is too big for her bread money.",
          "Wenn Bea zu viel leiht, ist jede Zahlung zu groß für ihr Brotgeld.",
          "Gdyby Bea pożyczyła za dużo, każda rata byłaby za duża na jej zarobek z chleba.",
        ),
        T(
          "So borrow only what you need and can pay back.",
          "Darum leih dir nur, was du brauchst und zurückzahlen kannst.",
          "Dlatego pożyczaj tylko to, czego potrzebujesz i co możesz oddać.",
        ),
      ],
      CarefulDiagram,
      "think",
    ),
  ],
  toyIntro: T(
    "Pick the coins and the weeks. Red is what Bea pays each week. Blue is what her bread earns. Is blue big enough?",
    "Wähle Münzen und Wochen. Rot ist, was Bea jede Woche zahlt. Blau ist, was ihr Brot einbringt. Reicht das Blau?",
    "Wybierz monety i tygodnie. Czerwony to rata Bei na każdy tydzień. Niebieski to jej zarobek na chlebie. Czy niebieski wystarczy?",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does Pim ask for a little extra back?",
        "Warum bittet Pim um ein kleines Extra?",
        "Dlaczego Pim prosi o mały dodatek?",
      ),
      options: [
        {
          text: T(
            "Her coins are away for many weeks",
            "Ihre Münzen sind viele Wochen weg",
            "Jej monety są z dala przez wiele tygodni",
          ),
          correct: true,
        },
        {
          text: T(
            "Bea now has a shiny new oven",
            "Bea hat jetzt einen glänzenden neuen Ofen",
            "Bea ma teraz błyszczący nowy piec",
          ),
        },
        {
          text: T(
            "Pim likes to count coins twice",
            "Pim zählt gern Münzen doppelt",
            "Pim lubi liczyć monety dwa razy",
          ),
        },
      ],
      hint: T(
        "Remember Pim's three reasons: she waits, Bea might not pay, and Pim could have used the coins herself. The oven is not a reason.",
        "Weißt du noch, Pims drei Gründe? Sie wartet, Bea zahlt vielleicht nicht, und Pim hätte die Münzen selbst nutzen können. Der Ofen ist kein Grund.",
        "Przypomnij sobie trzy powody Pim: czeka, Bea może nie zapłacić i Pim mogła sama użyć tych monet. Piec nie jest powodem.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "The oven costs 40 coins. Bea earns 8 a week. Set coins and weeks so she can pay. Press Check.",
        "Der Ofen kostet 40 Münzen. Bea verdient 8 pro Woche. Wähle Münzen und Wochen, die passen. Drücke Prüfen.",
        "Piec kosztuje 40 monet. Bea zarabia 8 tygodniowo. Ustaw monety i tygodnie tak, by mogła płacić. Naciśnij Sprawdź.",
      ),
      Widget: PayWeeklyWidget,
      hint: T(
        "Bea needs exactly 40 coins for the oven. Each weekly payment must be no bigger than her bread money. More weeks make each payment smaller.",
        "Bea braucht genau 40 Münzen für den Ofen. Jede Zahlung pro Woche darf nicht größer sein als ihr Brotgeld. Mehr Wochen machen jede Zahlung kleiner.",
        "Bea potrzebuje dokładnie 40 monet na piec. Każda tygodniowa rata nie może być większa niż jej zarobek z chleba. Więcej tygodni zmniejsza każdą ratę.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Bread sells badly for a week. What must Bea still do?",
        "Eine Woche lang verkauft sich das Brot schlecht. Was muss Bea trotzdem tun?",
        "Przez tydzień chleb sprzedaje się słabo. Co Bea musi mimo to zrobić?",
      ),
      options: [
        {
          text: T(
            "Nothing. The lost coins are Pim's problem now",
            "Nichts. Die fehlenden Münzen sind jetzt Pims Problem",
            "Nic. Brakujące monety to teraz problem Pim",
          ),
        },
        {
          text: T(
            "Pay back only what the bread earned that week",
            "Nur zurückzahlen, was das Brot in der Woche gebracht hat",
            "Oddać tylko tyle, ile chleb przyniósł w tym tygodniu",
          ),
        },
        {
          text: T(
            "Pay back as agreed, even when it is hard",
            "Zurückzahlen wie ausgemacht, auch wenn es schwer ist",
            "Spłacić zgodnie z umową, nawet jeśli to trudne",
          ),
          correct: true,
        },
      ],
      hint: T(
        "A loan is a promise. Bea agreed to pay every week, even when bread sells badly. That is why we borrow only what we can pay back.",
        "Ein Darlehen ist ein Versprechen. Bea hat ausgemacht, jede Woche zu zahlen, auch wenn sich das Brot schlecht verkauft. Darum leiht man sich nur, was man zurückzahlen kann.",
        "Pożyczka to obietnica. Bea zobowiązała się płacić co tydzień, nawet gdy chleb sprzedaje się słabo. Dlatego pożyczamy tylko tyle, ile możemy oddać.",
      ),
    },
  ],
  askDad: T(
    "Dad, have you ever borrowed money or something big from someone? How did you make sure you could give it back? And do we ever borrow in our family?",
    "Papa, hast du dir schon einmal Geld oder etwas Großes geliehen? Wie hast du dafür gesorgt, dass du es zurückgeben kannst? Und leihen wir uns in unserer Familie manchmal etwas?",
    "Tato, czy pożyczyłeś kiedyś od kogoś pieniądze albo coś dużego? Jak upewniłeś się, że dasz radę to oddać? I czy w naszej rodzinie zdarza się nam coś pożyczać?",
  ),
  realLife: {
    title: {
      en: "Loans in India",
      de: "Darlehen in Deutschland",
      pl: "Pożyczki w Polsce",
    },
    body: {
      en: "In India, you can take out a loan on your own from age 18. Banks and NBFCs require loan agreements detailing the EMI (Equated Monthly Instalment) and total interest. Unregulated borrowing carries high risks, so borrowing from licensed institutions under RBI rules is essential.",
      de: "In Deutschland kannst du ab 18 Jahren allein ein Darlehen aufnehmen. Davor müssen deine Eltern und ein Gericht zustimmen. Ein Darlehensvertrag wird aufgeschrieben und muss zeigen, wie viel du insgesamt zurückzahlst. Erwachsene nennen das Extra „Zinsen“. Eine spätere Lektion erklärt sie.",
      pl: "W Polsce samodzielnie można wziąć kredyt lub pożyczkę po ukończeniu 18. roku życia. Umowa kredytowa musi być sporządzona na piśmie i dokładnie określać całkowity koszt kredytu oraz raty. Dorośli nazywają tę dodatkową kwotę „odsetkami”.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "In contract law, a loan agreement obliges the lender to hand over the agreed sum and the borrower to repay the loan when it falls due, along with any agreed interest.",
          de: "Im deutschen Recht verpflichtet ein Darlehensvertrag den Darlehensgeber zur Auszahlung und den Darlehensnehmer zur Rückzahlung und Zinszahlung bei Fälligkeit (BGB § 488).",
          pl: "W prawie umowa pożyczki zobowiązuje pożyczkodawcę do przekazania ustalonej kwoty, a pożyczkobiorcę do zwrotu kwoty i ewentualnych odsetek w terminie (np. Kodeks cywilny art. 720).",
        },
        source: "https://www.gesetze-im-internet.de/bgb/__488.html",
      },
      {
        text: {
          en: "Borrowing now to build something that pays later, with the lender getting back more than was lent, illustrates the trade-off between consuming now and investing for greater future income.",
          de: "Heute leihen, um etwas Produktives aufzubauen, verdeutlicht den ökonomischen Tausch zwischen sofortigem Konsum und Investition in künftigen Ertrag.",
          pl: "Pożyczanie dzisiaj na inwestycję, która przyniesie zysk w przyszłości, obrazuje równowagę między natychmiastową konsumpcją a inwestowaniem w rozwój.",
        },
        source: "https://www.europarl.europa.eu/workingpapers/econ/116/116_en.htm",
      },
      {
        text: {
          en: "Interest acts as compensation to induce savers to part with money rather than spend it immediately.",
          de: "Zinsen sind der Preis, der Sparer dazu bewegt, ihr Geld vorübergehend herzugeben, statt es selbst sofort auszugeben.",
          pl: "Odsetki stanowią wynagrodzenie zachęcające oszczędzających do powierzenia swoich środków zamiast ich natychmiastowego wydania.",
        },
        source: "https://www.europarl.europa.eu/workingpapers/econ/116/116_en.htm",
      },
      {
        text: {
          en: "Lenders consider credit risk: the greater the risk that a borrower cannot repay, the higher the rate they charge to compensate for possible defaults.",
          de: "Kreditgeber berücksichtigen Ausfallrisiken: Je höher das Risiko eines Zahlungsausfalls, desto höher fallen die Zinsen aus.",
          pl: "Kredytodawcy oceniają ryzyko kredytowe: im większe ryzyko braku spłaty, tym wyższe oprocentowanie rekompensujące ewentualne straty.",
        },
        source: "https://www.bankofengland.co.uk/explainers/what-are-interest-rates",
      },
      {
        text: {
          en: "Consumer protection rules require transparent credit contracts displaying interest rates, number of instalments, and total repayments before signing.",
          de: "Verbraucherschutzgesetze verlangen transparente Verträge, die effektiven Jahreszins, Raten und den Gesamtbetrag vor Vertragsschluss ausweisen.",
          pl: "Przepisy o kredycie konsumenckim wymagają przejrzystej umowy zawierającej RRSO, harmonogram rat oraz całkowitą kwotę do spłaty.",
        },
        source:
          "https://www.verbraucherzentrale.de/wissen/geld-versicherungen/kredit-schulden-insolvenz/kredite-und-darlehen-auch-beim-geldleihen-laesst-sich-sparen-10409",
      },
    ],
    simplified: [
      {
        en: "The toy's price rule (1 extra coin for every 10 coins borrowed per 4 weeks) is simplified to show cause and effect clearly.",
        de: "Die Spiel-Formel (1 Extra-Münze pro 10 Münzen je 4 Wochen) ist vereinfacht, um Ursache und Wirkung greifbar zu machen.",
        pl: "Zasada w zabawie (1 dodatkowa moneta za każde 10 monet na 4 tygodnie) jest uproszczona, by pokazać zależność.",
      },
      {
        en: "The extra is explained through waiting, default risk, and opportunity cost.",
        de: "Das Extra wird durch Warten, Ausfallrisiko und entgangene eigene Nutzung erklärt.",
        pl: "Dodatkowa kwota wynika z czekania, ryzyka niespłacenia oraz kosztu alternatywnego.",
      },
      {
        en: "Pim is a neighbour lending personal savings; modern loans primarily come from regulated financial institutions.",
        de: "Pim ist eine Nachbarin, die Ersparnisse leiht; moderne Kredite vergeben meist regulierte Kreditinstitute.",
        pl: "Pim to sąsiadka pożyczająca oszczędności; w rzeczywistości pożyczek udzielają głównie regulowane instytucje finansowe.",
      },
      {
        en: "Borrowing only what one can afford to repay each period is the core personal finance safeguard.",
        de: "Nur so viel zu leihen, wie man regelmäßig verlässlich tilgen kann, ist die wichtigste Grundregel.",
        pl: "Pożyczanie tylko tyle, ile można bezpiecznie spłacać w ratach, to podstawowa zasada bezpieczeństwa finansowego.",
      },
    ],
  },
};
