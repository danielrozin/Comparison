// Production data source for the MCP connector: published pages only.
//
// Maps site data into the small shapes the tools return. Affiliate links,
// partner resources and sponsored placements are never copied across.

import { getPrisma } from "@/lib/db/prisma";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { softenTestingClaims, softenTestingClaimsDeep } from "@/lib/data/best-claims";
import {
  getAlternativesForEntity,
  getPublishedComparisonBySlug,
  searchComparisons,
} from "@/lib/services/comparison-service";
import type { ComparisonPageData } from "@/types";
import type { BestPageSummary, ComparisonSummary, McpDataSource, SearchHit } from "./tools";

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

export const siteDataSource: McpDataSource = {
  async getComparison(slug) {
    const c = await getPublishedComparisonBySlug(slug);
    return c ? toComparisonSummary(c) : null;
  },

  async searchComparisons(query, limit) {
    const rows = await searchComparisons(query, limit);
    return rows.map((r) => ({ slug: r.slug, title: r.title, category: r.category ?? null }));
  },

  async getAlternatives(entitySlug) {
    return getAlternativesForEntity(entitySlug);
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
        for (const r of rows) pages.set(r.slug, { slug: r.slug, title: r.h1, category: r.category });
      } catch (err) {
        console.warn("[mcp] bestPage list failed, using static guides only:", err);
      }
    }
    for (const entry of Object.values(BEST_CONFIG)) {
      if (!pages.has(entry.slug)) {
        pages.set(entry.slug, { slug: entry.slug, title: entry.h1, category: entry.category ?? null });
      }
    }
    return [...pages.values()];
  },

  async getBestPage(slug): Promise<BestPageSummary | null> {
    const prisma = getPrisma();
    if (prisma) {
      try {
        const row: BestRow | null = await prisma.bestPage.findUnique({
          where: { slug, status: "published" },
          select: { slug: true, title: true, h1: true, description: true, category: true, updatedAt: true, listItems: true },
        });
        if (row) {
          return {
            slug: row.slug,
            title: softenTestingClaims(row.h1 || row.title),
            description: softenTestingClaims(row.description) ?? null,
            updatedAt: toIso(row.updatedAt),
            items: softenTestingClaimsDeep((row.listItems as BestPageSummary["items"]) ?? []),
          };
        }
      } catch (err) {
        console.warn("[mcp] bestPage lookup failed, trying static guide:", err);
      }
    }
    const entry = BEST_CONFIG[slug];
    if (!entry) return null;
    return {
      slug: entry.slug,
      title: entry.h1,
      description: entry.description,
      updatedAt: toIso(entry.updatedAt),
      items: entry.listItems ?? [],
    };
  },
};
