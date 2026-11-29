import { useEffect, useMemo, useState } from "react";
import { getGroupTitle, getLessonTitle, CURRICULUM_GROUPS, LESSONS } from "../lessons";
import { lessonState, nextLessonId, type Lang, type Progress } from "../progress";
import { CURRICULUM_ORDER } from "../lessons";
import { sfx } from "../sound";
import { KitIcon } from "./KitIcon";
import { Otto } from "./Otto";
import { groupMaps, type GroupMap, type KitMapLesson } from "../map/groupMaps";
import { stoneCopy } from "../map/stoneCopy";

interface Props {
  progress: Progress;
  paused: ReadonlySet<string>;
  onOpenLesson: (id: string) => void;
}

const labels: Record<
  Lang,
  { lesson: string; of: string; start: string; finished: string; locked: string }
> = {
  en: {
    lesson: "Lesson",
    of: "of",
    start: "Let's go!",
    finished: "Finished",
    locked: "Finish the earlier lessons first.",
  },
  de: {
    lesson: "Lektion",
    of: "von",
    start: "Los geht's!",
    finished: "Geschafft",
    locked: "Schließe zuerst die früheren Lektionen ab.",
  },
  pl: {
    lesson: "Lekcja",
    of: "z",
    start: "Zaczynamy!",
    finished: "Gotowe",
    locked: "Najpierw ukończ wcześniejsze lekcje.",
  },
};

function mapGroupForProgress(progress: Progress, paused: ReadonlySet<string>): GroupMap {
  const order = CURRICULUM_ORDER.filter(
    (id) => !paused.has(id) && !progress.disabledLessons?.includes(id),
  );
  const next = nextLessonId(progress, order);
  const nextIndex = next
    ? CURRICULUM_GROUPS.findIndex((group) => group.lessonIds.includes(next))
    : 0;
  const latestBadgeIndex = CURRICULUM_GROUPS.reduce(
    (latest, group, index) =>
      group.lessonIds.some((id) => progress.badges.includes(id)) ? index : latest,
    -1,
  );
  return groupMaps[Math.max(0, latestBadgeIndex >= nextIndex ? latestBadgeIndex : nextIndex)];
}

function mapTitle(group: GroupMap, lang: Lang): string {
  return getGroupTitle({ id: group.id, title: group.title, lessonIds: group.lessonIds }, lang);
}

function lessonFor(group: GroupMap, id: string): KitMapLesson | undefined {
  return group.lessons.find((lesson) => lesson.id === id);
}

export function MapStage({ progress, paused, onOpenLesson }: Props) {
  const { lang } = progress;
  const group = mapGroupForProgress(progress, paused);
  const order = CURRICULUM_ORDER.filter(
    (id) => !paused.has(id) && !progress.disabledLessons?.includes(id),
  );
  const next = nextLessonId(progress, order);
  const currentId = group.lessons.some((lesson) => lesson.id === next)
    ? next
    : (group.lessons.find((lesson) => progress.badges.includes(lesson.id))?.id ??
      group.lessons[0]?.id);
  const [selectedId, setSelectedId] = useState(currentId);
  useEffect(() => setSelectedId(currentId), [currentId]);

  const selected = lessonFor(group, selectedId ?? "") ?? group.lessons[0];
  if (!selected) return null;
  const displayLessons = group.lessons.filter(
    (lesson) => !paused.has(lesson.id) && !progress.disabledLessons?.includes(lesson.id),
  );
  const selectedMeta = LESSONS.find((lesson) => lesson.id === selected.id);
  const selectedCopy = selected ? stoneCopy[selected.id] : undefined;
  const currentState = selected ? lessonState(progress, order, selected.id) : "locked";
  const translatedLabels = useMemo(() => {
    const names = new Map(
      group.lessons.map((lesson) => [
        lesson.place,
        stoneCopy[lesson.id]?.place[lang] ?? lesson.place,
      ]),
    );
    return group.map.labels.map((label) => ({
      ...label,
      name: names.get(label.name) ?? label.name,
    }));
  }, [group, lang]);

  if (!selectedCopy) return null;

  return (
    <section className="map-screen" aria-label={mapTitle(group, lang)}>
      <div className="map-group-switcher">
        <strong>{mapTitle(group, lang)}</strong>
        <span>
          {group.number} / {groupMaps.length}
        </span>
      </div>
      <div className="map-stage-scroll river-map-wrap">
        <div
          className="map-stage trail"
          style={{ aspectRatio: `${group.map.size.width} / ${group.map.size.height}` }}
        >
          <img className="map-background river-svg-bg" src={group.background} alt="" />
          {translatedLabels.map((label) => (
            <span
              className="map-place-label"
              key={`${label.name}-${label.x}-${label.y}`}
              style={{ left: label.x, top: label.y }}
            >
              <KitIcon name="pin" size={18} /> {label.name}
            </span>
          ))}
          {displayLessons.map((lesson, index) => {
            const state = lessonState(progress, order, lesson.id);
            const isSelected = lesson.id === selected.id;
            const meta = LESSONS.find((candidate) => candidate.id === lesson.id);
            if (!meta) return null;
            return (
              <span
                className={`stop stop-${state}`}
                key={lesson.id}
                style={{ left: lesson.map.x, top: lesson.map.y }}
              >
                <button
                  className={`place map-stone map-stone-${state} ${isSelected ? "map-stone-selected" : ""}`}
                  type="button"
                  style={{ left: 0, top: 0 }}
                  aria-label={`${labels[lang].lesson} ${index + 1}: ${getLessonTitle(meta, lang)}, ${state}`}
                  onClick={() => {
                    sfx.tap();
                    if (state === "done") onOpenLesson(lesson.id);
                    else setSelectedId(lesson.id);
                  }}
                >
                  {state === "done" ? (
                    <KitIcon name="check" size={26} />
                  ) : state === "locked" ? (
                    <KitIcon name="lock" size={24} />
                  ) : (
                    index + 1
                  )}
                  <span className="sr-only">
                    {index + 1}. {getLessonTitle(meta, lang)}
                  </span>
                </button>
              </span>
            );
          })}
          <div className="map-otto">
            <Otto size={118} pose={currentId === null ? "wave" : "point"} />
            <div className="map-teaser">
              {stoneCopy[currentId ?? selected.id]?.teaser[lang] ?? selectedCopy.teaser[lang]}
            </div>
          </div>
        </div>
      </div>
      <aside className="map-stone-card" aria-live="polite">
        <div className="map-card-place">
          <KitIcon name="pin" size={18} /> {selectedCopy.place[lang]}
        </div>
        <div className="map-card-count">
          {labels[lang].lesson}{" "}
          {displayLessons.findIndex((lesson) => lesson.id === selected.id) + 1} {labels[lang].of}{" "}
          {displayLessons.length}
        </div>
        <h2>{selectedMeta ? getLessonTitle(selectedMeta, lang) : selected.id}</h2>
        <p>{selectedCopy.summary[lang]}</p>
        {currentState === "next" ? (
          <button className="btn continue" type="button" onClick={() => onOpenLesson(selected.id)}>
            {labels[lang].start}
          </button>
        ) : currentState === "done" ? (
          <button className="btn continue" type="button" onClick={() => onOpenLesson(selected.id)}>
            {labels[lang].finished}
          </button>
        ) : (
          <p className="map-locked-copy">{labels[lang].locked}</p>
        )}
      </aside>
    </section>
  );
}
