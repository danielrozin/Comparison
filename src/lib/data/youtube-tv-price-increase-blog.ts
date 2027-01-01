/**
 * YouTube TV price increase: what changes on January 6. New repo post, 28 December 2026
 * (daily build, trend log Dec 28 pick 1). Chosen because the date is fixed and near (existing
 * members' bills from January 6, 2027), YouTube states it in its own Help Center, and the post
 * links the two new live TV comparisons built the same day.
 *
 * Sources:
 * - support.google.com/youtubetv/answer/9285852 (read Dec 28): $89.99 main plan; from December 3,
 *   2026 for new members; existing members on bills from January 6, 2027; Verizon, Frontier and WOW!
 *   billing partners tell their own members; earlier price $82.99.
 * - tv.youtube.com/learn/explore-plans: genre plans Entertainment $54.99, News + Entertainment
 *   $62.99, Sports $64.99, Sports + News $71.99 (same as the September 2026 copy, so not raised).
 * - Rival prices from streaming-shared.ts: Hulu + Live TV $99.99; DIRECTV Entertainment $94.99 and
 *   Choice $99.99 plus fees; Fubo Core $88.99 plus a $12.99 to $16.99 regional sports fee where it
 *   applies (directv.com/tv-plans, fubo.tv/welcome/plans and /welcome/channels, read Dec 27-28).
 * Refreshed 1 January 2027: Sling added (sling.com/service and plan pages, read Jan 1): Orange and
 * Blue from $45.99, Orange & Blue from $60.99; the only rival that clearly costs less.
 * No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";
import { P, SRC } from "@/lib/data/editorial-compares/streaming-shared";

export const YOUTUBE_TV_PRICE_BLOG_SLUG = "youtube-tv-price-increase";

const PUBLISHED_AT = "2026-12-28T00:00:00Z";

export const YOUTUBE_TV_PRICE_FAQS = [
  {
    question: "When does the YouTube TV price increase start?",
    answer:
      `New members have paid ${P.youtubeTv} a month since December 3, 2026. Existing members pay it on bills dated January 6, 2027 or later.`,
  },
  {
    question: "How much is YouTube TV going up?",
    answer: `By $7 a month, from $82.99 to ${P.youtubeTv} for the main plan, before tax. That's $84 more over a year.`,
  },
  {
    question: "Did the YouTube TV genre plans go up too?",
    answer:
      "No. Entertainment is still $54.99, News + Entertainment $62.99, Sports $64.99 and Sports + News $71.99, all with local channels.",
  },
  {
    question: "I pay for YouTube TV through Verizon. When does my price change?",
    answer:
      "Members who pay through Verizon, Frontier or WOW! hear about the change and its date from that company, not from YouTube.",
  },
  {
    question: "What's the cheapest alternative to YouTube TV?",
    answer:
      `Sling. Orange & Blue starts at ${P.slingOrangeBlue} a month, $29 less, and Orange or Blue alone at ${P.slingOrange}, though Sling has fewer local channels and 50 hours of DVR unless you pay $5 more. YouTube TV's own Entertainment plan, at $54.99, keeps your local channels.`,
  },
];

const CONTENT = `**Updated January 1, 2027.** YouTube TV's main plan is now **${P.youtubeTv}** a month, up $7 from $82.99. If you're already a member, the new price starts with your first bill dated **January 6, 2027** or later. The smaller genre plans didn't go up, and they're the cheapest way to pay less.

## What changes and when

| | Date | Price |
| --- | --- | --- |
| New members | Since December 3, 2026 | ${P.youtubeTv} |
| Existing members | Bills dated January 6, 2027 or later | ${P.youtubeTv} |
| On a discount | When the discount ends | ${P.youtubeTv} |
| Billed by Verizon, Frontier or WOW! | Your provider tells you | Set by your provider |

*Table: YouTube TV main plan, U.S. monthly price before tax. Source: [YouTube TV Help](${SRC.youtubePrice.url}).*

Over a year that's $1,079.88, or $84 more than at $82.99.

## Pay less and stay on YouTube TV

If you mostly watch one kind of TV, a genre plan costs less than the main plan, and none of these went up in December:

| Plan | Price | Channels |
| --- | --- | --- |
| Entertainment | $54.99 | 50+ |
| News + Entertainment | $62.99 | 70+ |
| Sports | $64.99 | 30+ |
| Sports + News | $71.99 | 50+ |

*Table: YouTube TV genre plans, all with local channels, December 2026. Source: [YouTube TV plans](${SRC.youtubePlans.url}).*

The Sports plan saves $25 a month. It has 30+ channels instead of 100+, so look at its channel list on YouTube TV before you switch.

## Or switch: what the alternatives cost

| Service | Price | Why you'd pick it |
| --- | --- | --- |
| Fubo Core | ${P.fuboCore}, plus $12.99 to $16.99 regional sports fee in some areas | Local NBA, NHL and MLB games |
| DIRECTV Entertainment | ${P.directvEntertainment}, plus taxes and fees | Regional sports from Choice at ${P.directvChoice} |
| Hulu + Live TV | ${P.huluLive} | Disney+, Hulu and ESPN Select included |
| Sling Orange & Blue | From ${P.slingOrangeBlue} | $29 less; Orange alone from ${P.slingOrange} |

*Table: U.S. monthly prices, December 2026 and January 2027. Sources: [Fubo](${SRC.fuboPlans.url}), [DIRECTV](${SRC.directvPlans.url}), [Disney+](https://www.disneyplus.com/welcome/hulu-live-tv), [Sling](${SRC.slingService.url}).*

Only Sling clearly costs less. The others make sense for their channels, not the price:

- **[YouTube TV vs Fubo](/compare/youtube-tv-vs-fubo):** Fubo carries regional sports networks but doesn't list TNT, TBS or CNN.
- **[YouTube TV vs DIRECTV](/compare/youtube-tv-vs-directv):** DIRECTV needs its $99.99 Choice package for the NFL Network, which YouTube TV includes.
- **[YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live):** worth it if you'd pay for Disney+ and Hulu anyway.
- **[YouTube TV vs Sling](/compare/youtube-tv-vs-sling):** $348 a year less, but local channels only on Blue in select markets, and one screen on Orange.

## What to do before January 6

1. Look at what you watched last month. If it's mostly sports, or mostly entertainment, a genre plan saves $18 to $35 a month.
2. If you follow a local NBA, NHL or MLB team, enter your ZIP code on Fubo and DIRECTV to see whether they carry its channel.
3. If you're happy with the full plan, there's nothing to do: the new price starts on its own.

## Frequently asked questions

${YOUTUBE_TV_PRICE_FAQS.map((f) => `### ${f.question}\n\n${f.answer}`).join("\n\n")}`;

export const YOUTUBE_TV_PRICE_ARTICLE: BlogArticle = {
  id: "blog-youtube-tv-price-increase",
  slug: YOUTUBE_TV_PRICE_BLOG_SLUG,
  title: "YouTube TV Price Increase: What Changes on January 6, 2027",
  excerpt:
    `YouTube TV is now ${P.youtubeTv} a month, up $7, and existing members pay it from January 6, 2027. What it costs you, the cheaper plans and the alternatives.`,
  content: CONTENT,
  category: "entertainment",
  tags: ["YouTube TV", "live TV streaming", "price increase", "Fubo", "DIRECTV", "Hulu + Live TV", "Sling"],
  metaTitle: "YouTube TV Price Increase: What Changes January 6",
  metaDescription:
    `YouTube TV goes from $82.99 to ${P.youtubeTv} a month; existing members pay it from January 6, 2027. Cheaper genre plans and how Fubo, DIRECTV and Hulu compare.`,
  relatedComparisonSlugs: ["youtube-tv-vs-fubo", "youtube-tv-vs-directv", "youtube-tv-vs-hulu-live", "youtube-tv-vs-sling"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: "2027-01-01T00:00:00Z",
  viewCount: 0,
};
