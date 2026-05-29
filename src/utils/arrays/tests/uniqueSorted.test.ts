import { describe, expect, it } from "vitest";
import { uniqueSorted } from "../uniqueSorted";

describe("uniqueSorted", () => {
  it("removes duplicates and sorts numbers ascending", () => {
    expect(uniqueSorted([7, 0, 3, 0, 7])).toEqual([0, 3, 7]);
  });

  it("handles an already sorted array", () => {
    expect(uniqueSorted([0, 1, 4])).toEqual([0, 1, 4]);
  });

  it("handles an empty array", () => {
    expect(uniqueSorted([])).toEqual([]);
  });

  it("sorts numerically, not alphabetically", () => {
    expect(uniqueSorted([10, 2, 1])).toEqual([1, 2, 10]);
  });
});
