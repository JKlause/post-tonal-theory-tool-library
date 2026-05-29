import { describe, expect, it } from "vitest";
import { invertSet } from "../invertSet";

describe("invertSet", () => {
  it("inverts a set around I0 by default", () => {
    // I0 maps x to 0 - x mod 12: [0, 3, 7] -> [0, 9, 5] -> [0, 5, 9].
    expect(invertSet([0, 3, 7])).toEqual([0, 5, 9]);
  });

  it("inverts a set using a specified TnI / I_n value", () => {
    // I7 maps x to 7 - x mod 12: [0, 4, 7] -> [7, 3, 0] -> [0, 3, 7].
    // This shows major triad material becoming minor triad material.
    expect(invertSet([0, 4, 7], 7)).toEqual([0, 3, 7]);
  });

  it("wraps negative inversion results around mod 12", () => {
    expect(invertSet([11], 0)).toEqual([1]);
  });

  it("returns a pitch-class set with duplicates removed and sorted", () => {
    expect(invertSet([0, 0, 3, 7], 0)).toEqual([0, 5, 9]);
  });
});
