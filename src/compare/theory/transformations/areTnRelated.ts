import type { PitchClass, TransformationResult } from "../../../types/musicTheory";
import { findMatchingTransformations } from "../../../utils/transformations/findMatchingTransformations";
import { transposeSet } from "../../../utils/transformations/transposeSet";

/**
 * Check whether two pitch-class sets are related by transposition.
 *
 * Tn-related means that adding some number n to every pitch class in setA
 * produces setB. This is one of the basic equivalence ideas behind Forte set
 * classes: the exact pitch level changes, but the intervallic shape is the same.
 */
export function areTnRelated(setA: PitchClass[], setB: PitchClass[]): TransformationResult {
  const transformations = findMatchingTransformations(setA, setB, transposeSet, (n) => `T${n}`);

  return {
    related: transformations.length > 0,
    transformations,
  };
}
