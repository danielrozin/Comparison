/**
 * What a /compare page states, for every reader that is not the page itself.
 *
 * A stored comparison row is not what readers see. The page applies the
 * hand-checked corrections (compare-content-overrides.ts) and the metric guard
 * on top of it. The AI connector and the public APIs used to read the row
 * without them, so they quoted prices the page had already replaced
 * (ps5-pro-vs-xbox-series-x: $699 vs $499 against $899.99 vs $799.99).
 *
 * `toLivePage` is the one place that turns the stored row into the page's
 * facts. The page, the connector and the APIs all call it, so a correction
 * reaches all of them at once.
 */

import { presentComparisonMetrics } from "@/lib/comparison/metric-table-guard";
import { applyCompareContentOverride, COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
import { getEditorialAeoOverlay } from "@/lib/data/editorial-aeo-overlays";
import { getEditorialComparison } from "@/lib/data/editorial-compares";
import type { ComparisonPageData } from "@/types";

/** The comparison with the page's corrections applied. Does not mutate the input. */
export function toLivePage<T extends ComparisonPageData>(comparison: T): T {
  return presentComparisonMetrics(applyCompareContentOverride(comparison.slug, comparison));
}

/** True when someone checked this page's facts: a correction, an overlay, or a page written in the repo. */
export function isFactCheckedPage(slug: string): boolean {
  return Boolean(COMPARE_CONTENT_OVERRIDES[slug] || getEditorialAeoOverlay(slug) || getEditorialComparison(slug));
}

export interface LiveCard {
  title: string;
  shortAnswer: string | null;
}

/**
 * Title and short answer as the page states them, for list queries that select
 * only a few columns (llms files, feeds, search excerpts). Same order as the
 * full pipeline: correction, then overlay, then in-repo page, then stored row.
 * live-page.test.ts holds this against `toLivePage` for every slug.
 */
export function toLiveCard<T extends { slug: string; title: string; shortAnswer: string | null }>(
  row: T,
): T & LiveCard {
  const override = COMPARE_CONTENT_OVERRIDES[row.slug];
  const overlay = getEditorialAeoOverlay(row.slug);
  const editorial = getEditorialComparison(row.slug);
  return {
    ...row,
    title: overlay?.title ?? override?.title ?? editorial?.title ?? row.title,
    shortAnswer: override?.shortAnswer || (overlay?.shortAnswer ?? editorial?.shortAnswer ?? row.shortAnswer),
  };
}

/**
 * Version mark for ETags. A correction changes what the page says without
 * touching the stored updatedAt, so a date alone would answer "304 not
 * modified" to a client that still holds the old price.
 */
export function livePageVersion(
  page: Pick<ComparisonPageData, "shortAnswer" | "verdict" | "keyDifferences" | "faqs" | "metadata">,
): string {
  const text = JSON.stringify([page.shortAnswer, page.verdict, page.keyDifferences, page.faqs]);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  const updatedAt = page.metadata?.updatedAt ?? page.metadata?.publishedAt;
  const time = updatedAt ? new Date(updatedAt).getTime() : 0;
  return `${time}-${(hash >>> 0).toString(36)}`;
}
