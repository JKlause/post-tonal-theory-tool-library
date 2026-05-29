import { describe, expect, it } from "vitest";
import { mod } from "../mod";

describe("mod", () => {
  it("wraps ordinary pitch-class values into mod 12", () => {
    expect(mod(14)).toBe(2);
    expect(mod(24)).toBe(0);
  });

  it("wraps negative values correctly", () => {
    expect(mod(-1)).toBe(11);
    expect(mod(-13)).toBe(11);
  });

  it("can use a different modulus", () => {
    expect(mod(10, 7)).toBe(3);
  });

  it("throws for an invalid modulus", () => {
    expect(() => mod(5, 0)).toThrow("Modulus must be a positive integer");
    expect(() => mod(5, -12)).toThrow("Modulus must be a positive integer");
  });
});
