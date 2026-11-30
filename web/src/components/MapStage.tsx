import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  getGroupTitle,
  getLessonTitle,
  CURRICULUM_GROUPS,
  CURRICULUM_ORDER,
  LESSONS,
} from "../lessons";
import { lessonState, nextLessonId, type Lang, type Progress } from "../progress";
import { sfx } from "../sound";
import { tPlural } from "../i18n";
import { KitIcon } from "./KitIcon";
import { Otto } from "./Otto";
import { SpeechBubble } from "./SpeechBubble";
import { groupMaps, type GroupMap, type KitMapLesson } from "../map/groupMaps";
import { stoneCopy } from "../map/stoneCopy";
import { modeForWidth, stageScale, stoneSize, type MapMode } from "../map/stageScale";

interface Props {
  progress: Progress;
  paused: ReadonlySet<string>;
  /** What Otto says on the map, with the kid's name. */
  greeting: string;
  /** The same line without the name: the one the voice file says. */
  greetingVoice: string;
  onOpenLesson: (id: string) => void;
}

const labels: Record<
  Lang,
  {
    lesson: string;
    of: string;
    start: string;
    again: string;
    finishFirst: (k: number) => string;
    finishEarlier: string;
  }
> = {
  en: {
    lesson: "Lesson",
    of: "of",
    start: "Start",
    again: "Play again",
    finishFirst: (k) => `Finish lesson ${k} first`,
    finishEarlier: "Finish the earlier lessons first.",
  },
  de: {
    lesson: "Lektion",
    of: "von",
    start: "Starten",
    again: "Nochmal spielen",
    finishFirst: (k) => `Schließe zuerst Lektion ${k} ab`,
    finishEarlier: "Schließe zuerst die früheren Lektionen ab.",
  },
  pl: {
    lesson: "Lekcja",
    of: "z",
    start: "Zacznij",
    again: "Zagraj jeszcze raz",
    finishFirst: (k) => `Najpierw ukończ lekcję ${k}`,
    finishEarlier: "Najpierw ukończ wcześniejsze lekcje.",
  },
};

/** Kit value: on a phone the current stone opens this far from the top of the screen. */
const DEFAULT_SCROLL_Y = 300;

export function mapGroupForProgress(progress: Progress, paused: ReadonlySet<string>): GroupMap {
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

/** The stones of the map on screen: its lessons without the Paused and the Disabled ones. */
export function mapDisplayLessons(
  group: GroupMap,
  progress: Progress,
  paused: ReadonlySet<string>,
): KitMapLesson[] {
  return group.lessons.filter(
    (lesson) => !paused.has(lesson.id) && !progress.disabledLessons?.includes(lesson.id),
  );
}

function lessonTitle(id: string, lang: Lang): string {
  const meta = LESSONS.find((lesson) => lesson.id === id);
  return meta ? getLessonTitle(meta, lang) : id;
}

function mapTitle(group: GroupMap, lang: Lang): string {
  return getGroupTitle({ id: group.id, title: group.title, lessonIds: group.lessonIds }, lang);
}

interface Slot {
  viewport: number;
  frameWidth: number;
  availableHeight: number;
}

/** Measures the box the map may use, and the viewport, and follows both. */
function useMapSlot() {
  const slotRef = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<Slot>({
    viewport: typeof window === "undefined" ? 1280 : window.innerWidth,
    frameWidth: 0,
    availableHeight: 0,
  });
  useLayoutEffect(() => {
    const el = slotRef.current;
    if (!el) return;
    const measure = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const next: Slot = {
        viewport: window.innerWidth,
        frameWidth: el.clientWidth,
        availableHeight: window.innerHeight - top - 16,
      };
      setSlot((prev) =>
        prev.viewport === next.viewport &&
        prev.frameWidth === next.frameWidth &&
        prev.availableHeight === next.availableHeight
          ? prev
          : next,
      );
    };
    measure();
    // jsdom has no ResizeObserver: the map then stays at scale 1.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  return { slotRef, slot };
}

interface CardProps {
  lang: Lang;
  n: number;
  total: number;
  title: string;
  state: "done" | "next" | "locked";
  shells: number;
  /** Number of the open (red) stone on this map, when there is one. */
  openNumber: number | null;
  onOpen: () => void;
}

/** The card for the selected stone: where it is in the group, its title, then what to do. */
function StoneCard({ lang, n, total, title, state, shells, openNumber, onOpen }: CardProps) {
  const text = labels[lang];
  return (
    <aside className="map-stone-card" aria-live="polite">
      <div className="map-card-count">
        {text.lesson} {n} {text.of} {total}
      </div>
      <h2>{title}</h2>
      {state === "done" && (
        <div
          className="shell-slots"
          role="img"
          aria-label={`${shells} / 3 ${tPlural(lang, "shellWord", 3)}`}
        >
          {Array.from({ length: 3 }, (_, i) => (
            <span key={i} className={`shell-slot${i < shells ? " shell-slot-filled" : ""}`}>
              <KitIcon name="shell" size={24} />
            </span>
          ))}
        </div>
      )}
      {state === "locked" ? (
        <p className="map-locked-copy">
          <KitIcon name="lock" size={22} />
          <span>{openNumber === null ? text.finishEarlier : text.finishFirst(openNumber)}</span>
        </p>
      ) : (
        <button className="btn continue" type="button" onClick={onOpen}>
          {state === "next" ? text.start : text.again}
          <KitIcon name="arrow-right" size={22} />
        </button>
      )}
    </aside>
  );
}

export function MapStage({ progress, paused, greeting, greetingVoice, onOpenLesson }: Props) {
  const { lang } = progress;
  const { slotRef, slot } = useMapSlot();
  const frameRef = useRef<HTMLDivElement>(null);
  const group = mapGroupForProgress(progress, paused);
  const order = CURRICULUM_ORDER.filter(
    (id) => !paused.has(id) && !progress.disabledLessons?.includes(id),
  );
  const next = nextLessonId(progress, order);
  const displayLessons = mapDisplayLessons(group, progress, paused);
  const currentId = displayLessons.some((lesson) => lesson.id === next)
    ? next
    : (displayLessons.find((lesson) => progress.badges.includes(lesson.id))?.id ??
      displayLessons[0]?.id);
  const [selectedId, setSelectedId] = useState(currentId);
  useEffect(() => setSelectedId(currentId), [currentId]);

  const mode: MapMode = modeForWidth(slot.viewport);
  const layout = mode === "phone" ? group.mapPortrait : group.map;
  const background = mode === "phone" ? group.backgroundPortrait : group.background;
  const stage = layout.size;
  const measured = slot.frameWidth > 0;
  const scale = stageScale({
    mode,
    frameWidth: slot.frameWidth,
    availableHeight: slot.availableHeight,
    stage,
  });
  const pointOf = (lesson: KitMapLesson) => (mode === "phone" ? lesson.mapPortrait : lesson.map);

  // Phone: open the map with the current stone near the top of the screen, above the sheet.
  const scrollTarget = useRef({ scale, y: 0, offset: DEFAULT_SCROLL_Y });
  const current = displayLessons.find((lesson) => lesson.id === currentId);
  scrollTarget.current = {
    scale,
    y: current ? pointOf(current).y : 0,
    offset: group.mapPortrait.scrollCurrentStoneToScreenY ?? DEFAULT_SCROLL_Y,
  };
  useEffect(() => {
    const frame = frameRef.current;
    if (mode !== "phone" || !measured || !frame || !currentId) return;
    const { scale: s, y, offset } = scrollTarget.current;
    const top = frame.getBoundingClientRect().top + window.scrollY + y * s - offset * s;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }, [mode, measured, group.id, currentId]);

  const selected =
    displayLessons.find((lesson) => lesson.id === selectedId) ??
    displayLessons.find((lesson) => lesson.id === currentId);
  if (!selected) return null;

  const places = new Map(
    group.lessons.map((lesson) => [
      lesson.place,
      stoneCopy[lesson.id]?.place[lang] ?? lesson.place,
    ]),
  );
  const state = lessonState(progress, order, selected.id);
  const selectedIndex = displayLessons.findIndex((lesson) => lesson.id === selected.id);
  const openIndex = displayLessons.findIndex((lesson) => lesson.id === next);
  const card = (
    <StoneCard
      lang={lang}
      n={selectedIndex + 1}
      total={displayLessons.length}
      title={lessonTitle(selected.id, lang)}
      state={state}
      shells={progress.shells[selected.id] ?? 0}
      openNumber={openIndex >= 0 ? openIndex + 1 : null}
      onOpen={() => onOpenLesson(selected.id)}
    />
  );
  const otto = (
    <div className="map-otto">
      <SpeechBubble text={greeting} voiceText={greetingVoice} lang={lang} />
      <Otto size={mode === "phone" ? 96 : 112} pose={next === null ? "wave" : "point"} />
    </div>
  );
  const size = stoneSize(mode, scale);

  return (
    <section className="map-screen" aria-label={mapTitle(group, lang)}>
      <div className="map-group-switcher">
        <strong>{mapTitle(group, lang)}</strong>
        <span>
          {group.number} / {groupMaps.length}
        </span>
      </div>
      <div className="map-slot" ref={slotRef}>
        <div
          className={`map-frame map-frame-${mode}`}
          ref={frameRef}
          // Phone and tablet fill the slot (CSS), so a window resize never leaves it too wide for a frame.
          style={mode === "landscape" ? { width: stage.width * scale } : undefined}
        >
          <div className="map-stage-box" style={{ height: stage.height * scale }}>
            <div
              className="map-stage"
              style={{
                width: stage.width,
                height: stage.height,
                transform: `scale(${scale})`,
                // The smallest size a tappable thing may have, in stage pixels.
                ["--map-tap" as string]: `${44 / scale}px`,
              }}
            >
              <img
                className="map-background"
                src={background}
                width={stage.width}
                height={stage.height}
                alt=""
              />
              {layout.labels.map((label) => (
                <span
                  className="map-place-label"
                  key={`${label.name}-${label.x}-${label.y}`}
                  style={{ left: label.x + 14, top: label.y + 6, fontSize: scale < 1 ? 21 : 18 }}
                >
                  {places.get(label.name) ?? label.name}
                </span>
              ))}
              {displayLessons.map((lesson, index) => {
                const lessonStateNow = lessonState(progress, order, lesson.id);
                const point = pointOf(lesson);
                const title = lessonTitle(lesson.id, lang);
                return (
                  <button
                    key={lesson.id}
                    className={`map-stone map-stone-${lessonStateNow}${
                      lesson.id === selected.id ? " map-stone-selected" : ""
                    }`}
                    type="button"
                    style={{
                      left: point.x,
                      top: point.y,
                      width: size,
                      height: size,
                      fontSize: size * 0.375,
                    }}
                    aria-label={`${labels[lang].lesson} ${index + 1}: ${title}, ${lessonStateNow}`}
                    onClick={() => {
                      sfx.tap();
                      setSelectedId(lesson.id);
                    }}
                  >
                    {lessonStateNow === "done" ? (
                      <KitIcon name="check" size={Math.round(size * 0.4)} />
                    ) : lessonStateNow === "locked" ? (
                      <KitIcon name="lock" size={Math.round(size * 0.375)} />
                    ) : (
                      index + 1
                    )}
                    <span className="sr-only">
                      {index + 1}. {title}
                    </span>
                  </button>
                );
              })}
              {mode === "landscape" && (
                <>
                  <div className="map-zone-otto">{otto}</div>
                  <div className="map-zone-card">{card}</div>
                </>
              )}
            </div>
          </div>
          {mode === "tablet" && (
            <div className="map-panel">
              {card}
              {otto}
            </div>
          )}
          {mode === "phone" && (
            <div className="map-sheet">
              {otto}
              {card}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
