import type { IntervalClass, PitchClass } from "../../types/musicTheory";
import { mod } from "../../utils/mod/mod";

/**
 * Find the unordered interval class between two pitch classes.
 *
 * Ordered pitch-class intervals can be 0 through 11, depending on direction.
 * Interval classes collapse complementary intervals into the smaller member:
 * - 1 and 11 both become ic1
 * - 2 and 10 both become ic2
 * - 6 stays ic6 because the tritone is its own complement
 *
 * We throw on unison/octave because Forte interval vectors count intervals
 * between distinct pitch classes, not repetitions of the same pitch class.
 */
export function getIntervalClass(a: PitchClass, b: PitchClass): IntervalClass {
  const directedDistance = mod(b - a, 12);
  const intervalClass = Math.min(directedDistance, 12 - directedDistance);

  if (intervalClass === 0) {
    throw new Error("Interval class 0 is not used for distinct pitch classes.");
  }

  return intervalClass as IntervalClass;
}
