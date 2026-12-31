import { describe, expect, it } from "vitest";
import { comparisonPageSchema } from "@/lib/seo/schema";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { HUMAN_REVIEWED_SLUGS } from "@/lib/editorial/human-reviewed";
import { classifyAffiliateCompare } from "@/lib/affiliate/buyable-compare";
import { isDegenerateComparisonSlug, sortComparisonSlug } from "@/lib/utils/slugify";
import { HUBSPOT_VS_ZOHO } from "../hubspot-vs-zoho";

const SLUG = "hubspot-vs-zoho";
const QUESTION = "HubSpot vs Zoho CRM";

const SOURCES = [
  "https://www.hubspot.com/pricing/sales",
  "https://www.hubspot.com/pricing/suite",
  "https://www.zoho.com/crm/zohocrm-pricing.html",
];

const BANNED =
  /page lists|list shows|table lists|no published|page says|on that page|the page|article says|checked|Source note|(?:^|\n)Sources:|official page|\bfetch\b|this comparison|this page|we tested|human review|byline|reviewed by|\bwinner\b|better pick|better value|better buy|Buy Now|best CRM|#1|leading/i;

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

describe("HubSpot vs Zoho CRM", () => {
  const page = HUBSPOT_VS_ZOHO;

  it("publishes a canonical slug with no winner and tied rows", () => {
    expect(page.slug).toBe(SLUG);
    expect(sortComparisonSlug(SLUG)).toBe(SLUG);
    expect(isDegenerateComparisonSlug(SLUG)).toBe(false);
    expect(page.title).toBe(QUESTION);
    expect(page.metadata.status).toBe("published");
    expect(page.metadata.isHumanReviewed).toBe(false);
    expect(HUMAN_REVIEWED_SLUGS).not.toContain(SLUG);
    expect(page.schemaMarkup).toBeUndefined();
    expect(page.quickAnswer?.winnerName).toBeNull();
    expect(page.quickAnswer?.winnerReason).toBeNull();
    expect(page.quickAnswer?.tldr).toBe(page.shortAnswer);
    expect(page.category).toBe("software");
    expect(page.entities.map((entity) => entity.name)).toEqual(["HubSpot", "Zoho CRM"]);
    for (const diff of page.keyDifferences) expect(diff.winner).toBe("tie");
    for (const attr of page.attributes) {
      for (const value of attr.values) expect(value.winner).not.toBe(true);
    }
    expect(findSelfContradictions(page)).toEqual([]);
    for (const entity of page.entities) expect(entity.affiliateLinks ?? []).toEqual([]);
    expect(
      classifyAffiliateCompare({ slug: SLUG, category: page.category, entities: page.entities }),
    ).toEqual({ buyable: false, reason: "category-not-buyable" });
  });

  it("answers first in 2-3 sentences and has valid meta", () => {
    const sentences = (page.shortAnswer ?? "").split(/(?<=[.!?])\s+/).filter(Boolean);
    expect(sentences.length).toBeGreaterThanOrEqual(2);
    expect(sentences.length).toBeLessThanOrEqual(3);
    expect(sentences[0]).toMatch(/^Choose Zoho CRM if/);
    expect(sentences[1]).toMatch(/^Choose HubSpot if/);
    const title = buildPageTitle(page.metadata.metaTitle);
    expect(title).toBe(`${QUESTION} | A Versus B`);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = clampDescription(page.metadata.metaDescription);
    expect(description).toBe(page.metadata.metaDescription);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("uses honest, non-future dates", () => {
    expect(page.metadata.publishedAt).toBe("2026-12-09T00:00:00Z");
    expect(page.metadata.updatedAt).toBe("2026-12-31T00:00:00Z");
    expect(page.citationStats?.lastResearched).toBe("2026-12-31");
    const text = readerText(page);
    expect(text).not.toMatch(/\b2027\b/);
    expect(text).toContain("as of December 2026");
  });

  it("lists official sources first and keeps citations and resources aligned", () => {
    expect(page.citationStats?.dataPointCount).toBe(0);
    expect(page.citationStats?.sourceCount).toBe(page.citationStats?.sources.length);
    expect(page.citationStats?.sources.map((source) => source.url)).toEqual(SOURCES);
    expect(page.resources?.map((resource) => resource.url)).toEqual(SOURCES);
  });

  it("has 6 FAQs mirrored exactly in FAQPage schema", () => {
    expect(page.faqs).toHaveLength(6);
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
  });

  it("states the verified prices and internal links, without the old $175 Enterprise figure", () => {
    const text = readerText(page);
    for (const fact of [
      "up to 2 users",
      "up to 3 users",
      "$14",
      "$20",
      "$23",
      "$35",
      "$40",
      "$50",
      "$52",
      "$65",
      "$90",
      "$100",
      "$150",
      "$1,500",
      "$3,500",
      "34%",
    ]) {
      expect(text, fact).toContain(fact);
    }
    expect(text).not.toMatch(BANNED);
    const analysis = page.expertAnalysis ?? "";
    for (const href of [
      "/blog/best-crm-software-2026-hubspot-vs-salesforce-vs-pipedrive",
      "/compare/hubspot-vs-salesforce",
      "/compare/salesforce-vs-zoho",
    ]) {
      expect(analysis, href).toContain(`](${href})`);
    }
    expect(page.relatedComparisons.map((item) => item.slug)).toEqual([
      "hubspot-vs-salesforce",
      "salesforce-vs-zoho",
      "hubspot-vs-pipedrive",
    ]);
    expect(analysis).not.toMatch(/amazon\.|amzn\.to/i);
  });
});
