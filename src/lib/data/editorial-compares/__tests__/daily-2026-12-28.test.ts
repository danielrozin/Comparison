import { afterEach, describe, expect, it, vi } from "vitest";
import { expectRoo224Page } from "./roo224-page-checks";
import { HUB_CONFIG } from "@/lib/data/hubs";
import { findRepoBlogArticle } from "@/lib/data/nba-season-preview-blog";
import { YOUTUBE_TV_PRICE_BLOG_SLUG } from "@/lib/data/youtube-tv-price-increase-blog";
import { getBlogSchemaExtras } from "@/lib/data/blog-schema-extras";
import { applyBlogFanout, blogExcerptFix } from "@/lib/data/blog-fanout-qa";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";
import { getEntityPicture } from "@/lib/data/entity-pictures";
import { relatedBlogTeaser } from "@/lib/services/internal-linking-engine";
import { COMPARE_CONTENT_OVERRIDES } from "@/lib/data/compare-content-overrides";
import { P } from "../streaming-shared";
import { getEditorialComparison } from "../index";

/** Daily build, 28 December 2026: YouTube TV's price rise, the PS6 page and Steam's game count. */
const UPDATED = "2026-12-28T00:00:00Z";
const LIVE_TV_HOSTS =
  /^https:\/\/(support\.google\.com|tv\.youtube\.com|www\.directv\.com|www\.fubo\.tv|support\.fubo\.tv)\//;
const CONSOLE_HOSTS =
  /^https:\/\/(www\.digitaltrends\.com|blog\.playstation\.com|news\.xbox\.com|www\.microsoft\.com)\//;
const STEAM_GOG = "steam-vs-gog-where-to-buy-pc-games-2026";

describe("Daily build (Dec 28 2026)", () => {
  it("YouTube TV vs DIRECTV, with DIRECTV's fees and the January 6 date", () => {
    const page = expectRoo224Page("youtube-tv-vs-directv", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["youtube-tv-vs-fubo", "youtube-tv-vs-hulu-live", "disney-plus-vs-hulu"],
      sourceHosts: LIVE_TV_HOSTS,
      facts: [P.youtubeTv, P.directvEntertainment, P.directvChoice, P.directvPremier, "$104.99", "$42.99", "$64.99", "January 6, 2027", "NFL Network", "taxes and fees"],
    });
    expect(page.metadata.publishedAt).toBe(UPDATED);
    const text = JSON.stringify(page);
    for (const sum of ["$1,079.88", "$1,139.88", "$1,199.88"]) expect(text).toContain(sum);
  });

  it("YouTube TV vs Fubo, with the regional sports fee in every price comparison", () => {
    const page = expectRoo224Page("youtube-tv-vs-fubo", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["youtube-tv-vs-directv", "youtube-tv-vs-hulu-live", "hulu-vs-peacock"],
      sourceHosts: LIVE_TV_HOSTS,
      facts: [P.youtubeTv, P.fuboCore, P.fuboUltra, P.fuboLatino, "$12.99 to $16.99", "$101.98", "$105.98", "January 6, 2027", "TNT"],
    });
    const text = JSON.stringify(page);
    // TNT stopped carrying NBA games after the 2024-25 season.
    expect(text).not.toMatch(/NBA (games|playoffs)[^.]{0,30}TNT|TNT[^.]{0,30}NBA (games|playoffs)/);
  });

  it("the new live TV sides use letter tiles, never an automatic picture", () => {
    for (const name of ["YouTube TV", "DIRECTV", "Fubo"]) expect(getSharedNamePicture(name)).toBeNull();
    for (const slug of ["youtube-tv", "directv", "fubo"]) expect(getEntityPicture(slug)).toBeNull();
  });

  it("PS6 vs Xbox Series X carries no PS6 figures and no scores, and keeps its publish date", () => {
    const page = expectRoo224Page("ps6-vs-xbox-series-x", {
      category: "gaming",
      updatedAt: UPDATED,
      related: ["ps5-vs-xbox-series-x", "ps5-pro-vs-xbox-series-x", "xbox-series-x-vs-xbox-series-s"],
      sourceHosts: CONSOLE_HOSTS,
      facts: ["$799.99", "$749.99", "$649.99", "$899.99", "12 teraflops", "Not announced", "Hiroki Totoki"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-27T15:01:53.185Z");
    for (const entity of page.entities) {
      expect(entity.pros).toEqual([]);
      expect(entity.cons).toEqual([]);
    }
    for (const d of page.keyDifferences) expect(d.winner).toBe("tie");
    const text = JSON.stringify(page);
    for (const guess of ["GDDR7", "Zen 5", "RDNA 4", "TFLOPs", "8K", "$499", "$599 ", "$19.99", "10GB", "2027-2028"]) {
      expect(text).not.toContain(guess);
    }
    expect(getSharedNamePicture("PlayStation 6 (PS6)")).toBeNull();
    // The stored row's corrections no longer apply: the page is written in the repo.
    expect(COMPARE_CONTENT_OVERRIDES["ps6-vs-xbox-series-x"]).toBeUndefined();
  });

  describe("shop buttons on the PS6 page", () => {
    afterEach(() => {
      vi.unstubAllEnvs();
      vi.resetModules();
    });

    it("gives the PS6 no shop link and keeps the Xbox Series X's", async () => {
      vi.stubEnv("NEXT_PUBLIC_AFFILIATE_ENABLED", "true");
      vi.resetModules();
      const affiliate = await import("@/lib/services/affiliate");
      const [ps6, xbox] = getEditorialComparison("ps6-vs-xbox-series-x")!.entities;
      expect(affiliate.isUnreleasedProduct(ps6)).toBe(true);
      expect(affiliate.isUnreleasedProduct({ name: "PS6", slug: "ps6" })).toBe(true);
      expect(affiliate.isUnreleasedProduct(xbox)).toBe(false);
      expect(affiliate.isUnreleasedProduct({ name: "PS5 Pro", slug: "ps5-pro" })).toBe(false);
      expect(affiliate.generateAffiliateLinks(ps6, "gaming")).toEqual([]);
      expect(affiliate.generateAffiliateLinks(xbox, "gaming").length).toBeGreaterThan(0);
      const [enrichedPs6] = await affiliate.enrichEntitiesWithAffiliateLinks([ps6], "gaming");
      expect(enrichedPs6.affiliateLinks).toEqual([]);
    });
  });

  it("adds the live TV pages and the post to the streaming hub", () => {
    const hub = HUB_CONFIG["streaming-services"];
    expect(hub.comparisonSlugs).toEqual(expect.arrayContaining(["youtube-tv-vs-directv", "youtube-tv-vs-fubo"]));
    const block = hub.lineupBlocks?.find((b) => b.id === "youtube-tv-price-2027");
    expect(block?.links.map((l) => l.slug)).toEqual(["youtube-tv-vs-directv", "youtube-tv-vs-fubo", "youtube-tv-vs-hulu-live", "youtube-tv-vs-sling"]);
    expect(block?.articles?.map((a) => a.href)).toContain(`/blog/${YOUTUBE_TV_PRICE_BLOG_SLUG}`);
  });

  it("publishes the YouTube TV price post linking all three comparisons", () => {
    const article = findRepoBlogArticle(YOUTUBE_TV_PRICE_BLOG_SLUG);
    expect(article).toBeTruthy();
    const a = article!;
    expect(a.slug).not.toMatch(/20\d\d/);
    expect(a.metaTitle.length).toBeLessThanOrEqual(60);
    expect(a.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(a.excerpt.length).toBeLessThanOrEqual(160);
    expect(a.publishedAt).toBe(UPDATED);
    for (const slug of a.relatedComparisonSlugs) expect(a.content).toContain(`/compare/${slug}`);
    for (const fact of [P.youtubeTv, "$82.99", "January 6, 2027", "December 3, 2026", "$54.99", P.fuboCore, P.directvEntertainment, P.huluLive]) {
      expect(a.content).toContain(fact);
    }
    expect(getBlogSchemaExtras(YOUTUBE_TV_PRICE_BLOG_SLUG)?.faqs?.length).toBe(5);
    for (const f of getBlogSchemaExtras(YOUTUBE_TV_PRICE_BLOG_SLUG)!.faqs!) expect(a.content).toContain(f.question);
  });

  it("corrects Steam's game count in the Steam vs GOG post and in its card", () => {
    const md = "Steam has the largest PC game library (50,000+ games).\n\n## Library\n\n| Total games | 50,000+ | 6,000+ |\n| New releases per year | 10,000+ | ~400 (curated) |\n";
    const out = applyBlogFanout(STEAM_GOG, md);
    expect(out).not.toMatch(/(^|[^1])50,000\+/);
    expect(out).toContain("(150,000+ games)");
    expect(out).toContain("| 150,000+ |");
    expect(out).toContain("| 21,000+ in 2025 (SteamDB) |");
    const excerpt = blogExcerptFix(STEAM_GOG)!;
    expect(excerpt).toContain("150,000+");
    expect(excerpt.length).toBeLessThanOrEqual(160);
    // The card on comparison pages (PlayStation Plus vs Steam) uses the corrected summary.
    const card = relatedBlogTeaser({ slug: STEAM_GOG, title: "Steam vs. GOG", excerpt: "Steam has the largest PC game library (50,000+ games)", category: "gaming" });
    expect(card.excerpt).toBe(excerpt);
    // Posts without a fix keep their stored summary.
    expect(relatedBlogTeaser({ slug: "no-such-post", title: "x", excerpt: "kept", category: null }).excerpt).toBe("kept");
  });
});
