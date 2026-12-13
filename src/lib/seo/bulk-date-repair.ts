/**
 * Picks the real "last modified" date for a comparison whose updated_at was
 * overwritten by a bulk job that changed no content.
 *
 * Before #594 (Dec 10 2026) the weekly Search Console sync used a Prisma update
 * that auto-stamped updated_at, so every page with impressions was re-dated each
 * Tuesday 09:00 UTC. On Dec 13 2026, 384 of the 801 /compare/* URLs in the
 * sitemap still showed 2026-12-01T09:00 as their last change. That date feeds
 * Article dateModified, the "Last updated" line and the sitemap lastmod, which
 * Google's Dec 2026 rater guidelines treat as a fake freshness signal.
 *
 * The repair uses only dates of real events that happened before the bulk
 * stamp: creation, publishing, review, a content refresh, or a logged content
 * change. It never moves a date forward.
 */

export interface BulkStampedRow {
  updatedAt: Date;
  createdAt: Date;
  publishedAt: Date | null;
  reviewedAt: Date | null;
  lastRefreshedAt: Date | null;
  /** Newest content change log entry (created/updated/published), if any. */
  lastContentLogAt: Date | null;
}

/** Rows whose updated_at sits inside one bulk window share the same minute. */
export function bulkWindowKey(d: Date): string {
  return d.toISOString().slice(0, 16);
}

/**
 * Minutes in which at least `minRows` comparisons were stamped are bulk jobs.
 * Real editorial edits never touch dozens of pages in the same minute.
 */
export function findBulkWindows(stamps: Date[], minRows = 25): Set<string> {
  const counts = new Map<string, number>();
  for (const d of stamps) {
    const k = bulkWindowKey(d);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  return new Set([...counts].filter(([, n]) => n >= minRows).map(([k]) => k));
}

/** The latest real event before the bulk stamp, or null when there is none. */
export function realLastModified(row: BulkStampedRow): Date | null {
  const windowStart = new Date(`${bulkWindowKey(row.updatedAt)}:00.000Z`).getTime();
  const candidates = [row.createdAt, row.publishedAt, row.reviewedAt, row.lastRefreshedAt, row.lastContentLogAt]
    .filter((d): d is Date => d instanceof Date && !Number.isNaN(d.getTime()))
    .filter((d) => d.getTime() < windowStart);
  if (candidates.length === 0) return null;
  return new Date(Math.max(...candidates.map((d) => d.getTime())));
}
