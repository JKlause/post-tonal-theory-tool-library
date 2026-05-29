import { describe, expect, it } from "vitest";
import { sameIntervalVector } from "../sameIntervalVector";

describe("sameIntervalVector", () => {
  it("returns true when all six interval-class counts match", () => {
    expect(sameIntervalVector([1, 0, 1, 1, 0, 0], [1, 0, 1, 1, 0, 0])).toBe(true);
  });

  it("returns false when one interval-class count differs", () => {
    expect(sameIntervalVector([1, 0, 1, 1, 0, 0], [0, 0, 1, 1, 1, 0])).toBe(false);
  });
});
