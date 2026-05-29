import { describe, expect, it } from "vitest";
import { normalizeSet } from "../normalizeSet";

describe("normalizeSet", () => {
  it("sorts pitch classes from low to high", () => {
    expect(normalizeSet([7, 0, 3])).toEqual([0, 3, 7]);
  });

  it("removes duplicate pitch classes", () => {
    expect(normalizeSet([0, 7, 0, 3, 7])).toEqual([0, 3, 7]);
  });

  it("leaves an already-normalized set alone", () => {
    expect(normalizeSet([0, 1, 4])).toEqual([0, 1, 4]);
  });
});
