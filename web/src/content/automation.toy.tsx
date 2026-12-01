import { useEffect, useState } from "react";
import { ActionPrompt, CheckButton, ToyButton } from "../lesson/toolkit";
import type { Lang } from "../progress";
import { AlertBadge, DoorPosts, RobotArm } from "./automation.diagrams";
import "./automation.css";

export function calcAutomationSafety(speed: number, hasSensors: boolean, hasCurtain: boolean) {
  const throughput = speed * 30;
  const safetyScore = (hasSensors ? 50 : 0) + (hasCurtain ? 50 : 0);
  const isSafe = safetyScore === 100;
  const isOptimal = isSafe && speed >= 2;
  const status = isOptimal
    ? ("optimal" as const)
    : !isSafe
      ? ("hazard" as const)
      : ("slow" as const);

  return { speed, throughput, safetyScore, isSafe, isOptimal, status };
}

type ToyMode = "toy" | "quiz";

interface AutomationToyProps {
  lang: Lang;
  mode?: ToyMode;
  onDone?: () => void;
}

const words: Record<
  Lang,
  {
    cell: string;
    robot: string;
    sensor: string;
    curtain: string;
    safe: string;
    unsafe: string;
    waiting: string;
    turnSensor: string;
    turnCurtain: string;
    run: string;
    ready: string;
    promptSensor: string;
    promptCurtain: string;
    promptRun: string;
    promptReady: string;
    checkHint: string;
    success: string;
    retry: string;
  }
> = {
  en: {
    cell: "Sam's robot cell",
    robot: "Robot arm",
    sensor: "Door sensor",
    curtain: "Light curtain",
    safe: "Safe",
    unsafe: "Not safe yet",
    waiting: "Protected and waiting",
    turnSensor: "Turn on sensor",
    turnCurtain: "Turn on light curtain",
    run: "Run robot safely",
    ready: "Robot is safe",
    promptSensor: "First, turn on the door sensor.",
    promptCurtain: "Now, turn on the light curtain.",
    promptRun: "Both safety tools are ready. Run the robot.",
    promptReady: "Sam can work safely while the robot moves boxes.",
    checkHint: "Set up both safety tools and run the robot first.",
    success: "Safe work cell! Sam and the robot can work as a team.",
    retry: "The robot needs both safety tools and a safe run.",
  },
  de: {
    cell: "Sams Roboterzelle",
    robot: "Roboterarm",
    sensor: "Türsensor",
    curtain: "Lichtgitter",
    safe: "Sicher",
    unsafe: "Noch nicht sicher",
    waiting: "Geschützt und wartend",
    turnSensor: "Sensor einschalten",
    turnCurtain: "Lichtgitter einschalten",
    run: "Roboter sicher starten",
    ready: "Roboter ist sicher",
    promptSensor: "Schalte zuerst den Türsensor ein.",
    promptCurtain: "Schalte jetzt das Lichtgitter ein.",
    promptRun: "Beide Schutzwerkzeuge sind bereit. Starte den Roboter.",
    promptReady: "Sam kann sicher arbeiten, während der Roboter Kartons bewegt.",
    checkHint: "Richte beide Schutzwerkzeuge ein und starte zuerst den Roboter.",
    success: "Sichere Arbeitszelle! Sam und der Roboter arbeiten als Team.",
    retry: "Der Roboter braucht beide Schutzwerkzeuge und einen sicheren Start.",
  },
  pl: {
    cell: "Cela robota Sama",
    robot: "Ramię robota",
    sensor: "Czujnik drzwi",
    curtain: "Kurtyna świetlna",
    safe: "Bezpiecznie",
    unsafe: "Jeszcze niebezpiecznie",
    waiting: "Zabezpieczony i czeka",
    turnSensor: "Włącz czujnik",
    turnCurtain: "Włącz kurtynę świetlną",
    run: "Uruchom robota bezpiecznie",
    ready: "Robot jest bezpieczny",
    promptSensor: "Najpierw włącz czujnik drzwi.",
    promptCurtain: "Teraz włącz kurtynę świetlną.",
    promptRun: "Oba narzędzia bezpieczeństwa są gotowe. Uruchom robota.",
    promptReady: "Sam może pracować bezpiecznie, gdy robot przenosi pudełka.",
    checkHint: "Włącz oba narzędzia bezpieczeństwa i najpierw uruchom robota.",
    success: "Bezpieczna cela! Sam i robot pracują jako zespół.",
    retry: "Robot potrzebuje obu narzędzi bezpieczeństwa i bezpiecznego startu.",
  },
};

export function AutomationToy({ lang, mode = "toy", onDone }: AutomationToyProps) {
  const [hasSensors, setHasSensors] = useState(false);
  const [hasCurtain, setHasCurtain] = useState(false);
  const [running, setRunning] = useState(false);
  const [checked, setChecked] = useState<"success" | "retry" | null>(null);
  const state = calcAutomationSafety(running ? 3 : 0, hasSensors, hasCurtain);
  const text = words[lang];

  useEffect(() => {
    if (mode === "toy" && state.isOptimal) onDone?.();
  }, [mode, onDone, state.isOptimal]);

  const action = !hasSensors
    ? { label: text.turnSensor, prompt: text.promptSensor, run: () => setHasSensors(true) }
    : !hasCurtain
      ? { label: text.turnCurtain, prompt: text.promptCurtain, run: () => setHasCurtain(true) }
      : !running
        ? { label: text.run, prompt: text.promptRun, run: () => setRunning(true) }
        : null;

  const check = () => {
    if (state.isOptimal) {
      setChecked("success");
      if (mode === "quiz") onDone?.();
    } else {
      setChecked("retry");
    }
  };

  const status = state.isOptimal ? text.safe : state.isSafe ? text.waiting : text.unsafe;

  return (
    <div className="automation-toy">
      <div className="automation-status" aria-live="polite">
        <span>{text.cell}</span>
        <strong className={state.isOptimal ? "automation-status-safe" : "automation-status-risk"}>
          {status}
        </strong>
      </div>

      <svg className="automation-toy-scene" viewBox="0 0 640 280" role="img" aria-label={text.cell}>
        <rect x="20" y="24" width="600" height="232" rx="28" className="automation-cell-floor" />
        <path d="M44 220 H596" className="automation-floor-line" />
        <RobotArm
          x={174}
          y={222}
          a1={running ? 16 : 4}
          a2={running ? -32 : -12}
          swing={running ? "run" : "off"}
        />
        <DoorPosts x={348} y={54} gap={126} height={168} beams={hasCurtain} />
        <g className={hasSensors ? "automation-sensor-on" : "automation-sensor-off"}>
          <circle cx="365" cy="74" r="12" />
          <circle cx="491" cy="74" r="12" />
        </g>
        {state.isOptimal ? (
          <g className="automation-ok-badge">
            <circle cx="568" cy="58" r="28" />
            <path d="M554 58 L564 68 L582 46" />
          </g>
        ) : (
          <AlertBadge x={540} y={30} />
        )}
        <text x="174" y="258" textAnchor="middle" className="automation-scene-label">
          {text.robot}
        </text>
        <text x="428" y="258" textAnchor="middle" className="automation-scene-label">
          {hasCurtain ? text.curtain : text.sensor}
        </text>
      </svg>

      <ActionPrompt lang={lang}>{action?.prompt ?? text.promptReady}</ActionPrompt>

      <div className="automation-controls">
        {action ? (
          <ToyButton
            onClick={() => {
              action.run();
              setChecked(null);
            }}
            hint
          >
            {action.label}
          </ToyButton>
        ) : (
          <span className="automation-ready" role="status">
            {text.ready}
          </span>
        )}
      </div>

      {mode === "quiz" && (
        <div className="automation-check">
          <CheckButton lang={lang} onClick={check} />
          {checked && (
            <p
              className={
                checked === "success"
                  ? "automation-feedback automation-feedback-good"
                  : "automation-feedback"
              }
            >
              {checked === "success" ? text.success : text.retry}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
