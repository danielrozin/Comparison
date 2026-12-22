import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG } from "@/lib/data/newsletter-platform-costs-blog";
import { getConsolidatedCompareSlug } from "@/lib/redirects/compare-redirects";

/** Newsletter platforms, daily build of 21 December 2026: three no-winner compares, one blog, one hub, one refresh. */
const UPDATED = "2026-12-21T00:00:00Z";
const SLUGS = ["beehiiv-vs-substack", "ghost-vs-substack", "mailchimp-vs-convertkit"];

describe("newsletter platform compares (Dec 2026)", () => {
  it("beehiiv vs Substack", () => {
    expectRoo224Page("beehiiv-vs-substack", {
      category: "software",
      updatedAt: UPDATED,
      related: ["ghost-vs-substack", "mailchimp-vs-convertkit"],
      sourceHosts: /^https:\/\/(www\.beehiiv\.com|support\.substack\.com|faq\.substack\.com)\//,
      facts: ["10%", "0%", "$49", "$59", "2,500 subscribers", "$490"],
    });
  });

  it("Ghost vs Substack", () => {
    expectRoo224Page("ghost-vs-substack", {
      category: "software",
      updatedAt: UPDATED,
      related: ["beehiiv-vs-substack", "mailchimp-vs-convertkit"],
      sourceHosts: /^https:\/\/(ghost\.org|support\.substack\.com|faq\.substack\.com)\//,
      facts: ["$29", "$18", "$199", "0%", "10%", "$290"],
    });
  });

  it("Mailchimp vs Kit keeps the existing survivor slug", () => {
    expectRoo224Page("mailchimp-vs-convertkit", {
      category: "software",
      updatedAt: UPDATED,
      related: ["beehiiv-vs-substack", "ghost-vs-substack"],
      sourceHosts: /^https:\/\/(kit\.com|mailchimp\.com)\//,
      facts: ["10,000 subscribers", "250 contacts", "500 sends", "$33", "$13", "3.5% + 30 cents"],
    });
    expect(getConsolidatedCompareSlug("mailchimp-vs-convertkit")).toBeNull();
    expect(getConsolidatedCompareSlug("convertkit-vs-mailchimp")).toBe("mailchimp-vs-convertkit");
  });

  it("lists the three pages and the blog on the newsletter hub", () => {
    const hub = HUB_CONFIG["newsletter-platforms"];
    expect(hub.comparisonSlugs).toEqual(SLUGS);
    expect(hub.lineupBlocks?.[0].articles?.[0].href).toBe(`/blog/${NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG}`);
  });

  it("publishes the cost blog with links to all three pages", () => {
    const article = findRepoBlogArticle(NEWSLETTER_PLATFORM_COSTS_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });

  it("refreshes Mailchimp and Kit on the email marketing guide", () => {
    const best = BEST_CONFIG["email-marketing-tools-2026"];
    expect(best.updatedAt >= "2026-12-21").toBe(true);
    expect(best.bodyMarkdown).toContain("250 contacts, 500 sends/mo");
    expect(best.bodyMarkdown).toContain("$33/mo Creator");
    expect(best.bodyMarkdown).toContain("/compare/mailchimp-vs-convertkit");
    expect(best.bodyMarkdown).not.toContain("/compare/kit-vs-mailchimp");
    expect(best.bodyMarkdown).not.toContain("500 contacts / 1,000 sends");
  });
});
