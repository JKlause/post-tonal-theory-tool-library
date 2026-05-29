import { describe, expect, it } from "vitest";
import { toPitchClassSet } from "../toPitchClassSet";

describe("toPitchClassSet", () => {
  it("converts note names into a sorted pitch-class set", () => {
    expect(toPitchClassSet(["g", "c", "e-"])).toEqual([0, 3, 7]);
  });

  it("ignores repeated pitch classes and enharmonic duplicates", () => {
    expect(toPitchClassSet(["c", "c4", "b+", "d-"])).toEqual([0, 1]);
  });

  it("collapses octave-specific pitches into pitch classes", () => {
    expect(toPitchClassSet(["c4", "e-5", "g3", "c6"])).toEqual([0, 3, 7]);
  });

  it("accepts numerical pitch classes and wraps them mod 12", () => {
    expect(toPitchClassSet([0, 12, -1, 14, 2])).toEqual([0, 2, 11]);
  });

  it("throws for invalid string input", () => {
    expect(() => toPitchClassSet(["c#"])).toThrow("Invalid note");
  });

  it("throws for non-integer number input", () => {
    expect(() => toPitchClassSet([0, 1.5])).toThrow("Pitch-class numbers must be integers");
  });
});
