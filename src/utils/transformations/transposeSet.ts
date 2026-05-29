import type { PitchClass } from "../../types/musicTheory";
import { uniqueSorted } from "../../utils/arrays/uniqueSorted";
import { mod } from "../../utils/mod/mod";

/**
 * Transpose every pitch class in a set by n semitones, mod 12.
 *
 * In pitch-class theory, Tn means "add n to every pitch class."
 * For example, T2 sends C-Eb-G, [0, 3, 7], to D-F-A, [2, 5, 9].
 *
 * The result is returned as a pitch-class set: duplicates removed and sorted.
 */
export function transposeSet(set: PitchClass[], n: number): PitchClass[] {
  return uniqueSorted(set.map((pc) => mod(pc + n, 12))) as PitchClass[];
}
