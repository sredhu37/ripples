/** Shops in the toy, in the order they start to take the note. */
export const SHOPS = ["Bea", "Sam", "Pim"] as const;
export type ShopName = (typeof SHOPS)[number];

export const MIN_SHOPS = 0;
export const MAX_SHOPS = SHOPS.length;

/** The toy starts with the gold swap on and one shop taking the note. */
export const START_SHOPS = 1;

/** Finn buys one thing in every shop that takes his note. The gold swap does not matter. */
export function itemsBought(shops: number): number {
  return Math.max(MIN_SHOPS, Math.min(MAX_SHOPS, shops));
}

/** True when this shop takes the note. Shops take it in the order of SHOPS. */
export function shopTakesNote(index: number, shops: number): boolean {
  return index < itemsBought(shops);
}

/** The question: the vault no longer swaps notes for gold, and every shop still takes the note. */
export function isTrustTown(swapOn: boolean, shops: number): boolean {
  return !swapOn && shops === MAX_SHOPS;
}

/** Which prompt the child sees, from what they have tried so far. */
export function promptStage(movedShops: boolean, toggledSwap: boolean): 0 | 1 | 2 {
  return movedShops && toggledSwap ? 2 : movedShops || toggledSwap ? 1 : 0;
}
