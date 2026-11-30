import type { CastName } from "./cast";
import type { Mood } from "./icons";

const assets = import.meta.glob<string>("../kit/people/*/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export function illustrationUrl(who: CastName, mood: Mood = "happy", portrait = false): string {
  const id = who.toLowerCase();
  const expression = { happy: "happy", sad: "worried", think: "curious" }[mood];
  const path = `../kit/people/${id}/${id}-${portrait ? "portrait-" : ""}${expression}.svg`;
  const url = assets[path];
  if (!url) throw new Error(`Missing illustration: ${path}`);
  return url;
}
