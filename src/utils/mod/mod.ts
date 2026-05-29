/**
 * Mathematical modulo.
 *
 * JavaScript's % operator is a remainder operator, so negative values stay
 * negative. In pitch-class theory we usually want wraparound instead:
 * -1 mod 12 should be 11, not -1.
 */
export function mod(value: number, modulus = 12): number {
  if (!Number.isFinite(value)) {
    throw new Error(`Cannot take mod of a non-finite value: ${value}`);
  }

  if (!Number.isInteger(modulus) || modulus <= 0) {
    throw new Error(`Modulus must be a positive integer. Received: ${modulus}`);
  }

  return ((value % modulus) + modulus) % modulus;
}
