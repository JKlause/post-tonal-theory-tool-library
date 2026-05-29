import type { PitchClass } from "../../types/musicTheory";
import { mod } from "../../utils/mod/mod";
import { uniqueSorted } from "../../utils/arrays/uniqueSorted";

function getRotations(pcs: PitchClass[]): number[][] {
  return pcs.map((_, startIndex) => {
    const rotation = pcs.slice(startIndex).concat(pcs.slice(0, startIndex));

    // When a rotation wraps around the octave boundary, add 12 so that the
    // numbers remain ascending for span comparisons.
    return rotation.map((pc, index) => {
      if (index === 0) return pc;
      return pc < rotation[0] ? pc + 12 : pc;
    });
  });
}

function getSpan(rotation: number[]): number {
  return rotation[rotation.length - 1] - rotation[0];
}

function isMorePackedToLeft(candidate: number[], currentBest: number[]): boolean {
  // If two rotations have the same total span, Forte-style normal order chooses
  // the one most packed toward the beginning. We compare distances from the
  // first pitch to later pitches, working from right to left.
  for (let index = candidate.length - 2; index > 0; index -= 1) {
    const candidateDistance = candidate[index] - candidate[0];
    const currentDistance = currentBest[index] - currentBest[0];

    if (candidateDistance < currentDistance) return true;
    if (candidateDistance > currentDistance) return false;
  }

  // If the rotations are still tied, prefer the one that begins on the lower pc.
  return candidate[0] < currentBest[0];
}

/**
 * Put a pitch-class set into normal order.
 *
 * Normal order is the most compact ascending ordering of the pitch classes.
 * The function checks every circular rotation, chooses the smallest total span,
 * and then applies a tie-breaker that favors the ordering packed furthest to
 * the left.
 */
export function getNormalOrder(set: PitchClass[]): PitchClass[] {
  const pcs = uniqueSorted(set) as PitchClass[];

  if (pcs.length === 0) {
    throw new Error("getNormalOrder expects at least one pitch class.");
  }

  if (pcs.length === 1) {
    return pcs;
  }

  const rotations = getRotations(pcs);
  let best = rotations[0];

  for (const rotation of rotations.slice(1)) {
    const rotationSpan = getSpan(rotation);
    const bestSpan = getSpan(best);

    if (rotationSpan < bestSpan) {
      best = rotation;
    } else if (rotationSpan === bestSpan && isMorePackedToLeft(rotation, best)) {
      best = rotation;
    }
  }

  return best.map((pc) => mod(pc, 12)) as PitchClass[];
}
