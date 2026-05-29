import type { PitchClass } from "../../types/musicTheory";
import { uniqueSorted } from "../../utils/arrays/uniqueSorted";

const CHROMATIC_COLLECTION: PitchClass[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

/**
 * Return the literal chromatic complement of a pitch-class set.
 *
 * In Forte-style theory, the complement of a set is everything in the twelve-pc
 * universe that is not in the set. For example, the complement of [0, 1, 4] is
 * every pitch class except 0, 1, and 4.
 */
export function getComplement(set: PitchClass[]): PitchClass[] {
  const pcs = new Set(uniqueSorted(set));

  return CHROMATIC_COLLECTION.filter((pc) => !pcs.has(pc));
}
