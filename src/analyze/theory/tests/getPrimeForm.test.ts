import { describe, expect, it } from "vitest";
import { getPrimeForm } from "../getPrimeForm";

describe("getPrimeForm", () => {
  it("transposes a normal-ordered set so that it begins on 0", () => {
    expect(getPrimeForm([2, 5, 9])).toEqual([0, 3, 7]);
  });

  it("places major and minor triads in the same prime form", () => {
    expect(getPrimeForm([0, 4, 7])).toEqual([0, 3, 7]);
    expect(getPrimeForm([0, 3, 7])).toEqual([0, 3, 7]);
  });

  it("handles a chromatic/third tetrachord as prime form [0, 1, 4, 8]", () => {
    expect(getPrimeForm([0, 1, 4, 8])).toEqual([0, 1, 4, 8]);
  });

  it("handles a set that crosses the octave boundary", () => {
    expect(getPrimeForm([10, 0, 2])).toEqual([0, 2, 4]);
  });
});
