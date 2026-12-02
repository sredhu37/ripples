/** The row has 3 bank dominoes, then 5 shop dominoes. */
export const BANK_DOMINOES = 3;
export const SHOP_DOMINOES = 5;
export const DOMINO_COUNT = BANK_DOMINOES + SHOP_DOMINOES;
export const MAX_BUFFER = 4;

/** How many dominoes fall when the first one is pushed. Each buffer step saves 2 dominoes. */
export function fallenCount(buffer: number): number {
  const b = Math.min(MAX_BUFFER, Math.max(0, Math.round(buffer)));
  return Math.max(1, DOMINO_COUNT - 2 * b);
}

/** True when the fall stops before it reaches the shops. */
export function shopsAreSafe(buffer: number): boolean {
  return fallenCount(buffer) <= BANK_DOMINOES;
}

/** Moss only pays when the buffer is too small to stop the fall. */
export function bailoutUsed(buffer: number, bailout: boolean): boolean {
  return bailout && !shopsAreSafe(buffer);
}

/** Dominoes that fall after a push. A bailout props up the bank, so none fall. */
export function fallenWith(buffer: number, bailout: boolean): number {
  return bailoutUsed(buffer, bailout) ? 0 : fallenCount(buffer);
}

/** Shop dominoes still standing after a push. */
export function shopsStanding(buffer: number, bailout: boolean): number {
  return SHOP_DOMINOES - Math.max(0, fallenWith(buffer, bailout) - BANK_DOMINOES);
}

export type Outcome = "buffer" | "bailout" | "fall";

/** What happened: the bank's own buffer held, the town paid, or the shops fell. */
export function outcome(buffer: number, bailout: boolean): Outcome {
  if (shopsAreSafe(buffer)) return "buffer";
  return bailout ? "bailout" : "fall";
}
