import type { IntervalVector } from "../../types/musicTheory";

/**
 * Compare two interval vectors for exact equality.
 *
 * An interval vector has six slots: ic1 through ic6. Two vectors are the same
 * when every slot contains the same count. This is the core comparison behind
 * Z-relation checking.
 */
export function sameIntervalVector(vectorA: IntervalVector, vectorB: IntervalVector): boolean {
  return vectorA.every((value, index) => value === vectorB[index]);
}
