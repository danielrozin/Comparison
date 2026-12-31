import { describe, expect, it } from "vitest";
import { comparisonPageSchema } from "@/lib/seo/schema";
import { buildPageTitle, clampDescription } from "@/lib/seo/metadata";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { isRedirectedCompareSlug } from "@/lib/redirects/compare-redirects";
import { isDegenerateComparisonSlug, sortComparisonSlug } from "@/lib/utils/slugify";
import { HUMAN_REVIEWED_SLUGS } from "@/lib/editorial/human-reviewed";
import { ONEPASSWORD_VS_LASTPASS } from "../1password-vs-lastpass";

const SLUG = "1password-vs-lastpass";
const QUESTION = "1Password vs LastPass";

const SOURCES = [
  "https://1password.com/pricing/password-manager",
  "https://support.1password.com/secret-key/",
  "https://www.lastpass.com/pricing",
  "https://blog.lastpass.com/posts/notice-of-recent-security-incident",
  "https://therecord.media/uk-fines-lastpass-over-1-million-data-breach",
  "https://1password.com/blog/update-on-nov-2026-security-incident",
  "https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response",
];

// Reader copy credits the vendors. It must not narrate the research, name a
// winner, or carry time-limited promotions.
const BANNED =
  /page lists|list shows|table lists|no published|page says|on that page|the page|article says|checked|Source note|(?:^|\n)Sources:|official page|\bfetch\b|this comparison|this page|we tested|human review|byline|reviewed by|\bwinner\b|better pick|better value|Buy Now|\$2\.99|\$4\.49|50% off|promo|limited time|December 14/i;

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

describe("1Password vs LastPass", () => {
  const page = ONEPASSWORD_VS_LASTPASS;

  it("publishes the canonical slug with no winner and tied rows", () => {
    expect(page.slug).toBe(SLUG);
    expect(sortComparisonSlug(SLUG)).toBe(SLUG);
    expect(isDegenerateComparisonSlug(SLUG)).toBe(false);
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
    expect(page.entities.map((entity) => entity.name)).toEqual(["1Password", "LastPass"]);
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
    expect(sentences[0]).toMatch(/^Choose LastPass if/);
    expect(sentences[1]).toMatch(/^Choose 1Password if/);
    const title = buildPageTitle(page.metadata.metaTitle);
    expect(title).toBe(`${QUESTION} | A Versus B`);
    expect(title.length).toBeLessThanOrEqual(60);
    const description = clampDescription(page.metadata.metaDescription);
    expect(description).toBe(page.metadata.metaDescription);
    expect(description.length).toBeGreaterThanOrEqual(70);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("dates the page 9 December 2026, updated 31 December, with no future dates", () => {
    expect(page.metadata.publishedAt).toBe("2026-12-09T00:00:00Z");
    expect(page.metadata.updatedAt).toBe("2026-12-31T00:00:00Z");
    expect(page.citationStats?.lastResearched).toBe("2026-12-31");
    const dates = allDates(page);
    expect(dates.length).toBeGreaterThan(0);
    expect(dates[dates.length - 1] <= "2026-12-31").toBe(true);
    expect(readerText(page)).not.toMatch(/\b2027\b/);
  });

  it("lists official sources first and matches resources to sources", () => {
    expect(page.citationStats?.dataPointCount).toBe(0);
    expect(page.citationStats?.sourceCount).toBe(SOURCES.length);
    expect(page.citationStats?.sources.map((source) => source.url)).toEqual(SOURCES);
    expect(page.resources?.map((resource) => resource.url)).toEqual(SOURCES);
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

  it("states the vendor list prices and breach facts without promos", () => {
    const text = readerText(page);
    for (const fact of [
      "$3.99 a month",
      "$4.99",
      "$5.99 a month",
      "$7.99",
      "$47.88",
      "$36 a year",
      "$48 a year",
      "$84 a year",
      "$4.25",
      "14-day",
      "30-day",
      "one device type",
      "6 Premium accounts",
      "5 users",
      "1 GB",
      "Secret Key",
      "Travel mode",
      "256-bit AES",
      "never stores master passwords",
      "GBP 1.2 million",
      "as of December 2026",
      "billed annually",
      "## Which one to choose",
      "| Plan | 1Password | LastPass |",
    ]) {
      expect(text, fact).toContain(fact);
    }
    expect(text).not.toMatch(BANNED);
  });

  it("links only the verified internal pages", () => {
    expect(page.relatedComparisons.map((item) => item.slug)).toEqual([
      "1password-vs-bitwarden",
      "dashlane-vs-lastpass",
    ]);
    for (const slug of ["1password-vs-bitwarden", "dashlane-vs-lastpass", SLUG]) {
      expect(isRedirectedCompareSlug(slug), slug).toBe(false);
    }
    expect(page.relatedBlogPosts.map((post) => post.slug)).toEqual([
      "best-password-managers-2026-1password-vs-bitwarden-vs-lastpass",
    ]);
  });
});
