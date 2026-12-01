/** The Lamp Street toy: which jobs are open when electric lamps arrive and Aish learns skills. */

export const MAX_LEARNED = 3;

export type JobId = "lamplighter" | "electrician" | "turbine" | "app";
export type JobState = "open" | "locked" | "gone" | "notyet";

export const JOB_IDS: JobId[] = ["lamplighter", "electrician", "turbine", "app"];

/** How many skills each new job needs. */
const NEEDS: Record<Exclude<JobId, "lamplighter">, number> = {
  electrician: 1,
  turbine: 2,
  app: 3,
};

/** `electric` is true once electric lamps replace the gas lamps. */
export function jobStates(electric: boolean, learned: number): Record<JobId, JobState> {
  const newJob = (id: Exclude<JobId, "lamplighter">): JobState =>
    !electric ? "notyet" : learned >= NEEDS[id] ? "open" : "locked";

  return {
    lamplighter: electric ? "gone" : "open",
    electrician: newJob("electrician"),
    turbine: newJob("turbine"),
    app: newJob("app"),
  };
}

export function openJobCount(electric: boolean, learned: number): number {
  const states = jobStates(electric, learned);
  return JOB_IDS.filter((id) => states[id] === "open").length;
}

/** Aish is worried only while she has no open job at all. */
export function personMood(electric: boolean, learned: number): "happy" | "sad" {
  return openJobCount(electric, learned) === 0 ? "sad" : "happy";
}

/** The goal: electric lamps are on and all three skills are learned. */
export function isAllNewJobsOpen(electric: boolean, learned: number): boolean {
  return electric && learned >= MAX_LEARNED;
}

/** Which "what to do" line to show: 0 switch on, 1 learn, 2 keep learning. */
export function promptStage(electric: boolean, learned: number): 0 | 1 | 2 {
  if (!electric) return 0;
  return learned === 0 ? 1 : 2;
}
