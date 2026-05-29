import { describe, expect, it } from "vitest";
import { analyzeSet } from "../analyzeSet";

describe("analyzeSet", () => {
  it("analyzes note names as a Forte-style pitch-class set", () => {
    expect(analyzeSet(["c", "e-", "g"])).toEqual({
      input: ["c", "e-", "g"],
      pitchClasses: [0, 3, 7],
      normalOrder: [0, 3, 7],
      primeForm: [0, 3, 7],
      intervalVector: [0, 0, 1, 1, 1, 0],
      forteNumber: "3-11",
    });
  });

  it("collapses octave-specific pitch input into pitch classes", () => {
    expect(analyzeSet(["c4", "c5", "e4", "g4"])).toMatchObject({
      pitchClasses: [0, 4, 7],
      primeForm: [0, 3, 7],
      intervalVector: [0, 0, 1, 1, 1, 0],
      forteNumber: "3-11",
    });
  });

  it("accepts numerical pitch classes and wraps them mod 12", () => {
    expect(analyzeSet([12, 13, 16])).toMatchObject({
      pitchClasses: [0, 1, 4],
      normalOrder: [0, 1, 4],
      primeForm: [0, 1, 4],
      intervalVector: [1, 0, 1, 1, 0, 0],
      forteNumber: "3-3",
    });
  });

  it("handles a four-note collection, not only trichords", () => {
    expect(analyzeSet([0, 2, 4, 5])).toMatchObject({
      pitchClasses: [0, 2, 4, 5],
      normalOrder: [0, 2, 4, 5],
      primeForm: [0, 1, 3, 5],
      intervalVector: [1, 2, 1, 1, 1, 0],
      forteNumber: "4-11",
    });
  });
});
