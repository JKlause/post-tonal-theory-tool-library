import { describe, expect, it } from "vitest";
import { samePitchClassSet } from "../samePitchClassSet";

describe("samePitchClassSet", () => {
  it("returns true for the same normalized pitch-class set", () => {
    expect(samePitchClassSet([0, 3, 7], [0, 3, 7])).toBe(true);
  });

  it("returns false when the sets have different pitch classes", () => {
    expect(samePitchClassSet([0, 3, 7], [0, 4, 7])).toBe(false);
  });

  it("returns false when the sets have different lengths", () => {
    expect(samePitchClassSet([0, 3], [0, 3, 7])).toBe(false);
  });
});
