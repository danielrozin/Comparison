import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { BEST_CONFIG } from "@/lib/data/best-entries";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { LLC_FORMATION_COST_BLOG_SLUG } from "@/lib/data/llc-formation-cost-blog";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";

/** LLC formation, daily build of 22 December 2026: three no-winner compares, one blog, one hub, one refresh. */
const UPDATED = "2026-12-22T00:00:00Z";
const SLUGS = ["legalzoom-vs-zenbusiness", "northwest-registered-agent-vs-zenbusiness", "bizee-vs-zenbusiness"];
const HOSTS = /^https:\/\/(www\.zenbusiness\.com|www\.legalzoom\.com|www\.northwestregisteredagent\.com|bizee\.com|www\.irs\.gov)\//;

describe("LLC formation compares (Dec 2026)", () => {
  it("LegalZoom vs ZenBusiness", () => {
    expectRoo224Page("legalzoom-vs-zenbusiness", {
      category: "software",
      updatedAt: UPDATED,
      related: ["northwest-registered-agent-vs-zenbusiness", "bizee-vs-zenbusiness"],
      sourceHosts: HOSTS,
      facts: ["$249", "$99", "$199", "$299", "$49 a month", "free"],
    });
  });

  it("Northwest Registered Agent vs ZenBusiness", () => {
    expectRoo224Page("northwest-registered-agent-vs-zenbusiness", {
      category: "software",
      updatedAt: UPDATED,
      related: ["legalzoom-vs-zenbusiness", "bizee-vs-zenbusiness"],
      sourceHosts: HOSTS,
      facts: ["$39", "$125", "$139", "$289", "$497", "365 days"],
    });
  });

  it("Bizee vs ZenBusiness", () => {
    expectRoo224Page("bizee-vs-zenbusiness", {
      category: "software",
      updatedAt: UPDATED,
      related: ["legalzoom-vs-zenbusiness", "northwest-registered-agent-vs-zenbusiness"],
      sourceHosts: HOSTS,
      facts: ["$149", "$298", "$497", "$70", "$79", "Standard $199"],
    });
  });

  it("lists the pages and blog on the LLC hub and subcategory", () => {
    const hub = HUB_CONFIG["llc-formation"];
    expect(hub.comparisonSlugs).toEqual(SLUGS);
    expect(hub.lineupBlocks?.[0].articles?.[0].href).toBe(`/blog/${LLC_FORMATION_COST_BLOG_SLUG}`);
    const sub = SOFTWARE_SUBCATEGORIES.find((item) => item.slug === "business-formation");
    expect(sub).toBeTruthy();
    for (const slug of SLUGS) {
      const words = slug.replace(/-/g, " ");
      expect(sub!.keywords.some((keyword) => words.includes(keyword))).toBe(true);
    }
  });

  it("publishes the LLC cost blog with state fees and links to all three pages", () => {
    const article = findRepoBlogArticle(LLC_FORMATION_COST_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual(SLUGS);
    for (const slug of SLUGS) expect(article!.content).toContain(`/compare/${slug}`);
    for (const fee of ["$70", "$125", "$300"]) expect(article!.content).toContain(fee);
    expect(article!.slug).not.toMatch(/20\d\d/);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
  });

  it("refreshes Brevo, GetResponse and Constant Contact on the email marketing guide", () => {
    const best = BEST_CONFIG["email-marketing-tools-2026"];
    expect(best.updatedAt).toBe("2026-12-22");
    expect(best.bodyMarkdown).toContain("Starter $9/mo or $97/yr");
    expect(best.bodyMarkdown).toContain("Marketer $59/mo");
    expect(best.bodyMarkdown).toContain("24x");
    expect(best.bodyMarkdown).not.toContain("$25/mo Starter");
    expect(best.bodyMarkdown).not.toContain("$119/mo E-commerce Marketing");
  });
});
