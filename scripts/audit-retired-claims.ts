/**
 * Lists every place a compare page still states a figure we retired.
 *
 * Each slug override in src/lib/data/compare-content-overrides.ts can list the
 * stale figures it replaced (`retiredClaims`). This script loads each of those
 * pages the way /compare/[slug] does, applies the override, and prints every
 * section that still states one, so a page never states one fact two ways.
 *
 * Read-only. Needs a real DATABASE_URL; without one the service falls back to
 * mock fixtures, so the script stops instead of reporting on fake data.
 * Meta descriptions replaced by META_OVERRIDES in src/pages/compare/[slug].tsx
 * still show here, flagged, because the stored row is what this reads.
 *
 *   npm run audit:retired-claims
 *   npm run audit:retired-claims -- --slug mcafee-vs-norton
 */

import { COMPARE_CONTENT_OVERRIDES, applyCompareContentOverride } from "../src/lib/data/compare-content-overrides";
import { findRetiredClaims } from "../src/lib/comparison/retired-claims";

function arg(name: string): string | null {
  const index = process.argv.indexOf(name);
  return index === -1 ? null : process.argv[index + 1] ?? null;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. This audit reads the stored pages, so it needs the real database.");
    process.exit(1);
  }
  const { getComparisonBySlug } = await import("../src/lib/services/comparison-service");
  const only = arg("--slug");
  const slugs = Object.entries(COMPARE_CONTENT_OVERRIDES)
    .filter(([slug, o]) => (o.retiredClaims?.length ?? 0) > 0 && (!only || slug === only))
    .map(([slug]) => slug);

  let pagesWithHits = 0;
  for (const slug of slugs) {
    const stored = await getComparisonBySlug(slug, { throwOnError: true });
    if (!stored) {
      console.log(`\n${slug}: not found`);
      continue;
    }
    const page = applyCompareContentOverride(slug, stored);
    const hits = findRetiredClaims(page, COMPARE_CONTENT_OVERRIDES[slug].retiredClaims ?? []);
    if (hits.length === 0) {
      console.log(`\n${slug}: clean`);
      continue;
    }
    pagesWithHits += 1;
    console.log(`\n${slug}: ${hits.length} stale figure(s) still on the page`);
    for (const hit of hits) {
      const note = hit.section === "meta description" ? " (check META_OVERRIDES)" : "";
      console.log(`  - ${hit.section}${note}: "${hit.claim}" in ${hit.excerpt}`);
    }
  }
  console.log(`\n${slugs.length} page(s) checked, ${pagesWithHits} with stale figures.`);
  process.exit(pagesWithHits > 0 ? 2 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
