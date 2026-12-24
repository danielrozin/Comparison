import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { BABBEL_COST_BLOG_SLUG } from "@/lib/data/babbel-cost-blog";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";

/** Language learning, daily build of 24 December 2026: two no-winner compares, one blog, one hub, one refresh. */
const UPDATED = "2026-12-24T00:00:00Z";
const SLUGS = ["duolingo-vs-babbel", "babbel-vs-rosetta-stone", "duolingo-vs-rosetta-stone"];
const HOSTS = /^https:\/\/(blog\.duolingo\.com|investors\.duolingo\.com|www\.babbel\.com|www\.rosettastone\.com)\//;

describe("Language learning compares (Dec 2026)", () => {
  it("Duolingo vs Babbel", () => {
    expectRoo224Page("duolingo-vs-babbel", {
      category: "software",
      updatedAt: UPDATED,
      related: ["babbel-vs-rosetta-stone", "duolingo-vs-rosetta-stone"],
      sourceHosts: HOSTS,
      facts: ["$107.40", "$8.95", "$80.70", "$299.99", "14 languages", "six Super accounts"],
    });
  });

  it("Babbel vs Rosetta Stone", () => {
    expectRoo224Page("babbel-vs-rosetta-stone", {
      category: "software",
      updatedAt: UPDATED,
      related: ["duolingo-vs-babbel", "duolingo-vs-rosetta-stone"],
      sourceHosts: HOSTS,
      facts: ["$107.40", "$159", "$19.99", "$299.99", "$239.88", "25 languages", "TruAccent"],
    });
  });

  it("lists the pages and blog on the language learning hub and subcategory", () => {
    const hub = HUB_CONFIG["language-learning"];
    expect(hub.comparisonSlugs).toEqual(SLUGS);
    expect(hub.lineupBlocks?.[0].articles?.[0].href).toBe(`/blog/${BABBEL_COST_BLOG_SLUG}`);
    const sub = SOFTWARE_SUBCATEGORIES.find((item) => item.slug === "language-learning");
    expect(sub).toBeTruthy();
    for (const slug of SLUGS) {
      const words = slug.replace(/-/g, " ");
      expect(sub!.keywords.some((keyword) => words.includes(keyword))).toBe(true);
    }
  });

  it("publishes the Babbel cost blog with prices and links to all three pages", () => {
    const article = findRepoBlogArticle(BABBEL_COST_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    for (const price of ["$107.40", "$80.70", "$299.99", "$322.20", "$159"]) expect(article!.content).toContain(price);
    expect(article!.slug).not.toMatch(/20\d\d/);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });
});
