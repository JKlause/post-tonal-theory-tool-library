import type { PitchClass, SubsetOptions } from "../../types/musicTheory";
import { invertSet } from "../../utils/transformations/invertSet";
import { transposeSet } from "../../utils/transformations/transposeSet";
import { normalizeSet } from "../../utils/pitchClasses/normalizeSet";

function literalSubsetOf(subset: PitchClass[], superset: PitchClass[]): boolean {
  const largerSet = new Set(normalizeSet(superset));
  return normalizeSet(subset).every((pc) => largerSet.has(pc));
}

/**
 * Check whether one pitch-class set is contained in another.
 *
 * The default mode is literal: [0, 1] is a subset of [0, 1, 4].
 *
 * The optional Tn/TnI modes ask a more Forte-style question: does some
 * transposed or inverted form of the smaller set appear inside the larger one?
 * That is useful when the set-class shape matters more than the exact pitch
 * level of the subset.
 */
export function isSubsetOf(subset: PitchClass[], superset: PitchClass[], options: SubsetOptions = {}): boolean {
  const mode = options.mode ?? "literal";
  const normalizedSubset = normalizeSet(subset);
  const normalizedSuperset = normalizeSet(superset);

  if (normalizedSubset.length > normalizedSuperset.length) return false;

  if (mode === "literal") {
    return literalSubsetOf(normalizedSubset, normalizedSuperset);
  }

  for (let n = 0; n < 12; n += 1) {
    if (literalSubsetOf(transposeSet(normalizedSubset, n), normalizedSuperset)) {
      return true;
    }
  }

  if (mode === "tn") {
    return false;
  }

  for (let n = 0; n < 12; n += 1) {
    if (literalSubsetOf(invertSet(normalizedSubset, n), normalizedSuperset)) {
      return true;
    }
  }

  return false;
}
