/**
 * The three bars share one scale: each track is split between the bar and an
 * empty rest, as flex weights. The longest bar has no rest, so it fills the
 * track, and every other bar is as long as its total against that one.
 */

/** The total of the longest bar. */
export function longestTotal(totals: readonly number[]): number {
  return Math.max(...totals);
}

/** Flex weight of the empty rest of a track: what the longest bar has beyond this one. */
export function emptyTrackWeight(total: number, longest: number): number {
  return longest - total;
}
