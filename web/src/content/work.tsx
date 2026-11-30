import { useState } from "react";
import { CheckButton, animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  DemandDiagram,
  FewManyDiagram,
  HoursDiagram,
  JobsDiagram,
  KeepDiagram,
  LearnDiagram,
  PayDiagram,
  WhyDiagram,
} from "./work.diagrams";
import { JobMarket, LOW_PAY, NORMAL, payPerHour } from "./work.toy";

// The pay logic lives in work.toy.tsx; re-exported here for the tests.
export { LOW_PAY, NORMAL_PEOPLE, payPerHour, pushes } from "./work.toy";
export type { Market } from "./work.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <JobMarket lang={lang} start={NORMAL} onChange={() => onDone?.()} />;
}

function PayMoreWidget({ lang, onAnswer }: WidgetProps) {
  const [pay, setPay] = useState(payPerHour(LOW_PAY));
  return (
    <>
      <JobMarket lang={lang} start={LOW_PAY} onChange={setPay} />
      <div className="row nav">
        <CheckButton lang={lang} onClick={() => onAnswer(pay > payPerHour(LOW_PAY))} />
      </div>
    </>
  );
}

export const lesson: Lesson = {
  id: "work",
  takeaway: T(
    "A job pays more when it takes long to learn, when few people can do it, or when the town needs it a lot.",
    "Ein Beruf zahlt mehr, wenn man ihn lange lernt, wenn nur wenige ihn können oder wenn die Stadt ihn sehr braucht.",
    "Zawód płaci więcej, gdy długo się go uczy, gdy niewielu go potrafi albo gdy miasto bardzo go potrzebuje.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Everybody in Ripple Town does some work. Finn is a fisherman. He catches fish.",
          "Alle in Ripple Town arbeiten. Finn ist Fischer. Er fängt Fische.",
          "Wszyscy w Ripple Town pracują. Finn jest rybakiem. Łowi ryby.",
        ),
        T(
          "Bea is a baker. She bakes bread.",
          "Bea ist Bäckerin. Sie backt Brot.",
          "Bea jest piekarką. Piecze chleb.",
        ),
        T(
          "Sam is a shoemaker. He makes shoes.",
          "Sam ist Schuhmacher. Er macht Schuhe.",
          "Sam jest szewcem. Robi buty.",
        ),
        T(
          "The work a person does every day is called a *job*.",
          "Die Arbeit, die ein Mensch jeden Tag macht, heißt *Beruf*.",
          "Praca, którą ktoś wykonuje codziennie, to *zawód*.",
        ),
      ],
      JobsDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea bakes bread, and lots of people in town want some.",
          "Bea backt Brot, und viele Leute in der Stadt wollen etwas davon.",
          "Bea piecze chleb i wielu ludzi w mieście chce go kupić.",
        ),
        T(
          "Pip wants bread, too. Pip gives Bea 3 coins for it.",
          "Pip möchte auch Brot. Pip gibt Bea 3 Münzen dafür.",
          "Pip też chce chleb. Pip daje Bei za niego 3 monety.",
        ),
        T(
          "Coins you get for your work are called *pay*.",
          "Münzen, die du für deine Arbeit bekommst, heißen *Lohn*.",
          "Monety, które dostajesz za swoją pracę, to *płaca*.",
        ),
        T(
          "Pip pays because the bread is worth something. People pay for work they value.",
          "Pip bezahlt, weil das Brot etwas wert ist. Menschen zahlen für Arbeit, die ihnen wichtig ist.",
          "Pip płaci, bo chleb jest coś wart. Ludzie płacą za pracę, którą cenią.",
        ),
      ],
      PayDiagram,
    ),
    animatedBeat(
      [
        T(
          "Pay is often counted by the hour. Bea gets 3 coins for each hour.",
          "Lohn wird oft pro Stunde gezählt. Bea bekommt 3 Münzen für jede Stunde.",
          "Płacę często liczy się za godzinę. Bea dostaje 3 monety za każdą godzinę.",
        ),
        T(
          "Today Bea works for 4 hours.",
          "Heute arbeitet Bea 4 Stunden.",
          "Dzisiaj Bea pracuje 4 godziny.",
        ),
        T(
          "Each of those hours brings 3 coins.",
          "Jede dieser Stunden bringt 3 Münzen.",
          "Każda z tych godzin daje 3 monety.",
        ),
        T(
          "Four hours with 3 coins each: 4 times 3 is 12 coins.",
          "Vier Stunden mit je 3 Münzen: 4 mal 3 sind 12 Münzen.",
          "Cztery godziny po 3 monety: 4 razy 3 to 12 monet.",
        ),
      ],
      HoursDiagram,
    ),
    animatedBeat(
      [
        T(
          "Bea gets 3 coins for each hour of her work.",
          "Bea bekommt 3 Münzen für jede Stunde Arbeit.",
          "Bea dostaje 3 monety za każdą godzinę pracy.",
        ),
        T(
          "But Sam gets 5 coins for each hour. That is more than Bea!",
          "Aber Sam bekommt 5 Münzen für jede Stunde. Das ist mehr als bei Bea!",
          "Ale Sam dostaje 5 monet za każdą godzinę. To więcej niż Bea!",
        ),
        T(
          "Why does one job pay more than another? There are three reasons.",
          "Warum zahlt ein Beruf mehr als ein anderer? Dafür gibt es drei Gründe.",
          "Dlaczego jeden zawód płaci więcej niż inny? Są trzy powody.",
        ),
      ],
      WhyDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "Reason one: learning time. Some jobs take a long time to learn.",
          "Grund eins: die Lernzeit. Manche Berufe muss man lange lernen.",
          "Powód pierwszy: czas nauki. Niektórych zawodów uczy się bardzo długo.",
        ),
        T(
          "Sam practiced for three years to make good shoes.",
          "Sam hat drei Jahre lang geübt, um gute Schuhe zu machen.",
          "Sam ćwiczył trzy lata, żeby robić dobre buty.",
        ),
        T(
          "The longer a job takes to learn, the more it usually pays.",
          "Je länger man einen Beruf lernt, desto mehr zahlt er meistens.",
          "Im dłużej uczy się zawodu, tym więcej zwykle za niego płacą.",
        ),
      ],
      LearnDiagram,
    ),
    animatedBeat(
      [
        T(
          "Reason two: how many people can do a job. Anjali fixes broken boats.",
          "Grund zwei: wie viele Leute einen Beruf können. Lena repariert kaputte Boote.",
          "Powód drugi: ile osób umie wykonywać zawód. Maja naprawia zepsute łodzie.",
        ),
        T(
          "If only Anjali can do it, the town pays her more coins.",
          "Wenn nur Lena das kann, zahlt die Stadt ihr mehr Münzen.",
          "Jeśli tylko Maja to potrafi, miasto płaci jej więcej monet.",
        ),
        T(
          "If many people can fix boats, each one gets fewer coins.",
          "Wenn viele Leute Boote reparieren können, bekommt jeder weniger Münzen.",
          "Jeśli wielu ludzi umie naprawiać łodzie, każdy dostaje mniej monet.",
        ),
      ],
      FewManyDiagram,
    ),
    animatedBeat(
      [
        T(
          "Reason three: how much people need the work. Today only one boat needs fixing.",
          "Grund drei: wie sehr die Leute die Arbeit brauchen. Heute muss nur ein Boot repariert werden.",
          "Powód trzeci: jak bardzo ludzie potrzebują tej pracy. Dziś tylko jedna łódź wymaga naprawy.",
        ),
        T(
          "How much people want or need something is called *demand*.",
          "Wie sehr Leute etwas wollen oder brauchen, heißt *Nachfrage*.",
          "To, jak bardzo ludzie czegoś chcą lub potrzebują, to *popyt*.",
        ),
        T(
          "Now lots of boats are broken. The demand for boat fixing is high!",
          "Jetzt sind viele Boote kaputt. Die Nachfrage nach Bootsreparaturen ist hoch!",
          "Teraz wiele łodzi jest zepsutych. Popyt na naprawę łodzi jest wysoki!",
        ),
        T(
          "The more the town needs the work, the more coins that work is worth.",
          "Je mehr die Stadt die Arbeit braucht, desto mehr Münzen ist sie wert.",
          "Im bardziej miasto potrzebuje tej pracy, tym więcej monet jest ona warta.",
        ),
      ],
      DemandDiagram,
    ),
    animatedBeat(
      [
        T(
          "The coins you earn are yours.",
          "Die Münzen, die du verdienst, gehören dir.",
          "Monety, które zarobisz, należą do ciebie.",
        ),
        T(
          "You can spend them, for example on bread.",
          "Du kannst sie ausgeben, zum Beispiel für Brot.",
          "Możesz je wydać, na przykład na chleb.",
        ),
        T(
          "Or you can save some of them for later.",
          "Oder du sparst einen Teil für später.",
          "Albo odłożyć część z nich na później.",
        ),
      ],
      KeepDiagram,
    ),
  ],
  toyIntro: T(
    "Anjali fixes boats in Ripple Town. Move the three sliders and watch her pay change.",
    "Lena repariert Boote in Ripple Town. Schiebe die drei Regler und schau, wie sich ihr Lohn verändert.",
    "Maja naprawia łodzie w Ripple Town. Przesuwaj trzy suwaki i obserwuj, jak zmienia się jej płaca.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Sam trained for three years. Karan's job took one afternoon to learn. Which usually pays more per hour?",
        "Sam hat drei Jahre gelernt. Jonas' Beruf lernt man an einem Nachmittag. Was zahlt meist mehr pro Stunde?",
        "Sam uczył się trzy lata. Jan uczył się swojej pracy jedno popołudnie. Który zawód zwykle płaci więcej za godzinę?",
      ),
      options: [
        {
          text: T(
            "Karan's job, learned in one afternoon",
            "Jonas' Beruf, an einem Nachmittag gelernt",
            "Zawód Jana, poznany w jedno popołudnie",
          ),
        },
        {
          text: T(
            "Sam's job, learned in three years",
            "Sams Beruf, in drei Jahren gelernt",
            "Zawód Sama, wymagający trzech lat nauki",
          ),
          correct: true,
        },
        {
          text: T(
            "They always pay exactly the same",
            "Sie zahlen immer genau gleich viel",
            "Oba płacą zawsze dokładnie tyle samo",
          ),
        },
      ],
      hint: T(
        "A job that takes years to learn is harder to find people for. So it usually pays more per hour.",
        "Für einen Beruf, den man Jahre lernt, findet man schwerer Leute. Darum zahlt er meistens mehr pro Stunde.",
        "Trudniej znaleźć ludzi do pracy, której nauka trwa latami. Dlatego zwykle płaci się za nią więcej za godzinę.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Boat fixers get only 1 coin an hour. Move the sliders so boat fixing pays more. Then press Check.",
        "Wer Boote repariert, bekommt gerade nur 1 Münze pro Stunde. Verschiebe die Regler, damit der Lohn steigt. Drücke dann Prüfen.",
        "Naprawiacze łodzi dostają teraz tylko 1 monetę na godzinę. Przesuń suwaki, aby płaca była większa. Naciśnij Sprawdź.",
      ),
      Widget: PayMoreWidget,
      hint: T(
        "The pay is still 1 coin. It goes up when fewer people can do the job, when it takes longer to learn, or when the town needs it more.",
        "Der Lohn ist noch 1 Münze. Er steigt, wenn weniger Leute den Beruf können, wenn man ihn länger lernt oder wenn die Stadt ihn mehr braucht.",
        "Płaca wynosi nadal 1 monetę. Rośnie, gdy mniej ludzi potrafi wykonywać tę pracę, gdy nauka trwa dłużej lub gdy miasto bardziej jej potrzebuje.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "Suddenly the whole town needs boats fixed. But there are still only 3 boat fixers. What happens to their pay?",
        "Plötzlich will die ganze Stadt Boote reparieren lassen. Es gibt aber nur 3 Leute dafür. Was passiert mit ihrem Lohn?",
        "Nagle całe miasto potrzebuje naprawy swoich łodzi. Ale nadal jest tylko 3 naprawiaczy. Co stanie się z ich płacą?",
      ),
      options: [
        { text: T("It goes down", "Er sinkt", "Spada") },
        {
          text: T(
            "It stays exactly the same",
            "Er bleibt genau gleich",
            "Pozostaje dokładnie taka sama",
          ),
        },
        { text: T("It goes up", "Er steigt", "Rośnie"), correct: true },
      ],
      hint: T(
        "Lots of work and only a few people who can do it. So the town has to pay more coins to get a boat fixed.",
        "Viel Arbeit und nur wenige, die sie können. Darum muss die Stadt mehr Münzen zahlen, damit ein Boot repariert wird.",
        "Dużo pracy, a mało ludzi, którzy potrafią ją wykonać. Dlatego miasto musi zapłacić więcej monet za naprawę łodzi.",
      ),
    },
  ],
  askDad: T(
    "What was your first job, and what did you get paid for it? What did you have to learn for the job you do now, and how long did that take?",
    "Was war dein erster Job, und was hast du dafür bekommen? Was musstest du für deinen Beruf heute lernen, und wie lange hat das gedauert?",
    "Jaka była twoja pierwsza praca i ile za nią zarobiłeś? Czego musiałeś się nauczyć do obecnej pracy i ile czasu ci to zajęło?",
  ),
  realLife: {
    title: {
      en: "Pay in India",
      de: "Lohn in Deutschland",
      pl: "Wynagrodzenie w Polsce",
    },
    body: {
      en: "In India, workers are paid wages or monthly salaries. The government sets minimum wage floors for different states and skills. From gross monthly pay, deductions like Provident Fund (EPF) and taxes are made, and what the worker takes home is called the in-hand or net salary.",
      de: "Die meisten Arbeitnehmer in Deutschland müssen mindestens den Mindestlohn bekommen: etwa 13,90 Euro für jede Stunde. Das sind Bruttobeträge vor Abzügen. Auf der Gehaltsabrechnung geht Geld an Steuern und Versicherungen, und was übrig bleibt, ist netto.",
      pl: "Większość pracowników w Polsce otrzymuje co najmniej płacę minimalną (w 2026 r. ok. 4666 zł brutto miesięcznie, czyli ok. 30,50 zł za godzinę). Kwota brutto to pensja przed potrąceniem składek ZUS i podatku dochodowego. Pieniądze, które trafiają na konto pracownika, to pensja netto, czyli na rękę.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "In the labor market, the 'good' that is bought and sold is labor, and its price is the wage. The labor market works like other markets, with buyers and sellers who set a price.",
          de: "Auf dem Arbeitsmarkt ist das gehandelte Gut die Arbeit, und ihr Preis ist der Lohn. Der Arbeitsmarkt funktioniert wie andere Märkte mit Angebot und Nachfrage.",
          pl: "Na rynku pracy 'towarem', który podlega kupnu i sprzedaży, jest praca, a jej ceną jest wynagrodzenie. Rynek pracy działa jak inne rynki z kupującymi i sprzedającymi.",
        },
        source:
          "https://www.federalreserveeducation.org/teaching-resources/economics/labor-income/the-labor-market-podcast",
      },
      {
        text: {
          en: "Workers can raise their productivity and wages by gaining skill, education and training. For higher wages, economists advise professions with high demand but relatively small supply of qualified providers.",
          de: "Arbeitskräfte können ihre Produktivität und Löhne durch Fähigkeiten, Bildung und Ausbildung steigern. Höhere Löhne erzielen Berufe mit hoher Nachfrage und knappem Angebot an Fachkräften.",
          pl: "Pracownicy mogą podnosić swoją produktywność i zarobki poprzez zdobywanie umiejętności i wykształcenia. Wyższe płace oferują zawody o wysokim popycie i ograniczonej liczbie wykwalifikowanych specjalistów.",
        },
        source:
          "https://www.federalreserveeducation.org/teaching-resources/economics/labor-income/the-labor-market-podcast",
      },
      {
        text: {
          en: "Pay within a job type varies with market conditions such as the number of jobs available and the number of qualified candidates, and consumer demand for what the worker produces affects earnings.",
          de: "Die Bezahlung variiert mit den Marktbedingungen wie der Anzahl offener Stellen, der Zahl qualifizierter Bewerber und der Nachfrage nach den erzeugten Gütern.",
          pl: "Płace w danym zawodzie zależą od warunków rynkowych, takich jak liczba dostępnych miejsc pracy, liczba kandydatów oraz popyt na wytwarzane dobra.",
        },
        source: "https://www.dallasfed.org/~/media/documents/educate/navigate/navigateunit1.pdf",
      },
      {
        text: {
          en: "Statutory minimum wages protect workers by ensuring a legally mandated wage floor across sectors, while skilled roles command higher market earnings based on training.",
          de: "Gesetzliche Mindestlöhne schützen Arbeitnehmer durch eine verbindliche Lohnuntergrenze, während qualifizierte Berufe je nach Ausbildung höhere Marktlöhne erzielen.",
          pl: "Ustawowa płaca minimalna chroni pracowników, zapewniając prawnie gwarantowany próg zarobków, podczas gdy zawody specjalistyczne osiągają wyższe wynagrodzenia rynkowe.",
        },
        source:
          "https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/Informationen-zum-Mindestlohn/informationen-zum-mindestlohn-deutsch.html",
      },
      {
        text: {
          en: "Gross (brutto) pay is earnings before taxes and social security contributions are deducted. Net (netto) pay is the take-home amount after mandatory statutory deductions.",
          de: "Der Bruttolohn ist das Gehalt vor Abzug von Steuern und Sozialabgaben. Der Nettolohn ist der Auszahlungsbetrag, der nach allen Abzügen übrig bleibt.",
          pl: "Wynagrodzenie brutto to kwota przed potrąceniem podatków i składek na ubezpieczenia społeczne. Wynagrodzenie netto (na rękę) to kwota wypłacana pracownikowi po potrąceniach.",
        },
        source:
          "https://www.bpb.de/kurz-knapp/lexika/das-junge-politik-lexikon/319967/bruttolohn-nettolohn/",
      },
    ],
    simplified: [
      {
        en: "Real pay depends on many more things than three: working conditions, union agreements, company profits. The lesson highlights three key factors an 8-year-old can see.",
        de: "Reale Löhne hängen von vielen weiteren Faktoren ab: Arbeitsbedingungen, Tarifverträge, Unternehmensgewinne. Die Lektion zeigt drei Kernfaktoren, die für Kinder verständlich sind.",
        pl: "Rzeczywiste zarobki zależą od wielu czynników: warunków pracy, układów zbiorowych, zysków firm. Lekcja wyróżnia trzy kluczowe czynniki zrozumiałe dla dziecka.",
      },
      {
        en: "The pay formula in the toy is simplified to show direction only. Real wages adjust gradually through contracts and negotiations.",
        de: "Die Lohnformel im Spielzeug veranschaulicht nur die Wirkungsrichtung. Reale Löhne passen sich schrittweise durch Verträge und Verhandlungen an.",
        pl: "Wzór płac w minigrze służy jedynie zilustrowaniu zależności. Rzeczywiste pensje zmieniają się stopniowo poprzez umowy i negocjacje.",
      },
      {
        en: "Longer learning leading to higher pay is a tendency, not an absolute rule. Dangerous or scarce jobs can also earn high wages.",
        de: "Längere Ausbildung führt tendenziell zu höherem Lohn, ist aber kein Naturgesetz. Auch gefährliche oder seltene Arbeiten werden oft gut bezahlt.",
        pl: "Dłuższa nauka zazwyczaj prowadzi do wyższych zarobków, ale nie jest to reguła bez wyjątków. Prace niebezpieczne lub rzadkie również bywają wysoko opłacane.",
      },
      {
        en: "Gross and net are introduced as core concepts: what is earned versus what remains after public contributions.",
        de: "Brutto und Netto werden als Grundbegriffe eingeführt: was verdient wird und was nach Abgaben übrig bleibt.",
        pl: "Pojęcia brutto i netto wprowadzono jako podstawę: co zostaje wypracowane, a co trafia do kieszeni po potrąceniach.",
      },
    ],
  },
};
