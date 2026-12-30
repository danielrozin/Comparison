/**
 * Visitor-requested comparisons are generated hidden (status "provisional")
 * and go public later, when the promote-provisional job rechecks them. Until
 * Dec 26, 2026 that job left `published_at` at the generation date and only
 * moved `updated_at`, so these pages read "published Nov 26, updated Dec 23"
 * although Dec 23 was the day they went public.
 *
 * The job's own record of the promotion is `content.promotion`: a page that
 * passed on a recheck has `attempts >= 1`, no `lastReasons`, and
 * `lastAttemptAt` = the moment it went public.
 */

const ONE_MINUTE_MS = 60_000;

export interface PromotedRow {
  status: string;
  publishedAt: Date | null;
  /** The stored `content.promotion` object, as read from the database. */
  promotion: unknown;
}

/** The day this page went public, when its stored publish date is earlier; otherwise null. */
export function promotedGoLiveDate(row: PromotedRow): Date | null {
  if (row.status !== "published") return null;
  const p = row.promotion;
  if (!p || typeof p !== "object") return null;
  const { attempts, lastAttemptAt, lastReasons } = p as Record<string, unknown>;
  if (typeof attempts !== "number" || attempts < 1) return null;
  if (Array.isArray(lastReasons) && lastReasons.length > 0) return null;
  if (typeof lastAttemptAt !== "string") return null;
  const wentLive = new Date(lastAttemptAt);
  if (Number.isNaN(wentLive.getTime())) return null;
  if (row.publishedAt && row.publishedAt.getTime() >= wentLive.getTime() - ONE_MINUTE_MS) return null;
  return wentLive;
}
