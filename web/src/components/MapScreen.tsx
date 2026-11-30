import { NO_LESSONS } from "../features";
import { LESSONS, CURRICULUM_ORDER, type LessonMeta } from "../lessons";
import { t } from "../i18n";
import { nextLessonId, type Lang, type Progress } from "../progress";
import { withoutName } from "../voice/key";
import { MapHeader } from "./MapHeader";
import { MapStage, mapDisplayLessons, mapGroupForProgress } from "./MapStage";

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
  // A Paused lesson is left out like a Disabled one; its badge stays in `progress`.
  const order = CURRICULUM_ORDER.filter((id) => !paused.has(id));
  const visibleLessons = order
    .filter((id) => !progress.disabledLessons?.includes(id))
    .map((id) => LESSONS.find((l) => l.id === id))
    .filter((l): l is LessonMeta => l !== undefined);
  const earnedLessons = visibleLessons.filter((l) => progress.badges.includes(l.id));
  const total = visibleLessons.length;
  // "n of N stones" counts the map on screen, like the stone card's "Lesson n of N".
  const mapLessons = mapDisplayLessons(mapGroupForProgress(progress, paused), progress, paused);
  const stonesDone = mapLessons.filter((l) => progress.badges.includes(l.id)).length;
  const stonesTotal = mapLessons.length;
  // Shells arrive with #433; until then the pill shows 0.
  const shells = 0;
  const next = nextLessonId(progress, order);
  const greetingKey = next === null ? "allDone" : returning ? "welcomeBack" : "welcome";
  const greeting = t(lang, greetingKey, { name });
  // The voice file cannot know the kid's name, so it says the greeting without it.
  const greetingVoice = withoutName(t(lang, greetingKey, { name: "{name}" }));

  return (
    <main className="screen">
      <MapHeader
        lang={lang}
        name={name}
        avatar={avatar}
        muted={muted}
        done={stonesDone}
        total={stonesTotal}
        shells={shells}
        earned={earnedLessons}
        badgeTotal={total}
        onLang={onLang}
        onToggleMute={onToggleMute}
        onParents={onParents}
        onTimeline={onTimeline}
        onSwitchProfile={onSwitchProfile}
      />

      <MapStage
        progress={progress}
        paused={paused}
        greeting={greeting}
        greetingVoice={greetingVoice}
        onOpenLesson={onOpenLesson}
      />
    </main>
  );
}
