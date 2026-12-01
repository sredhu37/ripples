/** Story money: what Pip has saved, and what one day of bike work costs Maya. */
export const PIP_COINS = 60;
export const DAY_COST = 500;
export const MAX_STATIONS = 3;
export const MAX_BIKES = 10;

export type Method = "hand" | "line";

/** Bikes made in one day. By hand it is one. The line adds three bikes for each working station. */
export function bikesPerDay(method: Method, stations: number): number {
  if (method === "hand") return 1;
  const working = Math.min(MAX_STATIONS, Math.max(0, stations));
  return Math.min(MAX_BIKES, 1 + working * 3);
}

/** One day of work costs the same coins. More bikes share that cost, so each bike costs less. */
export function priceOfBike(bikes: number): number {
  return Math.round(DAY_COST / Math.max(1, bikes));
}

export function pipCanBuy(price: number): boolean {
  return price <= PIP_COINS;
}

/** The toy is done when the line runs with every station working. */
export function lineIsFull(method: Method, stations: number): boolean {
  return method === "line" && stations >= MAX_STATIONS;
}

/** Which prompt the child sees: 0 start, 1 line is on, 2 every station works. */
export function promptStage(method: Method, stations: number): 0 | 1 | 2 {
  if (lineIsFull(method, stations)) return 2;
  return method === "line" ? 1 : 0;
}
