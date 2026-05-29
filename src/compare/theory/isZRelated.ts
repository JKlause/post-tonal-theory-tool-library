import type { PitchClass } from "../../types/musicTheory";
import { areTnIRelated } from "./transformations/areTnIRelated";
import { areTnRelated } from "./transformations/areTnRelated";
import { sameIntervalVector } from "../../utils/intervalVectors/sameIntervalVector";
import { normalizeSet } from "../../utils/pitchClasses/normalizeSet";
import { getIntervalVector } from "../../analyze/theory/getIntervalVector";

/**
 * Check whether two sets are Z-related.
 *
 * Z-related sets have the same interval vector but are not related by Tn or TnI.
 * In other words, they contain the same quantity of each interval class, but
 * they are not members of the same transposition/inversion set class.
 */
export function isZRelated(setA: PitchClass[], setB: PitchClass[]): boolean {
  const normalizedA = normalizeSet(setA);
  const normalizedB = normalizeSet(setB);

  if (normalizedA.length !== normalizedB.length) return false;
  if (!sameIntervalVector(getIntervalVector(normalizedA), getIntervalVector(normalizedB))) return false;

  const tnRelated = areTnRelated(normalizedA, normalizedB).related;
  const tniRelated = areTnIRelated(normalizedA, normalizedB).related;

  return !tnRelated && !tniRelated;
}
