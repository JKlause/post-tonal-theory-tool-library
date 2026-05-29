import { describe, expect, it } from "vitest";
import { getNormalOrder } from "../getNormalOrder";

describe("getNormalOrder", () => {
  it("sorts a simple unordered pitch-class set into compact ascending order", () => {
    expect(getNormalOrder([7, 0, 3])).toEqual([0, 3, 7]);
  });

  it("can choose an ordering that wraps around 0 when that is more compact", () => {
    expect(getNormalOrder([10, 0, 2])).toEqual([10, 0, 2]);
  });

  it("removes duplicate pitch classes before finding normal order", () => {
    expect(getNormalOrder([0, 7, 0, 3])).toEqual([0, 3, 7]);
  });

  it("returns a singleton unchanged", () => {
    expect(getNormalOrder([5])).toEqual([5]);
  });

  it("throws for an empty set", () => {
    expect(() => getNormalOrder([])).toThrow("at least one pitch class");
  });
});
