import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";
import { ARC_ALTERNATIVES_ARTICLE, ARC_ALTERNATIVES_FAQS } from "@/lib/data/arc-alternatives-blog";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { THIN_COMPARE_NOINDEX_SLUGS } from "@/lib/seo/thin-compare-noindex";
import { getEntityPicture } from "@/lib/data/entity-pictures";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { SOFTWARE_SUBCATEGORIES } from "@/lib/utils/constants";
import { comparisonsForSubcategory } from "@/lib/categories/hub-comparisons";
import { getEditorialComparison } from "../index";

/** Daily build, 27 December 2026: Arc's shutdown, PS Plus vs Game Pass, two hidden pages rebuilt. */
const UPDATED = "2026-12-27T00:00:00Z";
const BROWSER_HOSTS =
  /^https:\/\/(arc\.net|resources\.arc\.net|www\.diabrowser\.com|brave\.com|www\.firefox\.com|vivaldi\.com|www\.google\.com|support\.google\.com|zen-browser\.app)\//;
const GAMING_HOSTS = /^https:\/\/(www\.playstation\.com|www\.xbox\.com|news\.xbox\.com)\//;
const BUILDER_HOSTS = /^https:\/\/(www\.squarespace\.com|support\.squarespace\.com|www\.wix\.com)\//;
const COFFEE_HOSTS = /^https:\/\/(www\.breville\.com|about\.starbucks\.com|athome\.starbucks\.com)\//;

const ARC_PAGES: Array<{ slug: string; published: string; related: string[]; facts: string[] }> = [
  {
    slug: "brave-vs-arc",
    published: "2026-05-07T15:28:35.471Z",
    related: ["arc-vs-dia", "brave-vs-chrome", "arc-vs-firefox"],
    facts: ["Leo", "Shields", "Linux"],
  },
  {
    slug: "arc-vs-firefox",
    published: "2026-06-23T04:04:20.029Z",
    related: ["arc-vs-dia", "chrome-vs-firefox", "brave-vs-arc"],
    facts: ["Mozilla", "fingerprint", "Zen"],
  },
  {
    slug: "arc-vs-vivaldi",
    published: "2026-06-24T05:42:06.137Z",
    related: ["arc-vs-dia", "brave-vs-arc", "arc-vs-firefox"],
    facts: ["Workspaces", "tab stacks", "August 2025"],
  },
  {
    slug: "arc-vs-google-chrome",
    published: "2026-11-14T23:00:24.435Z",
    related: ["arc-vs-dia", "brave-vs-chrome", "chrome-vs-firefox"],
    facts: ["Show Tabs Vertically", "split view", "Gemini"],
  },
  {
    slug: "arc-vs-dia",
    published: UPDATED,
    related: ["arc-vs-vivaldi", "arc-vs-google-chrome", "brave-vs-arc"],
    facts: ["Autopilot", "Splits", "Dia for Work"],
  },
];

describe("Daily build (Dec 27 2026)", () => {
  it.each(ARC_PAGES)("$slug says Arc has shut down and recommends something that works", ({ slug, published, related, facts }) => {
    const page = expectRoo224Page(slug, {
      category: "software",
      // The browser facts on four of the five pages were read again on December 31.
      updatedAt: slug === "arc-vs-dia" ? UPDATED : "2026-12-31T00:00:00Z",
      related,
      sourceHosts: BROWSER_HOSTS,
      facts: ["December 22, 2026", "30 days", ...facts],
    });
    expect(page.metadata.publishedAt).toBe(published);
    // The shutdown comes first, in the answer people see at the top.
    expect(page.shortAnswer).toContain("shut Arc down");
    const arc = page.entities.find((e) => e.slug === "arc")!;
    expect(arc.bestFor).toMatch(/no longer runs/);
    // Arc can't win a row or score above zero.
    expect(arc.pros).toEqual([]);
    const rivalSide = page.entities[0].slug === "arc" ? "b" : "a";
    for (const d of page.keyDifferences) expect(d.winner, d.label).toBe(rivalSide);
    const text = readerText(page);
    // Errors the old database pages carried.
    for (const stale of ["macOS only", "Mac-only", "Native Leo", "invite-only", "Invite-only", "Freemium", "$15/month", "zero data collection", "market share", "ChatGPT integration"]) {
      expect(text).not.toContain(stale);
    }
    expect(THIN_COMPARE_NOINDEX_SLUGS.has(slug)).toBe(false);
  });

  it("refreshes PS Plus vs Game Pass with current prices and keeps its publish date", () => {
    const page = expectRoo224Page("playstation-plus-vs-xbox-game-pass", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["steam-vs-xbox-game-pass", "playstation-plus-vs-steam", "ps5-vs-xbox-series-x"],
      sourceHosts: GAMING_HOSTS,
      facts: ["$22.99", "$14.99", "$9.99", "$13.99", "$10.99", "$16.99", "$19.99", "$79.99", "$134.99", "$159.99", "April 21, 2026", "Call of Duty"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-31T22:55:52.902Z");
    const text = readerText(page);
    for (const stale of ["$359.88", "$119.88", "$179.99", "900+", "700+"]) expect(text).not.toContain(stale);
  });

  it("rebuilds Squarespace vs Wix with one price per plan and unhides it", () => {
    const page = expectRoo224Page("squarespace-vs-wix", {
      category: "software",
      updatedAt: "2026-12-31T00:00:00Z",
      related: ["hostinger-vs-squarespace", "hostinger-vs-wix", "wordpress-vs-wix"],
      sourceHosts: BUILDER_HOSTS,
      facts: ["$17", "$19", "$29", "$99", "$159", "2.9% + $0.30", "2%", "7%", "500 MB"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-29T10:36:19.701Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("squarespace-vs-wix")).toBe(false);
    const text = readerText(page);
    for (const stale of ["$14/month", "$16/month", "Personal plan", "900+", "100+ "]) expect(text).not.toContain(stale);
  });

  it("rebuilds Flat White vs Latte from Breville and Starbucks and unhides it", () => {
    const page = expectRoo224Page("flat-white-vs-latte", {
      category: "food_and_drink",
      updatedAt: UPDATED,
      related: ["dunkin-vs-starbucks", "dutch-bros-vs-starbucks", "mcdonalds-vs-starbucks"],
      sourceHosts: COFFEE_HOSTS,
      facts: ["5 to 6 oz", "1.5 oz", "ristretto", "whole milk", "New Zealand"],
    });
    expect(page.metadata.publishedAt).toBe("2026-08-30T13:53:26.426Z");
    expect(THIN_COMPARE_NOINDEX_SLUGS.has("flat-white-vs-latte")).toBe(false);
  });

  it("rewrites the Arc profile and its alternatives, and drops Arc from Brave's list", () => {
    const arc = ENTITY_CONTENT.arc;
    expect(arc.description).toContain("December 22, 2026");
    expect(arc.alternatives?.[0]?.slug).toBe("dia");
    expect(JSON.stringify(arc)).not.toMatch(/will continue to receive security updates|no paid tier/);
    expect(ENTITY_CONTENT.brave.alternatives?.map((a) => a.slug)).not.toContain("arc");
    expect(ENTITY_CONTENT.brave.description).not.toContain("Arc");
  });

  it("publishes the Arc alternatives guide with FAQs and links to every Arc page", () => {
    expect(findRepoBlogArticle(ARC_ALTERNATIVES_ARTICLE.slug)).toBeTruthy();
    expect(ARC_ALTERNATIVES_ARTICLE.slug).not.toMatch(/20\d\d/);
    expect(ARC_ALTERNATIVES_FAQS.length).toBeGreaterThanOrEqual(4);
    for (const slug of ARC_PAGES.map((p) => p.slug)) {
      expect(ARC_ALTERNATIVES_ARTICLE.content).toContain(`/compare/${slug}`);
      expect(getEditorialComparison(slug)).toBeTruthy();
    }
    expect(ARC_ALTERNATIVES_ARTICLE.content).not.toMatch(/according to|the page|this page/i);
  });

  it("adds a web browsers hub and subcategory, and puts the rebuilt pages on their hubs", () => {
    const hub = HUB_CONFIG["web-browsers"];
    expect(hub.categoryAnchor).toBe("software/web-browsers");
    for (const p of ARC_PAGES) expect(hub.comparisonSlugs).toContain(p.slug);
    expect(HUB_CONFIG["website-builders"].comparisonSlugs).toContain("squarespace-vs-wix");
    expect(HUB_CONFIG["game-consoles"].comparisonSlugs).toContain("playstation-plus-vs-xbox-game-pass");
    const browsers = SOFTWARE_SUBCATEGORIES.find((s) => s.slug === "web-browsers")!;
    const cards = ARC_PAGES.map((p) => ({ slug: p.slug, title: getEditorialComparison(p.slug)!.title }));
    expect(comparisonsForSubcategory(cards, browsers)).toHaveLength(ARC_PAGES.length);
    // "arc" alone would catch Elasticsearch, Marcus and Barcelona.
    expect(browsers.keywords).not.toContain("arc");
  });

  it("gives each browser and coffee a picture, and never looks up Dia by name", () => {
    for (const slug of ["arc", "brave", "chrome", "firefox", "vivaldi", "flat-white", "latte"]) {
      expect(getEntityPicture(slug), slug).toMatch(/^https:\/\/(thumb|upload)\.wikimedia\.org\//);
    }
    expect(getSharedNamePicture("Dia")).toBeNull();
    expect(getSharedNamePicture("Vivaldi")).toMatch(/Vivaldi_web_browser_logo/);
  });
});
