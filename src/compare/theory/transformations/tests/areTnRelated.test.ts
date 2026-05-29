import { describe, expect, it } from "vitest";
import { areTnRelated } from "../areTnRelated";

describe("areTnRelated", () => {
  it("finds a simple transpositional relationship", () => {
    expect(areTnRelated([0, 3, 7], [2, 5, 9])).toEqual({
      related: true,
      transformations: ["T2"],
    });
  });

  it("recognizes literal equality as T0", () => {
    expect(areTnRelated([0, 3, 7], [0, 3, 7])).toEqual({
      related: true,
      transformations: ["T0"],
    });
  });

  it("returns false when the sets have different cardinalities", () => {
    expect(areTnRelated([0, 3, 7], [0, 3, 7, 10])).toEqual({
      related: false,
      transformations: [],
    });
  });

  it("returns false for sets with the same cardinality but different transpositional shape", () => {
    expect(areTnRelated([0, 1, 4], [0, 1, 5])).toEqual({
      related: false,
      transformations: [],
    });
  });

  it("normalizes duplicate and unsorted input before comparing", () => {
    expect(areTnRelated([7, 0, 3, 0], [9, 2, 5])).toEqual({
      related: true,
      transformations: ["T2"],
    });
  });
});
