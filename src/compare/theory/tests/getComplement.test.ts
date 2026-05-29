import { describe, expect, it } from "vitest";
import { getComplement } from "../getComplement";

describe("getComplement", () => {
  it("returns the literal chromatic complement of a set", () => {
    // [0, 1, 4] removes C, C-sharp, and E from the twelve-pc universe.
    expect(getComplement([0, 1, 4])).toEqual([2, 3, 5, 6, 7, 8, 9, 10, 11]);
  });

  it("ignores duplicate pitch classes in the input", () => {
    expect(getComplement([0, 0, 7])).toEqual([1, 2, 3, 4, 5, 6, 8, 9, 10, 11]);
  });

  it("returns an empty complement for the full chromatic collection", () => {
    expect(getComplement([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])).toEqual([]);
  });
});
