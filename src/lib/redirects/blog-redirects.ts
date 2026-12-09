/**
 * Blog redirects for retired duplicate slugs.
 *
 * Source of truth for 301 redirects from archived blog articles to their
 * canonical successors. Wired into next.config.ts via the redirects() async
 * function so Next.js handles them server-side before route resolution.
 *
 * Origin: DAN-452 — consolidating 91 macbook-pro-weight near-duplicates
 * (cannibalization fix) into a single canonical post. Extended under DAN-453
 * to absorb a second cluster of macbook-weight (no "-pro-") near-duplicates
 * that bypassed the original prefix net. Drift-swept again on 2026-05-07
 * after the cron produced 29 more dupes between merge-gate (DAN-438) and
 * dedup-gate (DAN-520) deploys. Extended under DAN-868 to consolidate the
 * Mercedes-Benz alternatives/competitors cluster (DAN-347 audit P1 #7 —
 * audit said 7 dupes, reality was 75). The arrays below mirror the current
 * archived state in the DB.
 *
 * Extended under DAN-871 to absorb the "US vs China GDP 2026" thin blog
 * cluster (DAN-347 audit P1 #7 — audit said "GDP comparisons", reality
 * = 44 dupes, all 0 views). Canonical target for this cluster is the
 * existing published Comparison row at `/compare/us-vs-china-gdp-comparison-2026`
 * (DAN-608 2-way schema), not a blog post.
 */

export type BlogRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

const MACBOOK_PRO_WEIGHT_CANONICAL =
  "/blog/macbook-pro-weight-2025-2026-complete-specs-comparison-guide";

// macbook-pro-weight-* + macbook-pro-14-* + macbook-pro-2024-* +
// macbook-pro-models-weight-* clusters, all collapsed to the canonical.
const MACBOOK_PRO_WEIGHT_DUPES: string[] = [
  "macbook-pro-14-inch-vs-16-inch-weight-2024-2025-2026-specs-compared",
  "macbook-pro-14-inch-vs-16-inch-weight-2024-2026-models-compared",
  "macbook-pro-14-inch-vs-16-inch-weight-comparison-2024-2025-2026-models",
  "macbook-pro-14-inch-vs-16-inch-weight-comparison-2024-2026-models",
  "macbook-pro-14-inch-vs-16-inch-weight-comparison-2024-2026-which-is-right-for-yo",
  "macbook-pro-14-inch-vs-16-inch-weight-comparison-2024-2026-which-size-is-right",
  "macbook-pro-14-inch-vs-16-inch-weight-size-performance-comparison-2024-2026",
  "macbook-pro-14-inch-vs-16-inch-weight-size-specs-compared-2024-2026",
  "macbook-pro-14-inch-vs-16-inch-weight-size-specs-comparison-2024-2026",
  "macbook-pro-14-inch-vs-16-inch-weight-specs-in-2026-complete-guide",
  "macbook-pro-14-vs-16-inch-weight-comparison-2024-2026-models-explained",
  "macbook-pro-14-vs-16-inch-weight-comparison-2024-2026-which-is-lighter",
  "macbook-pro-14-vs-16-inch-weight-size-comparison-2024-2026-models",
  "macbook-pro-14-vs-16-inch-weight-size-specs-comparison-2024-2026",
  "macbook-pro-14-vs-16-inch-weight-specs-2024-2026",
  "macbook-pro-14-vs-16-inch-weight-specs-2024-2026-comparison",
  "macbook-pro-14-vs-16-inch-weight-specs-comparison-2024-2026",
  "macbook-pro-14-vs-16-inch-weight-specs-which-to-choose-in-2026",
  "macbook-pro-2024-2025-weight-compared-to-previous-models-why-it-matters",
  "macbook-pro-2024-2025-weight-comparison-why-apples-models-got-heavier",
  "macbook-pro-2024-2025-weight-comparison-why-its-heavier-than-previous-models",
  "macbook-pro-2024-2025-weight-comparison-why-newer-models-weigh-more",
  "macbook-pro-2024-weight-compared-to-previous-models-why-did-apple-make-them-heav",
  "macbook-pro-models-weight-2026-complete-specs-guide",
  "macbook-pro-weight-2024-2025-complete-model-comparison-why-it-matters",
  "macbook-pro-weight-2024-2025-how-modern-models-compare-to-previous-generations",
  "macbook-pro-weight-2024-2025-how-new-models-compare-to-previous-generations",
  "macbook-pro-weight-2024-2025-why-new-models-are-heavier-how-they-compare",
  "macbook-pro-weight-2024-2026-complete-model-comparison-guide",
  "macbook-pro-weight-2024-2026-complete-model-comparison-specs",
  "macbook-pro-weight-2024-2026-complete-specs-comparison-guide",
  "macbook-pro-weight-2024-2026-complete-specs-for-all-models",
  "macbook-pro-weight-2024-2026-complete-specs-model-comparison",
  "macbook-pro-weight-2025-2026-all-current-models-compared",
  "macbook-pro-weight-2025-2026-complete-comparison-of-all-current-models",
  "macbook-pro-weight-2025-2026-complete-guide-to-all-models",
  "macbook-pro-weight-2025-2026-complete-model-comparison-guide",
  "macbook-pro-weight-2025-2026-complete-specs-for-all-models",
  "macbook-pro-weight-2025-2026-complete-specs-for-every-model",
  "macbook-pro-weight-2025-2026-complete-specs-model-comparison",
  "macbook-pro-weight-2025-2026-current-models-compared",
  "macbook-pro-weight-2026-a-complete-comparison-of-current-models",
  "macbook-pro-weight-2026-all-current-models-compared",
  "macbook-pro-weight-2026-all-current-models-compared-specs",
  "macbook-pro-weight-2026-all-models-compared-and-specs",
  "macbook-pro-weight-2026-all-models-compared-in-pounds",
  "macbook-pro-weight-2026-all-models-compared-specifications",
  "macbook-pro-weight-2026-complete-guide-to-all-current-models",
  "macbook-pro-weight-2026-complete-guide-to-all-models",
  "macbook-pro-weight-2026-complete-guide-to-current-models",
  "macbook-pro-weight-2026-complete-guide-to-m5-models",
  "macbook-pro-weight-2026-complete-spec-comparison-of-all-models",
  "macbook-pro-weight-2026-complete-specs-for-14-inch-16-inch-models",
  "macbook-pro-weight-2026-complete-specs-for-all-current-models",
  "macbook-pro-weight-2026-m5-and-m5-max-models-compared",
  "macbook-pro-weight-all-2024-2026-models-compared",
  "macbook-pro-weight-by-model-2024-2025-2026-comparison-guide",
  "macbook-pro-weight-by-model-2024-2025-and-2026-comparison-guide",
  "macbook-pro-weight-by-model-2024-2025-and-2026-specs-compared",
  "macbook-pro-weight-by-model-2024-2026-complete-breakdown",
  "macbook-pro-weight-by-model-2024-2026-complete-comparison-guide",
  "macbook-pro-weight-by-model-2024-2026-complete-specifications-guide",
  "macbook-pro-weight-by-model-2024-2026-complete-specs-comparison",
  "macbook-pro-weight-by-model-2024-2026-complete-specs-guide",
  "macbook-pro-weight-by-model-2024-2026-specs-compared",
  "macbook-pro-weight-by-model-2024-2026-specs-comparison",
  "macbook-pro-weight-compared-2024-2026-models-vs-previous-generations",
  "macbook-pro-weight-comparison-2024-2025-2026-models",
  "macbook-pro-weight-comparison-2024-2025-2026-models-analyzed",
  "macbook-pro-weight-comparison-2024-2025-2026-models-explained",
  "macbook-pro-weight-comparison-2024-2025-and-2026-models",
  "macbook-pro-weight-comparison-2024-2025-and-2026-models-analyzed",
  "macbook-pro-weight-comparison-2024-2025-and-2026-models-explained",
  "macbook-pro-weight-comparison-2024-2025-models-vs-previous-generations",
  "macbook-pro-weight-comparison-2024-2025-why-apples-models-got-heavier",
  "macbook-pro-weight-comparison-2024-2026-all-models-analyzed",
  "macbook-pro-weight-comparison-2024-2026-all-models-explained",
  "macbook-pro-weight-comparison-2024-2026-all-models-ranked",
  "macbook-pro-weight-comparison-2024-2026-all-models-spec-guide",
  "macbook-pro-weight-comparison-2024-2026-all-models-specs",
  "macbook-pro-weight-comparison-2024-2026-all-models-specs-guide",
  "macbook-pro-weight-comparison-2024-2026-all-models-specs-portability-guide",
  "macbook-pro-weight-comparison-2024-2026-every-model-analyzed",
  "macbook-pro-weight-comparison-2024-2026-how-new-models-stack-up",
  "macbook-pro-weight-comparison-2024-2026-latest-models-analyzed",
  "macbook-pro-weight-comparison-2024-2026-latest-models-specs",
  "macbook-pro-weight-comparison-2024-2026-models-explained",
  "macbook-pro-weight-comparison-2024-2026-models-guide",
  "macbook-pro-weight-comparison-2024-2026-models-specs",
  "macbook-pro-weight-comparison-2024-2026-which-model-is-lightest",
  "macbook-pro-weight-comparison-2024-2026-which-model-is-right-for-you",
  "macbook-pro-weight-comparison-2024-2026-why-the-latest-models-changed",
  "macbook-pro-weight-comparison-2025-2026-all-current-models",
  "macbook-pro-weight-comparison-2025-2026-all-current-models-analyzed",
  "macbook-pro-weight-comparison-2025-2026-all-current-models-explained",
  "macbook-pro-weight-comparison-2025-2026-all-current-models-specs",
  "macbook-pro-weight-comparison-2025-2026-all-models-analyzed",
  "macbook-pro-weight-comparison-2025-2026-all-models-explained",
  "macbook-pro-weight-comparison-2025-2026-all-models-ranked",
  "macbook-pro-weight-comparison-2025-2026-complete-guide-to-current-models",
  "macbook-pro-weight-comparison-2026-all-current-models",
  "macbook-pro-weight-comparison-2026-all-current-models-analyzed",
  "macbook-pro-weight-comparison-2026-all-current-models-explained",
  "macbook-pro-weight-comparison-2026-all-current-models-specs",
  "macbook-pro-weight-comparison-2026-all-models-analyzed",
  "macbook-pro-weight-comparison-2026-all-models-and-specs",
  "macbook-pro-weight-comparison-2026-m5-pro-vs-m5-max-models",
  "macbook-pro-weight-comparison-all-2024-2026-models-explained",
  "macbook-pro-weight-guide-2024-2026-all-current-models-compared",
  "macbook-pro-weight-guide-2024-2026-all-models-compared",
  "macbook-pro-weight-guide-2024-2026-all-models-compared-in-pounds",
  "macbook-pro-weight-guide-2024-2026-which-model-is-right-for-you",
  "macbook-pro-weight-guide-2026-all-models-compared-in-pounds",
  "macbook-pro-weight-specs-2024-2026-all-models-compared-in-pounds",
];

// DAN-453: macbook-weight-* / macbook-models-weight-* (no "-pro-" segment)
// — second cluster auto-generated after DAN-452 ran. Same intent as the
// canonical, redirected accordingly.
const MACBOOK_WEIGHT_DUPES: string[] = [
  "macbook-models-weight-comparison-2026-which-is-lightest",
  "macbook-models-weight-comparison-2026-which-is-right-for-you",
  "macbook-weight-2026-complete-comparison-of-all-models",
  "macbook-weight-2026-complete-comparison-of-m5-pro-max-air-models",
  "macbook-weight-2026-complete-guide-to-all-models",
  "macbook-weight-2026-complete-guide-to-m5-models",
  "macbook-weight-2026-complete-guide-to-m5-pro-air-models",
  "macbook-weight-2026-complete-guide-to-new-model-specs-comparisons",
  "macbook-weight-2026-complete-guide-to-new-models",
  "macbook-weight-2026-complete-specs-comparison-guide-for-all-models",
  "macbook-weight-2026-complete-specs-for-all-models",
  "macbook-weight-2026-complete-specs-for-m5-models",
  "macbook-weight-2026-complete-specs-for-m5-pro-m5-max-air-models",
  "macbook-weight-2026-full-specs-comparison-of-all-new-models",
  "macbook-weight-2026-how-heavy-are-the-new-m5-models",
  "macbook-weight-2026-how-light-are-apples-new-m5-models",
  "macbook-weight-2026-how-light-are-the-new-m5-models",
  "macbook-weight-2026-m5-models-compared-specs-guide",
  "macbook-weight-comparison-2025-2026-every-model-analyzed",
  "macbook-weight-comparison-2026-air-vs-pro-models",
  "macbook-weight-comparison-2026-all-current-models-ranked-by-portability",
  "macbook-weight-comparison-2026-every-apple-model-ranked",
  // Drift sweep 2026-05-23: 14 additional slugs archived by consolidation script
  "macbook-models-weight-comparison-2025-2026-which-apple-laptop-is-lightest",
  "macbook-pro-weight-2024-2026-complete-guide-to-all-current-models",
  "macbook-pro-weight-2024-2026-complete-guide-to-all-models-in-pounds",
  "macbook-pro-weight-2025-2026-all-models-compared",
  "macbook-pro-weight-2026-all-models-compared-specs",
  "macbook-pro-weight-comparison-2024-2025-and-2026-models-guide",
  "macbook-pro-weight-comparison-2024-2026-all-current-models",
  "macbook-pro-weight-comparison-2024-2026-all-current-models-specs",
  "macbook-pro-weight-comparison-2024-2026-every-model-explained",
  "macbook-pro-weight-comparison-2025-2026-all-models-specs",
  "macbook-weight-comparison-2025-2026-air-vs-pro-models-detailed",
  "macbook-weight-comparison-2025-2026-find-your-perfect-model",
  "macbook-weight-comparison-2025-2026-which-apple-laptop-is-lightest",
  "macbook-weight-comparison-2026-all-models-ranked-by-portability",
];

// DAN-868: Mercedes-Benz alternatives/competitors cluster (DAN-347 audit P1
// #7). Canonical retained = the most descriptive published slug at the time
// of consolidation. Slugs listed mirror the DB rows archived by
// scripts/dan-868-consolidate-mercedes.mjs.
//
// DAN-1370 (child of DAN-1365 §B) — VERIFIED no redirect change needed.
// The recs doc for "audi competitors luxury cars 2026" (320 vol) endorsed a
// pos-15 `top-mercedes-benz-alternatives-in-2026-*` page as a NEW canonical and
// asked to 301 four `mercedes-benz-competitors-*` / `top-alternatives-*` /
// `best-alternatives-*` near-dups into it. But this is stale Semrush data:
// every one of those slugs — including each `top-mercedes-benz-alternatives-
// in-2026-*` variant (lines below) — is ALREADY a 308 dupe folded into
// MERCEDES_CANONICAL by DAN-868. Live checks 2026-06-22: the canonical is 200;
// the proposed survivor and all four near-dups are 308 → canonical. Recs
// caveat resolved exactly like DAN-1369 #1: the established canonical holds all
// inbound equity (75 dupes point at it; a 308 source has none), so repointing
// to the pos-15 slug would only create a redirect chain. §B's redirect
// consolidation is therefore complete; the only DAN-1370 change is the
// survivor retitle to cover "competitors" (scripts/dan-1370-retitle-mercedes-
// survivor.ts, shipped via publish-editorial.yml — same path as §C/DAN-1369).
const MERCEDES_CANONICAL =
  "/blog/mercedes-benz-alternatives-in-2026-best-luxury-cars-brands-to-consider";

const MERCEDES_DUPES: string[] = [
  "mercedes-benz-competitors", // bare short slug missed in DAN-868 consolidation (DAN-1738 follow-up)
  "alternatives-to-mercedes-top-luxury-car-options-for-every-budget",
  "best-alternatives-to-mercedes-benz-luxury-cars-worth-considering-in-2024",
  "best-mercedes-alternatives-2024-luxury-cars-that-compete-with-every-mercedes-cla",
  "best-alternatives-to-mercedes-luxury-cars-that-compete-with-every-class",
  "best-alternatives-to-mercedes-in-2026-luxury-performance-options",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-performance-options",
  "best-alternatives-to-mercedes-in-2026-complete-buyers-guide",
  "mercedes-benz-competitors-in-2026-the-ultimate-luxury-car-guide",
  "mercedes-benz-competitors-in-2026-the-ultimate-luxury-car-rivals",
  "mercedes-benz-competitors-2026-best-luxury-car-alternatives",
  "mercedes-benz-competitors-2026-top-luxury-car-alternatives-to-consider",
  "mercedes-benz-competitors-in-2026-the-best-luxury-cars-to-consider",
  "mercedes-benz-competitors-in-2026-top-luxury-car-alternatives",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-worth-considering",
  "best-alternatives-to-mercedes-benz-in-2026-complete-buyers-guide",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-sedans-suvs",
  "mercedes-benz-competitors-2026-the-ultimate-luxury-car-rivals-guide",
  "mercedes-benz-competitors-2026-top-luxury-car-rivals-compared",
  "mercedes-benz-competitors-top-luxury-car-rivals-in-2026",
  "best-mercedes-alternatives-in-2026-luxury-performance-competitors",
  "mercedes-benz-competitors-in-2026-top-luxury-car-rivals-compared",
  "mercedes-benz-competitors-top-luxury-car-alternatives-in-2026",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-cars-that-match-or-beat-the-co",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-sedans-suvs-sports-cars",
  "mercedes-benz-competitors-in-2026-the-best-luxury-car-alternatives",
  "mercedes-benz-competitors-2026-top-luxury-car-alternatives-compared",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-value-compared",
  "best-mercedes-alternatives-in-2026-luxury-performance-value",
  "best-mercedes-benz-competitors-in-2026-luxury-cars-worth-considering",
  "mercedes-benz-competitors-in-2026-best-luxury-car-alternatives",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-that-rival-the-three-pointed",
  "mercedes-benz-competitors-in-2026-top-luxury-car-rivals-to-consider",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-brands-worth-considering",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-suvs-to-consider",
  "mercedes-benz-competitors-best-luxury-car-alternatives-in-2026",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-cars-compared",
  "mercedes-benz-alternatives-in-2026-top-luxury-car-options-to-consider",
  "mercedes-benz-competitors-the-best-luxury-cars-to-compare-in-2026",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-sedans-suvs-compared",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-cars-worth-considering",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-cars-worth-considering",
  "mercedes-benz-competitors-in-2026-top-luxury-car-rivals-you-should-consider",
  "top-mercedes-benz-alternatives-in-2026-luxury-cars-worth-considering",
  "top-mercedes-benz-alternatives-in-2026-luxury-sedans-suvs-worth-considering",
  "mercedes-benz-alternatives-2026-top-luxury-affordable-car-options",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-sedans-worth-considering",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-vehicles-worth-considering",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-sedans-suvs-compared",
  "mercedes-benz-competitors-in-2026-the-top-luxury-car-brands-compared",
  "mercedes-benz-competitors-in-2026-the-best-luxury-cars-compared",
  "mercedes-benz-competitors-the-best-luxury-cars-to-consider-in-2026",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-cars-worth-your-money",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-that-compete-save-you-money",
  "mercedes-benz-competitors-top-luxury-car-brands-to-consider-in-2026",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-sedans-performance-cars",
  "top-mercedes-benz-alternatives-in-2026-best-luxury-cars-to-consider",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-car-buyers-guide",
  "top-mercedes-benz-alternatives-in-2026-best-luxury-car-competitors",
  "mercedes-benz-competitors-the-top-luxury-car-rivals-in-2026",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-performance-value",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-car-options-compared",
  "top-mercedes-benz-alternatives-in-2026-luxury-brands-worth-considering",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-to-consider",
  "best-mercedes-benz-alternatives-in-2026-luxury-cars-worth-comparing",
  "best-mercedes-alternatives-in-2026-luxury-performance-options",
  "best-mercedes-benz-alternatives-in-2026-luxury-performance-value",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-brands-compared",
  "mercedes-benz-competitors-in-2026-the-top-luxury-car-rivals-you-should-know",
  "best-alternatives-to-mercedes-in-2026-luxury-sedans-suvs-performance-cars",
  "best-alternatives-to-mercedes-in-2026-luxury-cars-worth-considering",
  "best-mercedes-alternatives-in-2026-luxury-cars-worth-considering",
  "best-alternatives-to-mercedes-benz-in-2026-luxury-sedans-brands-compared",
  "top-alternatives-to-mercedes-benz-in-2026-luxury-performance-competitors",
  "top-mercedes-benz-alternatives-in-2026-luxury-sedans-suvs-compared",
];

const macbookRedirects: BlogRedirect[] = [
  ...MACBOOK_PRO_WEIGHT_DUPES,
  ...MACBOOK_WEIGHT_DUPES,
].map((slug) => ({
  source: `/blog/${slug}`,
  destination: MACBOOK_PRO_WEIGHT_CANONICAL,
  permanent: true,
}));

// DAN-1369 (child of DAN-1365 §C): split the MacBook *Air* weight query
// ("macbook air weight", 2,400 vol / pos 24) out of the MacBook *Pro* hub it
// was cannibalizing. This keeps TWO distinct survivors — the Pro hub above
// (MACBOOK_PRO_WEIGHT_CANONICAL, retitled Pro-specific by
// scripts/dan-1369-consolidate-macbook-air-weight.mjs) and the Air hub below.
//
// Canonical decision (recs caveat #1): the recs doc proposed an "-all-models-
// analyzed" Pro survivor, but that slug is already a 308 dupe folded into
// MACBOOK_PRO_WEIGHT_CANONICAL (live 200, ~190 dupes already point at it).
// Repointing would create a redirect chain, so we KEEP the established Pro
// canonical and only split out the Air cluster here. Single hop, no chains.
//
// Entity verification (recs caveat #2): the four macbook-air-weight-* sources
// render <title> "MacBook Air Weight …" (Air-primary). The two apple-macbook-*
// sources are generic "all models / which is lightest" rankings — folded into
// the Air hub because the Air is the weight/portability leader and the Air
// survivor ("which model is right for you") is the broad decision page.
const MACBOOK_AIR_WEIGHT_CANONICAL =
  "/blog/macbook-air-weight-comparison-2025-2026-which-model-is-right-for-you";

const MACBOOK_AIR_WEIGHT_DUPES: string[] = [
  "macbook-air-weight-2025-2026-complete-specs-for-all-current-models",
  "macbook-air-weight-comparison-2025-2026-all-current-models",
  "macbook-air-weight-comparison-2025-2026-all-current-models-explained",
  "macbook-air-weight-comparison-2025-2026-which-model-should-you-choose",
  "apple-macbook-models-weight-comparison-2025-2026-which-is-lightest",
  "apple-macbook-weight-comparison-2025-2026-all-models-ranked",
];

const macbookAirRedirects: BlogRedirect[] = MACBOOK_AIR_WEIGHT_DUPES.map(
  (slug) => ({
    source: `/blog/${slug}`,
    destination: MACBOOK_AIR_WEIGHT_CANONICAL,
    permanent: true,
  })
);

// DAN-871: "US vs China GDP 2026" thin cluster collapsed onto the
// existing Comparison row, not a blog post — these dupes are spammy
// narrative cron output, the structured comparison page is the canonical.
// NOTE (DAN-1154): the canonical route is /compare/{slug}, NOT /vs/{slug}.
// There is no /vs route — /vs/* only 301-aliases a hardcoded handful of
// slugs in vs-redirects.ts, and this GDP slug is not among them, so a
// /vs/ destination would 404. The live page is /compare/... (HTTP 200,
// self-canonical = /compare/...), so we redirect there single-hop.
const GDP_US_CHINA_CANONICAL = "/compare/us-vs-china-gdp-comparison-2026";

const GDP_US_CHINA_DUPES: string[] = [
  "us-vs-china-gdp-comparison-2026-economic-leaders-face-off",
  "us-vs-china-gdp-comparison-2026-economic-powerhouses-face-off",
  "us-vs-china-gdp-comparison-2026-economic-outlook-and-growth-projections",
  "us-vs-china-gdp-comparison-2026-economic-power-growth-and-global-impact",
  "us-vs-china-gdp-comparison-2026-economic-growth-rankings-analysis",
  "us-vs-china-gdp-comparison-2026-latest-economic-data",
  "us-vs-china-gdp-comparison-2026-economic-powerhouses-head-to-head",
  "us-vs-china-gdp-comparison-2026-whos-leading-the-global-economy",
  "us-vs-china-gdp-comparison-2026-latest-economic-data-and-analysis",
  "us-vs-china-gdp-comparison-2026-which-economy-leads",
  "us-vs-china-gdp-2026-latest-economic-comparison-analysis",
  "us-vs-china-gdp-comparison-2026-who-has-the-larger-economy",
  "us-vs-china-gdp-comparison-2026-the-latest-economic-data",
  "us-vs-china-gdp-comparison-2026-economic-powers-face-off",
  "us-vs-china-gdp-comparison-2026-economic-powers-explained",
  "us-vs-china-gdp-comparison-2026-economic-power-showdown",
  "us-vs-china-gdp-comparison-2026-economic-power-in-the-modern-era",
  "us-vs-china-gdp-comparison-2026-whos-ahead",
  "us-vs-china-gdp-comparison-2026-latest-economic-data-analysis",
  "us-vs-china-gdp-2026-economic-power-comparison-projections",
  "us-vs-china-gdp-comparison-2026-economic-breakdown-and-outlook",
  "us-vs-china-gdp-comparison-2026-whos-really-ahead",
  "us-vs-china-gdp-comparison-2026-economic-powers-in-focus",
  "us-vs-china-gdp-comparison-2026-economic-superpowers-face-off",
  "us-vs-china-gdp-comparison-2026-nominal-vs-ppp-analysis",
  "us-vs-china-gdp-comparison-2026-economic-powers-ranked",
  "us-vs-china-gdp-comparison-2026-economic-superpowers-head-to-head",
  "us-vs-china-gdp-comparison-2026-latest-economic-figures",
  "us-vs-china-gdp-2026-economic-powerhouses-compared",
  "us-vs-china-gdp-comparison-2026-economic-powerhouses-ranked",
  "us-vs-china-gdp-comparison-2026-economic-power-face-off",
  "us-vs-china-gdp-comparison-2026-economic-power-and-projections",
  "us-vs-china-gdp-comparison-2026-economic-power-growth-outlook",
  "us-vs-china-gdp-comparison-2026-economic-outlook-key-metrics",
  "us-vs-china-gdp-comparison-2026-economic-power-and-growth-trends",
  "us-vs-china-nominal-gdp-2026-economic-comparison-projections",
  "us-vs-china-nominal-gdp-2026-economic-comparison-analysis",
  "us-vs-china-nominal-gdp-2026-who-has-the-larger-economy",
  "us-vs-china-nominal-gdp-2026-economic-comparison",
  "us-vs-china-nominal-gdp-2026-which-economy-is-larger",
  "us-vs-china-nominal-gdp-2026-economic-comparison-outlook",
  "us-vs-china-nominal-gdp-2026-latest-economic-comparison",
  "china-vs-usa-gdp-comparison-2026-economic-powerhouses-face-off",
  "china-vs-us-gdp-comparison-2026-economic-power-face-off",
];

const gdpRedirects: BlogRedirect[] = GDP_US_CHINA_DUPES.map((slug) => ({
  source: `/blog/${slug}`,
  destination: GDP_US_CHINA_CANONICAL,
  permanent: true,
}));

const mercedesRedirects: BlogRedirect[] = MERCEDES_DUPES.map((slug) => ({
  source: `/blog/${slug}`,
  destination: MERCEDES_CANONICAL,
  permanent: true,
}));

// DAN-1425 / DAN-1509: `6-month-revenue-report` was excluded from on-site
// publication by CML (specific revenue figures are company-confidential), so
// the page never existed and the route 404s. The dev.to repost
// (article 3513508) still carries canonical_url ->
// https://aversusb.net/blog/6-month-revenue-report, so Google sees a canonical
// pointing at a 404. The dev.to API strip is human-gated (no DEV Community API
// key — DAN-158 holds only an OAuth secret). This 301 resolves the leak from
// our own host instead: a canonical that 301-redirects makes Google follow the
// hop and consolidate link equity to the live /blog index (HTTP 200) rather
// than a dead 404. No confidential content is exposed. Single-hop to /blog.
const cmlExcludedRedirects: BlogRedirect[] = [
  {
    source: "/blog/6-month-revenue-report",
    destination: "/blog",
    permanent: true,
  },
];

// Dec 2026 (Google AI optimization guide, updated Dec 2): "don't create separate
// pages for every query or fan-out variation" — that is scaled content abuse.
// These same-intent blog clusters were all live, self-canonical and indexable.
// Survivor = the answer-first page, else the one with the most GSC impressions
// (Sep 7 – Dec 2 2026). Capital One personal loans folds into the page that
// states the current fact (no personal loans) rather than the higher-traffic one.
const SAME_INTENT_CLUSTERS_DEC2026: Record<string, string[]> = {
  "macbook-pro-thickness-2024-2026-how-the-latest-models-compare": [
    "macbook-pro-thickness-2024-2026-complete-specs-model-comparison",
    "macbook-pro-thickness-2024-2026-full-model-comparison",
    "macbook-pro-thickness-2024-2026-complete-guide-to-all-current-models",
    "macbook-pro-thickness-2024-2026-complete-specs-comparison",
    "macbook-pro-thickness-2024-2026-latest-models-compared",
    "macbook-pro-thickness-comparison-2024-2025-2026-models-explained",
    "macbook-pro-thickness-2024-2026-complete-model-comparison",
  ],
  "mastercard-vs-american-express-credit-cards-2026-comparison-guide": [
    "mastercard-vs-american-express-consumer-credit-cards-comparison-2026",
    "mastercard-vs-american-express-credit-cards-2026-complete-consumer-comparison",
    "mastercard-vs-american-express-complete-credit-card-comparison-2026",
    "mastercard-vs-american-express-2026-credit-card-comparison-guide",
    "mastercard-vs-american-express-2026-consumer-credit-card-comparison-guide",
  ],
  "does-capital-one-have-zelle": ["does-capital-one-have-zelle-in-2026-features-compared-to-chase"],
  "does-capital-one-do-personal-loans": [
    "does-capital-one-offer-personal-loans-in-2026-compare-capital-one-vs-chase-disco",
  ],
  "best-project-management-software-2026-asana-vs-monday-vs-clickup": [
    "best-project-management-software-2026",
    "best-project-management-software-2026-jira-monday-asana-compared",
  ],
  "most-advanced-fighter-jets-in-2026-top-5-global-air-superiority-leaders": [
    "most-advanced-fighter-jets-in-2026-a-comprehensive-ranking",
    "most-advanced-fighter-jets-in-2026-top-global-air-combat-aircraft",
  ],
  // Dec 9 2026: same "best streaming services 2026" query; the survivor is the
  // sourced Dec rewrite (best-streaming-2026-blog.ts).
  "best-streaming-services-of-2026-top-picks-for-movies-tv-sports": [
    "best-streaming-services-in-2026-top-picks-for-every-budget-interest",
    "the-best-streaming-services-in-2026-your-complete-guide-to-cutting-cable",
  ],
  "does-walmart-take-apple-pay": ["does-walmart-accept-apple-pay-in-2026-complete-payment-guide"],
  "best-vpn-services-2026-complete-comparison-guide": ["best-vpn-services-2026"],
  "best-web-hosting-providers-2026-speed-price-support-compared": ["best-web-hosting-providers-2026"],
  "delta-skymiles-vs-united-mileageplus-which-is-worth-more-2026": [
    "delta-skymiles-vs-united-mileageplus-2026-which-loyalty-program-wins",
  ],
  "does-chase-bank-offer-personal-loans": [
    "does-chase-bank-offer-personal-loans-in-2026-complete-guide-vs-capital-one-other",
  ],
  "does-hulu-have-live-sports": ["does-hulu-have-live-sports-in-2026-nfl-nba-mlb-vs-espn-peacock"],
  "does-target-price-match": ["does-target-price-match-complete-policy-guide-2026"],
  "is-samsung-better-than-apple": ["is-samsung-better-than-apple-in-2026-iphone-vs-galaxy-comparison"],
  // Dec 8 2026 blog triage: same-intent posts with no traffic, folded into the stronger one.
  "best-wireless-earbuds-2026-airpods-pro-vs-galaxy-buds-vs-sony-wf-1000xm6": [
    "galaxy-buds-3-vs-sony-wf1000xm6-2026-which-wireless-earbuds-win",
  ],
  "best-website-builders-2026-wix-vs-squarespace-vs-wordpress": [
    "wix-vs-wordpress-2026-which-is-better-for-your-website",
  ],
  "how-to-get-a-cashiers-check": ["what-is-a-cashiers-check"],
  "does-best-buy-price-match-amazon": ["does-best-buy-price-match-amazon-2026-guide", "does-best-buy-do-price-match"],
  "best-ai-assistants-2026-chatgpt-vs-claude-vs-gemini-vs-perplexity": [
    "best-ai-chatbots-2026-chatgpt-vs-claude-vs-gemini-vs-perplexity",
  ],
  // Dec 9 2026: same question ("does Chase own / is it affiliated with Capital One");
  // the rewritten survivor (PR #585) answers both.
  "is-chase-owned-by-capital-one-the-relationship-explained": ["are-chase-and-capital-one-affiliated"],
};

const sameIntentRedirects: BlogRedirect[] = Object.entries(SAME_INTENT_CLUSTERS_DEC2026).flatMap(
  ([survivor, dupes]) =>
    dupes.map((slug) => ({
      source: `/blog/${slug}`,
      destination: `/blog/${survivor}`,
      permanent: true as const,
    })),
);

export const BLOG_REDIRECTS: BlogRedirect[] = [
  ...macbookRedirects,
  ...macbookAirRedirects,
  ...mercedesRedirects,
  ...gdpRedirects,
  ...cmlExcludedRedirects,
  ...sameIntentRedirects,
];

const BLOG_REDIRECT_SOURCES = new Set(BLOG_REDIRECTS.map((r) => r.source));

/** True when /blog/{slug} 301s elsewhere — such slugs must not be listed as pages. */
export function isRedirectedBlogSlug(slug: string): boolean {
  return BLOG_REDIRECT_SOURCES.has(`/blog/${slug}`);
}

const BLOG_REDIRECT_TARGETS = new Map(BLOG_REDIRECTS.map((r) => [r.source, r.destination]));

/** "/blog/<survivor>" when /blog/{slug} redirects, else null. */
export function blogRedirectTarget(slug: string): string | null {
  return BLOG_REDIRECT_TARGETS.get(`/blog/${slug}`) ?? null;
}
