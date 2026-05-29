import type { ParsedPitch, PitchClass } from "../types/musicTheory";
import { parseNote } from "./parseNote";

/**
 * Convert a note-with-octave spelling into a pitch class plus octave.
 *
 * Forte-style pitch-class set theory usually ignores register, but keeping the
 * octave here lets us preserve the difference between a note spelling like "c"
 * and a register-specific pitch spelling like "c4". We intentionally do not
 * calculate a MIDI number because this project is focused on pitch classes, not
 * playback or absolute keyboard position.
 */
export function parsePitch(note: string): ParsedPitch {
  const normalized = note.trim().toLowerCase();
  const match = normalized.match(/^([a-g][+-]?)(-?\d+)$/);

  if (!match) {
    throw new Error(
      `Invalid pitch "${note}". Use a note plus octave, like "c4", "f+5", or "b-3".`
    );
  }

  const [, notePart, octavePart] = match;
  const pc: PitchClass = parseNote(notePart);
  const octave = Number.parseInt(octavePart, 10);

  if (!Number.isInteger(octave)) {
    throw new Error(`Invalid octave in pitch "${note}".`);
  }

  return {
    input: note,
    pc,
    octave,
  };
}
