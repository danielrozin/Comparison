import { describe, expect, it } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { VERIZON_PRICE_BLOG_SLUG } from "@/lib/data/verizon-price-increase-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { getEntityPicture } from "@/lib/data/entity-pictures";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";

/** Daily build, 30 December 2026: Verizon's older-plan rise, two hidden pages rebuilt. */
const UPDATED = "2026-12-30T00:00:00Z";
const CARRIER_HOSTS = /^https:\/\/www\.(verizon|t-mobile)\.com\//;
const TRUCK_HOSTS = /^https:\/\/(usa\.nissannews\.com|www\.nissanusa\.com|pressroom\.toyota\.com)\//;
const WATER_HOSTS = /^https:\/\/www\.(energy|energystar)\.gov\//;

describe("Daily build (Dec 30 2026)", () => {
  it("refreshes T-Mobile vs Verizon with both carriers' own prices and Verizon's January 7 rise", () => {
    const page = expectRoo224Page("t-mobile-vs-verizon", {
      category: "technology",
      updatedAt: UPDATED,
      related: ["android-vs-ios", "iphone-17-vs-samsung-s26"],
      sourceHosts: CARRIER_HOSTS,
      facts: ["$55", "$65", "$95", "$5.49", "$30 a line", "$115", "January 7, 2027", "$1 or $5", "215+"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-31T20:16:49.111Z");
    const text = JSON.stringify(page);
    for (const stale of ["$35/month", "Go5G", "Magenta", "99.8%", "J.D. Power", "92 Mbps", "143+", "Statista", "family of four", "3 lines $100"]) {
      expect(text).not.toContain(stale);
    }
    // No family winner: four-line totals can't be compared with fees (Verizon shows its fees only for an address).
    const fourLines = page.keyDifferences.find((d) => d.label.startsWith("Four lines"))!;
    expect(fourLines.winner).toBe("tie");
  });

  it("rebuilds Nissan Frontier vs Toyota Tacoma from the makers' 2027 pages and unhides it", () => {
    const page = expectRoo224Page("nissan-frontier-vs-toyota-tacoma", {
      category: "automotive",
      updatedAt: UPDATED,
      related: ["chevrolet-vs-toyota", "honda-vs-toyota"],
      sourceHosts: TRUCK_HOSTS,
      facts: ["$32,790", "$32,725", "$1,775", "7,150 lb", "6,500 lb", "1,705 lb", "465 lb-ft", "310 hp"],
    });
    expect(page.metadata.publishedAt).toBe("2026-08-30T13:53:27.557Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("nissan-frontier-vs-toyota-tacoma")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["$28,885", "$33,880", "resale", "10 airbags", "1,610"]) expect(text).not.toContain(stale);
  });

  it("rebuilds tank vs tankless from Department of Energy and ENERGY STAR figures, with no made-up prices", () => {
    const page = expectRoo224Page("tank-vs-tankless-water-heater", {
      category: "products",
      updatedAt: UPDATED,
      related: [],
      sourceHosts: WATER_HOSTS,
      facts: ["24%-34%", "8%-14%", "41 gallons", "10-15 years", "more than 20 years", "$95 a year"],
    });
    expect(page.metadata.publishedAt).toBe("2026-08-26T16:48:47.631Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("tank-vs-tankless-water-heater")).toBe(false);
    const text = JSON.stringify(page);
    for (const stale of ["$400", "$1,200", "2025 DOE", "tax credit"]) expect(text).not.toContain(stale);
  });

  it("gives every side a letter tile", () => {
    for (const name of ["T-Mobile", "Verizon", "Nissan Frontier", "Toyota Tacoma", "Tank Water Heater", "Tankless Water Heater"]) {
      expect(getSharedNamePicture(name)).toBeNull();
    }
    for (const slug of ["t-mobile", "verizon", "nissan-frontier", "toyota-tacoma", "tank-water-heater", "tankless-water-heater"]) {
      expect(getEntityPicture(slug)).toBeNull();
    }
  });

  it("publishes the Verizon post, linked to the carrier comparison, with its FAQs in schema", () => {
    const article = findRepoBlogArticle(VERIZON_PRICE_BLOG_SLUG)!;
    expect(article).toBeTruthy();
    expect(article.slug).not.toMatch(/20\d\d/);
    expect(article.metaTitle.length).toBeLessThanOrEqual(60);
    expect(article.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(article.excerpt.length).toBeLessThanOrEqual(160);
    expect(article.content).toContain("/compare/t-mobile-vs-verizon");
    for (const fact of ["January 7, 2027", "Get More Unlimited 3.0", "One Unlimited for iPhone", "100 GB", "$240", "$65", "$55"]) {
      expect(article.content).toContain(fact);
    }
    const faqs = getBlogSchemaExtras(VERIZON_PRICE_BLOG_SLUG)!.faqs!;
    expect(faqs.length).toBe(5);
    for (const f of faqs) expect(article.content).toContain(f.question);
  });

  it("replaces the old plan prices on the Verizon and T-Mobile profiles", () => {
    const verizon = JSON.stringify(ENTITY_CONTENT["verizon"]);
    const tmobile = JSON.stringify(ENTITY_CONTENT["t-mobile"]);
    expect(verizon).toContain("January 7, 2027");
    expect(verizon).not.toContain("$35/line for Basic Unlimited");
    expect(verizon).not.toContain("$15-30/month more");
    expect(tmobile).toContain("T-Mix");
    expect(tmobile).not.toContain("Go5G Next");
    expect(tmobile).not.toContain("$15-25/month cheaper");
  });
});
