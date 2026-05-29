import type { NoteSetInput, PitchClass } from "../types/musicTheory";
import { parseNote } from "./parseNote";
import { parsePitch } from "./parsePitch";
import { mod } from "../utils/mod/mod";
import { uniqueSorted } from "../utils/arrays/uniqueSorted";

function toPitchClass(value: number): PitchClass {
  return mod(value, 12) as PitchClass;
}

function parseNoteLikeString(value: string): PitchClass {
  const trimmed = value.trim();

  // If the string ends with an octave number, treat it as a register-specific
  // pitch first, then collapse it into pitch class.
  if (/^[a-gA-G][+-]?-?\d+$/.test(trimmed)) {
    return parsePitch(trimmed).pc;
  }

  return parseNote(trimmed);
}

/**
 * Convert note names or numerical pcs into an unordered pitch-class set.
 *
 * Pitch-class sets ignore octave, ordering, and repeated notes, so this function
 * normalizes everything into unique pitch classes sorted from 0 to 11.
 */
export function toPitchClassSet(input: NoteSetInput): PitchClass[] {
  if (!Array.isArray(input)) {
    throw new Error("toPitchClassSet expects an array of notes or numbers.");
  }

  const pitchClasses = input.map((item) => {
    if (typeof item === "number") {
      if (!Number.isInteger(item)) {
        throw new Error(`Pitch-class numbers must be integers. Received: ${item}`);
      }

      return toPitchClass(item);
    }

    if (typeof item === "string") {
      return parseNoteLikeString(item);
    }

    throw new Error(`Unsupported pitch-class set item: ${String(item)}`);
  });

  return uniqueSorted(pitchClasses) as PitchClass[];
}
