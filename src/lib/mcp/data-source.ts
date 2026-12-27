// Production data source for the MCP connector: live pages only.
//
// Every answer comes from the function that builds the page itself, so the
// connector cannot state an older price than the page it links to. Maps site
// data into the small shapes the tools return. Affiliate links, partner
// resources and sponsored placements are never copied across.

import { getPrisma } from "@/lib/db/prisma";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { softenTestingClaims, softenTestingClaimsDeep } from "@/lib/data/best-claims";
import { isRedirectedBestSlug } from "@/lib/redirects/best-redirects";
import { resolveEntityPageStatuses, isEntityPageIndexable } from "@/lib/seo/entity-page-indexable";
import { resolveLiveComparison } from "@/lib/services/comparison-service";
import {
  alternativesInLiveCatalog,
  findInLiveCatalog,
  searchLiveCatalog,
  type LiveComparison,
} from "@/lib/services/live-catalog";
import type { ComparisonPageData } from "@/types";
import { slugifyName, type BestPageSummary, type ComparisonSummary, type McpDataSource, type SearchHit } from "./tools";

function toIso(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

export function toComparisonSummary(c: ComparisonPageData): ComparisonSummary {
  return {
    slug: c.slug,
    title: c.title,
    shortAnswer: c.shortAnswer ?? c.quickAnswer?.tldr ?? null,
    verdict: c.verdict ?? null,
    category: c.category ?? null,
    winnerName: c.quickAnswer?.winnerName ?? null,
    keyDifferences: (c.keyDifferences ?? []).map((d) => ({
      label: d.label,
      a: d.entityAValue,
      b: d.entityBValue,
      ...(d.winner ? { winner: d.winner } : {}),
    })),
    entities: (c.entities ?? []).map((e) => ({ name: e.name, slug: e.slug, bestFor: e.bestFor ?? null })),
    updatedAt: toIso(c.metadata?.updatedAt ?? c.metadata?.publishedAt),
  };
}

type BestRow = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string | null;
  updatedAt: Date;
  listItems: unknown;
};

function toHit(page: LiveComparison): SearchHit {
  return { slug: page.slug, title: page.title, category: page.category };
}

export const siteDataSource: McpDataSource = {
  async getComparison(slug) {
    const c = await resolveLiveComparison(slug);
    return c ? toComparisonSummary(c) : null;
  },

  async findComparison(itemA, itemB, closestLimit) {
    const { match, closest } = await findInLiveCatalog(itemA, itemB, closestLimit);
    return { slug: match?.slug ?? null, closest: closest.map(toHit) };
  },

  async searchComparisons(query, limit) {
    return (await searchLiveCatalog(query, limit)).map(toHit);
  },

  async getAlternatives(item) {
    const { itemSlugs, alternatives } = await alternativesInLiveCatalog(item);
    // /alternatives/{slug} is a 404 unless the entity is published.
    const candidates = [...new Set([...itemSlugs, slugifyName(item)])];
    const statuses = await resolveEntityPageStatuses(candidates);
    return {
      pageSlug: candidates.find((slug) => isEntityPageIndexable(statuses.get(slug))) ?? null,
      alternatives,
    };
  },

  async listBestPages() {
    const pages = new Map<string, SearchHit>();
    const prisma = getPrisma();
    if (prisma) {
      try {
        const rows = await prisma.bestPage.findMany({
          where: { status: "published" },
          select: { slug: true, h1: true, category: true },
          take: 500,
        });
        for (const r of rows) {
          if (isRedirectedBestSlug(r.slug)) continue;
          pages.set(r.slug, { slug: r.slug, title: softenTestingClaims(r.h1), category: r.category });
        }
      } catch (err) {
        console.warn("[mcp] bestPage list failed, using static guides only:", err);
      }
    }
    // The in-repo guide wins over a stored row, as on /best/[slug].
    for (const entry of Object.values(BEST_CONFIG)) {
      if (isRedirectedBestSlug(entry.slug)) continue;
      pages.set(entry.slug, { slug: entry.slug, title: entry.h1, category: entry.category ?? null });
    }
    return [...pages.values()];
  },

  async getBestPage(slug): Promise<BestPageSummary | null> {
    // Same order as /best/[slug]: the in-repo guide first, then the stored row.
    const entry = BEST_CONFIG[slug];
    if (entry) {
      return {
        slug: entry.slug,
        title: entry.h1,
        description: entry.description,
        updatedAt: toIso(entry.updatedAt),
        items: entry.listItems ?? [],
      };
    }
    const prisma = getPrisma();
    if (!prisma) return null;
    try {
      const row: BestRow | null = await prisma.bestPage.findUnique({
        where: { slug, status: "published" },
        select: { slug: true, title: true, h1: true, description: true, category: true, updatedAt: true, listItems: true },
      });
      if (!row) return null;
      return {
        slug: row.slug,
        title: softenTestingClaims(row.h1 || row.title),
        description: softenTestingClaims(row.description) ?? null,
        updatedAt: toIso(row.updatedAt),
        items: softenTestingClaimsDeep((row.listItems as BestPageSummary["items"]) ?? []),
      };
    } catch (err) {
      console.warn("[mcp] bestPage lookup failed:", err);
      return null;
    }
  },
};
