import type { PitchClass } from "../../types/musicTheory";
import { invertSet } from "../../utils/transformations/invertSet";
import { mod } from "../../utils/mod/mod";
import { getNormalOrder } from "./getNormalOrder";

function transposeToZero(normalOrder: PitchClass[]): PitchClass[] {
  const firstPc = normalOrder[0];
  return normalOrder.map((pc) => mod(pc - firstPc, 12)) as PitchClass[];
}

function isLexicographicallySmaller(candidate: PitchClass[], currentBest: PitchClass[]): boolean {
  for (let index = 0; index < candidate.length; index += 1) {
    if (candidate[index] < currentBest[index]) return true;
    if (candidate[index] > currentBest[index]) return false;
  }

  return false;
}

/**
 * Reduce a pitch-class set to prime form.
 *
 * Prime form makes sets comparable by ignoring transposition and inversion:
 * 1. Put the original set in normal order and transpose it to start on 0.
 * 2. Invert the set, put that inversion in normal order, and transpose it to 0.
 * 3. Choose the more compact/left-packed representative.
 *
 * This is the main mathematical step before a Forte-number lookup can happen.
 */
export function getPrimeForm(set: PitchClass[]): PitchClass[] {
  const normal = transposeToZero(getNormalOrder(set));
  const inverted = transposeToZero(getNormalOrder(invertSet(set)));

  return isLexicographicallySmaller(inverted, normal) ? inverted : normal;
}
