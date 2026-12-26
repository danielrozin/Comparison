import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { HULU_LIVE_SPORTS_BLOG_SLUG } from "@/lib/data/hulu-live-sports-blog";

/** Three live pages that still had old streaming prices, refreshed 26 December 2026. */
const UPDATED = "2026-12-26T00:00:00Z";

/** Prices the old rows printed; none is a current US price. */
const OLD_PRICES =
  /\$4\.99|\$5\.99|\$7\.99(?! or \$10\.99)|\$9\.99\/|\$11\.99\/|\$13\.99|\$14\.99|\$16\.99|\$17\.99(?! with Apple TV)|\$72\.99|\$82\.99|\$88\.99/;

describe("streaming price refresh (Dec 26 2026)", () => {
  it("Disney+ vs Hulu", () => {
    const page = expectRoo224Page("disney-plus-vs-hulu", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["hulu-vs-peacock", "youtube-tv-vs-hulu-live", "apple-tv-plus-vs-disney-plus", "hbo-max-vs-hulu"],
      sourceHosts: /^https:\/\/(help\.hulu\.com|www\.hulu\.com|help\.disneyplus\.com|www\.disneyplus\.com)\//,
      facts: ["$12.49", "$12.99", "$21.49", "$21.99", "$124.99", "$214.99", "not shutting down"],
    });
    expect(page.metadata.publishedAt).toBe("2026-03-27T15:07:25.837Z");
    const text = readerText(page);
    expect(text.match(OLD_PRICES)?.[0] ?? null).toBeNull();
    // The sums the page states.
    expect((12.49 * 2).toFixed(2)).toBe("24.98");
    expect((21.49 * 2).toFixed(2)).toBe("42.98");
    expect((24.98 - 12.99).toFixed(2)).toBe("11.99");
    expect((42.98 - 21.99).toFixed(2)).toBe("20.99");
    expect((124.99 / 12).toFixed(2)).toBe("10.42");
    for (const sum of ["$24.98", "$42.98", "$11.99", "$20.99", "$10.42"]) expect(text).toContain(sum);
  });

  it("Peacock vs Hulu", () => {
    const page = expectRoo224Page("hulu-vs-peacock", {
      category: "entertainment",
      updatedAt: UPDATED,
      related: ["disney-plus-vs-hulu", "youtube-tv-vs-hulu-live", "hbo-max-vs-hulu"],
      sourceHosts:
        /^https:\/\/(www\.peacocktv\.com|www\.nbcuniversal\.com|help\.hulu\.com|www\.hulu\.com|www\.foxflash\.com)\//,
      facts: ["$8.99", "$12.99", "$19.99", "$12.49", "$21.49", "$99.99", "January 2, 2027"],
    });
    expect(page.metadata.publishedAt).toBe("2026-04-25T10:28:36.767Z");
    expect(page.entities.map((e) => e.name)).toEqual(["Peacock", "Hulu"]);
    const text = readerText(page);
    expect(text.match(OLD_PRICES)?.[0] ?? null).toBeNull();
    expect((12.99 + 12.49).toFixed(2)).toBe("25.48");
    expect(text).toContain("$25.48");
  });

  it("the Hulu live sports post keeps its URL and first date, with current prices", () => {
    const post = findRepoBlogOverride(HULU_LIVE_SPORTS_BLOG_SLUG)!;
    expect(post.publishedAt).toBe("2026-07-09T22:41:44.566Z");
    expect(post.updatedAt).toBe(UPDATED);
    const text = `${post.title}\n${post.excerpt}\n${post.metaDescription}\n${post.content}`;
    for (const fact of ["$99.99", "$109.99", "$35.99", "$21.99", "$89.99", "February 14, 2027"]) {
      expect(text).toContain(fact);
    }
    expect(text.match(OLD_PRICES)?.[0] ?? null).toBeNull();
    expect(post.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(post.excerpt.length).toBeLessThanOrEqual(160);
  });
});
