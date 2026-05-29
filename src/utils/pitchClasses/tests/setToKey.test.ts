import { describe, expect, it } from "vitest";
import { setToKey } from "../setToKey";

describe("setToKey", () => {
  it("turns a normalized set into a comma-separated key", () => {
    expect(setToKey([0, 1, 4])).toBe("0,1,4");
  });

  it("normalizes before creating the key", () => {
    expect(setToKey([4, 0, 1, 0])).toBe("0,1,4");
  });
});
