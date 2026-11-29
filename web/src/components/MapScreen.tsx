import { villagerOf } from "../avatar";
import { NO_LESSONS } from "../features";
import { LESSONS, getLessonTitle, CURRICULUM_ORDER, type LessonMeta } from "../lessons";
import { t } from "../i18n";
import { nextLessonId, type Lang, type Progress } from "../progress";
import { withoutName } from "../voice/key";
import { LessonIcon, UiIcon } from "./appIcons";
import { CAST } from "./cast";
import { Person } from "./icons";
import { LangSwitch } from "./LangSwitch";
import { Otto } from "./Otto";
import { MapStage } from "./MapStage";
import { SpeechBubble } from "./SpeechBubble";

interface Props {
  progress: Progress;
  returning: boolean;
  /** Paused lessons (see `features.ts`). Default: none. */
  paused?: ReadonlySet<string>;
  onLang: (l: Lang) => void;
  onToggleMute: () => void;
  onOpenLesson: (id: string) => void;
  onParents: () => void;
  onTimeline: () => void;
  onSwitchProfile: () => void;
  /** Stored avatar of the active kid. One the app cannot draw shows the first villager. */
  avatar: string;
}

export function MapScreen({
  progress,
  returning,
  paused = NO_LESSONS,
  onLang,
  onToggleMute,
  onOpenLesson,
  onParents,
  onTimeline,
  onSwitchProfile,
  avatar,
}: Props) {
  const { lang, name, muted } = progress;
  const who = villagerOf(avatar);
  // A Paused lesson is left out like a Disabled one; its badge stays in `progress`.
  const order = CURRICULUM_ORDER.filter((id) => !paused.has(id));
  const visibleLessons = order
    .filter((id) => !progress.disabledLessons?.includes(id))
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is LessonMeta => l !== undefined);
  const earnedLessons = visibleLessons.filter((l) => progress.badges.includes(l.id));
  const total = visibleLessons.length;
  const next = nextLessonId(progress, order);
  const greetingKey = next === null ? "allDone" : returning ? "welcomeBack" : "welcome";
  const greeting = t(lang, greetingKey, { name });
  // The voice file cannot know the kid's name, so it says the greeting without it.
  const greetingVoice = withoutName(t(lang, greetingKey, { name: "{name}" }));

  return (
    <main className="screen">
      <header className="topbar trail-bar">
        <button
          type="button"
          className="profile-btn"
          aria-label={`${t(lang, "switchProfile")}: ${name}`}
          title={t(lang, "switchProfile")}
          onClick={onSwitchProfile}
        >
          <svg className="profile-face" data-avatar={who} viewBox="0 0 100 100" aria-hidden="true">
            <Person {...CAST[who]} />
          </svg>
          <span className="profile-name">{name}</span>
        </button>
        <h1 className="logo">{t(lang, "appName")}</h1>
        <div className="topbar-actions">
          <button
            type="button"
            className="labeled-btn"
            aria-label={t(lang, muted ? "unmute" : "mute")}
            aria-pressed={muted}
            onClick={onToggleMute}
          >
            <UiIcon name={muted ? "speakerOff" : "speakerOn"} />
            <span aria-hidden="true">{t(lang, "soundLabel")}</span>
          </button>
          <button
            type="button"
            className="labeled-btn"
            aria-label={t(lang, "worldTimeline")}
            onClick={onTimeline}
          >
            <UiIcon name="globe" />
            <span aria-hidden="true">{t(lang, "timelineLabel")}</span>
          </button>
          <button
            type="button"
            className="labeled-btn"
            aria-label={t(lang, "parents")}
            onClick={onParents}
          >
            <UiIcon name="gear" />
            <span aria-hidden="true">{t(lang, "parentsLabel")}</span>
          </button>
        </div>
        <LangSwitch lang={lang} onLang={onLang} />
      </header>

      <MapStage progress={progress} paused={paused} onOpenLesson={onOpenLesson} />
      <section className="hello">
        <Otto size={120} />
        <SpeechBubble text={greeting} voiceText={greetingVoice} lang={lang} />
      </section>

      <section aria-label={t(lang, "badges")} className="shelf">
        <h2>
          {t(lang, "badges")}:{" "}
          <span className="shelf-count">
            {t(lang, "badgeCount", { earned: String(earnedLessons.length), total: String(total) })}
          </span>
        </h2>
        <div className="shelf-row">
          {earnedLessons.length === 0 ? (
            <p className="shelf-empty">{t(lang, "badgesEmpty")}</p>
          ) : (
            <ul className="shelf-medals">
              {earnedLessons.map((l) => {
                const title = getLessonTitle(l, lang);
                return (
                  <li key={l.id} className="medal medal-on" title={title}>
                    <span aria-hidden="true">
                      <LessonIcon id={l.id} size={34} />
                    </span>
                    <span className="sr-only">
                      {title}: {t(lang, "lessonDone")}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
