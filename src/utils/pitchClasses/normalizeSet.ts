import type { PitchClass } from "../../types/musicTheory";
import { uniqueSorted } from "../arrays/uniqueSorted";

/**
 * Normalize a pitch-class set into the form most of the library expects.
 *
 * In pitch-class set theory, repeated notes and registral duplicates do not
 * create new pitch classes. For example, C4, C5, and C all reduce to pc 0.
 * This helper removes duplicates and sorts the pcs so two equivalent literal
 * sets can be compared directly.
 */
export function normalizeSet(set: PitchClass[]): PitchClass[] {
  return uniqueSorted(set) as PitchClass[];
}
