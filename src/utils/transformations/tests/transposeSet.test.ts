import { describe, expect, it } from "vitest";
import { transposeSet } from "../transposeSet";

describe("transposeSet", () => {
  it("transposes a basic pitch-class set by n semitones", () => {
    // C-Eb-G [0, 3, 7] transposed by T2 becomes D-F-A [2, 5, 9].
    expect(transposeSet([0, 3, 7], 2)).toEqual([2, 5, 9]);
  });

  it("wraps pitch classes around mod 12", () => {
    // T2 sends B [11] to C# [1], not to 13.
    expect(transposeSet([10, 11], 2)).toEqual([0, 1]);
  });

  it("handles negative transposition values", () => {
    // T-1 sends C-D-E [0, 2, 4] to B-C#-Eb [11, 1, 3], sorted as [1, 3, 11].
    expect(transposeSet([0, 2, 4], -1)).toEqual([1, 3, 11]);
  });

  it("returns a pitch-class set with duplicates removed and sorted", () => {
    // Duplicate notes do not change a pc set.
    expect(transposeSet([0, 0, 7, 3], 0)).toEqual([0, 3, 7]);
  });
});
