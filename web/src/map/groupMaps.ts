import type { LessonGroup } from "../lessons";
import { CURRICULUM_GROUPS, LESSONS } from "../lessons";
import moneyBackground from "../kit/maps/map-money.svg";
import moneyBackgroundPortrait from "../kit/maps/map-money-portrait.svg";
import businessBackground from "../kit/maps/map-business.svg";
import businessBackgroundPortrait from "../kit/maps/map-business-portrait.svg";
import marketsBackground from "../kit/maps/map-markets.svg";
import marketsBackgroundPortrait from "../kit/maps/map-markets-portrait.svg";
import governmentBackground from "../kit/maps/map-government.svg";
import governmentBackgroundPortrait from "../kit/maps/map-government-portrait.svg";
import historyBackground from "../kit/maps/map-history.svg";
import historyBackgroundPortrait from "../kit/maps/map-history-portrait.svg";
import technologyBackground from "../kit/maps/map-technology.svg";
import technologyBackgroundPortrait from "../kit/maps/map-technology-portrait.svg";
import kitContent from "../kit/lessons.json";

export type MapPoint = { x: number; y: number };
export type KitMapLesson = {
  id: string;
  slug: string;
  place: string;
  summary: string;
  map: MapPoint;
  mapPortrait: MapPoint;
};
export type MapLabel = { name: string; x: number; y: number };
export type MapLayout = {
  size: { width: number; height: number };
  labels: MapLabel[];
  overlayZones: Record<string, unknown>;
  /** Phone map: on open, scroll so the current stone sits this far from the top of the screen. */
  scrollCurrentStoneToScreenY?: number;
};
export type GroupMap = {
  id: string;
  number: number;
  title: LessonGroup["title"];
  lessonIds: string[];
  background: string;
  backgroundPortrait: string;
  map: MapLayout;
  mapPortrait: MapLayout;
  lessons: KitMapLesson[];
};

type KitLesson = Omit<KitMapLesson, "id">;
type KitGroup = {
  number: number;
  id: string;
  lessons: KitLesson[];
  map: MapLayout;
  mapPortrait: MapLayout;
};

const backgrounds: Record<string, [string, string]> = {
  money: [moneyBackground, moneyBackgroundPortrait],
  business: [businessBackground, businessBackgroundPortrait],
  markets: [marketsBackground, marketsBackgroundPortrait],
  government: [governmentBackground, governmentBackgroundPortrait],
  history: [historyBackground, historyBackgroundPortrait],
  technology: [technologyBackground, technologyBackgroundPortrait],
};

const kitGroups = kitContent.groups as unknown as KitGroup[];

export const groupMaps: GroupMap[] = CURRICULUM_GROUPS.map((appGroup, index) => {
  const kitGroup = kitGroups[index];
  if (!kitGroup || kitGroup.number !== index + 1) throw new Error(`Missing map group ${index + 1}`);
  const [background, backgroundPortrait] = backgrounds[kitGroup.id] ?? [];
  if (!background || !backgroundPortrait) throw new Error(`Missing map artwork for ${kitGroup.id}`);
  const lessons = appGroup.lessonIds.map((id) => {
    const lesson = kitGroup.lessons.find((entry) => entry.slug === id);
    if (!lesson) throw new Error(`Missing map stone for lesson ${id}`);
    return { ...lesson, id };
  });
  return {
    id: kitGroup.id,
    number: kitGroup.number,
    title: appGroup.title,
    lessonIds: appGroup.lessonIds,
    background,
    backgroundPortrait,
    map: kitGroup.map,
    mapPortrait: kitGroup.mapPortrait,
    lessons,
  };
});

export function groupMapForLesson(id: string): GroupMap {
  const index = CURRICULUM_GROUPS.findIndex((group) => group.lessonIds.includes(id));
  if (index < 0) throw new Error(`Unknown lesson ${id}`);
  return groupMaps[index];
}

export function lessonMetaForMap(id: string) {
  const meta = LESSONS.find((lesson) => lesson.id === id);
  if (!meta) throw new Error(`Unknown lesson ${id}`);
  return meta;
}
