import { describe, expect, it } from "vitest";
import { areTnIRelated } from "../areTnIRelated";

describe("areTnIRelated", () => {
  it("finds a basic inversional relationship", () => {
    // C major [0, 4, 7] maps to C minor [0, 3, 7] under T7I / I7.
    expect(areTnIRelated([0, 4, 7], [0, 3, 7])).toEqual({
      related: true,
      transformations: ["T7I"],
    });
  });

  it("can find more than one inversional relationship for symmetrical sets", () => {
    // The augmented triad maps to itself under several TnI operations.
    expect(areTnIRelated([0, 4, 8], [0, 4, 8])).toEqual({
      related: true,
      transformations: ["T0I", "T4I", "T8I"],
    });
  });

  it("returns false when the sets have different cardinalities", () => {
    expect(areTnIRelated([0, 4, 7], [0, 3, 7, 10])).toEqual({
      related: false,
      transformations: [],
    });
  });

  it("returns false for sets with the same cardinality but no TnI relationship", () => {
    expect(areTnIRelated([0, 1, 4], [0, 1, 5])).toEqual({
      related: false,
      transformations: [],
    });
  });

  it("normalizes duplicate and unsorted input before comparing", () => {
    expect(areTnIRelated([7, 4, 0, 0], [7, 3, 0])).toEqual({
      related: true,
      transformations: ["T7I"],
    });
  });
});
