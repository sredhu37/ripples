import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LessonIcon, UiIcon } from "../components/appIcons";
import { BackButton } from "../components/BackButton";
import { KitIcon } from "../components/KitIcon";
import { LangSwitch } from "../components/LangSwitch";
import { Otto } from "../components/Otto";
import { SpeechBubble } from "../components/SpeechBubble";
import { t } from "../i18n";
import { getLessonTitle, type LessonMeta } from "../lessons";
import type { Lang } from "../progress";
import { MeanwhileCard } from "../components/MeanwhileCard";
import { getMeanwhile } from "../timeline/meanwhile";
import { sfx } from "../sound";
import { stopSpeaking } from "../speech";
import { resolveText, type Lesson, type Question } from "./types";

interface Props {
  lesson: Lesson;
  meta: LessonMeta;
  lang: Lang;
  /** true when the badge was already earned before this run */
  alreadyDone: boolean;
  onBadge: () => void;
  /** called with the number of first-try correct answers (0-3) when all questions are done */
  onShells: (score: number) => void;
  onExit: () => void;
  onLang?: (l: Lang) => void;
  muted?: boolean;
  onToggleMute?: () => void;
}

type Phase =
  | { k: "story"; i: number; back?: boolean }
  | { k: "toy" }
  | { k: "quiz"; i: number }
  | { k: "badge" }
  | { k: "real" }
  | { k: "meanwhile" }
  | { k: "dad" };

export function LessonRunner({
  lesson,
  meta,
  lang,
  alreadyDone,
  onBadge,
  onShells,
  onExit,
  onLang,
  muted = false,
  onToggleMute,
}: Props) {
  const [phase, setPhase] = useState<Phase>({ k: "story", i: 0 });
  const [toyCompleted, setToyCompleted] = useState(false);
  // Reported by StoryView: how far through the current beat, and whether it is step one.
  const [storyView, setStoryView] = useState({ fill: 0, first: true });
  // Track how many questions were answered correctly on the first try.
  const [shellScore, setShellScore] = useState(0);
  const wasDone = useRef(alreadyDone);
  const total = lesson.story.length + 1 + lesson.questions.length;

  // Leaving the lesson stops the voice.
  useEffect(() => stopSpeaking, []);

  const position =
    phase.k === "story"
      ? phase.i
      : phase.k === "toy"
        ? lesson.story.length
        : phase.k === "quiz"
          ? lesson.story.length + 1 + phase.i
          : total;

  const storyFill = phase.k === "story" ? storyView.fill : 0;
  // Start over stays in the header all lesson; it is disabled only on the very first step.
  const atStart = phase.k === "story" && phase.i === 0 && storyView.first;

  const handleRestart = () => {
    setPhase({ k: "story", i: 0 });
  };

  return (
    <main className="screen lesson">
      <header className="lesson-head">
        <div className="lesson-head-actions">
          <BackButton label={t(lang, "allLessons")} onClick={onExit} />
          <button
            type="button"
            className="btn btn-quiet btn-small btn-restart"
            onClick={handleRestart}
            disabled={atStart}
          >
            {t(lang, "restartLesson")}
          </button>
        </div>
        <div className="lesson-head-tools">
          {onLang && <LangSwitch lang={lang} onLang={onLang} />}
          {onToggleMute && (
            <button
              type="button"
              className="icon-btn"
              aria-label={t(lang, muted ? "unmute" : "mute")}
              aria-pressed={muted}
              onClick={onToggleMute}
            >
              <UiIcon name={muted ? "speakerOff" : "speakerOn"} />
            </button>
          )}
        </div>
        <h2 className="lesson-title">
          <LessonIcon id={meta.id} size={34} /> {getLessonTitle(meta, lang)}
        </h2>
        <Dots total={total} position={position} fill={storyFill} lang={lang} />
      </header>

      {phase.k === "story" && (
        <StoryView
          key={`${phase.i}-${phase.back ? "end" : "start"}`}
          lesson={lesson}
          index={phase.i}
          fromEnd={phase.back}
          lang={lang}
          onView={setStoryView}
          onPrev={() =>
            setPhase(phase.i === 0 ? phase : { k: "story", i: phase.i - 1, back: true })
          }
          onNext={() =>
            setPhase(
              phase.i + 1 < lesson.story.length ? { k: "story", i: phase.i + 1 } : { k: "toy" },
            )
          }
        />
      )}

      {phase.k === "toy" && (
        <section className="lesson-body">
          <div className="hello">
            <Otto size={96} pose="point" />
            <SpeechBubble text={resolveText(lesson.toyIntro, lang)} lang={lang} auto />
          </div>
          <div className="stage-wrap">
            <lesson.Toy lang={lang} onDone={() => setToyCompleted(true)} />
          </div>
          <div className="row nav">
            <button
              type="button"
              className="btn"
              disabled={!toyCompleted}
              aria-describedby={toyCompleted ? undefined : "ready-hint"}
              onClick={() => setPhase({ k: "quiz", i: 0 })}
            >
              {t(lang, "ready")}
            </button>
          </div>
          {!toyCompleted && (
            <p id="ready-hint" className="ready-hint">
              {t(lang, "readyHint")}
            </p>
          )}
        </section>
      )}

      {phase.k === "quiz" && (
        <QuestionView
          key={phase.i}
          q={lesson.questions[phase.i]}
          lang={lang}
          last={phase.i + 1 === lesson.questions.length}
          onDone={(firstTry) => {
            if (firstTry) setShellScore((s) => s + 1);
            if (phase.i + 1 < lesson.questions.length) {
              setPhase({ k: "quiz", i: phase.i + 1 });
            } else {
              onShells(shellScore + (firstTry ? 1 : 0));
              setPhase({ k: "badge" });
            }
          }}
        />
      )}

      {phase.k === "badge" && (
        <BadgeView
          meta={meta}
          lang={lang}
          again={wasDone.current}
          shellScore={shellScore}
          onBadge={onBadge}
          onPlayAgain={() => {
            setPhase({ k: "story", i: 0 });
            setToyCompleted(false);
            setShellScore(0);
          }}
          onNext={() => setPhase({ k: "real" })}
          onExit={onExit}
        />
      )}

      {phase.k === "real" && (
        <section className="lesson-body">
          <div className="card real">
            <h3>
              <UiIcon name="globe" size={30} /> {resolveText(lesson.realLife.title, lang)}
            </h3>
            <p>{resolveText(lesson.realLife.body, lang)}</p>
          </div>
          <div className="row nav">
            <button
              type="button"
              className="btn"
              onClick={() => setPhase(getMeanwhile(meta.id) ? { k: "meanwhile" } : { k: "dad" })}
            >
              {t(lang, "next")}
            </button>
          </div>
        </section>
      )}

      {phase.k === "meanwhile" && getMeanwhile(meta.id) && (
        <section className="lesson-body">
          <MeanwhileCard meanwhile={getMeanwhile(meta.id)!} lang={lang} />
          <div className="row nav">
            <button type="button" className="btn" onClick={() => setPhase({ k: "dad" })}>
              {t(lang, "next")}
            </button>
          </div>
        </section>
      )}

      {phase.k === "dad" && (
        <section className="lesson-body">
          <div className="card dad">
            <h3>
              <UiIcon name="chat" size={30} /> {t(lang, "askDad")}
            </h3>
            <p>{resolveText(lesson.askDad, lang)}</p>
          </div>
          <div className="row nav">
            <button type="button" className="btn" onClick={onExit}>
              {t(lang, "toTrail")}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}

function Dots({
  total,
  position,
  fill,
  lang,
}: {
  total: number;
  position: number;
  /** 0 to 1: how much of the current segment is filled (story steps) */
  fill: number;
  lang: Lang;
}) {
  return (
    <div
      className="dots"
      role="img"
      aria-label={`${Math.min(position + 1, total)} / ${total}`}
      data-lang={lang}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={i < position ? "dot dot-done" : i === position ? "dot dot-now" : "dot"}
          style={
            i === position
              ? ({ "--fill": `${Math.round(fill * 100)}%` } as CSSProperties)
              : undefined
          }
          data-fill={i === position ? fill.toFixed(2) : undefined}
        />
      ))}
    </div>
  );
}

function StoryView({
  lesson,
  index,
  fromEnd,
  lang,
  onView,
  onPrev,
  onNext,
}: {
  lesson: Lesson;
  index: number;
  fromEnd?: boolean;
  lang: Lang;
  onView: (v: { fill: number; first: boolean }) => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const beat = lesson.story[index];
  const count = beat.lines?.length ?? 0;
  // step = how many lines of an animated beat are showing (unused for old emoji beats)
  const [step, setStep] = useState(count > 0 && fromEnd ? count : 1);
  const Diagram = beat.Diagram;
  const line = count > 0 ? beat.lines![step - 1] : beat.text;

  useEffect(() => {
    onView({ fill: count > 1 ? step / count : 0, first: step <= 1 });
  }, [step, count, onView]);

  const advance = () => {
    sfx.tap();
    if (count > 0 && step < count) setStep(step + 1);
    else onNext();
  };
  const goBack = () => {
    if (count > 0 && step > 1) setStep(step - 1);
    else onPrev();
  };

  return (
    <section className="lesson-body">
      <div
        className={`stage${Diagram ? " stage-diagram" : ""}`}
        key={index}
        onClick={Diagram && step < count ? advance : undefined}
      >
        {Diagram && <Diagram lang={lang} step={step} />}
        {!Diagram && beat.scene && (
          <div className="scene" aria-hidden="true">
            {beat.scene}
          </div>
        )}
      </div>
      <div className="hello">
        <Otto size={96} pose={beat.mood === "think" ? "think" : "point"} />
        <SpeechBubble key={step} text={resolveText(line, lang)} lang={lang} auto />
      </div>
      <div className="row nav">
        {(index > 0 || step > 1) && (
          <button type="button" className="btn btn-quiet" onClick={goBack}>
            {t(lang, "prev")}
          </button>
        )}
        <button type="button" className="btn" onClick={advance}>
          {t(lang, "next")}
        </button>
      </div>
    </section>
  );
}

type AnswerState = "ask" | "wrong" | "right";

function QuestionView({
  q,
  lang,
  last,
  onDone,
}: {
  q: Question;
  lang: Lang;
  last: boolean;
  /** called when the child advances; true when first answer was correct */
  onDone: (firstTry: boolean) => void;
}) {
  const [state, setState] = useState<AnswerState>("ask");
  const [tried, setTried] = useState<number[]>([]);
  const firstTryRef = useRef(true);

  const say =
    state === "right"
      ? t(lang, "rightLine")
      : state === "wrong"
        ? resolveText(q.hint, lang)
        : resolveText(q.prompt, lang);

  const answer = (ok: boolean) => {
    if (ok) {
      sfx.pop();
      setState("right");
    } else {
      firstTryRef.current = false;
      sfx.hint();
      setState("wrong");
    }
  };

  return (
    <section className="lesson-body">
      <div className="hello">
        <Otto
          size={96}
          pose={state === "wrong" ? "encourage" : state === "right" ? "cheer" : "point"}
        />
        <SpeechBubble text={say} lang={lang} auto />
      </div>

      {state === "wrong" && <p className="try-again">{t(lang, "tryAgain")}</p>}

      {q.kind === "choice" ? (
        <ul className="choices">
          {q.options.map((o, i) => {
            const isTried = tried.includes(i);
            const shown = state === "right" && o.correct;
            return (
              <li key={i}>
                <button
                  type="button"
                  className={`choice${isTried ? " choice-tried" : ""}${shown ? " choice-right" : ""}`}
                  disabled={state === "right" || isTried}
                  onClick={() => {
                    if (o.correct) answer(true);
                    else {
                      setTried((x) => [...x, i]);
                      answer(false);
                    }
                  }}
                >
                  {resolveText(o.text, lang)}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="stage-wrap">
          <q.Widget lang={lang} onAnswer={answer} />
        </div>
      )}

      {state === "right" && (
        <div className="row nav">
          <button type="button" className="btn" onClick={() => onDone(firstTryRef.current)}>
            {last ? t(lang, "getBadge") : t(lang, "next")}
          </button>
        </div>
      )}
    </section>
  );
}

function BadgeView({
  meta,
  lang,
  again,
  shellScore,
  onBadge,
  onPlayAgain,
  onNext,
  onExit,
}: {
  meta: LessonMeta;
  lang: Lang;
  again: boolean;
  shellScore: number;
  onBadge: () => void;
  onPlayAgain: () => void;
  onNext: () => void;
  onExit: () => void;
}) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    onBadge();
    sfx.badge();
  }, [onBadge]);

  const shells = Math.max(0, Math.min(3, shellScore));

  return (
    <section className="lesson-body center-text">
      <div className="big-medal" aria-hidden="true">
        <LessonIcon id={meta.id} size={96} />
      </div>
      <h3>{again ? t(lang, "badgeAgain") : t(lang, "badgeEarned")}</h3>
      <p>{getLessonTitle(meta, lang)}</p>
      <div className="shell-slots" aria-label={`${shells} of 3 shells`}>
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i} className={`shell-slot${i < shells ? " shell-slot-filled" : ""}`}>
            <KitIcon name="shell" size={28} />
          </span>
        ))}
      </div>
      <div className="row nav">
        <button type="button" className="btn btn-quiet" onClick={onPlayAgain}>
          {t(lang, "playAgain")}
        </button>
        <button type="button" className="btn" onClick={onNext}>
          {t(lang, "next")}
        </button>
      </div>
      <div className="row nav">
        <button type="button" className="btn btn-quiet" onClick={onExit}>
          {t(lang, "toTrail")}
        </button>
      </div>
    </section>
  );
}
