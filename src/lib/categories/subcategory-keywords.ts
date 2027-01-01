/**
 * Pages kept off one subcategory hub even though a keyword matches.
 * Kept here, apart from hub-comparisons.ts, so the comparison page's
 * breadcrumb can use it without pulling the editorial data into the bundle.
 */

/**
 * Stale standings page. The basketball keyword `thunder` would otherwise
 * turn it into an 18th hub card. Leave it out until it is refreshed or 301'd.
 */
export const BASKETBALL_HUB_EXCLUDED_SLUGS = [
  "houston-rockets-vs-oklahoma-city-thunder-match-player-stats",
] as const;

const BASKETBALL_HUB_EXCLUDED = new Set<string>(BASKETBALL_HUB_EXCLUDED_SLUGS);

/** True when the hub for `subcategorySlug` leaves this comparison out. */
export function isSubcategoryHubExcluded(subcategorySlug: string, comparisonSlug: string): boolean {
  return subcategorySlug === "basketball" && BASKETBALL_HUB_EXCLUDED.has(comparisonSlug);
}
