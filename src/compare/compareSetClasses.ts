import type { NoteSetInput, SetComparison } from "../types/musicTheory";
import { areTnIRelated } from "./theory/transformations/areTnIRelated";
import { areTnRelated } from "./theory/transformations/areTnRelated";
import { sameIntervalVector } from "../utils/intervalVectors/sameIntervalVector";
import { samePitchClassSet } from "../utils/pitchClasses/samePitchClassSet";
import { analyzeSet } from "../analyze/analyzeSet";
import { isZRelated } from "./theory/isZRelated";

/**
 * Compare two note collections as Forte-style pitch-class sets.
 *
 * This function gathers the smaller tools into one analysis object:
 * - each set is analyzed separately;
 * - the prime forms are compared to determine set-class identity;
 * - Tn and TnI relationships are reported;
 * - Z-relation is checked through interval-vector similarity without T/I equivalence.
 */
export function compareSetClasses(setA: NoteSetInput, setB: NoteSetInput): SetComparison {
  const analysisA = analyzeSet(setA);
  const analysisB = analyzeSet(setB);
  const tnRelated = areTnRelated(analysisA.pitchClasses, analysisB.pitchClasses);
  const tniRelated = areTnIRelated(analysisA.pitchClasses, analysisB.pitchClasses);

  return {
    setA: analysisA,
    setB: analysisB,
    sameSetClass: samePitchClassSet(analysisA.primeForm, analysisB.primeForm),
    sameIntervalVector: sameIntervalVector(analysisA.intervalVector, analysisB.intervalVector),
    tnRelated,
    tniRelated,
    zRelated: isZRelated(analysisA.pitchClasses, analysisB.pitchClasses),
  };
}
