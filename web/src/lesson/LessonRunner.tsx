import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LessonIcon, UiIcon } from "../components/appIcons";
import { BackButton } from "../components/BackButton";
import { KitIcon } from "../components/KitIcon";
import { LangSwitch } from "../components/LangSwitch";
import { Sheet } from "../components/Sheet";
import { Otto } from "../components/Otto";
import { SpeechBubble } from "../components/SpeechBubble";
import { t } from "../i18n";
import { getLessonTitle, LESSONS, type LessonMeta } from "../lessons";
import type { Lang } from "../progress";
import { MeanwhileCard } from "../components/MeanwhileCard";
import { getMeanwhile } from "../timeline/meanwhile";
import { sfx } from "../sound";
import { speak, stopSpeaking } from "../speech";
import { plain } from "../components/Marked";
import { resolveText, type Lesson, type Question, type Text } from "./types";

interface Props {
  lesson: Lesson;
  meta: LessonMeta;
  lang: Lang;
  /** true when the badge was already earned before this run */
  alreadyDone: boolean;
  bestShellScore: number;
  unlocked?: { id: string; number: number } | null;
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
  bestShellScore,
  unlocked,
  onBadge,
  onShells,
  onExit,
  onLang,
  muted = false,
  onToggleMute,
}: Props) {
  const [phase, setPhase] = useState<Phase>({ k: "story", i: 0 });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [restartCount, setRestartCount] = useState(0);
  const gearButton = useRef<HTMLButtonElement>(null);
  const [toyCompleted, setToyCompleted] = useState(false);
  // Reported by StoryView: how far through the current beat, and whether it is step one.
  const [storyView, setStoryView] = useState({ fill: 0, first: true });
  // Track how many questions were answered correctly on the first try.
  const [shellScore, setShellScore] = useState(0);
  const wasDone = useRef(alreadyDone);
  const unlockedAtStart = useRef(unlocked);

  // Leaving the lesson stops the voice.
  useEffect(() => stopSpeaking, []);

  // Start over stays in the header all lesson; it is disabled only on the very first step.
  const atStart = phase.k === "story" && phase.i === 0 && storyView.first;

  const handleRestart = () => {
    setRestartCount((n) => n + 1);
    setPhase({ k: "story", i: 0 });
    setToyCompleted(false);
    setShellScore(0);
    setSettingsOpen(false);
  };

  return (
    <main className={`screen lesson${phase.k === "badge" ? " lesson-complete" : ""}`}>
      <header className="lesson-head">
        <div className="lesson-head-actions">
          <BackButton label={t(lang, "allLessons")} onClick={onExit} />
        </div>
        <div className="lesson-head-tools">
          <button
            type="button"
            className="btn btn-quiet"
            disabled={phase.k === "badge"}
            onClick={(event) => {
              const screen = event.currentTarget.closest(".lesson");
              const selector =
                phase.k === "real"
                  ? ".card.real p"
                  : phase.k === "dad"
                    ? ".card.dad p"
                    : phase.k === "meanwhile"
                      ? ".card.meanwhile > p"
                      : ".lesson-body .bubble p";
              const text = screen?.querySelector(selector)?.textContent;
              if (text) speak(plain(text), lang);
            }}
          >
            <UiIcon name="speakerOn" />{" "}
            {{ en: "Read to me", de: "Lies mir vor", pl: "Czytaj mi" }[lang]}
          </button>
          <button
            ref={gearButton}
            type="button"
            className="map-icon-btn"
            aria-label={t(lang, "settings")}
            onClick={() => setSettingsOpen(true)}
          >
            <UiIcon name="gear" size={32} />
          </button>
        </div>
        <h2 className="lesson-title">
          <LessonIcon id={meta.id} size={34} /> {getLessonTitle(meta, lang)}
        </h2>
      </header>

      {settingsOpen && (
        <Sheet
          className="lesson-settings"
          title={t(lang, "settings")}
          closeLabel={{ en: "Done", de: "Fertig", pl: "Gotowe" }[lang]}
          onClose={() => setSettingsOpen(false)}
          returnFocusTo={gearButton}
        >
          {onLang && (
            <div className="lesson-setting lesson-setting-language">
              <div className="lesson-setting-label">
                <span className="lesson-setting-icon">
                  <UiIcon name="globe" />
                </span>
                <strong>{t(lang, "language")}</strong>
              </div>
              <LangSwitch lang={lang} onLang={onLang} detailed />
            </div>
          )}
          {onToggleMute && (
            <div className="lesson-setting">
              <div className="lesson-setting-label">
                <span className="lesson-setting-icon">
                  <UiIcon name="speakerOn" />
                </span>
                <strong>{{ en: "Sound", de: "Ton", pl: "Dźwięk" }[lang]}</strong>
              </div>
              <button
                type="button"
                className="lesson-sound"
                aria-label={t(lang, muted ? "unmute" : "mute")}
                aria-pressed={muted}
                onClick={onToggleMute}
              >
                <span>
                  {muted
                    ? { en: "Off", de: "Aus", pl: "Wył." }[lang]
                    : { en: "On", de: "An", pl: "Wł." }[lang]}
                </span>
                <span className={`lesson-sound-track${muted ? " is-muted" : ""}`}>
                  <span>
                    <UiIcon name={muted ? "speakerOff" : "speakerOn"} size={18} />
                  </span>
                </span>
              </button>
            </div>
          )}
          <div className="lesson-setting">
            <div className="lesson-setting-label">
              <span className="lesson-setting-icon">
                <KitIcon name="restart" size={24} />
              </span>
              <span>
                <strong>{t(lang, "restartLesson")}</strong>
                <small>
                  {
                    {
                      en: "Back to the first step",
                      de: "Zurück zum ersten Schritt",
                      pl: "Wróć do pierwszego kroku",
                    }[lang]
                  }
                </small>
              </span>
            </div>
            <button
              type="button"
              className="btn btn-quiet lesson-restart"
              onClick={handleRestart}
              disabled={atStart}
            >
              {t(lang, "restartLesson")}
            </button>
          </div>
        </Sheet>
      )}

      {phase.k === "story" && (
        <StoryView
          key={`${restartCount}-${phase.i}-${phase.back ? "end" : "start"}`}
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

          onDone={(firstTry) => {
            if (firstTry) setShellScore((s) => s + 1);
            if (phase.i + 1 < lesson.questions.length) {
              setPhase({ k: "quiz", i: phase.i + 1 });
            } else {
              setPhase({ k: "real" });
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
          bestShellScore={bestShellScore}
          takeaway={lesson.takeaway}
          unlocked={unlockedAtStart.current}
          onBadge={() => {
            // Shells and badge are saved together, so a lesson left before the end earns neither.
            onShells(shellScore);
            onBadge();
          }}
          onPlayAgain={() => {
            wasDone.current = true;
            setRestartCount((n) => n + 1);
            setPhase({ k: "story", i: 0 });
            setToyCompleted(false);
            setShellScore(0);
          }}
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
            <button type="button" className="btn" onClick={() => setPhase({ k: "badge" })}>
              {t(lang, "getBadge")}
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
      <div className="story-dots">
        <Dots
          total={lesson.story.length}
          position={index}
          fill={count > 1 ? step / count : 0}
          lang={lang}
        />
      </div>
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

  onDone,
}: {
  q: Question;
  lang: Lang;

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
            {t(lang, "next")}
          </button>
        </div>
      )}
    </section>
  );
}

export function BadgeView({
  meta,
  lang,
  again,
  shellScore,
  bestShellScore,
  takeaway,
  unlocked,
  onBadge,
  onPlayAgain,
  onExit,
}: {
  meta: LessonMeta;
  lang: Lang;
  again: boolean;
  shellScore: number;
  bestShellScore: number;
  takeaway?: Text;
  unlocked?: { id: string; number: number } | null;
  onBadge: () => void;
  onPlayAgain: () => void;
  onExit: () => void;
}) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    onBadge();
    sfx.badge();
  }, [onBadge]);

  const shells = Math.max(0, Math.min(3, Math.max(shellScore, bestShellScore)));
  const next = unlocked && LESSONS.find((item) => item.id === unlocked.id);

  return (
    <section className="lesson-body center-text celebration">
      <div className="celebration-confetti" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37 + 7) % 97}%`,
              top: `${(i * 53 + 11) % 96}%`,
              animationDelay: `-${(i % 30) / 10}s`,
            }}
          />
        ))}
      </div>
      <h3>{{ en: "Lesson complete!", de: "Lektion geschafft!", pl: "Lekcja ukończona!" }[lang]}</h3>
      <p>{getLessonTitle(meta, lang)}</p>
      <div className="celebration-content">
        <Otto size={270} pose="cheer" />
        {takeaway && (
          <div className="celebration-takeaway">
            <h3>
              {
                { en: "What you learned", de: "Das hast du gelernt", pl: "Czego się nauczyłeś" }[
                  lang
                ]
              }
            </h3>
            <p>{resolveText(takeaway, lang)}</p>
          </div>
        )}
        <div className="celebration-reward">
          <div className="big-medal" aria-hidden="true">
            <LessonIcon id={meta.id} size={44} />
          </div>
          <div>
            <h3>{again ? t(lang, "badgeAgain") : t(lang, "badgeEarned")}</h3>
            <div
              className="shell-slots"
              role="img"
              aria-label={
                {
                  en: `${shells} of 3 shells`,
                  de: `${shells} von 3 Muscheln`,
                  pl: `${shells} z 3 muszli`,
                }[lang]
              }
            >
              {Array.from({ length: 3 }, (_, i) => (
                <span key={i} className={`shell-slot${i < shells ? " shell-slot-filled" : ""}`}>
                  <KitIcon name="shell" size={28} />
                </span>
              ))}
            </div>
          </div>
        </div>
        {next && unlocked && (
          <div className="celebration-unlocked">
            <span className="celebration-stone" aria-hidden="true">
              {unlocked.number}
            </span>
            <div>
              <h3>
                {
                  (again
                    ? { en: "Next lesson", de: "Nächste Lektion", pl: "Następna lekcja" }
                    : {
                        en: "New lesson unlocked",
                        de: "Neue Lektion freigeschaltet",
                        pl: "Nowa lekcja odblokowana",
                      }
                  )[lang]
                }
              </h3>
              <p>{getLessonTitle(next, lang)}</p>
            </div>
          </div>
        )}
      </div>
      <div className="row nav">
        <button type="button" className="btn btn-quiet" onClick={onPlayAgain}>
          {t(lang, "playAgain")}
        </button>
        <button type="button" className="btn" onClick={onExit}>
          {t(lang, "toTrail")}
        </button>
      </div>
    </section>
  );
}
