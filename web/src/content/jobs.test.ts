import { describe, expect, it } from "vitest";
import {
  isAllNewJobsOpen,
  jobStates,
  MAX_LEARNED,
  openJobCount,
  personMood,
  promptStage,
} from "./jobs.logic";

describe("jobs toy logic", () => {
  it("keeps the lamplighter job open while the lamps are gas", () => {
    const s = jobStates(false, 3);
    expect(s.lamplighter).toBe("open");
    expect(s.electrician).toBe("notyet");
    expect(s.turbine).toBe("notyet");
    expect(s.app).toBe("notyet");
  });

  it("ends the lamplighter job and locks the new jobs when electric lamps arrive", () => {
    const s = jobStates(true, 0);
    expect(s.lamplighter).toBe("gone");
    expect(s.electrician).toBe("locked");
    expect(s.turbine).toBe("locked");
    expect(s.app).toBe("locked");
    expect(openJobCount(true, 0)).toBe(0);
  });

  it("opens one new job per learned skill", () => {
    expect(openJobCount(true, 1)).toBe(1);
    expect(openJobCount(true, 2)).toBe(2);
    expect(openJobCount(true, 3)).toBe(3);
    expect(jobStates(true, 2).electrician).toBe("open");
    expect(jobStates(true, 2).turbine).toBe("open");
    expect(jobStates(true, 2).app).toBe("locked");
  });

  it("is sad only when no job is open", () => {
    expect(personMood(false, 0)).toBe("happy");
    expect(personMood(true, 0)).toBe("sad");
    expect(personMood(true, 1)).toBe("happy");
  });

  it("is done only with electric lamps and every skill", () => {
    expect(isAllNewJobsOpen(true, MAX_LEARNED)).toBe(true);
    expect(isAllNewJobsOpen(true, MAX_LEARNED - 1)).toBe(false);
    expect(isAllNewJobsOpen(false, MAX_LEARNED)).toBe(false);
  });

  it("walks the prompt from switching on to learning more", () => {
    expect(promptStage(false, 0)).toBe(0);
    expect(promptStage(false, 2)).toBe(0);
    expect(promptStage(true, 0)).toBe(1);
    expect(promptStage(true, 2)).toBe(2);
  });
});
