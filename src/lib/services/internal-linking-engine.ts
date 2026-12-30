/**
 * Internal Linking Engine
 *
 * Multi-signal scoring system that auto-suggests related comparisons.
 * Signals (in priority order):
 *   1. Entity overlap — comparisons sharing an entity with the current one
 *   2. Explicit InternalLink records — manually curated or AI-generated
 *   3. Same category — weighted by viewCount (engagement proxy)
 *   4. Related category — via RELATED_CATEGORIES mapping
 *
 * Falls back to mock-data matching when DB is unavailable.
 */

import type { RelatedComparison, RelatedBlogPost } from "@/types";
import { getRedis } from "./redis";
import {
  getMockComparison,
  getAllMockSlugs,
} from "./mock-data";
import {
  REDIRECTED_COMPARE_SLUGS,
  isRedirectedCompareSlug,
} from "@/lib/redirects/compare-redirects";
import { canonicalComparisonWhere } from "@/lib/db/canonical-comparisons";
import { isNoindexBlogSlug } from "@/lib/redirects/blog-noindex";
import { isRedirectedBlogSlug } from "@/lib/redirects/blog-redirects";
import { findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { blogExcerptFix } from "@/lib/data/blog-fanout-qa";

// Category affinity map (same as InternalLinks component)
const RELATED_CATEGORIES: Record<string, string[]> = {
  sports: ["celebrities"],
  countries: ["military", "economy"],
  technology: ["products", "companies"],
  products: ["technology", "brands"],
  celebrities: ["sports"],
  history: ["military", "countries"],
  military: ["countries", "history"],
  economy: ["countries", "companies"],
  companies: ["brands", "technology", "economy"],
  brands: ["products", "companies"],
  health: ["products"],
  entertainment: ["celebrities"],
  automotive: ["products", "technology"],
  software: ["technology", "companies"],
  finance: ["economy", "companies"],
  education: [],
  travel: ["countries"],
};

// Signal weights
const WEIGHT_ENTITY_OVERLAP = 50;
const WEIGHT_EXPLICIT_LINK = 40;
const WEIGHT_SAME_CATEGORY = 20;
const WEIGHT_RELATED_CATEGORY = 10;
const WEIGHT_VIEW_BOOST_MAX = 15; // log-scaled viewCount bonus

const CACHE_TTL = 600; // 10 min

export interface ScoredLink extends RelatedComparison {
  score: number;
  signals: string[];
}

export interface LinkingEngineInput {
  comparisonId: string;
  slug: string;
  category: string | null;
  entitySlugs: string[]; // slugs of entities in this comparison
}

// ---------------------------------------------------------------------------
// Lazy prisma import
// ---------------------------------------------------------------------------
function getPrismaClient() {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { getPrisma } = require("@/lib/db/prisma");
    return getPrisma();
  } catch {
    return null;
  }
}

async function getFromCache<T>(key: string): Promise<T | null> {
  const redis = getRedis();
  if (!redis) return null;
  try {
    return await redis.get<T>(key);
  } catch {
    return null;
  }
}

async function setCache(key: string, value: unknown, ttl: number): Promise<void> {
  const redis = getRedis();
  if (!redis) return;
  try {
    await redis.set(key, value, { ex: ttl });
  } catch {
    // cache is optional
  }
}

// ---------------------------------------------------------------------------
// Main entry point
// ---------------------------------------------------------------------------

export async function getLinkedComparisons(
  input: LinkingEngineInput,
  limit: number = 12
): Promise<ScoredLink[]> {
  const cacheKey = `linking:${input.slug}:${limit}`;
  const cached = await getFromCache<ScoredLink[]>(cacheKey);
  if (cached) return cached;

  const prisma = getPrismaClient();
  let results: ScoredLink[];

  if (prisma) {
    results = await getLinksFromDb(prisma, input, limit);
  } else {
    results = getLinksFromMock(input, limit);
  }

  if (results.length > 0) {
    await setCache(cacheKey, results, CACHE_TTL);
  }
  return results;
}

// ---------------------------------------------------------------------------
// DB-backed linking
// ---------------------------------------------------------------------------

async function getLinksFromDb(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prisma: any,
  input: LinkingEngineInput,
  limit: number
): Promise<ScoredLink[]> {
  const scored = new Map<string, ScoredLink>();

  const addCandidate = (
    slug: string,
    title: string,
    category: string | null,
    signal: string,
    weight: number,
    viewCount: number = 0
  ) => {
    if (slug === input.slug) return; // exclude self
    const existing = scored.get(slug);
    const viewBoost = viewCount > 0 ? Math.min(Math.log10(viewCount + 1) * 5, WEIGHT_VIEW_BOOST_MAX) : 0;
    if (existing) {
      existing.score += weight;
      if (!existing.signals.includes(signal)) existing.signals.push(signal);
    } else {
      scored.set(slug, {
        slug,
        title,
        category,
        score: weight + viewBoost,
        signals: [signal],
      });
    }
  };

  // --- Signal 1: Entity overlap ---
  // Find all comparisons that share at least one entity with the current comparison
  if (input.entitySlugs.length > 0) {
    try {
      const overlapping = await prisma.comparisonEntity.findMany({
        where: {
          entity: { slug: { in: input.entitySlugs } },
          comparison: {
            // DAN-2116: exclude redirect sources — they 308 at the edge, so linking
            // to them burns a hop back to the canonical page. See canonical-comparisons.
            slug: { not: input.slug, notIn: REDIRECTED_COMPARE_SLUGS },
            status: "published",
          },
        },
        select: {
          comparison: {
            select: { slug: true, title: true, category: true, viewCount: true },
          },
        },
        take: 50,
      });
      for (const row of overlapping) {
        addCandidate(
          row.comparison.slug,
          row.comparison.title,
          row.comparison.category,
          "entity_overlap",
          WEIGHT_ENTITY_OVERLAP,
          row.comparison.viewCount
        );
      }
    } catch (e) {
      console.warn("Linking engine: entity overlap query failed:", e);
    }
  }

  // --- Signal 2: Explicit InternalLink records ---
  try {
    const fromPath = `/compare/${input.slug}`;
    const explicitLinks = await prisma.internalLink.findMany({
      where: { fromPath },
      select: { toPath: true, anchorText: true, score: true, linkType: true },
      take: 20,
    });
    for (const link of explicitLinks) {
      // Extract slug from toPath (e.g. "/compare/messi-vs-haaland" -> "messi-vs-haaland")
      const match = link.toPath.match(/^\/compare\/(.+)$/);
      if (match) {
        addCandidate(
          match[1],
          link.anchorText || match[1].replace(/-/g, " "),
          null,
          `explicit_${link.linkType}`,
          WEIGHT_EXPLICIT_LINK * (link.score || 1)
        );
      }
    }
  } catch (e) {
    console.warn("Linking engine: explicit links query failed:", e);
  }

  // --- Signal 3: Same category ---
  if (input.category) {
    try {
      const sameCat = await prisma.comparison.findMany({
        where: {
          category: input.category,
          slug: { not: input.slug, notIn: REDIRECTED_COMPARE_SLUGS },
          status: "published",
        },
        select: { slug: true, title: true, category: true, viewCount: true },
        orderBy: { viewCount: "desc" },
        take: 20,
      });
      for (const row of sameCat) {
        addCandidate(
          row.slug,
          row.title,
          row.category,
          "same_category",
          WEIGHT_SAME_CATEGORY,
          row.viewCount
        );
      }
    } catch (e) {
      console.warn("Linking engine: same category query failed:", e);
    }
  }

  // --- Signal 4: Related categories ---
  const relatedCats = input.category ? (RELATED_CATEGORIES[input.category] || []) : [];
  if (relatedCats.length > 0) {
    try {
      const relCat = await prisma.comparison.findMany({
        where: {
          category: { in: relatedCats },
          slug: { not: input.slug, notIn: REDIRECTED_COMPARE_SLUGS },
          status: "published",
        },
        select: { slug: true, title: true, category: true, viewCount: true },
        orderBy: { viewCount: "desc" },
        take: 15,
      });
      for (const row of relCat) {
        addCandidate(
          row.slug,
          row.title,
          row.category,
          "related_category",
          WEIGHT_RELATED_CATEGORY,
          row.viewCount
        );
      }
    } catch (e) {
      console.warn("Linking engine: related category query failed:", e);
    }
  }

  return rankPruneAndLimit(scored, limit);
}

// ---------------------------------------------------------------------------
// Mock-data fallback
// ---------------------------------------------------------------------------

function getLinksFromMock(input: LinkingEngineInput, limit: number): ScoredLink[] {
  const scored = new Map<string, ScoredLink>();
  const allSlugs = getAllMockSlugs();

  for (const slug of allSlugs) {
    if (slug === input.slug) continue;
    const comp = getMockComparison(slug);
    if (!comp) continue;

    let score = 0;
    const signals: string[] = [];

    // Entity overlap: check if any entity slug appears in the other comparison's entity slugs
    const otherEntitySlugs = comp.entities.map((e) => e.slug);
    const overlap = input.entitySlugs.filter((s) => otherEntitySlugs.includes(s));
    if (overlap.length > 0) {
      score += WEIGHT_ENTITY_OVERLAP * overlap.length;
      signals.push("entity_overlap");
    }

    // Same category
    if (input.category && comp.category === input.category) {
      score += WEIGHT_SAME_CATEGORY;
      signals.push("same_category");
    }

    // Related category
    const relatedCats = input.category ? (RELATED_CATEGORIES[input.category] || []) : [];
    if (comp.category && relatedCats.includes(comp.category)) {
      score += WEIGHT_RELATED_CATEGORY;
      signals.push("related_category");
    }

    // View boost
    const viewBoost = comp.metadata.viewCount > 0
      ? Math.min(Math.log10(comp.metadata.viewCount + 1) * 5, WEIGHT_VIEW_BOOST_MAX)
      : 0;
    score += viewBoost;

    if (score > 0) {
      scored.set(slug, {
        slug: comp.slug,
        title: comp.title,
        category: comp.category,
        score,
        signals,
      });
    }
  }

  return rankAndLimit(scored, limit);
}

// ---------------------------------------------------------------------------
// Rank & limit
// ---------------------------------------------------------------------------

function rankAndLimit(scored: Map<string, ScoredLink>, limit: number): ScoredLink[] {
  return Array.from(scored.values())
    // DAN-2116: final belt-and-suspenders — a redirect source must never surface as a
    // related link, no matter which signal produced it (explicit InternalLink records
    // and the mock fallback bypass the query-level filters above).
    .filter((link) => !isRedirectedCompareSlug(link.slug))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/**
 * DAN-2581 — drop ranked links whose target will not render.
 *
 * Signal 2 reads `internalLink.toPath` verbatim: no status filter, no existence check.
 * So a seeded row pointing at a since-archived slug went straight into the related rail
 * and `/compare/[slug]` 404'd it (macbook-air-vs-macbook-pro-difference-2026-specs,
 * sat-vs-act, gre-vs-gmat …). Rank a wider shortlist, prune it against the canonical
 * catalog, then cut to `limit` — so a dropped link is backfilled rather than leaving a
 * short rail.
 *
 * Queries `canonicalComparisonWhere` directly rather than going through
 * comparison-service, which imports this module.
 */
async function rankPruneAndLimit(
  scored: Map<string, ScoredLink>,
  limit: number
): Promise<ScoredLink[]> {
  const shortlist = rankAndLimit(scored, limit * 3);
  if (shortlist.length === 0) return shortlist;

  const prisma = getPrismaClient();
  if (!prisma) return shortlist.slice(0, limit);

  try {
    const rows = await prisma.comparison.findMany({
      where: canonicalComparisonWhere({ AND: [{ slug: { in: shortlist.map((l) => l.slug) } }] }),
      select: { slug: true },
    });
    const live = new Set<string>(rows.map((r: { slug: string }) => r.slug));
    return shortlist.filter((l) => live.has(l.slug)).slice(0, limit);
  } catch (e) {
    console.warn("Linking engine: canonical prune failed:", e);
    return shortlist.slice(0, limit);
  }
}

// ---------------------------------------------------------------------------
// Related Blog Posts — find blogs that link to this comparison
// ---------------------------------------------------------------------------

const RELATED_BLOG_STOPWORDS = new Set([
  "vs", "and", "or", "the", "a", "an", "of", "for", "to", "in", "on", "with", "is", "are", "which",
  "best", "better", "2025", "2026", "2027", "guide", "review", "compared", "comparison", "how", "what",
  "does", "do", "your", "you", "plus", "pro", "new", "top", "complete", "app", "apps",
]);

function relatedBlogTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 1 && !RELATED_BLOG_STOPWORDS.has(t)),
  );
}

/** Indexable, non-redirected posts only: hidden posts make poor recommendations. */
function isRecommendableBlog(slug: string): boolean {
  return !isNoindexBlogSlug(slug) && !isRedirectedBlogSlug(slug);
}

/**
 * Score a candidate post by how many of the comparison's entity words it shares
 * (slug + title). Exported for tests.
 */
export function relatedBlogScore(comparisonSlug: string, blog: { slug: string; title: string }): number {
  const want = relatedBlogTokens(comparisonSlug);
  if (want.size === 0) return 0;
  const have = relatedBlogTokens(`${blog.slug} ${blog.title}`);
  let score = 0;
  for (const t of want) if (have.has(t)) score++;
  return score;
}

export interface RelatedBlogRow {
  slug: string;
  title: string;
  excerpt: string | null;
  category: string | null;
}

/**
 * Card for a related post. A post rewritten in the repo keeps its old DB row, so the
 * row's title and excerpt can carry prices the page itself no longer has.
 */
export function relatedBlogTeaser(row: RelatedBlogRow): RelatedBlogPost {
  const rewrite = findRepoBlogOverride(row.slug);
  return {
    slug: row.slug,
    title: rewrite?.title ?? row.title,
    // A corrected excerpt (blog fact fixes) replaces the stored one here too,
    // so the card on a comparison page says what the post now says.
    excerpt: rewrite?.excerpt ?? blogExcerptFix(row.slug) ?? row.excerpt ?? "",
    category: rewrite?.category ?? row.category,
  };
}

export async function getRelatedBlogPosts(
  comparisonSlug: string,
  category: string | null,
  limit: number = 5
): Promise<RelatedBlogPost[]> {
  // v2 (Dec 2026): topical fallback replaced most-viewed-in-category, which put
  // Philo streaming posts on cash-app-vs-paypal.
  // v3: teasers of repo-rewritten posts come from the repo (see relatedBlogTeaser).
  const cacheKey = `linking:blogs:v3:${comparisonSlug}:${limit}`;
  const cached = await getFromCache<RelatedBlogPost[]>(cacheKey);
  if (cached) return cached;

  const prisma = getPrismaClient();
  if (!prisma) return [];

  type Row = RelatedBlogRow;

  try {
    // 1. Posts that explicitly reference this comparison.
    const blogs: Row[] = await prisma.blogArticle.findMany({
      where: {
        status: "published",
        relatedComparisonSlugs: { has: comparisonSlug },
      },
      select: { slug: true, title: true, excerpt: true, category: true },
      orderBy: { viewCount: "desc" },
      take: limit * 3,
    });
    let results: RelatedBlogPost[] = blogs.filter((b) => isRecommendableBlog(b.slug)).slice(0, limit).map(relatedBlogTeaser);

    // 2. Fill only with posts that share an entity word with the comparison
    //    (e.g. "paypal", "cash"). Fewer cards beats off-topic cards.
    if (results.length < limit) {
      const existingSlugs = new Set(results.map((r) => r.slug));
      const relatedCats = category ? RELATED_CATEGORIES[category] || [] : [];
      const candidates: Row[] = await prisma.blogArticle.findMany({
        where: {
          status: "published",
          ...(category ? { category: { in: [category, ...relatedCats] } } : {}),
          slug: { notIn: [...existingSlugs] },
        },
        select: { slug: true, title: true, excerpt: true, category: true },
        orderBy: { viewCount: "desc" },
        take: 400,
      });
      const scored = candidates
        .filter((b) => isRecommendableBlog(b.slug))
        .map((b, i) => ({ b, i, score: relatedBlogScore(comparisonSlug, b) }))
        .filter((x) => x.score > 0)
        .sort((x, y) => y.score - x.score || x.i - y.i)
        .slice(0, limit - results.length)
        .map((x) => relatedBlogTeaser(x.b));
      results = [...results, ...scored];
    }

    if (results.length > 0) {
      await setCache(cacheKey, results, CACHE_TTL);
    }
    return results;
  } catch (e) {
    console.warn("Linking engine: getRelatedBlogPosts failed:", e);
    return [];
  }
}

// ---------------------------------------------------------------------------
// Orphan page detection
// ---------------------------------------------------------------------------

export interface OrphanPage {
  slug: string;
  title: string;
  category: string | null;
  inboundLinkCount: number;
  viewCount: number;
}

/**
 * Detect orphan comparison pages — pages with zero or very few inbound internal links.
 * These pages are hard for both users and search engines to discover.
 */
export async function detectOrphanPages(
  maxInboundLinks = 0
): Promise<OrphanPage[]> {
  const prisma = getPrismaClient();
  if (!prisma) {
    return detectOrphanPagesMock(maxInboundLinks);
  }

  try {
    // Get all published comparisons
    const comparisons = await prisma.comparison.findMany({
      where: { status: "published" },
      select: { id: true, slug: true, title: true, category: true, viewCount: true },
    });

    // Count inbound internal links for each comparison
    const orphans: OrphanPage[] = [];

    for (const comp of comparisons) {
      const toPath = `/compare/${comp.slug}`;
      let inboundCount = 0;

      try {
        inboundCount = await prisma.internalLink.count({
          where: { toPath },
        });
      } catch {
        // InternalLink table may not exist yet
      }

      // Also count entity overlap links (comparisons sharing entities)
      let entityOverlapCount = 0;
      try {
        const entities = await prisma.comparisonEntity.findMany({
          where: { comparisonId: comp.id },
          select: { entityId: true },
        });
        if (entities.length > 0) {
          entityOverlapCount = await prisma.comparisonEntity.count({
            where: {
              entityId: { in: entities.map((e: { entityId: string }) => e.entityId) },
              comparisonId: { not: comp.id },
            },
          });
        }
      } catch {
        // Entity tables may not exist
      }

      const totalInbound = inboundCount + Math.min(entityOverlapCount, 1);

      if (totalInbound <= maxInboundLinks) {
        orphans.push({
          slug: comp.slug,
          title: comp.title,
          category: comp.category,
          inboundLinkCount: totalInbound,
          viewCount: comp.viewCount || 0,
        });
      }
    }

    return orphans.sort((a, b) => a.inboundLinkCount - b.inboundLinkCount || a.viewCount - b.viewCount);
  } catch (e) {
    console.error("Orphan detection DB error:", e);
    return detectOrphanPagesMock(maxInboundLinks);
  }
}

function detectOrphanPagesMock(maxInboundLinks: number): OrphanPage[] {
  const allSlugs = getAllMockSlugs();
  const inboundCounts = new Map<string, number>();

  // Initialize all slugs with 0 inbound links
  for (const slug of allSlugs) {
    inboundCounts.set(slug, 0);
  }

  // Count entity overlap links between all comparisons
  for (const slug of allSlugs) {
    const comp = getMockComparison(slug);
    if (!comp) continue;
    const entitySlugs = comp.entities.map((e) => e.slug);

    for (const otherSlug of allSlugs) {
      if (otherSlug === slug) continue;
      const other = getMockComparison(otherSlug);
      if (!other) continue;
      const otherEntitySlugs = other.entities.map((e) => e.slug);
      if (entitySlugs.some((s) => otherEntitySlugs.includes(s))) {
        inboundCounts.set(otherSlug, (inboundCounts.get(otherSlug) || 0) + 1);
      }
    }
  }

  const orphans: OrphanPage[] = [];
  for (const slug of allSlugs) {
    const count = inboundCounts.get(slug) || 0;
    if (count <= maxInboundLinks) {
      const comp = getMockComparison(slug);
      orphans.push({
        slug,
        title: comp?.title || slug,
        category: comp?.category || null,
        inboundLinkCount: count,
        viewCount: comp?.metadata?.viewCount || 0,
      });
    }
  }

  return orphans.sort((a, b) => a.inboundLinkCount - b.inboundLinkCount || a.viewCount - b.viewCount);
}
