import type { IntervalVector, PitchClass } from "../../types/musicTheory";
import { uniqueSorted } from "../../utils/arrays/uniqueSorted";
import { getIntervalClass } from "./getIntervalClass";

/**
 * Count the interval classes contained inside a pitch-class set.
 *
 * The result has six positions:
 * [ic1, ic2, ic3, ic4, ic5, ic6]
 *
 * This is the computational version of Forte's interval vector. It also
 * connects to Hanson/Lewin's idea of describing a sonority by cataloging all
 * the intervals it contains, rather than by naming it as a tonal chord.
 */
export function getIntervalVector(set: PitchClass[]): IntervalVector {
  const pcs = uniqueSorted(set) as PitchClass[];
  const vector: IntervalVector = [0, 0, 0, 0, 0, 0];

  for (let i = 0; i < pcs.length; i += 1) {
    for (let j = i + 1; j < pcs.length; j += 1) {
      const intervalClass = getIntervalClass(pcs[i], pcs[j]);

      // ic1 is stored at index 0, ic2 at index 1, and so on.
      vector[intervalClass - 1] += 1;
    }
  }

  return vector;
}
