import type { PitchClass } from "../../types/musicTheory";
import { uniqueSorted } from "../../utils/arrays/uniqueSorted";
import { mod } from "../../utils/mod/mod";

/**
 * Invert every pitch class in a set using the operation I_n.
 *
 * In the Babbitt/Forte convention, I_n maps a pitch class x to n - x mod 12.
 * Equivalently, it exchanges pitch classes whose numerical labels sum to n.
 *
 * Examples:
 * - I_0 maps 3 to 9 because 0 - 3 = -3, which wraps to 9 mod 12.
 * - I_7 maps 0 to 7 and 4 to 3.
 *
 * The result is returned as a pitch-class set: duplicates removed and sorted.
 */
export function invertSet(set: PitchClass[], n = 0): PitchClass[] {
  return uniqueSorted(set.map((pc) => mod(n - pc, 12))) as PitchClass[];
}
