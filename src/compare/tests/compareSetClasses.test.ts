import { describe, expect, it } from "vitest";
import { compareSetClasses } from "../compareSetClasses";

describe("compareSetClasses", () => {
  it("compares two transpositionally related sets", () => {
    const comparison = compareSetClasses([0, 3, 7], [2, 5, 9]);

    expect(comparison.sameSetClass).toBe(true);
    expect(comparison.sameIntervalVector).toBe(true);
    expect(comparison.tnRelated).toEqual({ related: true, transformations: ["T2"] });
    expect(comparison.tniRelated.related).toBe(false);
    expect(comparison.zRelated).toBe(false);
    expect(comparison.setA.forteNumber).toBe("3-11");
    expect(comparison.setB.forteNumber).toBe("3-11");
  });

  it("compares two inversionally related sets", () => {
    const comparison = compareSetClasses([0, 4, 7], [0, 3, 7]);

    expect(comparison.sameSetClass).toBe(true);
    expect(comparison.tnRelated.related).toBe(false);
    expect(comparison.tniRelated.related).toBe(true);
    expect(comparison.tniRelated.transformations).toContain("T7I");
    expect(comparison.zRelated).toBe(false);
  });

  it("reports a Z-relation when interval vectors match but T/I set class does not", () => {
    const comparison = compareSetClasses([0, 1, 4, 6], [0, 1, 3, 7]);

    expect(comparison.sameSetClass).toBe(false);
    expect(comparison.sameIntervalVector).toBe(true);
    expect(comparison.tnRelated.related).toBe(false);
    expect(comparison.tniRelated.related).toBe(false);
    expect(comparison.zRelated).toBe(true);
    expect(comparison.setA.forteNumber).toBe("4-Z15");
    expect(comparison.setB.forteNumber).toBe("4-Z29");
  });

  it("accepts note-name input as well as numerical pitch classes", () => {
    const comparison = compareSetClasses(["c", "e-", "g"], ["d", "f", "a"]);

    expect(comparison.sameSetClass).toBe(true);
    expect(comparison.tnRelated).toEqual({ related: true, transformations: ["T2"] });
    expect(comparison.setA.primeForm).toEqual([0, 3, 7]);
    expect(comparison.setB.primeForm).toEqual([0, 3, 7]);
  });
});
