import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { ZERO_BASED_BUDGETING_BLOG_SLUG } from "@/lib/data/zero-based-budgeting-apps-blog";
import { BUDGETING_APP_COSTS_BLOG_SLUG } from "@/lib/data/budgeting-app-costs-blog";

/** Budgeting apps, second daily build, 25 December 2026: three YNAB compares, one blog, refreshed cost post and hub. */
const UPDATED = "2026-12-25T00:00:00Z";
const SLUGS = ["ynab-vs-everydollar", "ynab-vs-rocket-money", "copilot-money-vs-ynab"];
const HOSTS =
  /^https:\/\/(www\.ynab\.com|support\.ynab\.com|www\.ramseysolutions\.com|everydollar\.help\.ramseysolutions\.com|www\.rocketmoney\.com|help\.rocketmoney\.com|copilot\.money|www\.copilot\.money)\//;

describe("YNAB compares (Dec 25 2026)", () => {
  it("YNAB vs EveryDollar", () => {
    expectRoo224Page("ynab-vs-everydollar", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["ynab-vs-rocket-money", "copilot-money-vs-ynab", "ynab-vs-monarch-money"],
      sourceHosts: HOSTS,
      facts: ["$79.99", "$17.99", "$109", "$14.99", "14-day", "34-day", "six people"],
    });
  });

  it("YNAB vs Rocket Money", () => {
    expectRoo224Page("ynab-vs-rocket-money", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["ynab-vs-everydollar", "copilot-money-vs-ynab", "monarch-money-vs-rocket-money"],
      sourceHosts: HOSTS,
      facts: ["$7 to $14", "$15 a month", "$109", "$14.99", "November 2, 2026", "7-day"],
    });
  });

  it("Copilot Money vs YNAB", () => {
    expectRoo224Page("copilot-money-vs-ynab", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["ynab-vs-everydollar", "ynab-vs-rocket-money", "monarch-money-vs-copilot-money"],
      sourceHosts: HOSTS,
      facts: ["$109", "$119", "$14.99", "Android", "1-month", "up to 3 people"],
    });
  });

  it("adds the pages and the zero-based post to the budgeting hub", () => {
    const hub = HUB_CONFIG["budgeting-apps"];
    for (const slug of SLUGS) expect(hub.comparisonSlugs).toContain(slug);
    const hrefs = hub.lineupBlocks?.[0].articles?.map((article) => article.href) ?? [];
    expect(hrefs).toContain(`/blog/${ZERO_BASED_BUDGETING_BLOG_SLUG}`);
  });

  it("publishes the zero-based budgeting post linking all three pages", () => {
    const article = findRepoBlogArticle(ZERO_BASED_BUDGETING_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    for (const price of ["$109", "$79.99", "$14.99", "$17.99"]) expect(article!.content).toContain(price);
    expect(article!.slug).not.toMatch(/20\d\d/);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });

  it("refreshes the budgeting cost post with EveryDollar's 14-day trial and free version", () => {
    const article = findRepoBlogArticle(BUDGETING_APP_COSTS_BLOG_SLUG);
    expect(article!.updatedAt).toBe(UPDATED);
    expect(article!.publishedAt).toBe("2026-12-23T00:00:00Z");
    expect(article!.content).toContain("14 days, new users");
    expect(article!.content).toContain("EveryDollar (free version)");
    expect(article!.content).toContain("/compare/ynab-vs-everydollar");
  });
});
