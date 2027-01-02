import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText, ROO224_BANNED } from "./roo224-page-checks";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { FILE_TAXES_FREE_BLOG_SLUG } from "@/lib/data/file-taxes-free-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { getEditorialComparison } from "../index";

/** Daily build, 2 January 2027: TurboTax vs H&R Block, Travis CI refresh, three economy pages. */
const UPDATED = "2027-01-02T00:00:00Z";
const TAX_HOSTS = /^https:\/\/(turbotax\.intuit\.com|www\.hrblock\.com|www\.irs\.gov)\//;
const CI_HOSTS = /^https:\/\/(docs\.github\.com|github\.com|www\.travis-ci\.com|docs\.travis-ci\.com|news\.ycombinator\.com)\//;
const ECON_HOSTS = /^https:\/\/(data\.worldbank\.org|www\.imf\.org)\//;

describe("Daily build (Jan 2 2027)", () => {
  it("adds TurboTax vs H&R Block with this season's prices, sale prices labelled", () => {
    const page = expectRoo224Page("turbotax-vs-hr-block", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["hysa-vs-cd", "trump-account-vs-529"],
      sourceHosts: TAX_HOSTS,
      facts: ["$49", "$79", "$99", "$139", "$40", "$70", "$85", "$39", "$150", "February 28", "April 15, 2027", "51%"],
    });
    expect(page.metadata.publishedAt).toBe(UPDATED);
    expect(page.expertAnalysis).toContain("/blog/file-taxes-free");
  });

  it("refreshes GitHub Actions vs Travis CI, calling the shutdown reported, not confirmed", () => {
    const page = expectRoo224Page("github-actions-vs-travis-ci", {
      category: "software",
      updatedAt: UPDATED,
      related: ["github-actions-vs-jenkins"],
      sourceHosts: CI_HOSTS,
      facts: ["June 30, 2027", "$15", "$78", "$12", "$0.006", "2,000", "20 jobs"],
    });
    expect(page.metadata.publishedAt).toBe("2026-06-23T15:16:43.231Z");
    const text = readerText(page);
    expect(text).toContain("hasn't posted it");
    for (const stale of ["78%", "12% adoption", "3,000+ community actions", "0 minutes (paid only)"]) expect(text).not.toContain(stale);
  });

  it("rebuilds the three economy pages from World Bank 2025 and IMF October 2026 figures", () => {
    const cases: [string, string, string[], string[], string][] = [
      ["japan-economy-vs-us", "economy", ["india-vs-japan-economy", "us-vs-eu-gdp", "china-economy-vs-japan"], ["$30.77 trillion", "$4.44 trillion", "$90,027", "$35,951", "204.8%", "6.9 times"], "2026-11-25T09:08:56.222Z"],
      ["china-economy-vs-japan", "economy", ["japan-economy-vs-us", "india-vs-japan-economy", "us-vs-china-gdp"], ["$19.50 trillion", "$4.44 trillion", "$13,862", "$55,422", "4.4 times", "$21.55 trillion"], "2026-11-13T00:17:47.394Z"],
      ["usa-vs-china-vs-india-gdp-2026", "countries", ["us-vs-china-gdp", "india-vs-japan-economy", "us-vs-eu-gdp"], ["$30.77 trillion", "$19.50 trillion", "$3.91 trillion", "$41.26 trillion", "$17.31 trillion", "7.8%"], "2026-06-24T11:55:28.116Z"],
    ];
    for (const [slug, category, related, facts, published] of cases) {
      const page = expectRoo224Page(slug, { category, updatedAt: UPDATED, related, sourceHosts: ECON_HOSTS, facts });
      expect(page.metadata.publishedAt).toBe(published);
      expect(page.expertAnalysis).toContain("/hub/economies");
      expect(HUB_CONFIG.economies.comparisonSlugs).toContain(slug);
    }
    const jp = readerText(getEditorialComparison("japan-economy-vs-us"));
    for (const stale of ["$27.4 trillion", "$39,285", "$82,623", "264%", "higher per capita income"]) expect(jp).not.toContain(stale);
    const three = getEditorialComparison("usa-vs-china-vs-india-gdp-2026")!;
    expect(three.entities).toHaveLength(3);
    for (const d of three.keyDifferences) expect(d.values).toHaveLength(3);
  });

  it("publishes the free filing post, linked to TurboTax vs H&R Block, with its FAQs in schema", () => {
    const article = findRepoBlogArticle(FILE_TAXES_FREE_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(article.excerpt.length).toBeLessThanOrEqual(160);
    for (const slug of article.relatedComparisonSlugs) expect(article.content).toContain(`/compare/${slug}`);
    for (const fact of ["April 15, 2027", "$89,000", "51%", "unemployment"]) expect(article.content).toContain(fact);
    expect(article.content.match(ROO224_BANNED)?.[0] ?? null).toBeNull();
    const faqs = getBlogSchemaExtras(FILE_TAXES_FREE_BLOG_SLUG)!.faqs!;
    expect(faqs.length).toBe(5);
    for (const f of faqs) expect(article.content).toContain(f.question);
  });
});
