import { describe, expect, it } from "vitest";
import { parseNote } from "../parseNote";

describe("parseNote", () => {
  it("parses natural notes into pitch classes", () => {
    expect(parseNote("c")).toBe(0);
    expect(parseNote("d")).toBe(2);
    expect(parseNote("e")).toBe(4);
    expect(parseNote("f")).toBe(5);
    expect(parseNote("g")).toBe(7);
    expect(parseNote("a")).toBe(9);
    expect(parseNote("b")).toBe(11);
  });

  it("parses sharps using +", () => {
    expect(parseNote("c+")).toBe(1);
    expect(parseNote("f+")).toBe(6);
    expect(parseNote("b+")).toBe(0);
  });

  it("parses flats using -", () => {
    expect(parseNote("d-")).toBe(1);
    expect(parseNote("a-")).toBe(8);
    expect(parseNote("c-")).toBe(11);
  });

  it("is case-insensitive and trims whitespace", () => {
    expect(parseNote(" C+ ")).toBe(1);
    expect(parseNote("B- ")).toBe(10);
  });

  it("throws for unsupported spellings", () => {
    expect(() => parseNote("c#")).toThrow("Invalid note");
    expect(() => parseNote("h")).toThrow("Invalid note");
    expect(() => parseNote("c4")).toThrow("Invalid note");
  });
});
