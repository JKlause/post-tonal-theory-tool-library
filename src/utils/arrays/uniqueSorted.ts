/**
 * Remove duplicate numbers and return them in ascending order.
 *
 * This is useful for pitch-class sets because a pc set ignores repeated notes
 * and is usually displayed in ascending numerical order.
 */
export function uniqueSorted(values: number[]): number[] {
  return [...new Set(values)].sort((a, b) => a - b);
}
