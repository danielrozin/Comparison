/**
 * Dates and years that pages show or send to search engines.
 *
 * Google's rater guidelines (Dec 10, 2026, section 9.4) rate "pages with fake
 * dates that trick readers into thinking old content is new" as Low or Lowest.
 * So no page title, description, headline or schema date may come from the
 * clock (`new Date()`): it would move on every build or on Jan 1 with nothing
 * on the page checked again.
 *
 * - Templated pages (entity, alternatives, generated descriptions) carry
 *   TEMPLATE_CONTENT_YEAR. Move it to the next year only in the PR that
 *   rechecks those pages' facts.
 * - Schema dateModified uses the page's own stored date (the same one the
 *   sitemap sends), or the day its file last changed for hand-built pages.
 *   When neither is known, leave dateModified out.
 */
export const TEMPLATE_CONTENT_YEAR = 2026;

/** ISO day (YYYY-MM-DD) of a stored date, or undefined when it is missing or invalid. */
export function isoDay(value: Date | string | null | undefined): string | undefined {
  if (!value) return undefined;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

/**
 * The date line a page shows: "Published" while the page is unchanged since it
 * went live (stored dates less than a day apart), otherwise "Updated". A page
 * that was generated earlier but only went public on its update date reads as
 * published that day, not as an update.
 */
export function pageDateLine(
  publishedAt: string | null | undefined,
  updatedAt: string | null | undefined,
): { label: "Published" | "Updated"; iso: string } | null {
  const upd = updatedAt ? new Date(updatedAt).getTime() : NaN;
  const pub = publishedAt ? new Date(publishedAt).getTime() : NaN;
  if (Number.isNaN(upd)) {
    return Number.isNaN(pub) ? null : { label: "Published", iso: new Date(pub).toISOString() };
  }
  if (!Number.isNaN(pub) && upd - pub < 24 * 60 * 60 * 1000) {
    return { label: "Published", iso: new Date(pub).toISOString() };
  }
  return { label: "Updated", iso: new Date(upd).toISOString() };
}

// Hand-built pages: the day their text last changed (sitemap.ts sends the same dates).
/** Terms, disclaimer and acceptable use. */
export const LEGAL_PAGES_MODIFIED = "2026-07-11";
/** Privacy policy: AI connector section and named analytics providers (#608). */
export const PRIVACY_MODIFIED = "2026-12-17";
/** Cookie policy: names the real trackers (#620). */
export const COOKIE_POLICY_MODIFIED = "2026-12-18";
/** About, contact, developers, who-is-this-for, requests and embed. */
export const ABOUT_PAGES_MODIFIED = "2026-07-11";
/** Partnerships: real numbers and placement prices (#595). */
export const PARTNERSHIPS_MODIFIED = "2026-12-12";
/** Calculator tools and the tools index. */
// Dec 27 2026: loan payoff, days between dates and ROI fixes; /tools lists the calculators.
export const TOOLS_MODIFIED = "2026-12-27";
/** Studies index page. */
export const STUDIES_MODIFIED = "2026-07-11";
