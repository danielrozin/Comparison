import type { ComponentProps, ReactNode } from "react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ComparisonPage, { getStaticProps } from "@/pages/compare/[slug]";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { HUMAN_REVIEWED_SLUGS } from "@/lib/editorial/human-reviewed";
import { classifyAffiliateCompare } from "@/lib/affiliate/buyable-compare";
import { isDegenerateComparisonSlug, sortComparisonSlug } from "@/lib/utils/slugify";
import { getEditorialComparison, listEditorialCompareSitemapEntries } from "../index";
import { PIPEDRIVE_VS_SALESFORCE } from "../pipedrive-vs-salesforce";

const SLUG = "pipedrive-vs-salesforce";
const QUESTION = "Pipedrive vs Salesforce";
const TODAY = "2026-12-09T00:00:00Z";

const SOURCES = [
  "https://www.pipedrive.com/en/pricing",
  "https://www.salesforce.com/sales/pricing/",
  "https://support.pipedrive.com/en/article/how-does-pricing-work-in-pipedrive",
];

/** Reader copy must not narrate research, crown a winner, or claim testing. */
const CORPUS =
  /page lists|list shows|table lists|no published|page says|on that page|the page|article says|checked|Source note|(?:^|\n)Sources:|official page|\bfetch\b|returned 404|this comparison|this page|\bwinner\b|better pick|better value|better buy|we tested|human review|byline|reviewed by|Buy Now/i;

/** Retired Salesforce edition prices and old Pipedrive plan names must not come back. */
const STALE = /Essentials|\$165|\$330|\$660|\$2,750|Pipedrive (?:Essential|Advanced|Professional|Power)\b/;

const registered = getEditorialComparison(SLUG) !== null;

vi.mock("@/lib/services/redis", () => ({ getRedis: () => null }));

const mocks = vi.hoisted(() => ({ findUnique: vi.fn(), update: vi.fn() }));

vi.mock("@/lib/db/prisma", () => ({
  getPrisma: () => ({
    comparison: {
      findUnique: mocks.findUnique,
      findMany: async () => [],
      update: mocks.update,
    },
    comparisonVote: { groupBy: async () => [] },
    entity: { findMany: async () => [] },
    reviewAggregation: { findFirst: async () => null },
    affiliateLink: { findMany: async () => [] },
    $queryRaw: async () => [{ ok: 1 }],
  }),
}));

vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => children,
}));

beforeAll(() => {
  const view = window as Window & {
    matchMedia: typeof window.matchMedia;
    IntersectionObserver: typeof IntersectionObserver;
  };
  if (!view.matchMedia) {
    view.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
  }
  if (!view.IntersectionObserver) {
    class Observer {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    view.IntersectionObserver = Observer as unknown as typeof IntersectionObserver;
  }
});

beforeEach(() => {
  mocks.update.mockReset();
  mocks.findUnique.mockReset();
  mocks.findUnique.mockResolvedValue(null);
});

function readerText(value: unknown): string {
  const parts: string[] = [];
  const visit = (node: unknown) => {
    if (typeof node === "string") {
      if (!/^https?:\/\//.test(node) && !node.startsWith("/")) parts.push(node);
      return;
    }
    if (Array.isArray(node)) {
      for (const item of node) visit(item);
      return;
    }
    if (node && typeof node === "object") {
      for (const [key, item] of Object.entries(node)) {
        if (key === "winner" || key === "winnerName") continue;
        visit(item);
      }
    }
  };
  visit(value);
  return parts.join("\n");
}

describe("Pipedrive vs Salesforce", () => {
  const page = () => PIPEDRIVE_VS_SALESFORCE;

  it("uses the canonical alphabetical slug with no winner and tied rows", () => {
    expect(page().slug).toBe(SLUG);
    expect(sortComparisonSlug("salesforce-vs-pipedrive")).toBe(SLUG);
    expect(isDegenerateComparisonSlug(SLUG)).toBe(false);
    expect(page().title).toBe(QUESTION);
    expect(page().metadata.status).toBe("published");
    expect(page().metadata.isHumanReviewed).toBe(false);
    expect(HUMAN_REVIEWED_SLUGS).not.toContain(SLUG);
    expect(page().schemaMarkup).toBeUndefined();
    expect(page().quickAnswer?.winnerName).toBeNull();
    expect(page().quickAnswer?.winnerReason).toBeNull();
    expect(page().quickAnswer?.tldr).toBe(page().shortAnswer);
    expect(page().category).toBe("software");
    expect(page().entities.map((entity) => entity.name)).toEqual(["Pipedrive", "Salesforce"]);
    expect(page().entities.every((entity) => entity.entityType === "software")).toBe(true);
    for (const diff of page().keyDifferences) expect(diff.winner).toBe("tie");
    for (const attr of page().attributes) {
      for (const value of attr.values) expect(value.winner).not.toBe(true);
    }
    expect(findSelfContradictions(page())).toEqual([]);
  });

  it("answers first in two sentences and keeps meta lengths in range", () => {
    const sentences = (page().shortAnswer ?? "").split(/(?<=[.!?])\s+/).filter(Boolean);
    expect(sentences).toHaveLength(2);
    expect(sentences[0]).toMatch(/^Choose Pipedrive if/);
    expect(sentences[1]).toMatch(/^Choose Salesforce if/);
    expect(page().expertAnalysis?.startsWith(page().shortAnswer ?? "")).toBe(true);
    const title = buildPageTitle(page().metadata.metaTitle);
    expect(title.length).toBeLessThanOrEqual(60);
    expect(title).toContain("Pipedrive vs Salesforce");
    const description = page().metadata.metaDescription;
    expect(clampDescription(description)).toBe(description);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("dates today, never the future, and lists official sources", () => {
    expect(page().metadata.publishedAt).toBe(TODAY);
    expect(page().metadata.updatedAt).toBe("2026-12-31T00:00:00Z");
    expect(page().citationStats?.lastResearched).toBe("2026-12-31");
    const now = Date.parse("2027-01-01T00:00:00Z");
    expect(Date.parse(page().metadata.updatedAt)).toBeLessThan(now);
    expect(readerText(page())).not.toMatch(/\b2027\b/);
    expect(page().citationStats?.dataPointCount).toBe(0);
    expect(page().citationStats?.sourceCount).toBe(SOURCES.length);
    expect(page().citationStats?.sources.map((source) => source.url)).toEqual(SOURCES);
    expect(page().resources?.map((resource) => resource.url)).toEqual(SOURCES);
  });

  it("has 6 FAQs and the verified December 2026 prices", () => {
    expect(page().faqs).toHaveLength(6);
    const text = readerText(page());
    for (const fact of [
      "$14",
      "$39",
      "$59",
      "$79",
      "$24",
      "$49",
      "$99",
      "up to 42%",
      "14-day free trial",
      "Free Suite",
      "Starter Suite",
      "$25",
      "Pro Suite",
      "$100",
      "$195",
      "$395",
      "$550",
      "30-day free trial",
      "up to 10 users",
      "Core replaces Enterprise Edition",
      "as of December 2026",
      "VAT exclusive",
    ]) {
      expect(text, fact).toContain(fact);
    }
    expect(text).not.toMatch(STALE);
    expect(text.match(CORPUS)?.[0] ?? null).toBeNull();
    expect(text).toContain("## Which CRM to choose");
    expect(text).toContain("| Situation | Choose Pipedrive if | Choose Salesforce if |");
  });

  it("links only verified internal pages and official vendor sites", () => {
    expect(page().relatedComparisons.map((item) => item.slug)).toEqual([
      "hubspot-vs-salesforce",
      "hubspot-vs-pipedrive",
      "salesforce-vs-zoho",
    ]);
    expect(page().relatedBlogPosts.map((post) => post.slug)).toEqual([
      "best-crm-software-2026-hubspot-vs-salesforce-vs-pipedrive",
    ]);
    for (const entity of page().entities) expect(entity.affiliateLinks ?? []).toEqual([]);
    for (const url of SOURCES) {
      expect(new URL(url).hostname).toMatch(/(^|\.)pipedrive\.com$|(^|\.)salesforce\.com$/);
    }
    expect(
      classifyAffiliateCompare({ slug: SLUG, category: page().category, entities: page().entities }),
    ).toMatchObject({ buyable: false });
  });

  it.runIf(registered)("is registered, in the sitemap, and renders through the compare page", async () => {
    expect(getEditorialComparison(SLUG)).toBe(PIPEDRIVE_VS_SALESFORCE);
    expect(listEditorialCompareSitemapEntries().map((entry) => entry.slug)).toContain(SLUG);

    const result = await getStaticProps({ params: { slug: SLUG } } as never);
    expect(result).toHaveProperty("props");
    if (!("props" in result)) return;
    const props = result.props as {
      comparison: typeof PIPEDRIVE_VS_SALESFORCE;
      meta: { title: string; description: string; indexable: boolean };
    };
    expect(props.meta.indexable).toBe(true);
    expect(props.comparison.metadata.status).toBe("published");

    render(<ComparisonPage {...(result.props as ComponentProps<typeof ComparisonPage>)} />);
    expect(screen.getAllByRole("heading", { level: 1 }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("table").length).toBeGreaterThan(0);
    expect(document.body.textContent).not.toMatch(/Buy Now|Where to Buy/);
    const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href") ?? "");
    expect(hrefs.some((href) => href.includes("/compare/hubspot-vs-salesforce"))).toBe(true);
    expect(hrefs.some((href) => /amazon\.com|amzn\.to/i.test(href))).toBe(false);
  }, 30000);
});
