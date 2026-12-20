// Google result positions past 30 are no longer a reliable rank signal from
// rank-tracking tools. Since mid-December 2026, several rank tool vendors
// report that Google asks signed-out users to sign in to see results past
// position 30 (about page 4), so tools that read Google signed out may miss
// or misplace those positions. This is the vendors' report, not Google's word.
// DataForSEO positions 1-30 are still read as before; anything deeper is
// flagged, not dropped, so the history stays comparable.

/** Deepest position a signed-out rank check still reads reliably. */
export const RELIABLE_RANK_LIMIT = 30;

/** True for a known position from 1 to 30. Zero or missing means "not ranked". */
export function isReliableRank(position: number | null | undefined): boolean {
  return typeof position === "number" && position >= 1 && position <= RELIABLE_RANK_LIMIT;
}
