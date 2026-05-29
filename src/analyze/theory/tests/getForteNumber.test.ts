import { describe, expect, it } from "vitest";
import { getForteNumber } from "../getForteNumber";

/**
 * These tests intentionally use familiar, small examples first.
 * That keeps the relationship clear:
 * input set -> derived prime form -> catalog Forte number.
 */
describe("getForteNumber", () => {
  it("looks up the Forte number for a prime-form trichord", () => {
    expect(getForteNumber([0, 1, 4])).toBe("3-3");
  });

  it("gets the same Forte number for Tn/TnI-related major and minor triads", () => {
    expect(getForteNumber([0, 4, 7])).toBe("3-11");
    expect(getForteNumber([0, 3, 7])).toBe("3-11");
  });

  it("derives the prime form first, then looks up the Forte number", () => {
    // [2, 5, 9] is a transposed minor triad. Its prime form is [0, 3, 7].
    expect(getForteNumber([2, 5, 9])).toBe("3-11");
  });

  it("handles Z-related Forte labels", () => {
    expect(getForteNumber([0, 1, 4, 6])).toBe("4-Z15");
    expect(getForteNumber([0, 1, 3, 7])).toBe("4-Z29");
  });

  it("handles larger sets from the catalog", () => {
    expect(getForteNumber([0, 1, 2, 3, 4])).toBe("5-1");
    expect(getForteNumber([0, 2, 4, 6, 8, 10])).toBe("6-35");
  });
});
