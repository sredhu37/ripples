export type TradeRules = "one-sided" | "equal";

export interface TradeScene {
  weaverRule: "high" | "none";
  millRule: "high" | "none";
  weaverState: "quiet" | "busy";
  millState: "busy";
}

/** A toy model, not a measure of historical tariffs or incomes. */
export function tradeScene(rules: TradeRules): TradeScene {
  if (rules === "equal") {
    return {
      weaverRule: "none",
      millRule: "none",
      weaverState: "busy",
      millState: "busy",
    };
  }

  return {
    weaverRule: "high",
    millRule: "none",
    weaverState: "quiet",
    millState: "busy",
  };
}
