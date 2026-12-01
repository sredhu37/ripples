/** Rules slider: 0 = no rules, 2 = a few clear rules, 4 = rules for everything. */
export const RULES_MIN = 0;
export const RULES_MAX = 4;
export const BALANCED = 2;

export interface Town {
  /** Carts bump into each other. */
  crash: boolean;
  /** Carts wait in a queue at signs. */
  jam: boolean;
  /** Number of rule signs on the road. */
  signs: number;
  /** The well is cracked and muddy. */
  muddy: boolean;
  /** The mason mends the well and the road. */
  mending: boolean;
}

export function town(level: number): Town {
  const l = Math.max(RULES_MIN, Math.min(RULES_MAX, Math.round(level)));
  return {
    crash: l <= 1,
    jam: l >= 3,
    signs: l === 0 ? 0 : l === 1 ? 1 : l === 2 ? 2 : l === 3 ? 4 : 6,
    muddy: l <= 1,
    mending: l === BALANCED,
  };
}

/** The town works when carts roll and the well is clean. */
export function isBalanced(level: number): boolean {
  const t = town(level);
  return !t.crash && !t.jam && !t.muddy;
}
