import { describe, expect, it } from "vitest";
import { comparisonPageSchema } from "@/lib/seo/schema";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isDegenerateComparisonSlug, sortComparisonSlug } from "@/lib/utils/slugify";
import { HUMAN_REVIEWED_SLUGS } from "@/lib/editorial/human-reviewed";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";
import { getSubcategoryFaqs } from "@/lib/data/subcategory-faqs";
import {
  comparisonsForSubcategory,
  mergeEditorialCategoryComparisons,
} from "@/lib/categories/hub-comparisons";
import { AHREFS_VS_SEMRUSH } from "../ahrefs-vs-semrush";
import { isEditorialCompareSlug } from "../index";

const SLUG = "ahrefs-vs-semrush";
const QUESTION = "Semrush vs Ahrefs";

const SOURCES = [
  "https://www.semrush.com/prices/",
  "https://www.semrush.com/kb/856-subscription-plans-comparison",
  "https://ahrefs.com/pricing",
  "https://ahrefs.com/blog/ahrefs-pricing/",
  "https://help.ahrefs.com/en/articles/13002606-what-can-i-use-for-free-in-ahrefs",
  "https://help.ahrefs.com/en/articles/3493211-how-does-2-months-free-discount-work-with-a-yearly-plan",
];

// Reader copy credits the vendors. It must not narrate the research, name a
// winner, carry promotions, or repeat vendor database-size claims as fact.
const BANNED =
  /page lists|list shows|table lists|no published|page says|on that page|the page|article says|checked|Source note|(?:^|\n)Sources:|official page|\bfetch\b|this comparison|this page|we tested|we found|human review|byline|reviewed by|\bwinner\b|better pick|better value|Buy Now|% off|promo|limited time|coupon|\bdeal\b|billion keywords|largest|most comprehensive|\$139\.95|\$249\.95|\$499\.95|Guru/i;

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

describe("Semrush vs Ahrefs", () => {
  const page = AHREFS_VS_SEMRUSH;

  it("publishes the canonical slug with no winner and tied rows", () => {
    expect(page.slug).toBe(SLUG);
    expect(sortComparisonSlug(SLUG)).toBe(SLUG);
    expect(sortComparisonSlug("semrush-vs-ahrefs")).toBe(SLUG);
    expect(isDegenerateComparisonSlug(SLUG)).toBe(false);
    expect(isEditorialCompareSlug(SLUG)).toBe(true);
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
    expect(page.entities.map((entity) => entity.name)).toEqual(["Semrush", "Ahrefs"]);
    expect(page.entities.map((entity) => entity.slug).sort().join("-vs-")).toBe(SLUG);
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
    expect(sentences[0]).toMatch(/^Choose Semrush if/);
    expect(sentences[1]).toMatch(/^Choose Ahrefs if/);
    const title = buildPageTitle(page.metadata.metaTitle);
    expect(title).toBe(`${QUESTION} | A Versus B`);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = clampDescription(page.metadata.metaDescription);
    expect(description).toBe(page.metadata.metaDescription);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("dates the page 19 December 2026 with no future dates", () => {
    expect(page.metadata.publishedAt).toBe("2026-12-19T00:00:00Z");
    expect(page.metadata.updatedAt).toBe("2026-12-19T00:00:00Z");
    expect(page.citationStats?.lastResearched).toBe("2026-12-19");
    const dates = allDates(page);
    expect(dates.length).toBeGreaterThan(0);
    expect(dates[dates.length - 1] <= "2026-12-19").toBe(true);
    expect(readerText(page)).not.toMatch(/\b2027\b/);
  });

  it("lists only vendor sources and matches resources to sources", () => {
    expect(page.citationStats?.dataPointCount).toBe(0);
    expect(page.citationStats?.sourceCount).toBe(SOURCES.length);
    expect(page.citationStats?.sources.map((source) => source.url)).toEqual(SOURCES);
    expect(page.resources?.map((resource) => resource.url)).toEqual(SOURCES);
    for (const url of SOURCES) {
      expect(url).toMatch(/^https:\/\/(www\.semrush\.com|ahrefs\.com|help\.ahrefs\.com)\//);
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

  it("states the vendor list prices and limits without promos", () => {
    const text = readerText(page);
    for (const fact of [
      "$139 a month",
      "$117.33",
      "$199",
      "$165.17",
      "$299",
      "$248.17",
      "$549",
      "$455.67",
      "$29 a month",
      "$129 a month",
      "$249",
      "$449",
      "$2,490 a year",
      "$45 a month",
      "$40",
      "$60",
      "$80",
      "500 keywords",
      "1,500",
      "5,000",
      "750",
      "2,000",
      "daily",
      "weekly",
      "up to 17%",
      "2 months free",
      "7-day free trial",
      "1 demo project",
      "10 reports per day",
      "5,000 crawl credits",
      "billed monthly only",
      "as of December 2026",
      "## Which one to choose",
      "| Plan level | Semrush | Ahrefs |",
    ]) {
      expect(text, fact).toContain(fact);
    }
    expect(text).not.toMatch(BANNED);
  });

  it("links only verified internal pages", () => {
    expect(page.relatedComparisons.map((item) => item.slug)).toEqual([
      "ga4-vs-plausible-analytics",
      "google-analytics-vs-microsoft-clarity",
    ]);
    for (const item of page.relatedComparisons) {
      expect(isEditorialCompareSlug(item.slug), item.slug).toBe(true);
      expect(isRedirectedCompareSlug(item.slug), item.slug).toBe(false);
    }
    expect(isRedirectedCompareSlug(SLUG)).toBe(false);
    expect(page.relatedBlogPosts).toEqual([]);
  });

  it("shows up on the software seo-tools hub, which has its own FAQs", () => {
    const cards = mergeEditorialCategoryComparisons("software", []);
    expect(cards.map((card) => card.slug)).toContain(SLUG);
    const seo = SOFTWARE_SUBCATEGORIES.find((sub) => sub.slug === "seo-tools");
    expect(seo?.name).toBe("SEO & Marketing Analytics");
    const onHub = comparisonsForSubcategory(cards, seo!).map((card) => card.slug);
    expect(onHub).toContain(SLUG);
    expect(onHub).not.toContain("ga4-vs-plausible-analytics");
    expect(onHub).not.toContain("google-analytics-vs-microsoft-clarity");
    const faqs = getSubcategoryFaqs("software", "seo-tools");
    expect(faqs).toHaveLength(3);
    expect(faqs.map((faq) => faq.answer).join("\n")).not.toMatch(BANNED);
  });
});
