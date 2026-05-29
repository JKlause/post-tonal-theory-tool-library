import { describe, expect, it } from "vitest";
import { isZRelated } from "../isZRelated";

describe("isZRelated", () => {
  it("identifies the classic 4-Z15 / 4-Z29 relationship", () => {
    // These two tetrachords have the same interval vector but are not Tn/TnI-related.
    expect(isZRelated([0, 1, 4, 6], [0, 1, 3, 7])).toBe(true);
  });

  it("returns false for sets that are Tn/TnI-related", () => {
    // Major and minor triads share a set class, so they are not Z-related.
    expect(isZRelated([0, 4, 7], [0, 3, 7])).toBe(false);
  });

  it("returns false when the sets have different cardinalities", () => {
    expect(isZRelated([0, 1, 4], [0, 1, 4, 6])).toBe(false);
  });

  it("returns false when interval vectors differ", () => {
    expect(isZRelated([0, 1, 2, 3], [0, 2, 4, 6])).toBe(false);
  });
});
