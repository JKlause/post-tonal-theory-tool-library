import type { PitchClass } from "../types/musicTheory";
import { mod } from "../utils/mod/mod";

const NATURAL_PITCH_CLASSES: Record<string, number> = {
  c: 0,
  d: 2,
  e: 4,
  f: 5,
  g: 7,
  a: 9,
  b: 11,
};

const ACCIDENTAL_OFFSETS: Record<string, number> = {
  "": 0,
  "+": 1,
  "-": -1,
};

function toPitchClass(value: number): PitchClass {
  return mod(value, 12) as PitchClass;
}

/**
 * Convert a note spelling into a pitch class from 0 to 11.
 *
 * Project spelling convention:
 * - "a"  = A natural
 * - "a+" = A sharp
 * - "a-" = A flat
 *
 * The function intentionally does not preserve enharmonic spelling.
 * For example, c+ and d- both become pitch class 1.
 */
export function parseNote(note: string): PitchClass {
  const normalized = note.trim().toLowerCase();
  const match = normalized.match(/^([a-g])([+-]?)$/);

  if (!match) {
    throw new Error(
      `Invalid note "${note}". Use a letter a-g with optional + or -, like "c", "f+", or "b-".`
    );
  }

  const [, letter, accidental] = match;
  const naturalPc = NATURAL_PITCH_CLASSES[letter];
  const accidentalOffset = ACCIDENTAL_OFFSETS[accidental];

  if (naturalPc === undefined || accidentalOffset === undefined) {
    throw new Error(`Invalid note "${note}".`);
  }

  return toPitchClass(naturalPc + accidentalOffset);
}
