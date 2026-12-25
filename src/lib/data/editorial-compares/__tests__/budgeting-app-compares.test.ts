import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { GUIDE_CONFIG } from "@/lib/data/guides";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { BUDGETING_APP_COSTS_BLOG_SLUG } from "@/lib/data/budgeting-app-costs-blog";

/** Budgeting apps, daily build of 23 December 2026: three no-winner compares, one blog, one hub, one refresh. */
const UPDATED = "2026-12-23T00:00:00Z";
const SLUGS = ["ynab-vs-monarch-money", "monarch-money-vs-rocket-money", "monarch-money-vs-copilot-money"];
const HOSTS = /^https:\/\/(www\.ynab\.com|www\.monarch\.com|help\.monarch\.com|www\.rocketmoney\.com|help\.rocketmoney\.com|copilot\.money|www\.copilot\.money)\//;

describe("Budgeting app compares (Dec 2026)", () => {
  it("YNAB vs Monarch Money", () => {
    expectRoo224Page("ynab-vs-monarch-money", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["monarch-money-vs-rocket-money", "monarch-money-vs-copilot-money"],
      sourceHosts: HOSTS,
      facts: ["$14.99", "$109", "$99.99", "$199.99", "34 days", "six people", "365-day"],
    });
  });

  it("Monarch Money vs Rocket Money", () => {
    expectRoo224Page("monarch-money-vs-rocket-money", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["ynab-vs-monarch-money", "monarch-money-vs-copilot-money"],
      sourceHosts: HOSTS,
      facts: ["$7 to $14", "$15 a month", "$99.99", "2 November 2026", "7-day"],
    });
  });

  it("Monarch Money vs Copilot Money", () => {
    expectRoo224Page("monarch-money-vs-copilot-money", {
      category: "finance",
      updatedAt: UPDATED,
      related: ["ynab-vs-monarch-money", "monarch-money-vs-rocket-money"],
      sourceHosts: HOSTS,
      facts: ["$109", "$119", "$99.99", "Android", "1-month", "up to 3 people"],
    });
  });

  it("lists the pages and blog on the budgeting apps hub", () => {
    const hub = HUB_CONFIG["budgeting-apps"];
    expect(hub.comparisonSlugs.slice(0, 3)).toEqual(SLUGS);
    expect(hub.lineupBlocks?.[0].articles?.[0].href).toBe(`/blog/${BUDGETING_APP_COSTS_BLOG_SLUG}`);
  });

  it("publishes the budgeting app cost blog with prices and links to all three pages", () => {
    const article = findRepoBlogArticle(BUDGETING_APP_COSTS_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    for (const price of ["$109", "$99.99", "$79.99", "$179.88", "$215.88"]) expect(article!.content).toContain(price);
    expect(article!.slug).not.toMatch(/20\d\d/);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });

  it("refreshes the personal finance guide's budgeting section with the new pages", () => {
    const guide = GUIDE_CONFIG["personal-finance"];
    const budgeting = guide.sections.find((section) => section.heading === "Budgeting & Expense Tracking");
    const slugs = budgeting!.links.map((link) => link.slug);
    for (const slug of [...SLUGS, BUDGETING_APP_COSTS_BLOG_SLUG]) expect(slugs).toContain(slug);
    const faq = guide.faqs.find((item) => item.q.startsWith("What's the best budgeting method"));
    expect(faq!.a).toContain("$109 a year");
    expect(faq!.a).not.toContain("easy to visualize");
  });
});
