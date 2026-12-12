import { describe, expect, test } from "bun:test";
import { scrollProgress, revealPhase } from "./scroll-progress";

describe("scroll scenes", () => {
  test("tracks forward and backward without accumulated lag", () => {
    expect(scrollProgress(0, 2400, 800)).toBe(0);
    expect(scrollProgress(-800, 2400, 800)).toBe(0.5);
    expect(scrollProgress(-1600, 2400, 800)).toBe(1);
    expect(scrollProgress(-400, 2400, 800)).toBe(0.25);
  });
  test("completes each stroke before its next phase", () => {
    expect(revealPhase(0.3, 0.1, 0.3)).toBe(1);
    expect(revealPhase(0.3, 0.3, 0.5)).toBe(0);
    expect(revealPhase(0.4, 0.3, 0.5)).toBeCloseTo(0.5);
  });
});
