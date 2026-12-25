import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { getEditorialComparison } from "@/lib/data/editorial-compares";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { TAX_BRACKETS_BLOG_SLUG, TAX_BRACKETS_FAQS } from "@/lib/data/tax-brackets-blog";

/** Trending build 1, 25 December 2026: Trump Account vs 529, two iPhone Duo compares, 2027 tax brackets. */
const UPDATED = "2026-12-25T00:00:00Z";

describe("trending pages (Dec 25 2026)", () => {
  it("Trump Account vs 529", () => {
    expectRoo224Page("trump-account-vs-529", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["hysa-vs-cd", "ynab-vs-monarch-money"],
      sourceHosts:
        /^https:\/\/(www\.irs\.gov|content\.govdelivery\.com|www\.fidelity\.com|www\.investor\.gov|www\.savingforcollege\.com|edsource\.org)\//,
      facts: ["$1,000", "$5,000", "$2,500", "$20,000", "$35,000", "December 2028", "not tax advice"],
    });
  });

  it("iPhone Duo vs Galaxy Z Fold8", () => {
    expectRoo224Page("iphone-duo-vs-galaxy-z-fold-8", {
      category: "technology",
      updatedAt: UPDATED,
      related: [
        "iphone-duo-vs-iphone-18-pro-max",
        "galaxy-z-fold-7-vs-samsung-galaxy-s26-ultra",
        "galaxy-z-flip-8-vs-galaxy-s26-ultra",
      ],
      sourceHosts:
        /^https:\/\/(www\.apple\.com|support\.apple\.com|news\.samsung\.com|www\.samsung\.com|www\.tomsguide\.com|www\.techradar\.com|www\.macworld\.com)\//,
      facts: ["254 g", "201 g", "$1,999", "$1,899.99", "IP68", "IP48", "13 h 20 min", "10 h 6 min", "12 hours 19 minutes"],
    });
  });

  it("iPhone Duo vs iPhone 18 Pro Max", () => {
    expectRoo224Page("iphone-duo-vs-iphone-18-pro-max", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["iphone-duo-vs-galaxy-z-fold-8", "iphone-18-pro-vs-iphone-18-pro-max", "iphone-17-pro-max-vs-iphone-18-pro-max"],
      sourceHosts: /^https:\/\/(www\.apple\.com|support\.apple\.com|www\.tomsguide\.com|www\.macworld\.com)\//,
      facts: ["$1,999", "$1,299", "$700", "17 h 31 min", "13 h 20 min", "249 g", "Face ID"],
    });
  });

  it("YouTube TV vs Hulu + Live TV keeps its first publish date and adds up", () => {
    const page = expectRoo224Page("youtube-tv-vs-hulu-live", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["disney-plus-vs-hulu", "hulu-vs-peacock", "apple-tv-plus-vs-disney-plus"],
      sourceHosts:
        /^https:\/\/(tv\.youtube\.com|support\.google\.com|www\.disneyplus\.com|help\.disneyplus\.com|www\.hulu\.com)\//,
      facts: ["$89.99", "$99.99", "$109.99", "$74.99", "$54.99", "January 6, 2027", "A&E, HISTORY"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-27T15:04:53.801Z");
    const text = JSON.stringify(page);
    expect(text).toContain(`$${(89.99 + 21.99).toFixed(2)}`);
    expect(text).toContain(`$${(89.99 + 21.99 - 99.99).toFixed(2)} a month`);
    expect(text).toContain("$1,079.88");
    expect(text).toContain("$1,199.88");
    expect((89.99 * 12).toFixed(2)).toBe("1079.88");
    expect((99.99 * 12).toFixed(2)).toBe("1199.88");
    expect(text).not.toMatch(/\$7[267]\.99|\$84\.99|50 hours/);
  });

  it("never links the Roth IRA vs 401(k) fixture, which has no live page", () => {
    for (const text of [
      JSON.stringify(getEditorialComparison("trump-account-vs-529")),
      JSON.stringify(findRepoBlogArticle(TAX_BRACKETS_BLOG_SLUG)),
    ]) {
      expect(text).not.toContain("roth-ira-vs-401k");
    }
  });

  it("gives blog cards the real title of a repo-only compare", async () => {
    const { getComparisonTitlesBySlugs } = await import("@/lib/services/comparison-service");
    const titles = await getComparisonTitlesBySlugs(["trump-account-vs-529"]);
    expect(titles["trump-account-vs-529"]).toBe(getEditorialComparison("trump-account-vs-529")!.title);
  });

  it("lists both Duo pages on the phone hub", () => {
    const slugs = HUB_CONFIG["phone-laptop"].comparisonSlugs;
    expect(slugs).toContain("iphone-duo-vs-galaxy-z-fold-8");
    expect(slugs).toContain("iphone-duo-vs-iphone-18-pro-max");
  });

  it("publishes the tax post with both years, an evergreen slug and its FAQs in the schema", () => {
    const article = findRepoBlogArticle(TAX_BRACKETS_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle!.length).toBeLessThanOrEqual(47);
    expect(article.metaDescription.length).toBeLessThanOrEqual(160);
    expect(getBlogSchemaExtras(TAX_BRACKETS_BLOG_SLUG)?.faqs).toBe(TAX_BRACKETS_FAQS);
    for (const figure of ["$16,100", "$16,600", "$33,200", "$24,925", "$52,025", "$104,050", "$69,650", "$661,375", "$793,650"]) {
      expect(article.content).toContain(figure);
    }
  });

  it("works out the tax examples from the two IRS rate tables", () => {
    type Band = [number, number];
    const single26: Band[] = [[12400, 0.1], [50400, 0.12], [105700, 0.22], [201775, 0.24]];
    const single27: Band[] = [[12800, 0.1], [52025, 0.12], [109125, 0.22], [208325, 0.24]];
    const joint26: Band[] = [[24800, 0.1], [100800, 0.12], [211400, 0.22]];
    const joint27: Band[] = [[25600, 0.1], [104050, 0.12], [218250, 0.22]];
    const head26: Band[] = [[17700, 0.1], [67450, 0.12]];
    const head27: Band[] = [[18250, 0.1], [69650, 0.12]];
    const tax = (income: number, bands: Band[]) => {
      let total = 0;
      let floor = 0;
      for (const [top, rate] of bands) {
        if (income > floor) total += (Math.min(income, top) - floor) * rate;
        floor = top;
      }
      return Math.round(Number(total.toFixed(2)));
    };
    const rows: [string, number, number, Band[], number, Band[]][] = [
      ["Single, $50,000", 50000, 16100, single26, 16600, single27],
      ["Single, $70,000", 70000, 16100, single26, 16600, single27],
      ["Single, $100,000", 100000, 16100, single26, 16600, single27],
      ["Married, $100,000", 100000, 32200, joint26, 33200, joint27],
      ["Married, $150,000", 150000, 32200, joint26, 33200, joint27],
      ["Head of household, $60,000", 60000, 24150, head26, 24925, head27],
    ];
    const content = findRepoBlogArticle(TAX_BRACKETS_BLOG_SLUG)!.content;
    const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
    for (const [label, pay, ded26, bands26, ded27, bands27] of rows) {
      const before = tax(pay - ded26, bands26);
      const after = tax(pay - ded27, bands27);
      expect(content).toContain(`| ${label} | ${usd(before)} | ${usd(after)} | ${usd(before - after)} |`);
    }
  });
});
