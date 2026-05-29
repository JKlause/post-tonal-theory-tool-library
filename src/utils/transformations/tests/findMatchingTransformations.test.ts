import { describe, expect, it } from "vitest";
import { invertSet } from "../invertSet";
import { transposeSet } from "../transposeSet";
import { findMatchingTransformations } from "../findMatchingTransformations";

describe("findMatchingTransformations", () => {
  it("finds matching transpositions", () => {
    const matches = findMatchingTransformations([0, 3, 7], [2, 5, 9], transposeSet, (n) => `T${n}`);
    expect(matches).toEqual(["T2"]);
  });

  it("finds matching inversions", () => {
    const matches = findMatchingTransformations([0, 4, 7], [0, 3, 7], invertSet, (n) => `T${n}I`);
    expect(matches.length).toBeGreaterThan(0);
    expect(matches).toContain("T7I");
  });

  it("returns no matches for sets with different cardinalities", () => {
    const matches = findMatchingTransformations([0, 3], [0, 3, 7], transposeSet, (n) => `T${n}`);
    expect(matches).toEqual([]);
  });
});
