import type { Lang } from "../progress";

/** What the toy sells: Mira's engine skill, gold nuggets, or shares of Bea's bakery. */
export type Thing = "skill" | "gold" | "share";

export const THINGS: Thing[] = ["skill", "gold", "share"];

export const MIN_SUPPLY = 1;
export const MAX_SUPPLY = 8;
export const MIN_DEMAND = 0;
export const MAX_DEMAND = 4;

/** The pay the question asks for, in coins a week. */
export const TARGET_PAY = 8;

/**
 * The price in coins. Nobody wants it: zero. Otherwise it follows how many people
 * want one for each one there is. A simple rule on purpose, not a real market model.
 */
export function priceFor(supply: number, demand: number): number {
  if (demand <= 0) return 0;
  return Math.max(1, Math.round((4 * demand) / supply));
}

/** The widget question passes when the pay is at least eight coins a week. */
export function isHighPay(supply: number, demand: number): boolean {
  return priceFor(supply, demand) >= TARGET_PAY;
}

export type Mood = "nobody" | "scarce" | "plenty";

/** Which sentence the toy shows under the controls. */
export function marketMood(supply: number, demand: number): Mood {
  if (demand <= 0) return "nobody";
  return demand > supply ? "scarce" : "plenty";
}

/** Which prompt the child sees, from what they have tried so far. */
export function promptStage(movedSupply: boolean, movedDemand: boolean): 0 | 1 | 2 {
  return movedSupply && movedDemand ? 2 : movedSupply || movedDemand ? 1 : 0;
}

/** "coin" in the right form for a number, in all three languages. */
export function coinWord(lang: Lang, n: number): string {
  if (lang === "de") return n === 1 ? "Münze" : "Münzen";
  if (lang === "pl") {
    if (n === 1) return "moneta";
    const last = n % 10;
    const lastTwo = n % 100;
    return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? "monety" : "monet";
  }
  return n === 1 ? "coin" : "coins";
}
