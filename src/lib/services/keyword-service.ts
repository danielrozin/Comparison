/**
 * Keyword Service
 * Manages keyword opportunities and content brief generation
 */

import type { DiscoveredOpportunity } from "@/lib/dataforseo/keyword-discovery";
import { getPrisma } from "@/lib/db/prisma";
import { getRedis } from "./redis";
import { comparisonSlug } from "@/lib/utils/slugify";

const CACHE_TTL_OPPORTUNITIES = 300; // 5 min

/** Rows written at the same time. The connection pool holds 10 (see db/prisma). */
const STORE_AT_ONCE = 8;

/**
 * Store discovered keyword opportunities in the database
 * Deduplicates by keyword, updates if existing
 */
export async function storeKeywordOpportunities(
  opportunities: DiscoveredOpportunity[]
): Promise<{ created: number; updated: number }> {
  const prisma = getPrisma();
  if (!prisma) {
    console.warn("storeKeywordOpportunities: database not available, skipping");
    return { created: 0, updated: 0 };
  }

  let created = 0;
  let updated = 0;

  const store = async (opp: DiscoveredOpportunity) => {
    const result = await prisma.keywordOpportunity.upsert({
      where: { keyword: opp.keyword },
      update: {
        searchVolume: opp.searchVolume,
        cpc: opp.cpc,
        competition: opp.competition,
        difficulty: opp.difficulty,
        intent: opp.intent,
        entityA: opp.entityA,
        entityB: opp.entityB,
        queryPattern: opp.queryPattern,
        category: opp.category,
        opportunityScore: opp.opportunityScore,
        source: opp.source,
      },
      create: {
        keyword: opp.keyword,
        searchVolume: opp.searchVolume,
        cpc: opp.cpc,
        competition: opp.competition,
        difficulty: opp.difficulty,
        intent: opp.intent,
        entityA: opp.entityA,
        entityB: opp.entityB,
        queryPattern: opp.queryPattern,
        category: opp.category,
        opportunityScore: opp.opportunityScore,
        source: opp.source,
        status: "discovered",
      },
    });

    if (result.createdAt.getTime() === result.updatedAt.getTime()) {
      created++;
    } else {
      updated++;
    }
  };
  // A daily run stores about 1,150 rows. In small groups, so that it neither
  // waits for each row nor empties the database connection pool.
  // Two writes of one keyword in the same group would collide, so the last wins.
  const unique = [...new Map(opportunities.map((opp) => [opp.keyword, opp])).values()];
  for (let i = 0; i < unique.length; i += STORE_AT_ONCE) {
    await Promise.all(unique.slice(i, i + STORE_AT_ONCE).map(store));
  }

  // Invalidate cached opportunity lists after store
  const redis = getRedis();
  if (redis) {
    try { await redis.del("kw:unbuilt:50:all"); } catch { /* ignore */ }
  }

  return { created, updated };
}

/**
 * Get top keyword opportunities that don't have existing pages.
 * Cached in Redis (5 min TTL) to avoid repeated DB scans during auto-generate.
 */
export async function getTopUnbuiltOpportunities(
  limit: number = 50,
  category?: string
): Promise<DiscoveredOpportunity[]> {
  const cacheKey = `kw:unbuilt:${limit}:${category || "all"}`;
  const redis = getRedis();

  // Check cache
  if (redis) {
    try {
      const cached = await redis.get(cacheKey);
      if (cached) return cached as DiscoveredOpportunity[];
    } catch { /* fall through */ }
  }

  const prisma = getPrisma();
  if (!prisma) return [];

  const rows = await prisma.keywordOpportunity.findMany({
    where: {
      hasExistingPage: false,
      status: "discovered",
      ...(category ? { category } : {}),
    },
    orderBy: { opportunityScore: "desc" },
    take: limit,
  });

  const result = rows.map((r: {
    keyword: string;
    searchVolume: number | null;
    cpc: number | null;
    competition: number | null;
    difficulty: number | null;
    intent: string | null;
    entityA: string | null;
    entityB: string | null;
    queryPattern: string | null;
    category: string | null;
    opportunityScore: number | null;
    source: string | null;
  }) => ({
    keyword: r.keyword,
    searchVolume: r.searchVolume ?? 0,
    cpc: r.cpc ?? 0,
    competition: r.competition ?? 0,
    difficulty: r.difficulty ?? 0,
    intent: r.intent ?? "informational",
    entityA: r.entityA,
    entityB: r.entityB,
    queryPattern: r.queryPattern,
    category: r.category,
    opportunityScore: r.opportunityScore ?? 0,
    source: r.source ?? "unknown",
  }));

  // Cache result
  if (redis) {
    try { await redis.set(cacheKey, result, { ex: CACHE_TTL_OPPORTUNITIES }); } catch { /* ignore */ }
  }

  return result;
}

/**
 * Generate a content brief from a keyword opportunity
 */
export function generateContentBrief(opportunity: DiscoveredOpportunity) {
  const slug = opportunity.entityA && opportunity.entityB
    ? comparisonSlug(opportunity.entityA, opportunity.entityB)
    : null;

  return {
    title: opportunity.entityA && opportunity.entityB
      ? `${capitalize(opportunity.entityA)} vs ${capitalize(opportunity.entityB)}`
      : opportunity.keyword,
    slug,
    category: opportunity.category,
    entityA: opportunity.entityA,
    entityB: opportunity.entityB,
    keyword: opportunity.keyword,
    searchVolume: opportunity.searchVolume,
    brief: {
      targetKeyword: opportunity.keyword,
      relatedKeywords: [], // TODO: populate from cluster
      sections: [
        "Short Answer",
        "Key Differences",
        "Comparison Table",
        "Pros & Cons",
        "Verdict",
        "FAQ",
      ],
      notes: `Opportunity score: ${opportunity.opportunityScore}. Source: ${opportunity.source}.`,
    },
  };
}

function capitalize(s: string): string {
  return s.replace(/\b\w/g, (l) => l.toUpperCase());
}
