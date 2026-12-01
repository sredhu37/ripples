/** Prices in Ripple Town, in coins. Same as the money lesson. */
export const FISH_PRICE = 2;
export const BREAD_PRICE = 2;
export const MAX_ITEMS = 10;
/** The most the toy can add up: all fish and all bread sold. */
export const MAX_GDP = MAX_ITEMS * (FISH_PRICE + BREAD_PRICE);

export interface TownYear {
  fish: number;
  bread: number;
  /** true: Bea sells her bread. false: she gives it away. */
  breadSold: boolean;
}

/** Value of what Finn's fish and Bea's bread add to the town's GDP. Only sold goods count. */
export function townGdp({ fish, bread, breadSold }: TownYear): number {
  return fish * FISH_PRICE + (breadSold ? bread * BREAD_PRICE : 0);
}

/** What the child has done in the toy so far. The prompt line follows it. */
export interface ToyProgress {
  fishMoved: boolean;
  gaveAway: boolean;
  breadMovedWhileGiven: boolean;
}

export type ToyStep = "fish" | "give" | "bread" | "done";

/** The next thing to try: slide the fish, give the bread away, slide the bread, done. */
export function toyStep({ fishMoved, gaveAway, breadMovedWhileGiven }: ToyProgress): ToyStep {
  if (!fishMoved) return "fish";
  if (!gaveAway) return "give";
  if (!breadMovedWhileGiven) return "bread";
  return "done";
}

/** Polish plural of "moneta" for a count: 1 moneta, 2 to 4 monety, 5 to 21 monet, 22 monety. */
export function coinsWordPl(n: number): string {
  if (n === 1) return "moneta";
  const lastTwo = n % 100;
  const last = n % 10;
  if (last >= 2 && last <= 4 && !(lastTwo >= 12 && lastTwo <= 14)) return "monety";
  return "monet";
}
