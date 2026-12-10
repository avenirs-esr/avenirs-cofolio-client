/**
 * Compares two arrays for equality.
 *
 * @param a The first array to compare
 * @param b The second array to compare
 * @returns True if the arrays are equal, false otherwise
 *
 * @example
 * areArraysEqual([1, 2, 3], [1, 2, 3]) // true
 * areArraysEqual([1, 2, 3], [3, 2, 1]) // false
 *
 * areArraysEqual(['a', undefined, 'b'], ['a', undefined, 'b']) // true
 * areArraysEqual(['a', undefined, 'b'], ['a', 'b', undefined]) // false
 *
 */
export function areArraysEqual<T> (a: readonly T[], b: readonly T[]): boolean {
  return a.length === b.length && a.every((value, index) => value === b[index])
}
