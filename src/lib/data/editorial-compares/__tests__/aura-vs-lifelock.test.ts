import { describe, expect, it } from "vitest";
import { comparisonPageSchema } from "@/lib/seo/schema";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isDegenerateComparisonSlug, sortComparisonSlug } from "@/lib/utils/slugify";
import { HUMAN_REVIEWED_SLUGS } from "@/lib/editorial/human-reviewed";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import {
  comparisonsForSubcategory,
  mergeEditorialCategoryComparisons,
} from "@/lib/categories/hub-comparisons";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";
import { getEditorialComparison, isEditorialCompareSlug } from "../index";
import { AURA_VS_LIFELOCK } from "../aura-vs-lifelock";

const SLUG = "aura-vs-lifelock";
const QUESTION = "Aura vs LifeLock";

const SOURCES = [
  "https://www.aura.com/pricing",
  "https://lifelock.norton.com/products",
  "https://us.norton.com/pricing",
  "https://www.aura.com/faq",
  "https://www.aura.com/legal/service-terms",
  "https://www.aura.com/press/release/statement-on-exposure-of-customer-information",
  "https://www.ftc.gov/news-events/news/press-releases/2015/12/lifelock-pay-100-million-consumers-settle-ftc-charges-it-violated-2010-order",
];

// Live database pages that are not in-repo editorial files.
const LIVE_DB_SLUGS = new Set(["nordvpn-vs-surfshark"]);

// Reader copy credits the vendors. It must not narrate the research, name a
// winner, or carry coupons, "Save X%" labels or other time-limited promotions.
const BANNED =
  /page lists|list shows|table lists|no published|page says|on that page|the page|article says|checked|Source note|(?:^|\n)Sources:|official page|\bfetch|this comparison|this page|we tested|we found|according to the|human review|byline|reviewed by|\bwinner\b|better pick|better value|Buy Now|\bsave \d+%|% off|coupon|promo|limited time|BLOG10|SCAN20|\b2027\b/i;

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

function allDates(value: unknown): string[] {
  return (JSON.stringify(value).match(/20\d\d-\d\d-\d\d/g) ?? []).sort();
}

describe(QUESTION, () => {
  const page = AURA_VS_LIFELOCK;

  it("publishes the canonical slug with no winner and tied rows", () => {
    expect(page.slug).toBe(SLUG);
    expect(sortComparisonSlug(SLUG)).toBe(SLUG);
    expect(isDegenerateComparisonSlug(SLUG)).toBe(false);
    expect(isRedirectedCompareSlug(SLUG)).toBe(false);
    expect(THIN_COMPARE_NOINDEX_SLUGS.has(SLUG)).toBe(false);
    expect(getEditorialComparison(SLUG)).toBe(page);
    expect(page.metadata.status).toBe("published");
    expect(page.metadata.isHumanReviewed).toBe(false);
    expect(HUMAN_REVIEWED_SLUGS).not.toContain(SLUG);
    expect(page.schemaMarkup).toBeUndefined();
    expect(page.title).toBe(QUESTION);
    expect(page.metadata.metaTitle).toBe(QUESTION);
    expect(page.quickAnswer?.winnerName).toBeNull();
    expect(page.quickAnswer?.winnerReason).toBeNull();
    expect(page.quickAnswer?.tldr).toBe(page.shortAnswer);
    expect(page.category).toBe("software");
    expect(page.entities.map((entity) => entity.name)).toEqual(["Aura", "LifeLock"]);
    expect(page.entities.map((entity) => entity.slug).join("-vs-")).toBe(SLUG);
    for (const entity of page.entities) expect(entity.affiliateLinks ?? []).toEqual([]);
    for (const diff of page.keyDifferences) expect(diff.winner).toBe("tie");
    for (const attr of page.attributes) {
      for (const value of attr.values) expect(value.winner).not.toBe(true);
    }
    expect(findSelfContradictions(page)).toEqual([]);
  });

  it("answers first in 2 sentences and keeps meta within limits", () => {
    const sentences = (page.shortAnswer ?? "").split(/(?<=[.!?])\s+/).filter(Boolean);
    expect(sentences).toHaveLength(2);
    expect(sentences[0]).toMatch(/^Choose LifeLock if/);
    expect(sentences[1]).toMatch(/^Choose Aura if/);
    const title = buildPageTitle(page.metadata.metaTitle);
    expect(title).toBe(`${QUESTION} | A Versus B`);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = clampDescription(page.metadata.metaDescription);
    expect(description).toBe(page.metadata.metaDescription);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("dates the page 19 December 2026, updated 31 December, with no future dates", () => {
    expect(page.metadata.publishedAt).toBe("2026-12-19T00:00:00Z");
    expect(page.metadata.updatedAt).toBe("2026-12-31T00:00:00Z");
    expect(page.citationStats?.lastResearched).toBe("2026-12-31");
    const dates = allDates(page);
    expect(dates.length).toBeGreaterThan(0);
    expect(dates[dates.length - 1] <= "2026-12-31").toBe(true);
  });

  it("lists only the vendors' own sources and the FTC, and matches resources to sources", () => {
    expect(page.citationStats?.dataPointCount).toBe(0);
    expect(page.citationStats?.sourceCount).toBe(SOURCES.length);
    expect(page.citationStats?.sources.map((source) => source.url)).toEqual(SOURCES);
    expect(page.resources?.map((resource) => resource.url)).toEqual(SOURCES);
    for (const url of SOURCES) {
      expect(url).toMatch(/^https:\/\/(www\.aura\.com|lifelock\.norton\.com|us\.norton\.com|www\.ftc\.gov)\//);
    }
  });

  it("keeps FAQ schema text identical to the visible answers", () => {
    expect(page.faqs.length).toBeGreaterThanOrEqual(5);
    expect(page.faqs.length).toBeLessThanOrEqual(7);
    const schemas = comparisonPageSchema(page) as Array<{
      "@type"?: string;
      "@graph"?: Array<{ "@type"?: string; mainEntity?: { name: string; acceptedAnswer?: { text: string } }[] }>;
      mainEntity?: { name: string; acceptedAnswer?: { text: string } }[];
    }>;
    const faqNodes = schemas.flatMap((node) => {
      const graph = node["@graph"] ?? [];
      return [node, ...graph].filter((item) => item["@type"] === "FAQPage");
    });
    expect(faqNodes).toHaveLength(1);
    const main = faqNodes[0].mainEntity ?? [];
    expect(main.map((item) => item.name)).toEqual(page.faqs.map((faq) => faq.question));
    expect(main.map((item) => item.acceptedAnswer?.text)).toEqual(page.faqs.map((faq) => faq.answer));
    const types = schemas.flatMap((node) => {
      const graph = (node as { "@graph"?: Array<{ "@type"?: string }> })["@graph"];
      return graph ? graph.map((child) => child["@type"]) : [node["@type"]];
    });
    expect(types.filter((type) => type === "ClaimReview")).toHaveLength(0);
  });

  it("states the vendor list prices and plan facts without research narration or promos", () => {
    const text = readerText(page);
    for (const fact of [
      "$12 a month",
      "$15 a month",
      "$22 a month",
      "$32 a month",
      "$50",
      "$124.99",
      "$199.99",
      "$349.99",
      "$12.49",
      "$19.99",
      "$34.99",
      "$224.99",
      "$629.99",
      "$344.99",
      "$749.99",
      "$1 million",
      "$1.05 million",
      "$1.2 million",
      "$3 million",
      "$25,000",
      "$100,000",
      "525+",
      "every 90 days",
      "Equifax, TransUnion and Experian",
      "Core monitors 2",
      "14-day free trial",
      "30-day free trial",
      "60-day money-back guarantee",
      "Gen Digital",
      "Core, Advanced and Total",
      "no longer sold",
      "as of December 2026",
      "## Which one to choose",
      "| Plan | Aura | LifeLock |",
    ]) {
      expect(text, fact).toContain(fact);
    }
    expect(text).not.toMatch(BANNED);
  });

  it("links only pages that exist", () => {
    expect(page.relatedComparisons.map((item) => item.slug)).toEqual([
      "aura-vs-incogni",
      "deleteme-vs-incogni",
      "nordvpn-vs-surfshark",
    ]);
    for (const item of page.relatedComparisons) {
      expect(item.slug).not.toBe(SLUG);
      expect(sortComparisonSlug(item.slug), item.slug).toBe(item.slug);
      expect(isRedirectedCompareSlug(item.slug), item.slug).toBe(false);
      expect(isEditorialCompareSlug(item.slug) || LIVE_DB_SLUGS.has(item.slug), item.slug).toBe(true);
    }
    expect(page.relatedBlogPosts).toEqual([]);
  });

  it("shows up on the software Password & Privacy hub", () => {
    const cards = mergeEditorialCategoryComparisons("software", []);
    expect(cards.map((card) => card.slug)).toContain(SLUG);
    const privacy = SOFTWARE_SUBCATEGORIES.find((sub) => sub.slug === "password-privacy");
    expect(privacy).toBeDefined();
    expect(comparisonsForSubcategory(cards, privacy!).map((card) => card.slug)).toContain(SLUG);
  });
});
