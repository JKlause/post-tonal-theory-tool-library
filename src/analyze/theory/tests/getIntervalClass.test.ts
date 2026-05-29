import { describe, expect, it } from "vitest";
import { getIntervalClass } from "../getIntervalClass";

describe("getIntervalClass", () => {
  it("returns the smaller unordered interval class", () => {
    expect(getIntervalClass(0, 1)).toBe(1);
    expect(getIntervalClass(0, 11)).toBe(1);
  });

  it("treats fifths and fourths as the same interval class", () => {
    expect(getIntervalClass(0, 7)).toBe(5);
    expect(getIntervalClass(0, 5)).toBe(5);
  });

  it("keeps the tritone as interval class 6", () => {
    expect(getIntervalClass(0, 6)).toBe(6);
    expect(getIntervalClass(6, 0)).toBe(6);
  });

  it("throws for identical pitch classes because ic0 is not counted", () => {
    expect(() => getIntervalClass(3, 3)).toThrow("Interval class 0");
  });
});
