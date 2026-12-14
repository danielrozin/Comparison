/**
 * Dates for hub pages (trending, category, subcategory, review category).
 *
 * These pages list other pages, so the honest "last modified" date is the
 * newest real change among the listed items. Stamping today's date on every
 * render tells Google the page changed when it did not (the same fake
 * freshness #600 removed from compare pages).
 */
export type DateLike = Date | string | null | undefined;

/** Newest valid date as YYYY-MM-DD, or undefined when none is known. */
export function newestChangeDate(dates: Iterable<DateLike>): string | undefined {
  let best = Number.NEGATIVE_INFINITY;
  for (const d of dates) {
    if (!d) continue;
    const t = (d instanceof Date ? d : new Date(d)).getTime();
    if (Number.isFinite(t) && t > best) best = t;
  }
  return Number.isFinite(best) ? new Date(best).toISOString().slice(0, 10) : undefined;
}

/** `{ dateModified }` when a real date is known, otherwise nothing. */
export function hubDateModified(date: string | undefined): { dateModified?: string } {
  return date ? { dateModified: date } : {};
}

/** Copyright line tied to the newest real change, not the current year. */
export function hubCopyrightNotice(siteName: string, date: string | undefined): string {
  return date
    ? `© ${date.slice(0, 4)} ${siteName}. Licensed under CC BY 4.0.`
    : `© ${siteName}. Licensed under CC BY 4.0.`;
}
