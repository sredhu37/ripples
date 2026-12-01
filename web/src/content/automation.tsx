import { animatedBeat } from "../lesson/toolkit";
import type { Lesson, Text, ToyProps, WidgetProps } from "../lesson/types";
import {
  HotJobDiagram,
  NewTasksDiagram,
  RobotDiagram,
  SensorDiagram,
  ShoemakerBoxesDiagram,
  TeamDiagram,
} from "./automation.diagrams";
import { AutomationToy } from "./automation.toy";

const T = (en: string, de: string, pl: string): Text => ({ en, de, pl });

function Toy({ lang, onDone }: ToyProps) {
  return <AutomationToy lang={lang} onDone={onDone} />;
}

function Widget({ lang, onAnswer }: WidgetProps) {
  return <AutomationToy lang={lang} mode="quiz" onDone={() => onAnswer(true)} />;
}

export const lesson: Lesson = {
  id: "automation",
  takeaway: T(
    "Automation lets a robot repeat heavy jobs. People choose the steps, check the work and keep everyone safe.",
    "Automatisierung lässt einen Roboter schwere Aufgaben wiederholen. Menschen wählen die Schritte, prüfen die Arbeit und sorgen für Sicherheit.",
    "Automatyzacja pozwala robotowi powtarzać ciężkie zadania. Ludzie wybierają kroki, sprawdzają pracę i dbają o bezpieczeństwo.",
  ),
  story: [
    animatedBeat(
      [
        T(
          "Sam packs shoes into boxes.",
          "Sam packt Schuhe in Kartons.",
          "Sam pakuje buty do pudełek.",
        ),
        T("Each box is heavy.", "Jeder Karton ist schwer.", "Każde pudełko jest ciężkie."),
        T(
          "Carrying boxes all day hurts Sam's back.",
          "Kartons den ganzen Tag zu tragen, tut Sams Rücken weh.",
          "Noszenie pudełek cały dzień boli Sama w plecach.",
        ),
        T(
          "So Sam looks for a safer helper.",
          "Also sucht Sam nach einem sichereren Helfer.",
          "Dlatego Sam szuka bezpieczniejszego pomocnika.",
        ),
      ],
      ShoemakerBoxesDiagram,
      "think",
    ),
    animatedBeat(
      [
        T(
          "A *robot* can follow the same steps again and again.",
          "Ein *Roboter* kann dieselben Schritte immer wieder ausführen.",
          "*Robot* może powtarzać te same kroki w kółko.",
        ),
        T(
          "Pick up a box. Turn. Put it down.",
          "Nimm einen Karton. Dreh dich. Stell ihn ab.",
          "Podnieś pudełko. Obróć się. Odstaw je.",
        ),
        T(
          "Using machines for repeated jobs is called *automation*.",
          "Maschinen für wiederholte Aufgaben zu nutzen, heißt *Automatisierung*.",
          "Używanie maszyn do powtarzalnych zadań to *automatyzacja*.",
        ),
        T(
          "Sam chooses the steps. The robot follows them.",
          "Sam wählt die Schritte. Der Roboter folgt ihnen.",
          "Sam wybiera kroki. Robot je wykonuje.",
        ),
      ],
      RobotDiagram,
    ),
    animatedBeat(
      [
        T("Sam's oven is very hot.", "Sams Ofen ist sehr heiß.", "Piec Sama jest bardzo gorący."),
        T(
          "The robot moves boxes near the oven.",
          "Der Roboter bewegt Kartons neben dem Ofen.",
          "Robot przenosi pudełka obok pieca.",
        ),
        T(
          "Sam stays away from the heat.",
          "Sam bleibt von der Hitze fern.",
          "Sam trzyma się z dala od gorąca.",
        ),
      ],
      HotJobDiagram,
    ),
    animatedBeat(
      [
        T(
          "A *sensor* watches the doorway.",
          "Ein *Sensor* beobachtet die Türöffnung.",
          "*Czujnik* pilnuje wejścia.",
        ),
        T(
          "Light beams make an invisible wall.",
          "Lichtstrahlen machen eine unsichtbare Wand.",
          "Wiązki światła tworzą niewidzialną ścianę.",
        ),
        T(
          "If Sam crosses it, the robot stops.",
          "Wenn Sam sie überquert, stoppt der Roboter.",
          "Gdy Sam ją przekroczy, robot się zatrzyma.",
        ),
        T(
          "That gives Sam time to stay safe.",
          "Das gibt Sam Zeit, sicher zu bleiben.",
          "To daje Samowi czas, aby być bezpiecznym.",
        ),
      ],
      SensorDiagram,
    ),
    animatedBeat(
      [
        T(
          "The robot lifts and moves boxes.",
          "Der Roboter hebt und bewegt Kartons.",
          "Robot podnosi i przenosi pudełka.",
        ),
        T(
          "Sam checks each shoe before it leaves.",
          "Sam prüft jeden Schuh vor dem Versand.",
          "Sam sprawdza każdy but przed wysyłką.",
        ),
        T(
          "Sam also plans and repairs the machine.",
          "Sam plant auch und repariert die Maschine.",
          "Sam także planuje i naprawia maszynę.",
        ),
      ],
      NewTasksDiagram,
    ),
    animatedBeat(
      [
        T(
          "Sometimes a box falls the wrong way.",
          "Manchmal fällt ein Karton in die falsche Richtung.",
          "Czasem pudełko upada w złą stronę.",
        ),
        T(
          "Sam finds the problem and changes the steps.",
          "Sam findet das Problem und ändert die Schritte.",
          "Sam znajduje problem i zmienia kroki.",
        ),
        T(
          "Robots, sensors and people work as a *team*.",
          "Roboter, Sensoren und Menschen arbeiten als *Team*.",
          "Roboty, czujniki i ludzie pracują jako *zespół*.",
        ),
      ],
      TeamDiagram,
    ),
  ],
  toyIntro: T(
    "Make Sam's robot cell safe before it moves.",
    "Mach Sams Roboterzelle sicher, bevor sie sich bewegt.",
    "Zadbaj o bezpieczeństwo celi robota Sama, zanim ruszy.",
  ),
  Toy,
  questions: [
    {
      kind: "choice",
      prompt: T(
        "Why does Sam use a robot for heavy boxes?",
        "Warum nutzt Sam einen Roboter für schwere Kartons?",
        "Dlaczego Sam używa robota do ciężkich pudełek?",
      ),
      options: [
        {
          text: T(
            "It helps Sam avoid heavy lifting near the hot oven.",
            "Er erspart Sam schweres Heben neben dem heißen Ofen.",
            "Pomaga Samowi unikać dźwigania przy gorącym piecu.",
          ),
          correct: true,
        },
        {
          text: T(
            "It chooses every shoe style by itself.",
            "Er wählt jeden Schuhstil allein aus.",
            "Robot sam wybiera każdy styl butów.",
          ),
        },
        {
          text: T(
            "It eats the boxes for lunch.",
            "Er isst die Kartons zum Mittagessen.",
            "Zjada pudełka na obiad.",
          ),
        },
      ],
      hint: T(
        "Robots can do heavy or hot jobs while people stay safe.",
        "Roboter können schwere oder heiße Aufgaben erledigen, während Menschen sicher bleiben.",
        "Roboty mogą robić ciężkie lub gorące zadania, a ludzie pozostają bezpieczni.",
      ),
    },
    {
      kind: "choice",
      prompt: T(
        "What does the light curtain do?",
        "Was macht das Lichtgitter?",
        "Co robi kurtyna świetlna?",
      ),
      options: [
        {
          text: T(
            "It makes the oven hotter.",
            "Es macht den Ofen heißer.",
            "Sprawia, że piec jest gorętszy.",
          ),
        },
        {
          text: T(
            "It stops the robot when someone crosses its beams.",
            "Es stoppt den Roboter, wenn jemand seine Strahlen kreuzt.",
            "Zatrzymuje robota, gdy ktoś przetnie jego wiązki.",
          ),
          correct: true,
        },
        {
          text: T(
            "It paints every box gold.",
            "Es malt jeden Karton gold an.",
            "Farbuje każde pudełko na złoto.",
          ),
        },
      ],
      hint: T(
        "The light beams tell the robot to stop when a person enters.",
        "Die Lichtstrahlen sagen dem Roboter: Stopp, wenn jemand eintritt.",
        "Wiązki światła mówią robotowi: zatrzymaj się, gdy ktoś wejdzie.",
      ),
    },
    {
      kind: "widget",
      prompt: T(
        "Make the robot safe. Then press Check.",
        "Mach den Roboter sicher. Drücke dann Prüfen.",
        "Zadbaj o bezpieczeństwo robota. Potem naciśnij Sprawdź.",
      ),
      Widget,
      hint: T(
        "Turn on both safety tools. Then run the robot and press Check.",
        "Schalte beide Sicherheitswerkzeuge ein. Starte dann den Roboter und drücke Prüfen.",
        "Włącz oba narzędzia bezpieczeństwa. Potem uruchom robota i naciśnij Sprawdź.",
      ),
    },
  ],
  askDad: T(
    "Papa, which jobs are safer for a robot, and which need a person?",
    "Papa, welche Aufgaben sind für einen Roboter sicherer, und welche brauchen einen Menschen?",
    "Tato, które zadania są bezpieczniejsze dla robota, a które potrzebują człowieka?",
  ),
  realLife: {
    title: {
      en: "Robotic Logistics Hubs in Germany",
      de: "Automatisierte Logistikzentren in Deutschland",
      pl: "Nowoczesna automatyzacja i robotyka w Polsce",
    },
    body: {
      en: "In parcel distribution centers across Germany, such as Deutsche Post DHL hubs in Bochum and Obertshausen, automated sorting systems scan and route millions of packages every night. Robotic arms and camera scanners read barcodes in milliseconds, ensuring deliveries arrive reliably without workers having to lift heavy loads.",
      de: "In Paketzentren quer durch Deutschland, etwa bei der Deutschen Post DHL in Bochum oder Obertshausen, sortieren automatische Anlagen jede Nacht Millionen Pakete. Roboterarme und Kamerasensoren scannen Barcodes in Millisekunden und entlasten Beschäftigte vom Heben schwerer Lasten.",
      pl: "W Polsce działają jedne z najnowocześniejszych centrów logistycznych i fabryk w Europie, w tym wielkie centra dystrybucyjne pod Poznaniem, Wrocławiem i Łodzią oraz zautomatyzowane paczkomaty InPost. Tysiące robotów mobilnych AGV przemieszcza regały z towarami, a precyzyjne ramiona robotyczne i skanery laserowe sortują paczki w ułamku sekundy, uwalniając ludzi od dźwigania ciężarów.",
    },
  },
  factCard: {
    claims: [
      {
        text: {
          en: "George Devol patented the first programmable industrial robot arm, Unimate, in 1954.",
          de: "George Devol ließ sich 1954 den ersten programmierbaren Industrieroboterarm Unimate patentieren.",
          pl: "George Devol opatentował w 1954 roku pierwsze programowalne ramię robota przemysłowego o nazwie Unimate.",
        },
        source: "https://www.britannica.com/technology/Unimate",
      },
      {
        text: {
          en: "General Motors installed the first Unimate robot arm on an automotive assembly line in New Jersey in 1961.",
          de: "General Motors installierte 1961 in New Jersey den ersten Unimate-Roboterarm an einem Automobil-Fließband.",
          pl: "Koncern General Motors zainstalował w 1961 roku pierwsze ramię robota Unimate na linii montażowej w New Jersey.",
        },
        source: "https://spectrum.ieee.org/unimate-the-first-industrial-robot",
      },
      {
        text: {
          en: "According to the International Federation of Robotics (IFR), over 3.9 million industrial robots operate in factories worldwide.",
          de: "Laut der International Federation of Robotics (IFR) sind weltweit über 3,9 Millionen Industrieroboter in Fabriken im Einsatz.",
          pl: "Według Międzynarodowej Federacji Robotyki (IFR) w fabrykach na całym świecie pracuje ponad 3,9 miliona robotów przemysłowych.",
        },
        source:
          "https://ifr.org/ifr-press-releases/news/record-of-553000-industrial-robots-installed-globally-in-2022",
      },
      {
        text: {
          en: "Germany is the fifth most automated country in the world, with over 415 robots per 10,000 manufacturing workers according to IFR data.",
          de: "Deutschland gehört laut IFR mit über 415 Robotern pro 10.000 Industriearbeitern zu den fünf am stärksten automatisierten Ländern.",
          pl: "Gęstość robotyzacji w polskim przemyśle dynamicznie rośnie, przekraczając 70 robotów na 10 000 pracowników w przetwórstwie przemysłowym.",
        },
        source: "https://automatykab2b.pl/gospodarka/56384-gestosc-robotyzacji-w-polsce-raport-ifr",
      },
      {
        text: {
          en: "The Fraunhofer Institute for Manufacturing Engineering and Automation (IPA) conducts research into collaborative robots that work safely alongside humans.",
          de: "Das Fraunhofer-Institut für Produktionstechnik und Automatisierung (IPA) erforscht Roboter, die sicher mit Menschen kooperieren.",
          pl: "Sieć Badawcza Łukasiewicz - Przemysłowy Instytut Automatyki i Pomiarów PIAP w Warszawie bada i rozwija polską robotykę mobilną i przemysłową.",
        },
        source: "https://piap.lukasiewicz.gov.pl/o-instytucie/",
      },
    ],
    simplified: [
      {
        en: "We explain automation as using machines with motors and sensors for repetitive, dangerous tasks.",
        de: "Wir erklären Automation anhand von Maschinen mit Motoren und Sensoren für gefährliche Routinearbeiten.",
        pl: "Tłumaczymy automatyzację jako użycie maszyn z silnikami i czujnikami do niebezpiecznych i powtarzalnych zadań.",
      },
      {
        en: "We demonstrate how safety sensors immediately halt machines to protect workers from accidents.",
        de: "Wir zeigen, wie Sicherheitssensoren Maschinen sofort stoppen, um Mitarbeiter vor Unfällen zu bewahren.",
        pl: "Pokazujemy, jak czujniki bezpieczeństwa natychmiast zatrzymują maszyny, aby chronić pracowników przed wypadkiem.",
      },
      {
        en: "We highlight that robots relieve humans from dangerous labor so they can do creative and caring work.",
        de: "Wir betonen, dass Roboter Menschen von schwerer Last befreien, damit Zeit für kreative Arbeit bleibt.",
        pl: "Podkreślamy, że roboty odciążają ludzi od ciężkiej harówki, dając czas na pracę twórczą i troskliwą opiekę.",
      },
    ],
  },
};
