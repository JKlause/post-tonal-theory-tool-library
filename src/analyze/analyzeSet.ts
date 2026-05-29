import type { NoteSetInput, SetAnalysis } from "../types/musicTheory";
import { toPitchClassSet } from "../notes/toPitchClassSet";
import { getForteNumber } from "./theory/getForteNumber";
import { getIntervalVector } from "./theory/getIntervalVector";
import { getNormalOrder } from "./theory/getNormalOrder";
import { getPrimeForm } from "./theory/getPrimeForm";

/**
 * Analyze a note collection as a Forte-style pitch-class set.
 *
 * This convenience function ties together the first major layer of the library:
 * note input -> pitch-class set -> normal order -> prime form -> interval vector.
 *
 * The Forte number is the one value in this return object that is looked up
 * rather than mathematically derived. The code calculates the prime form first,
 * then uses the Forte catalog to retrieve the conventional set-class label.
 */
export function analyzeSet(input: NoteSetInput): SetAnalysis {
  const pitchClasses = toPitchClassSet(input);
  const normalOrder = getNormalOrder(pitchClasses);
  const primeForm = getPrimeForm(pitchClasses);
  const intervalVector = getIntervalVector(pitchClasses);
  const forteNumber = getForteNumber(pitchClasses);

  return {
    input,
    pitchClasses,
    normalOrder,
    primeForm,
    intervalVector,
    forteNumber,
  };
}
