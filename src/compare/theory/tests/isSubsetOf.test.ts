import { describe, expect, it } from "vitest";
import { isSubsetOf } from "../isSubsetOf";

describe("isSubsetOf", () => {
  it("checks literal subset relation by default", () => {
    expect(isSubsetOf([0, 1], [0, 1, 4])).toBe(true);
    expect(isSubsetOf([0, 2], [0, 1, 4])).toBe(false);
  });

  it("returns false when the possible subset is larger than the superset", () => {
    expect(isSubsetOf([0, 1, 4, 7], [0, 1, 4])).toBe(false);
  });

  it("can check whether a transposed form of the smaller set is embedded", () => {
    // [0, 2] is not literally inside [3, 5, 8], but T3([0, 2]) = [3, 5].
    expect(isSubsetOf([0, 2], [3, 5, 8], { mode: "literal" })).toBe(false);
    expect(isSubsetOf([0, 2], [3, 5, 8], { mode: "tn" })).toBe(true);
  });

  it("can check whether an inverted/transposed form of the smaller set is embedded", () => {
    // [0, 1, 3] inverted under T0I becomes [0, 9, 11], which is contained here.
    expect(isSubsetOf([0, 1, 3], [0, 9, 11, 5], { mode: "tn" })).toBe(false);
    expect(isSubsetOf([0, 1, 3], [0, 9, 11, 5], { mode: "tni" })).toBe(true);
  });
});
