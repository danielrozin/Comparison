import { describe, expect, it } from "vitest";
import { expectRoo224Page, readerText } from "./roo224-page-checks";
import { P, SRC } from "../streaming-shared";
import { findRepoBlogOverride } from "@/lib/data/nba-season-preview-blog";
import { DISNEY_PLUS_VS_PEACOCK_BLOG_SLUG } from "@/lib/data/disney-plus-vs-peacock-blog";
import { ENTITY_CONTENT } from "@/lib/data/entity-content";
import { getFactCheck } from "@/lib/data/fact-check-log";

/** Nine live streaming comparisons that still had old prices, refreshed 26 December 2026. */
const UPDATED = "2026-12-26T00:00:00Z";
const ORIGINS = Array.from(new Set(Object.values(SRC).map((s) => new URL(s.url).origin)));
const HOSTS = new RegExp("^(" + ORIGINS.join("|") + ")/");
const NETFLIX_YOUTUBE = "entertainment-style-netflix-shines-with-a-wide-variety-vs-youtube-tv-comparison-2026";

/** Current list prices that aren't in P: yearly plans, bundles, add-ons and offers. */
const OTHER_PRICES = [
  "$109.99", "$129.99", "$184.99", "$199.99", "$214.99", "$124.99", "$89.99", "$139.99", "$139", "$45.99",
  "$35.99", "$7.99", "$21.95", "$54.99", "$64.99", "$74.99",
];

const num = (price: string) => Number(price.slice(1));
const usd = (value: number) => "$" + value.toFixed(2);
const sum = (...prices: string[]) => usd(prices.reduce((total, p) => total + num(p), 0));
const less = (a: string, b: string) => usd(num(a) - num(b));
const short = (price: string) => price.replace(/\.00$/, "");

/** Every dollar figure on a page is a current price, or a sum listed for that page. */
function expectOnlyKnownPrices(text: string, extra: string[]) {
  const known = new Set<string>([...Object.values(P), ...OTHER_PRICES, ...extra.map(short)]);
  const found = Array.from(new Set(text.match(/\$\d+(?:\.\d{2})?/g) ?? []));
  expect(found.filter((price) => !known.has(price))).toEqual([]);
  for (const price of extra) expect(text).toContain(short(price));
}

const PAGES: { slug: string; names: string[]; publishedAt: string; related: string[]; facts: string[]; sums: string[] }[] = [
  {
    slug: "amazon-vs-hulu",
    names: ["Amazon Prime Video", "Hulu"],
    publishedAt: "2026-10-17T07:12:04.016Z",
    related: ["disney-plus-vs-hulu", "hulu-vs-peacock", "hbo-max-vs-hulu"],
    facts: [P.prime, P.primeUltra, P.huluAds, P.huluPremium, P.duoAds, P.huluLive, "50 cents"],
    sums: [sum(P.prime, P.primeUltra), less(P.prime, P.huluAds), usd(139 / 12)],
  },
  {
    slug: "hulu-vs-paramount-plus",
    names: ["Hulu", "Paramount+"],
    publishedAt: "2026-12-08T08:16:11.908Z",
    related: ["paramount-vs-peacock", "hulu-vs-peacock", "disney-plus-vs-paramount-plus"],
    facts: [P.paramountEssential, P.paramountPremium, P.huluAds, P.huluPremium],
    sums: [sum(P.huluAds, P.paramountEssential), less(P.huluAds, P.paramountEssential), less(P.huluPremium, P.paramountPremium)],
  },
  {
    slug: "disney-plus-vs-peacock",
    names: ["Disney+", "Peacock"],
    publishedAt: "2026-07-19T14:42:17.053Z",
    related: ["disney-plus-vs-hulu", "hulu-vs-peacock", "disney-vs-netflix", "paramount-vs-peacock"],
    facts: [P.disneyAds, P.disneyPremium, P.peacockSelect, P.peacockPremium, P.peacockPlus, "February 14, 2027"],
    sums: [sum(P.disneyAds, P.peacockPremium)],
  },
  {
    slug: "hbo-max-vs-peacock",
    names: ["HBO Max", "Peacock"],
    publishedAt: "2026-12-08T20:16:11.759Z",
    related: ["hbo-max-vs-netflix", "hulu-vs-peacock", "hbo-max-vs-hulu", "paramount-vs-peacock"],
    facts: [P.hboAds, P.hboStandard, P.hboPremium, P.peacockPremium, P.peacockPlus],
    sums: [sum(P.hboAds, P.peacockPremium), less(P.peacockPremium, P.hboAds), less(P.hboStandard, P.peacockPremium)],
  },
  {
    slug: "hbo-max-vs-netflix",
    names: ["HBO Max", "Netflix"],
    publishedAt: "2026-03-31T22:51:14.131Z",
    related: ["disney-vs-netflix", "disney-vs-hbo-max", "hbo-max-vs-hulu", "hbo-max-vs-peacock"],
    facts: [P.hboAds, P.hboStandard, P.hboPremium, P.netflixAds, P.netflixStandard, P.netflixPremium, "July 2025"],
    sums: [
      sum(P.hboAds, P.netflixAds),
      sum(P.disneyAds, P.huluAds, P.hboAds),
      less(P.hboAds, P.netflixAds),
      less(P.netflixStandard, P.hboStandard),
      less(P.netflixPremium, P.hboPremium),
    ],
  },
  {
    slug: "netflix-vs-apple-tv-plus",
    names: ["Netflix", "Apple TV"],
    publishedAt: "2026-12-25T00:16:41.162Z",
    related: ["apple-tv-plus-vs-disney-plus", "disney-vs-netflix", "hbo-max-vs-netflix", "netflix-vs-youtube-premium"],
    facts: [P.netflixAds, P.netflixStandard, P.netflixPremium, P.appleTv, P.appleTvPeacock, "formerly Apple TV+"],
    // $12.99 is Apple's price before August 2026, given as such.
    sums: [sum(P.netflixAds, P.appleTv), less(P.appleTv, P.netflixAds), less(P.netflixStandard, P.appleTv), "$12.99"],
  },
  {
    slug: NETFLIX_YOUTUBE,
    names: ["Netflix", "YouTube TV"],
    publishedAt: "2026-03-27T06:29:11.319Z",
    related: ["youtube-tv-vs-hulu-live", "netflix-vs-youtube-premium", "hbo-max-vs-netflix", "disney-vs-netflix"],
    facts: [P.netflixAds, P.netflixStandard, P.netflixPremium, P.youtubeTv, "January 6, 2027"],
    // $82.99 is YouTube TV's price before December 3, 2026, given as such.
    sums: [sum(P.netflixAds, P.youtubeTv), sum(P.youtubeTv, "$9.99"), "$82.99"],
  },
  {
    slug: "disney-vs-hbo-max",
    names: ["Disney+", "HBO Max"],
    publishedAt: "2026-04-25T10:26:38.965Z",
    related: ["hbo-max-vs-netflix", "disney-vs-netflix", "disney-plus-vs-hulu", "hbo-max-vs-hulu"],
    facts: [P.disneyAds, P.disneyPremium, P.hboAds, P.hboStandard, P.hboPremium, P.trioHboAds, P.trioHboNoAds],
    sums: [
      sum(P.disneyAds, P.huluAds, P.hboAds),
      sum(P.disneyPremium, P.hboStandard),
      less(P.disneyAds, P.hboAds),
      less(P.disneyPremium, P.hboStandard),
      less(sum(P.disneyAds, P.hboAds), P.trioHboAds),
      less(sum(P.disneyPremium, P.hboStandard), P.trioHboNoAds),
      less(P.trioHboAds, P.disneyAds),
    ],
  },
  {
    slug: "netflix-vs-peacock-comparison-2026",
    names: ["Netflix", "Peacock"],
    publishedAt: "2026-03-23T06:43:31.560Z",
    related: ["hulu-vs-peacock", "hbo-max-vs-netflix", "disney-vs-netflix", "paramount-vs-peacock"],
    facts: [P.netflixAds, P.netflixStandard, P.netflixPremium, P.peacockSelect, P.peacockPremium, P.peacockPlus],
    sums: [sum(P.netflixAds, P.peacockPremium), less(P.peacockPremium, P.netflixAds)],
  },
];

describe("streaming price refresh, round two (Dec 26 2026)", () => {
  for (const { slug, names, publishedAt, related, facts, sums } of PAGES) {
    it(`${names.join(" vs ")} has only current prices`, () => {
      const page = expectRoo224Page(slug, { category: "entertainment", updatedAt: UPDATED, related, sourceHosts: HOSTS, facts });
      expect(page.metadata.publishedAt).toBe(publishedAt);
      expect(page.entities.map((e) => e.name)).toEqual(names);
      expect(page.keyDifferences.every((d) => d.winner === "tie")).toBe(true);
      expectOnlyKnownPrices(readerText(page), sums);
    });
  }

  it("the Disney+ vs Peacock post keeps its URL and first date, with current prices", () => {
    const post = findRepoBlogOverride(DISNEY_PLUS_VS_PEACOCK_BLOG_SLUG)!;
    expect(post.publishedAt).toBe("2026-07-19T14:38:16.286Z");
    expect(post.updatedAt).toBe(UPDATED);
    const text = [post.title, post.excerpt, post.metaDescription, post.content].join("\n");
    const year = (price: string) => usd(num(price) * 12);
    expect((num(sum(P.disneyAds, P.peacockPremium)) * 12).toFixed(0)).toBe("306");
    expectOnlyKnownPrices(text, [
      sum(P.disneyAds, P.peacockPremium),
      "$306",
      year(P.peacockPremium),
      less(year(P.disneyPremium), "$214.99"),
      usd(num(P.peacockPremium) * 6),
    ]);
    expect(post.metaDescription!.length).toBeLessThanOrEqual(160);
    expect(post.excerpt.length).toBeLessThanOrEqual(160);
  });

  it("service profiles carry the same prices and no closed plans", () => {
    const text = ["netflix", "disney-plus", "hbo-max", "apple-tv-plus", "peacock", "hulu", "paramount-plus"]
      .map((slug) => JSON.stringify(ENTITY_CONTENT[slug]))
      .join("\n");
    expect(text).not.toMatch(/free tier available|Peacock Free|ESPN\+/);
    // Content spending and Disney's Hulu buyout are in billions; the rest are prices.
    const prices = text.replace(/\$\d+(\.\d+)?\+?( ?B|\+? billion)/g, "");
    expectOnlyKnownPrices(prices, [P.disneyAds, P.hboAds, "$32.99"]);
  });

  it("the two pages with older corrections stay in the corrections log with the new sources", () => {
    const known: string[] = Object.values(SRC).map((s) => s.url);
    for (const slug of ["disney-vs-hbo-max", "netflix-vs-peacock-comparison-2026"]) {
      const entry = getFactCheck("compare", slug)!;
      expect(entry.checkedOn).toBe("2026-12-26");
      for (const source of entry.sources) expect(known).toContain(source.url);
    }
  });
});
