import { CURRICULUM_GROUPS, CURRICULUM_ORDER } from "../lessons";
import { earnBadge, nextLessonId, type Progress } from "../progress";

/** Find the next visible lesson, including when replaying a completed lesson. */
export function unlockedAfterCompletion(
  id: string,
  progress: Progress,
  paused: ReadonlySet<string>,
): { id: string; number: number } | null {
  const visible = (lessonId: string) =>
    !paused.has(lessonId) && !progress.disabledLessons?.includes(lessonId);
  const order = CURRICULUM_ORDER.filter(visible);
  const index = order.indexOf(id);
  if (index < 0) return null;
  const next = progress.badges.includes(id)
    ? order[index + 1]
    : nextLessonId(progress, order) === id
      ? nextLessonId(earnBadge(progress, id), order)
      : null;
  if (!next) return null;
  const group = CURRICULUM_GROUPS.find((item) => item.lessonIds.includes(next));
  if (!group) return null;
  return { id: next, number: group.lessonIds.filter(visible).indexOf(next) + 1 };
}
