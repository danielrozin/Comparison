import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { PS5_OR_XBOX_BLOG_SLUG } from "@/lib/data/ps5-or-xbox-blog";
import { getEditorialComparison } from "../index";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { getEntityPicture } from "@/lib/data/entity-pictures";

/** Daily build, 26 December 2026: consoles, iPads and the Harry Potter series. */
const UPDATED = "2026-12-26T00:00:00Z";
const CONSOLE_HOSTS =
  /^https:\/\/(blog\.playstation\.com|direct\.playstation\.com|www\.playstation\.com|news\.xbox\.com|www\.xbox\.com|www\.microsoft\.com)\//;
const APPLE_HOSTS = /^https:\/\/(www\.apple\.com|support\.apple\.com)\//;
const HP_HOSTS = /^https:\/\/(help\.hbomax\.com|www\.harrypotter\.com|www\.bfi\.org\.uk|en\.wikipedia\.org)\//;

describe("Daily build (Dec 26 2026)", () => {
  it("refreshes PS5 vs PS5 Pro with Sony's April 2026 prices and keeps its publish date", () => {
    const page = expectRoo224Page("ps5-vs-ps5-pro", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["ps5-pro-vs-xbox-series-x", "ps5-vs-xbox-series-x", "xbox-series-x-vs-xbox-series-s"],
      sourceHosts: CONSOLE_HOSTS,
      facts: ["$649.99", "$599.99", "$899.99", "$79", "2 TB", "45%", "April 2, 2026"],
    });
    expect(page.metadata.publishedAt).toBe("2026-05-07T06:40:38.199Z");
    // It had been noindexed as thin in the Dec 15 audit; it now has sourced content.
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("ps5-vs-ps5-pro")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["$499", "$399", "$799", "16.7", "8K", "825 GB usable"]) expect(text).not.toContain(stale);
  });

  it("refreshes iPad Air vs iPad Pro with one chip and one price per model", () => {
    const page = expectRoo224Page("ipad-air-vs-ipad-pro", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["ipad-vs-ipad-air", "ipad-air-vs-ipad-mini", "macbook-air-vs-ipad-air"],
      sourceHosts: APPLE_HOSTS,
      facts: ["$749", "$849", "$1,199", "M4", "M5", "ProMotion", "40Gb/s"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-25T12:49:37.422Z");
    const text = JSON.stringify(page);
    for (const stale of ["$599", "$999", "$1,099", "M2"]) expect(text).not.toContain(stale);
  });

  it("iPad vs iPad Air", () => {
    expectRoo224Page("ipad-vs-ipad-air", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["ipad-air-vs-ipad-pro", "ipad-air-vs-ipad-mini", "kindle-vs-ipad"],
      sourceHosts: APPLE_HOSTS,
      facts: ["$449", "$749", "$549", "$849", "A16", "M4", "Apple Intelligence", "Apple Pencil Pro"],
    });
  });

  it("Xbox Series X vs Xbox Series S", () => {
    expectRoo224Page("xbox-series-x-vs-xbox-series-s", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["ps5-vs-xbox-series-x", "ps5-pro-vs-xbox-series-x", "ps5-vs-ps5-pro"],
      sourceHosts: CONSOLE_HOSTS,
      facts: ["$499.99", "$599.99", "$749.99", "$799.99", "12 teraflops", "4 teraflops", "1440p", "August 1, 2026"],
    });
  });

  it("Harry Potter series vs movies, with no pictures set for either side", () => {
    const page = expectRoo224Page("harry-potter-series-vs-movies", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["hbo-max-vs-netflix", "youtube-tv-vs-hulu-live"],
      sourceHosts: HP_HOSTS,
      facts: ["December 25, 2026", "February 7, 2027", "152 minutes", "Nick Frost", "Warwick Davis", "Peeves", "eight episodes"],
    });
    for (const entity of page.entities) {
      expect(entity.imageUrl).toBeNull();
      // The automatic lookup must never fill in a cast photo.
      expect(getSharedNamePicture(entity.name)).toBeNull();
      expect(getEntityPicture(entity.slug)).toBeNull();
    }
  });

  it("console and iPad sides have hand-picked pictures, except the PS5 Pro", () => {
    for (const slug of ["ps5", "xbox-series-x", "xbox-series-s", "ipad", "ipad-air", "ipad-pro"]) {
      expect(getEntityPicture(slug)).toMatch(/^https:\/\//);
    }
    expect(getEntityPicture("ps5-pro")).toBeNull();
  });

  it("adds the console pages and post to a game consoles hub", () => {
    const hub = HUB_CONFIG["game-consoles"];
    expect(hub.comparisonSlugs).toEqual(
      expect.arrayContaining(["ps5-vs-ps5-pro", "xbox-series-x-vs-xbox-series-s"])
    );
    const hrefs = hub.lineupBlocks?.flatMap((block) => block.articles?.map((a) => a.href) ?? []) ?? [];
    expect(hrefs).toContain(`/blog/${PS5_OR_XBOX_BLOG_SLUG}`);
  });

  it("adds the iPad pages to the phone and laptop hub and the series page to the streaming hub", () => {
    const phone = HUB_CONFIG["phone-laptop"];
    expect(phone.comparisonSlugs).toEqual(expect.arrayContaining(["ipad-vs-ipad-air", "ipad-air-vs-ipad-pro"]));
    expect(phone.lineupBlocks?.[0].id).toBe("iphone-2026-lineup");
    const streaming = HUB_CONFIG["streaming-services"];
    const links = streaming.lineupBlocks?.flatMap((block) => block.links.map((link) => link.slug)) ?? [];
    expect(links).toContain("harry-potter-series-vs-movies");
  });

  it("publishes the PS5 or Xbox post linking the console pages", () => {
    const article = findRepoBlogArticle(PS5_OR_XBOX_BLOG_SLUG);
    expect(article).toBeTruthy();
    expect(article!.relatedComparisonSlugs).toEqual([
      "ps5-vs-ps5-pro",
      "xbox-series-x-vs-xbox-series-s",
      "ps5-vs-xbox-series-x",
      "ps5-pro-vs-xbox-series-x",
    ]);
    for (const slug of article!.relatedComparisonSlugs) expect(article!.content).toContain(`/compare/${slug}`);
    for (const price of ["$499.99", "$599.99", "$649.99", "$799.99", "$899.99"]) expect(article!.content).toContain(price);
    expect(article!.slug).not.toMatch(/20\d\d/);
    expect(article!.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article!.publishedAt).toBe(UPDATED);
  });

  it("serves every new or refreshed page from the repo", () => {
    for (const slug of ["ps5-vs-ps5-pro", "ipad-air-vs-ipad-pro", "ipad-vs-ipad-air", "xbox-series-x-vs-xbox-series-s", "harry-potter-series-vs-movies"]) {
      expect(getEditorialComparison(slug)).toBeTruthy();
    }
  });
});
