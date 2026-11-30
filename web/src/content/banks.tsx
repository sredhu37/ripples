import { useState } from "react";
import { CheckButton, animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  CardDiagram,
  DepositDiagram,
  LendDiagram,
  ProtectDiagram,
  ReadyDiagram,
  RunDiagram,
  SafeHomeDiagram,
} from "./banks.diagrams";
import { BankBoard, Controls, START, bankIsBalanced } from "./banks.toy";
import type { Board } from "./banks.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  const [board, setBoard] = useState<Board>(START);
  return (
    <>
      <BankBoard lang={lang} s={board} />
      <Controls
        lang={lang}
        s={board}
        set={(next) => {
          setBoard(next);
          onDone?.();
        }}
      />
    </>
  );
}

function BalanceWidget({ lang, onAnswer }: WidgetProps) {
  const [board, setBoard] = useState<Board>(START);
  return (
    <>
      <BankBoard lang={lang} s={board} />
      <Controls lang={lang} s={board} set={setBoard} />
      <div className="row nav">
        <CheckButton
          lang={lang}
          onClick={() => onAnswer(bankIsBalanced(board))}
        />
      </div>
    </>
  );
}

export const lesson: Lesson = {
  id: "banks",
  takeaway: T(
    "Finn keeps coins safely at the bank. The bank can lend some, but keeps coins ready too.",
    "Finn bewahrt Münzen sicher bei der Bank auf. Die Bank kann einige verleihen und hält andere bereit.",
    "Finn trzyma monety bezpiecznie w banku. Bank może część pożyczyć, ale część zostawia w gotowości.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Finn has spare coins after selling fish.",
          "Finn hat nach dem Fischverkauf Münzen übrig.",
          "Finn ma wolne monety po sprzedaży ryb.",
        ),
        T(
          "He hides them under his bed.",
          "Er chowa je unter seinem Bett.",
          "Chowa je pod łóżkiem.",
        ),
        T(
          "A cat can find them. Finn can forget them.",
          "Eine Katze kann sie finden. Finn kann sie vergessen.",
          "Kot może je znaleźć. Finn może o nich zapomnieć.",
        ),
        T(
          "Coins need a safer home.",
          "Münzen brauchen ein sichereres Zuhause.",
          "Monety potrzebują bezpieczniejszego domu.",
        ),
      ],
      SafeHomeDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea needs a new oven for her bakery.",
          "Bea braucht einen neuen Ofen für ihre Bäckerei.",
          "Bea potrzebuje nowego pieca do piekarni.",
        ),
        T(
          "The oven costs four coins.",
          "Der Ofen kostet vier Münzen.",
          "Piec kosztuje cztery monety.",
        ),
        T(
          "Bea has no spare coins today.",
          "Bea hat heute keine Münzen übrig.",
          "Bea nie ma dziś wolnych monet.",
        ),
        T(
          "She needs to borrow coins.",
          "Sie muss sich Münzen leihen.",
          "Musi pożyczyć monety.",
        ),
      ],
      LendDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Ripple Town has a *bank*.",
          "Ripple Town hat eine *Bank*.",
          "Ripple Town ma *bank*.",
        ),
        T(
          "A bank keeps people's coins safe.",
          "Eine Bank bewahrt die Münzen der Leute sicher auf.",
          "Bank bezpiecznie przechowuje monety ludzi.",
        ),
        T(
          "Finn brings his spare coins there.",
          "Finn bringt seine übrigen Münzen dorthin.",
          "Finn przynosi tam swoje wolne monety.",
        ),
        T(
          "This is a *deposit*.",
          "Das ist eine *Einzahlung*.",
          "To jest *wpłata*.",
        ),
        T(
          "The bank records that the coins are Finn's.",
          "Die Bank notiert, dass die Münzen Finn gehören.",
          "Bank zapisuje, że monety należą do Finna.",
        ),
      ],
      DepositDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "Bea asks the bank for four coins.",
          "Bea fragt die Bank nach vier Münzen.",
          "Bea prosi bank o cztery monety.",
        ),
        T(
          "The bank lends Bea some saved coins.",
          "Die Bank leiht Bea einige gesparte Münzen.",
          "Bank pożycza Bei część oszczędzonych monet.",
        ),
        T(
          "Bea buys her oven and bakes bread.",
          "Bea kauft ihren Ofen und backt Brot.",
          "Bea kupuje piec i piecze chleb.",
        ),
        T(
          "Later, Bea pays the coins back.",
          "Später zahlt Bea die Münzen zurück.",
          "Później Bea oddaje monety.",
        ),
      ],
      LendDiagram,
    ),
    animatedBeat(
      [
        T(
          "Finn may want his coins back soon.",
          "Finn möchte seine Münzen vielleicht bald zurück.",
          "Finn może wkrótce zechcieć odzyskać monety.",
        ),
        T(
          "So the bank keeps some coins ready.",
          "Darum hält die Bank einige Münzen bereit.",
          "Dlatego bank trzyma część monet w gotowości.",
        ),
        T(
          "On most days, that is enough.",
          "An den meisten Tagen reicht das.",
          "W większości dni to wystarcza.",
        ),
      ],
      ReadyDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "What if many savers come together?",
          "Was ist, wenn viele Sparer zusammen kommen?",
          "A co, jeśli wielu oszczędzających przyjdzie razem?",
        ),
        T(
          "Some coins are still with Bea.",
          "Einige Münzen sind noch bei Bea.",
          "Część monet jest jeszcze u Bei.",
        ),
        T(
          "The bank cannot return every coin at once.",
          "Die Bank kann nicht alle Münzen sofort zurückgeben.",
          "Bank nie może od razu oddać wszystkich monet.",
        ),
        T(
          "This is a *bank run*.",
          "Das ist ein *Bankansturm*.",
          "To jest *panika bankowa*.",
        ),
      ],
      RunDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "In Germany, the law protects bank deposits.",
          "In Deutschland schützt das Gesetz Bankeinlagen.",
          "W Niemczech prawo chroni depozyty bankowe.",
        ),
        T(
          "This is called *deposit protection*.",
          "Das heißt *Einlagensicherung*.",
          "To nazywa się *ochroną depozytów*.",
        ),
        T(
          "It protects money up to a limit.",
          "Sie schützt Geld bis zu einer Grenze.",
          "Chroni pieniądze do określonego limitu.",
        ),
      ],
      ProtectDiagram,
      "happy",
    ),
    animatedBeat(
      [
        T(
          "Sam pays Bea with a card.",
          "Sam bezahlt Bea mit einer Karte.",
          "Sam płaci Bei kartą.",
        ),
        T(
          "No coins travel between their homes.",
          "Keine Münzen wandern zwischen ihren Häusern.",
          "Żadne monety nie wędrują między ich domami.",
        ),
        T(
          "The bank changes two numbers.",
          "Die Bank ändert zwei Zahlen.",
          "Bank zmienia dwie liczby.",
        ),
        T(
          "Sam has less. Bea has more.",
          "Sam hat weniger. Bea hat mehr.",
          "Sam ma mniej. Bea ma więcej.",
        ),
      ],
      CardDiagram,
    ),
  ],
  toyIntro: T(
    "Put coins in the bank. Lend coins to Bea. Then start a bank run and watch what happens.",
    "Lege Münzen in die Bank. Verleihe Münzen an Bea. Starte dann einen Bankansturm.",
    "Wpłać monety do banku. Pożycz monety Bei. Potem wywołaj panikę bankową.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does a bank keep some coins ready?",
        "Warum hält eine Bank einige Münzen bereit?",
        "Dlaczego bank trzyma część monet w gotowości?",
      ),
      options: [
        {
          text: T(
            "Bea only needs a few coins",
            "Bea braucht nur wenige Münzen",
            "Bea potrzebuje tylko kilku monet",
          ),
        },
        {
          text: T(
            "Banks cannot lend coins",
            "Banken dürfen keine Münzen verleihen",
            "Banki nie mogą pożyczać monet",
          ),
        },
        {
          text: T(
            "Savers may ask for coins back",
            "Sparer können Münzen zurückfordern",
            "Oszczędzający mogą poprosić o zwrot monet",
          ),
          correct: true,
        },
      ],
      hint: T(
        "Think of Finn. He may ask for his coins on any day.",
        "Denk an Finn. Er kann an jedem Tag nach seinen Münzen fragen.",
        "Pomyśl o Finnie. Może poprosić o swoje monety każdego dnia.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Give Bea four coins. Keep enough ready for a bank run. Press Check.",
        "Gib Bea vier Münzen. Halte genug für einen Bankansturm bereit. Drücke Prüfen.",
        "Daj Bei cztery monety. Zostaw dość na panikę bankową. Naciśnij Sprawdź.",
      ),
      Widget: BalanceWidget,
      hint: T(
        "Bea needs four coins. Then start a bank run to see how many coins must stay ready.",
        "Bea braucht vier Münzen. Starte dann einen Bankansturm und schau, wie viele bereit bleiben müssen.",
        "Bea potrzebuje czterech monet. Potem wywołaj panikę i sprawdź, ile monet musi zostać.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Sam pays Bea with a card. What changes?",
        "Sam bezahlt Bea mit Karte. Was ändert sich?",
        "Sam płaci Bei kartą. Co się zmienia?",
      ),
      options: [
        {
          text: T(
            "A bag of coins travels home",
            "Ein Beutel Münzen wandert nach Hause",
            "Worek monet wędruje do domu",
          ),
        },
        {
          text: T(
            "Sam's number falls and Bea's rises",
            "Sams Zahl sinkt und Beas steigt",
            "Liczba Sama maleje, a Bei rośnie",
          ),
          correct: true,
        },
        {
          text: T(
            "The card makes new coins",
            "Die Karte macht neue Münzen",
            "Karta tworzy nowe monety",
          ),
        },
      ],
      hint: T(
        "A card payment changes records at the bank. Coins do not need to travel.",
        "Eine Kartenzahlung ändert Einträge bei der Bank. Münzen müssen nicht wandern.",
        "Płatność kartą zmienia zapisy w banku. Monety nie muszą wędrować.",
      ),
    },
  ],
  askDad: T(
    "Why might a family keep money at a bank instead of under a bed?",
    "Warum bewahrt eine Familie Geld bei der Bank statt unter dem Bett auf?",
    "Dlaczego rodzina trzyma pieniądze w banku, a nie pod łóżkiem?",
  ),
  realLife: {
    title: T("Banks in Germany", "Banken in Deutschland", "Banki w Niemczech"),
    body: T(
      "In Germany, money in many bank accounts is protected by deposit guarantee schemes. If a covered bank fails, the legal protection is up to 100,000 euros per person and bank. The Bundesbank and BaFin help supervise banks.",
      "In Deutschland schützen Einlagensicherungen Geld auf vielen Bankkonten. Geht eine geschützte Bank pleite, sind bis zu 100.000 Euro pro Person und Bank gesetzlich abgesichert. Bundesbank und BaFin helfen bei der Bankenaufsicht.",
      "W Niemczech pieniądze na wielu kontach chronią systemy gwarantowania depozytów. Gdy objęty ochroną bank upadnie, ustawowa ochrona wynosi do 100 000 euro na osobę i bank. Bundesbank i BaFin pomagają nadzorować banki.",
    ),
  },
  factCard: {
    claims: [
      {
        text: T(
          "Banks take deposits and lend money, connecting savers and borrowers.",
          "Banken nehmen Einlagen an und verleihen Geld. Sie verbinden Sparer und Kreditnehmer.",
          "Banki przyjmują depozyty i pożyczają pieniądze. Łączą oszczędzających z pożyczkobiorcami.",
        ),
        source:
          "https://www.imf.org/en/publications/fandd/issues/series/back-to-basics/banks",
      },
      {
        text: T(
          "Banks need liquid funds because customers can withdraw money.",
          "Banken brauchen liquide Mittel, weil Kunden Geld abheben können.",
          "Banki potrzebują płynnych środków, ponieważ klienci mogą wypłacać pieniądze.",
        ),
        source:
          "https://publikationen.bundesbank.de/publikationen-de/schule-bildung/geld-und-geldpolitik-921580?article=3-banken-und-buchgeld-922604",
      },
      {
        text: T(
          "A rush by customers to withdraw deposits is called a bank run.",
          "Wenn viele Kunden Einlagen abheben wollen, heißt das Bankansturm.",
          "Gdy wielu klientów chce wypłacić depozyty, nazywa się to paniką bankową.",
        ),
        source:
          "https://www.stlouisfed.org/publications/regional-economist/2023/may/interest-rate-risk-bank-runs",
      },
      {
        text: T(
          "EU deposit protection covers up to 100,000 euros per depositor at a bank.",
          "Die EU-Einlagensicherung schützt bis zu 100.000 Euro pro Sparer bei einer Bank.",
          "Ochrona depozytów w UE obejmuje do 100 000 euro na osobę w banku.",
        ),
        source:
          "https://www.bundesbank.de/en/tasks/financial-supervision/individual-aspects/deposit-protection-622748",
      },
      {
        text: T(
          "Most money is bank deposits, and payments can change bank records without moving cash.",
          "Der größte Teil des Geldes sind Bankeinlagen. Zahlungen können Bankeinträge ohne Bargeld ändern.",
          "Większość pieniędzy to depozyty bankowe. Płatności mogą zmieniać zapisy bez gotówki.",
        ),
        source:
          "https://www.bankofengland.co.uk/explainers/how-is-money-created",
      },
    ],
    simplified: [
      {
        en: "The story shows lending as moving Finn's coins to Bea. Modern bank lending changes bank balance sheets too.",
        de: "Die Geschichte zeigt Kreditvergabe als Weitergabe von Finns Münzen. Moderne Kredite verändern auch Bankbilanzen.",
        pl: "Historia pokazuje pożyczkę jako przekazanie monet Finna Bei. Współczesne kredyty zmieniają też bilanse banków.",
      },
      {
        en: "The toy uses a small fixed number of coins to show why a bank keeps funds ready.",
        de: "Das Lernspiel nutzt wenige feste Münzen, um bereite Mittel zu zeigen.",
        pl: "Gra używa małej stałej liczby monet, aby pokazać, dlaczego bank trzyma środki w gotowości.",
      },
      {
        en: "Deposit protection has eligibility rules and limits. The lesson uses the German legal limit as a simple example.",
        de: "Einlagensicherung hat Regeln und Grenzen. Die Lektion nutzt die deutsche gesetzliche Grenze als einfaches Beispiel.",
        pl: "Ochrona depozytów ma zasady i limity. Lekcja wykorzystuje niemiecki limit ustawowy jako prosty przykład.",
      },
    ],
  },
};
