/**
 * DAN-2067 — the canonical definition of "a comparison page that actually exists".
 *
 * A comparison row is a real, indexable page only when it is BOTH `published` AND
 * not a redirect source. Filtering on `status: "published"` alone is what put 22
 * redirect URLs into sitemap/1.xml and inflated every published corpus figure
 * (491 claimed vs 469 real pages at the time). Redirect sources keep their `published` row —
 * the archive step is a separate script from the redirect registration, so the two
 * drift apart. See REDIRECTED_COMPARE_SLUGS in @/lib/redirects/compare-redirects.
 *
 * Use these helpers anywhere a comparison is counted, listed, or emitted to a
 * crawler. Do not hand-roll `{ status: "published" }` for comparisons again.
 */
import { REDIRECTED_COMPARE_SLUGS, isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";

/**
 * Prisma `where` clause matching only canonical (200-returning) comparison pages.
 * Merge extra constraints in via the argument — e.g. `canonicalComparisonWhere({ category: "software" })`.
 */
type CanonicalComparisonWhere = { status: "published"; slug: { notIn: string[] } };

export function canonicalComparisonWhere(): CanonicalComparisonWhere;
export function canonicalComparisonWhere<T extends Record<string, unknown>>(
  extra: T
): CanonicalComparisonWhere & T;
export function canonicalComparisonWhere(extra?: Record<string, unknown>) {
  return {
    status: "published" as const,
    slug: { notIn: REDIRECTED_COMPARE_SLUGS },
    ...(extra ?? {}),
  };
}

/**
 * Drop redirect sources from an already-fetched list of comparison rows. Use when
 * the rows come from `$queryRaw` (which cannot take the Prisma `where` above) or
 * are otherwise already in memory.
 */
export function excludeRedirectedComparisons<T>(rows: T[], slugOf: (row: T) => string): T[] {
  return rows.filter((row) => !isRedirectedCompareSlug(slugOf(row)));
}

/**
 * DAN-2112 — the count to fall back on when the DB is unreachable, and the count
 * the static (pages-router) schema emits.
 *
 * Verified 2026-07-14 (post-DAN-2078): all 454 `/compare/` URLs in sitemap/1.xml
 * return a direct 200 — 0 redirects, 0 404s — and both `/api/sitemap.total` and the
 * DB `canonicalComparisonWhere()` count agree at 454. This is the number we may
 * state publicly.
 *
 * It is a FLOOR, never a ceiling: understating the corpus costs us nothing, but
 * overstating it puts a number in front of a journalist that they can disprove by
 * clicking. The site previously advertised `491+` (raw published rows, 22 of them
 * redirect sources) and `500+` (invented) in JSON-LD. Never write a corpus literal
 * anywhere else — import this, or better, count with `canonicalComparisonWhere()`.
 *
 * THIS CONSTANT SHRINKS EVERY TIME A RIVALRY IS CONSOLIDATED. DAN-2078 folded 14
 * duplicate rivalries into their survivors, which retired 14 slugs into
 * REDIRECTED_COMPARE_SLUGS and took the catalog from 468 to 454 — but the constant
 * stayed at 468, so for the life of that deploy the site-wide JSON-LD overstated the
 * corpus by 14 pages. Any PR that adds to `safeConsolidations` must re-run
 * `scripts/dan2067-verify.ts` and bring this number down with it.
 *
 * DAN-346 (2026-07-17) folded the 10-slug "PS5 vs Xbox Series X" keyword-permutation
 * cluster into `ps5-vs-xbox-series-x` (see compare-redirects.ts), retiring 10 more
 * slugs into REDIRECTED_COMPARE_SLUGS. Per the floor invariant in
 * corpus-count-truthfulness.test.ts (`FALLBACK <= 454 - retiredSinceSweep`), the
 * ceiling drops 454 -> 444, so this comes down to 444. It stays a conservative
 * floor: dan2067-verify.ts reports the live canonical catalog at 472 after the fold
 * (the publish cron has grown it well above the pinned sweep), so 444 is safely below.
 *
 * DAN-2078 (2026-07-17) resolved the two held rivalry clusters (NFL/NBA, US/China) by
 * data (scripts/dan2078-facet-check.ts): 5 pure-synonym duplicates retired into their
 * survivors, 5 genuinely facet-distinct pages kept live. That took REDIRECTED_COMPARE_SLUGS
 * 133 -> 138, so per the floor invariant the ceiling drops 444 -> 439 and this comes down
 * to 439. Still conservative: the live canonical catalog is ~472 (publish cron), well above.
 *
 * DAN-2323 (2026-07-17) folded 4 more keyword-suffixed near-duplicates that the
 * enrichment cron minted after the 2026-07-14 sweep (california/texas, japan/china,
 * disney/netflix, nfl-vs-nba-revenue — see compare-redirects.ts). That took
 * REDIRECTED_COMPARE_SLUGS 138 -> 142, so per the floor invariant in
 * corpus-count-truthfulness.test.ts (`FALLBACK <= 454 - (REDIRECTS - 123)`) the
 * ceiling drops 439 -> 435 and this comes down to 435. Still a conservative floor.
 *
 * DAN-2519 (2026-07-21): PATH A Phase 1 archived 261 zero-signal pages (score 20-30,
 * zero views, auto-generated). 435 - 261 = 174. Ceiling at this point is still 435
 * (454 - 19 retiredSinceSweep), so 174 is well within bounds.
 *
 * DAN-2520 (2026-07-21): PATH A Phase 2 archived 4 low-signal pages (score 20, noindex
 * tier: netflix-vs-disney, notion-vs-clickup, shein-vs-amazon-haul, spotify-vs-apple-music).
 * 174 - 4 = 170. Ceiling unchanged at 435.
 *
 * DAN-2522 (2026-07-21): PATH A Phase 3 — 11 reverse-dup pairs resolved via 301 redirects.
 * First restored 4 survivor slugs (disney-vs-netflix, clickup-vs-notion, amazon-haul-vs-shein,
 * apple-music-vs-spotify) that Phase 1 accidentally archived (they scored 20/noindex but are
 * redirect targets). Then archived 7 newly-retired redirect sources; the 4 Phase-2 slugs were
 * already archived. Net: 170 + 4 restored − 7 newly archived = 167. REDIRECTED_COMPARE_SLUGS
 * grows 131 → 142 (+11), so ceiling drops 435 → 424 per the floor invariant. 167 ≤ 424 ✓
 *
 * Dec 2026: 8 live same-intent duplicates (4 MacBook Air vs Pro variants, DDR5/DDR4,
 * iPhone 18 Pro/Air, Korean/Vietnam War, MacBook Pro 14 vs 16 inch) folded into
 * survivors in compare-redirects.ts. 167 − 8 = 159.
 *
 * Dec 23 2026: 5 more same-pair duplicates (china-vs-us, brave-vs-duckduckgo-browser,
 * delta-vs-united-airlines, masters-vs-phd, mba-vs-masters-degree) folded into their
 * survivors. 159 − 5 = 154.
 *
 * Dec 24 2026: hostinger-vs-bluehost and siteground-vs-hostinger redirect again, to editorial
 * pages that are live. Both were archived long ago, so no page is lost, but the floor follows
 * the redirect map: 154 − 2 = 152.
 *
 * Dec 27 2026: monday-vs-asana redirects again, to the editorial asana-vs-monday page that is
 * live. It was archived long ago, so no page is lost: 152 − 1 = 151.
 */
export const CANONICAL_COMPARISON_COUNT_FALLBACK = 151;
