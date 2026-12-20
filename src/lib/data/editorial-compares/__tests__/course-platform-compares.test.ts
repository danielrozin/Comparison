import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { COURSE_PLATFORM_COST_BLOG_SLUG } from "@/lib/data/course-platform-cost-blog";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";

/** Course platforms category, daily build of 20 December 2026: three no-winner compares, one blog, one hub. */
const UPDATED = "2026-12-20T00:00:00Z";
const SLUGS = ["teachable-vs-thinkific", "kajabi-vs-teachable", "kajabi-vs-thinkific"];

describe("course platform compares (Dec 2026)", () => {
  it("Teachable vs Thinkific", () => {
    const page = expectRoo224Page("teachable-vs-thinkific", {
      category: "software",
      updatedAt: UPDATED,
      related: ["kajabi-vs-teachable", "kajabi-vs-thinkific"],
      sourceHosts: /^https:\/\/(teachable\.com|www\.thinkific\.com|support\.thinkific\.com)\//,
      facts: ["$69", "$82", "7.5%", "$533", "unlimited courses", "30-day"],
    });
    expect(readerText(page)).not.toMatch(/best overall|#1 /i);
  });

  it("Kajabi vs Teachable", () => {
    expectRoo224Page("kajabi-vs-teachable", {
      category: "software",
      updatedAt: UPDATED,
      related: ["teachable-vs-thinkific", "kajabi-vs-thinkific"],
      sourceHosts: /^https:\/\/(kajabi\.com|teachable\.com)\//,
      facts: ["$143", "$1,716", "$69", "$888", "2,500 contacts", "14-day"],
    });
  });

  it("Kajabi vs Thinkific", () => {
    expectRoo224Page("kajabi-vs-thinkific", {
      category: "software",
      updatedAt: UPDATED,
      related: ["teachable-vs-thinkific", "kajabi-vs-teachable"],
      sourceHosts: /^https:\/\/(kajabi\.com|www\.thinkific\.com|support\.thinkific\.com)\//,
      facts: ["$143", "$82", "$732", "Unlimited", "2.7%", "30 days"],
    });
  });

  it("lists the three pages on the course platforms hub and subcategory", () => {
    expect(HUB_CONFIG["course-platforms"].comparisonSlugs).toEqual(SLUGS);
    expect(HUB_CONFIG["course-platforms"].categoryAnchor).toBe("software/course-platforms");
    const sub = SOFTWARE_SUBCATEGORIES.find((item) => item.slug === "course-platforms");
    expect(sub).toBeTruthy();
    for (const slug of SLUGS) {
      const words = slug.replace(/-/g, " ");
      expect(sub!.keywords.some((keyword) => words.includes(keyword))).toBe(true);
    }
  });

  it("publishes the cost blog with links to all three pages", () => {
    const article = findRepoBlogArticle(COURSE_PLATFORM_COST_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    expect(article!.content).toContain("$533");
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });
});
