import { describe, expect, it } from "vitest";
import { parsePitch } from "../parsePitch";

describe("parsePitch", () => {
  it("parses a natural pitch with octave", () => {
    expect(parsePitch("c4")).toEqual({
      input: "c4",
      pc: 0,
      octave: 4,
    });
  });

  it("parses accidentals with octave", () => {
    expect(parsePitch("f+5")).toEqual({
      input: "f+5",
      pc: 6,
      octave: 5,
    });

    expect(parsePitch("b-3")).toEqual({
      input: "b-3",
      pc: 10,
      octave: 3,
    });
  });

  it("is case-insensitive and trims whitespace", () => {
    expect(parsePitch(" C+4 ")).toEqual({
      input: " C+4 ",
      pc: 1,
      octave: 4,
    });
  });

  it("treats a minus sign after the note letter as a flat accidental", () => {
    expect(parsePitch("c-1")).toEqual({
      input: "c-1",
      pc: 11,
      octave: 1,
    });
  });

  it("throws when the octave is missing", () => {
    expect(() => parsePitch("c+")).toThrow("Invalid pitch");
  });
});
