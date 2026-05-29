import { forteTableByPrimeForm } from "../../data/forteTable";
import type { ForteNumber, PitchClass } from "../../types/musicTheory";
import { setToKey } from "../../utils/pitchClasses/setToKey";
import { getPrimeForm } from "./getPrimeForm";

/**
 * Look up the Forte number for a pitch-class set.
 *
 * The important distinction is that the code derives the prime form, but it
 * does not derive the Forte number from scratch. Forte numbers are catalog
 * labels: once we know the prime form, we use it as a key into the Forte table.
 */
export function getForteNumber(set: PitchClass[]): ForteNumber | null {
  const primeForm = getPrimeForm(set);
  const key = setToKey(primeForm);

  return forteTableByPrimeForm[key]?.forteNumber ?? null;
}
