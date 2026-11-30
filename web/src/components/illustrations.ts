import type { CastName } from "./cast";
import type { Mood } from "./icons";

const assets = import.meta.glob<string>("../kit/people/*/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

/** The moods of the app, plus the smiling face of the picture preview. */
export type Expression = Mood | "excited";

const EXPRESSION = {
  happy: "happy",
  sad: "worried",
  think: "curious",
  excited: "excited",
} as const;

export function illustrationUrl(
  who: CastName,
  mood: Expression = "happy",
  portrait = false,
): string {
  const id = who.toLowerCase();
  const path = `../kit/people/${id}/${id}-${portrait ? "portrait-" : ""}${EXPRESSION[mood]}.svg`;
  const url = assets[path];
  if (!url) throw new Error(`Missing illustration: ${path}`);
  return url;
}
