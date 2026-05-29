import type { PitchClass } from "../../types/musicTheory";
import { normalizeSet } from "./normalizeSet";

/**
 * Convert a pitch-class set into a stable string key.
 *
 * A key like "0,1,4" is useful for object lookups, especially the Forte table,
 * where a derived prime form points to a conventional Forte-number label.
 */
export function setToKey(set: PitchClass[]): string {
  return normalizeSet(set).join(",");
}
