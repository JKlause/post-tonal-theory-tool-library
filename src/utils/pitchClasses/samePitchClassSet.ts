import type { PitchClass } from "../../types/musicTheory";

/**
 * Compare two normalized pitch-class sets for literal equality.
 *
 * This helper assumes both sets are already sorted and duplicate-free. That
 * keeps the comparison intentionally simple: same length, same pc at every
 * index. Use normalizeSet first when the input may be unordered or duplicated.
 */
export function samePitchClassSet(setA: PitchClass[], setB: PitchClass[]): boolean {
  if (setA.length !== setB.length) return false;
  return setA.every((pc, index) => pc === setB[index]);
}
