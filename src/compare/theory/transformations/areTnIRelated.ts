import type { PitchClass, TransformationResult } from "../../../types/musicTheory";
import { findMatchingTransformations } from "../../../utils/transformations/findMatchingTransformations";
import { invertSet } from "../../../utils/transformations/invertSet";

/**
 * Check whether two pitch-class sets are related by inversion plus transposition.
 *
 * In this library, TnI is implemented with the Babbitt/Forte inversion formula:
 * x -> n - x mod 12.
 *
 * This is the second basic equivalence idea behind Forte set classes. For
 * example, major and minor triads are not always literal transpositions of one
 * another, but they are related by TnI and therefore share a set class.
 */
export function areTnIRelated(setA: PitchClass[], setB: PitchClass[]): TransformationResult {
  const transformations = findMatchingTransformations(setA, setB, invertSet, (n) => `T${n}I`);

  return {
    related: transformations.length > 0,
    transformations,
  };
}
