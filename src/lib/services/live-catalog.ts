/**
 * Every comparison page that is live right now, with the names it goes by.
 *
 * Search and the AI connector used to ask the database only, and fell back to
 * the bundled sample catalog when it had no match. That suggested pages that
 * do not exist (roth-ira-vs-401k answers 404) and missed live in-repo pages.
 * This list holds published rows plus in-repo editorial pages, and sample
 * pages only where no database is configured (local dev, CI), because there
 * they are the dataset.
 */

import { getPrisma } from "@/lib/db/prisma";
import { canonicalComparisonWhere } from "@/lib/db/canonical-comparisons";
import { isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isEditorialCompareSlug, listEditorialComparisons } from "@/lib/data/editorial-compares";
import { isFactCheckedPage, toLiveCard } from "@/lib/comparison/live-page";
import { isThinCompareNoindex } from "@/lib/seo/thin-compare-noindex";
import { isCleanSlug, isDegenerateComparisonSlug } from "@/lib/utils/slugify";
import { hasAllWords, matchSide, pairScore } from "@/lib/search/comparison-names";
import { parsedEntityTokens, parsedSlugForQuery } from "@/lib/search/did-you-mean";
import { getAllMockSlugs, getMockComparison } from "./mock-data";

export interface LiveComparison {
  slug: string;
  title: string;
  category: string;
  viewCount: number;
  shortAnswer: string | null;
  entities: { name: string; slug: string }[];
}

const CATALOG_TTL_MS = 60_000;
let memo: { expires: number; catalog: LiveComparison[] } | null = null;

/** For tests: forget the catalog held in memory. */
export function resetLiveCatalog(): void {
  memo = null;
}

/** The /compare route 404s or redirects anything else, whatever its status says. */
function canRender(row: LiveComparison): boolean {
  return row.entities.length >= 2 && isCleanSlug(row.slug) && !isDegenerateComparisonSlug(row.slug);
}

function editorialPages(): LiveComparison[] {
  return listEditorialComparisons()
    .filter((page) => !isRedirectedCompareSlug(page.slug))
    .map((page) => ({
      slug: page.slug,
      title: page.title,
      category: page.category || "general",
      viewCount: page.metadata.viewCount ?? 0,
      shortAnswer: page.shortAnswer,
      entities: page.entities.map((entity) => ({ name: entity.name, slug: entity.slug })),
    }));
}

function samplePages(): LiveComparison[] {
  return getAllMockSlugs().flatMap((slug) => {
    const page = isRedirectedCompareSlug(slug) || isEditorialCompareSlug(slug) ? null : getMockComparison(slug);
    if (!page) return [];
    return [{
      slug: page.slug,
      title: page.title,
      category: page.category || "general",
      viewCount: page.metadata.viewCount,
      shortAnswer: page.shortAnswer,
      entities: page.entities.map((entity) => ({ name: entity.name, slug: entity.slug })),
    }];
  });
}

function databaseClient() {
  try {
    return getPrisma();
  } catch {
    return null;
  }
}

function build(rows: LiveComparison[]): LiveComparison[] {
  const pages = new Map(editorialPages().map((page) => [page.slug, page]));
  for (const row of rows) {
    // An in-repo page replaces its stored row, but the row holds the view count.
    const editorial = pages.get(row.slug);
    pages.set(row.slug, editorial ? { ...editorial, viewCount: row.viewCount } : row);
  }
  return [...pages.values()]
    .filter(canRender)
    .map(toLiveCard)
    .sort((a, b) => Number(isThinCompareNoindex(a.slug)) - Number(isThinCompareNoindex(b.slug)) || b.viewCount - a.viewCount);
}

/** Live comparisons, most viewed first. Pages we keep out of Google come last. */
export async function getLiveCatalog(): Promise<LiveComparison[]> {
  if (memo && memo.expires > Date.now()) return memo.catalog;
  const prisma = databaseClient();
  if (!prisma) return build(samplePages());
  try {
    const rows = await prisma.comparison.findMany({
      where: canonicalComparisonWhere(),
      select: {
        slug: true,
        title: true,
        category: true,
        viewCount: true,
        shortAnswer: true,
        entities: {
          select: { entity: { select: { slug: true, name: true } } },
          orderBy: { position: "asc" },
        },
      },
    });
    const catalog = build(
      rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        category: row.category || "general",
        viewCount: row.viewCount,
        shortAnswer: row.shortAnswer,
        entities: row.entities.map((side) => ({ name: side.entity.name, slug: side.entity.slug })),
      })),
    );
    memo = { expires: Date.now() + CATALOG_TTL_MS, catalog };
    return catalog;
  } catch (e) {
    // In-repo pages render without the database. Anything else might not be live.
    console.warn("Live comparison catalog failed, using in-repo pages only:", e);
    return memo?.catalog ?? build([]);
  }
}

/** Live comparisons for a search, best match first. Never returns a page that does not exist. */
export async function searchLiveCatalog(query: string, limit: number): Promise<LiveComparison[]> {
  const catalog = await getLiveCatalog();
  const lower = query.toLowerCase().trim();
  const slugText = lower.replace(/\s+/g, "-");
  const exactSlug = parsedSlugForQuery(query);
  const tokens = parsedEntityTokens(query);
  const sides = splitPair(query);

  const rank = (page: LiveComparison): number => {
    if (exactSlug && page.slug === exactSlug) return 6;
    const pair = sides ? pairScore(sides[0], sides[1], page) : 0;
    if (pair > 0) return 1 + pair;
    if (tokens && tokens.length > 0 && tokens.every((token) => page.slug.includes(token))) return 2;
    if (
      page.title.toLowerCase().includes(lower) ||
      page.slug.includes(slugText) ||
      page.category.toLowerCase().includes(lower) ||
      hasAllWords(query, page)
    ) {
      return 1;
    }
    return 0;
  };

  return catalog
    .map((page) => ({ page, rank: rank(page) }))
    .filter((hit) => hit.rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, limit)
    .map((hit) => hit.page);
}

function splitPair(query: string): [string, string] | null {
  const parts = query.split(/\s+(?:vs\.?|versus)\s+/i).map((part) => part.trim()).filter(Boolean);
  return parts.length === 2 ? [parts[0], parts[1]] : null;
}

/**
 * The live page about exactly these two things, by any of their ordinary
 * names, or null plus the pages that cover one of them.
 */
export async function findInLiveCatalog(
  itemA: string,
  itemB: string,
  closestLimit: number,
): Promise<{ match: LiveComparison | null; closest: LiveComparison[] }> {
  const catalog = await getLiveCatalog();
  let match: LiveComparison | null = null;
  let best = 0;
  for (const page of catalog) {
    const names = pairScore(itemA, itemB, page);
    // Some matchups have two live pages. Give the one whose facts were checked by hand.
    const score = names > 0 && isFactCheckedPage(page.slug) ? names + 0.5 : names;
    if (score > best) {
      match = page;
      best = score;
    }
  }
  // Search shorthands such as "HBO" for HBO Max.
  const parsed = match ? null : parsedSlugForQuery(`${itemA} vs ${itemB}`);
  match ??= catalog.find((page) => page.slug === parsed) ?? null;
  if (match) return { match, closest: [] };
  const closest = catalog
    .filter((page) => matchSide(itemA, page) || matchSide(itemB, page))
    .slice(0, closestLimit);
  return { match: null, closest };
}

export interface LiveAlternative {
  name: string;
  slug: string;
  comparisonSlug: string;
  comparisonTitle: string;
}

/** What this item is compared against on live pages, with the name and entity slugs it is stored under. */
export async function alternativesInLiveCatalog(
  item: string,
): Promise<{ itemName: string | null; itemSlugs: string[]; alternatives: LiveAlternative[] }> {
  const catalog = await getLiveCatalog();
  const hits = catalog.flatMap((page) => {
    const side = matchSide(item, page);
    return side ? [{ page, ...side }] : [];
  });
  const best = Math.max(0, ...hits.map((hit) => hit.score));
  const itemSlugs = new Set<string>();
  let itemName: string | null = null;
  const alternatives = new Map<string, LiveAlternative>();
  for (const { page, index, score } of hits) {
    if (score < best) continue;
    itemSlugs.add(page.entities[index].slug);
    itemName ??= page.entities[index].name;
    const other = page.entities[index === 0 ? 1 : 0];
    if (alternatives.has(other.name.toLowerCase())) continue;
    alternatives.set(other.name.toLowerCase(), {
      name: other.name,
      slug: other.slug,
      comparisonSlug: page.slug,
      comparisonTitle: page.title,
    });
  }
  return { itemName, itemSlugs: [...itemSlugs], alternatives: [...alternatives.values()] };
}
