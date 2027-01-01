import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { GROK_5_BETA_BLOG_SLUG } from "@/lib/data/grok-5-beta-blog";
import { YOUTUBE_TV_PRICE_BLOG_SLUG } from "@/lib/data/youtube-tv-price-increase-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { HUB_CONFIG } from "@/lib/data/hubs";

/** Daily build, 1 January 2027: ChatGPT vs Grok and YouTube TV vs Sling, last two hidden pages rebuilt. */
const UPDATED = "2027-01-01T00:00:00Z";
const AI_HOSTS = /^https:\/\/(help\.openai\.com|openai\.com|docs\.grok\.com|spacexsi\.com)\//;
const TV_HOSTS = /^https:\/\/(support\.google\.com|tv\.youtube\.com|www\.sling\.com)\//;
const CAR_HOSTS = /^https:\/\/(media\.subaru\.com|www\.subaru\.com|pressroom\.toyota\.com)\//;
const ARMY_HOSTS = /^https:\/\/(www\.army\.mil|www\.goarmy\.com)\//;

describe("Daily build (Jan 1 2027)", () => {
  it("rebuilds ChatGPT vs Grok with current plans and the Grok 5 beta, and unhides it", () => {
    const page = expectRoo224Page("chatgpt-vs-grok", {
      category: "software",
      updatedAt: UPDATED,
      related: ["chatgpt-vs-claude", "chatgpt-vs-copilot", "chatgpt-vs-claude-vs-gemini"],
      sourceHosts: AI_HOSTS,
      facts: ["$8", "$20", "$30", "$100", "$200", "GPT-6.3 Astra", "December 31, 2026", "grok.com/grok-5-beta", "selected enterprise teams"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-25T14:01:10.911Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("chatgpt-vs-grok")).toBe(false);
  });

  it("adds YouTube TV vs Sling with Sling's plan prices and the January 6 rise", () => {
    const page = expectRoo224Page("youtube-tv-vs-sling", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["youtube-tv-vs-fubo", "youtube-tv-vs-directv", "youtube-tv-vs-hulu-live"],
      sourceHosts: TV_HOSTS,
      facts: ["$89.99", "$82.99", "$60.99", "$45.99", "$19.99", "$24.99", "January 6, 2027", "50 hours", "$1,079.88", "$731.88", "$348"],
    });
    expect(page.metadata.publishedAt).toBe(UPDATED);
    const hub = HUB_CONFIG["streaming-services"];
    expect(hub.comparisonSlugs).toContain("youtube-tv-vs-sling");
  });

  it("rebuilds Subaru Outback vs Toyota RAV4 from the makers' 2027 releases and unhides it", () => {
    const page = expectRoo224Page("subaru-outback-vs-toyota-rav4", {
      category: "automotive",
      updatedAt: UPDATED,
      related: ["toyota-rav4-vs-honda-cr-v", "mazda-cx-5-vs-toyota-rav4"],
      sourceHosts: CAR_HOSTS,
      facts: ["$32,995", "$32,300", "$42,100", "$1,545", "31 mpg", "43 mpg", "8.7 in", "3,500", "52 miles"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-26T05:47:08.546Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("subaru-outback-vs-toyota-rav4")).toBe(false);
  });

  it("rebuilds Army Rangers vs Green Berets from Army sources and unhides it", () => {
    const page = expectRoo224Page("army-rangers-vs-green-berets", {
      category: "military",
      updatedAt: UPDATED,
      related: ["marines-vs-army", "army-vs-navy"],
      sourceHosts: ARMY_HOSTS,
      facts: ["eight weeks", "24 days", "53 weeks", "61 days", "Tan", "18 to 34", "Army National Guard"],
    });
    expect(page.metadata.publishedAt).toBe("2026-05-28T08:00:10.592Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("army-rangers-vs-green-berets")).toBe(false);
  });

  it("gives the names shared with other things letter tiles", () => {
    for (const name of ["Sling TV", "Grok", "Army Rangers (75th Ranger Regiment)", "Green Berets (U.S. Army Special Forces Command)"]) {
      expect(getSharedNamePicture(name)).toBeNull();
    }
  });

  it("publishes the Grok 5 beta post, linked to ChatGPT vs Grok, with its FAQs in schema", () => {
    const article = findRepoBlogArticle(GROK_5_BETA_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(article.excerpt.length).toBeLessThanOrEqual(160);
    for (const slug of article.relatedComparisonSlugs) expect(article.content).toContain(`/compare/${slug}`);
    for (const fact of ["December 31, 2026", "grok.com/grok-5-beta", "576,000", "$2 per million", "$30"]) expect(article.content).toContain(fact);
    const faqs = getBlogSchemaExtras(GROK_5_BETA_BLOG_SLUG)!.faqs!;
    expect(faqs.length).toBe(5);
    for (const f of faqs) expect(article.content).toContain(f.question);
  });

  it("adds Sling to the YouTube TV price post", () => {
    const article = findRepoBlogArticle(YOUTUBE_TV_PRICE_BLOG_SLUG)!;
    expect(article.content).toContain("/compare/youtube-tv-vs-sling");
    expect(article.content).toContain("$60.99");
    expect(article.content).not.toContain("None of them is clearly cheaper");
    expect(article.updatedAt).toBe(UPDATED);
  });
});
