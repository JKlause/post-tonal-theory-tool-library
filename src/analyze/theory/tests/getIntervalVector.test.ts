import { describe, expect, it } from "vitest";
import { getIntervalVector } from "../getIntervalVector";

describe("getIntervalVector", () => {
  it("counts the interval content of set class 3-3, prime form [0, 1, 4]", () => {
    expect(getIntervalVector([0, 1, 4])).toEqual([1, 0, 1, 1, 0, 0]);
  });

  it("counts the interval content of a major/minor triad, prime form [0, 3, 7]", () => {
    expect(getIntervalVector([0, 3, 7])).toEqual([0, 0, 1, 1, 1, 0]);
  });

  it("removes duplicates before counting intervals", () => {
    expect(getIntervalVector([0, 0, 4, 7])).toEqual([0, 0, 1, 1, 1, 0]);
  });

  it("returns all zeroes for a singleton set", () => {
    expect(getIntervalVector([0])).toEqual([0, 0, 0, 0, 0, 0]);
  });
});
