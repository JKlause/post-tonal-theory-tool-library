import type { PitchClass } from "../../types/musicTheory";
import { normalizeSet } from "../pitchClasses/normalizeSet";
import { samePitchClassSet } from "../pitchClasses/samePitchClassSet";

/**
 * Find all T/I-style operation labels that transform one set into another.
 *
 * areTnRelated and areTnIRelated ask the same programming question: try all
 * twelve operation numbers and keep the labels whose transformed result equals
 * the target set. This helper keeps that loop in one place while letting the
 * public functions keep their separate music-theory names.
 */
export function findMatchingTransformations(
  setA: PitchClass[],
  setB: PitchClass[],
  transform: (set: PitchClass[], n: number) => PitchClass[],
  label: (n: number) => string,
): string[] {
  const normalizedA = normalizeSet(setA);
  const normalizedB = normalizeSet(setB);

  if (normalizedA.length !== normalizedB.length) return [];

  const transformations: string[] = [];

  for (let n = 0; n < 12; n += 1) {
    const transformed = transform(normalizedA, n);

    if (samePitchClassSet(normalizeSet(transformed), normalizedB)) {
      transformations.push(label(n));
    }
  }

  return transformations;
}
