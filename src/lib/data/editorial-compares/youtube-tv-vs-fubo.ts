import { buildEditorialComparison, textAttr } from "./helpers";
import { P, SRC } from "./streaming-shared";
import type { EditorialComparison } from "./types";

/**
 * YouTube TV vs Fubo, new page, 28 December 2026 (daily build, trend log Dec 28 pick 1).
 * Why now: YouTube TV's $89.99 price reaches existing members on bills from January 6, 2027.
 * Demand: "youtube tv vs fubo" about 1,600 US searches a month, KD 19 (Semrush, Dec 25 2026).
 * Sources:
 * - support.google.com/youtubetv/answer/9285852 (read Dec 28): $89.99 and its dates.
 * - tv.youtube.com/learn/explore-plans: channel list (TNT, TBS, CNN, NBA TV, AMC, NFL Network in;
 *   regional sports networks, A&E, HISTORY and Lifetime not listed).
 * - tv.youtube.com/welcome: unlimited DVR kept 9 months, 6 accounts, 3 streams.
 * - fubo.tv/welcome/plans (copy of Dec 27): Core $88.99 (204 channels, $63.99 first month),
 *   Ultra $98.99 (266, 4K, $68.99 first month), Latino $19.99 (62, 2 screens); ABC, CBS, FOX, NBC,
 *   local NBA, NHL and MLB games, ESPN Unlimited; up to 10 screens; recordings expire after 9 months.
 * - fubo.tv/welcome/channels: regional sports fee $12.99 to $16.99 a month where it applies;
 *   TNT, TBS and CNN not named in any plan.
 * - support.fubo.tv plan list (updated June 26, 2026): Core and Ultra in select markets, Pro and
 *   Elite elsewhere; unlimited DVR.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-28T00:00:00Z";

const YT = "youtube-tv";
const FUBO = "fubo";

const SHORT_ANSWER =
  `Pick Fubo if you want your local NBA, NHL or MLB team: its ${P.fuboCore} Core plan carries regional sports networks, though a regional sports fee of $12.99 to $16.99 a month can apply. Pick YouTube TV at ${P.youtubeTv} if you watch TNT, TBS or CNN, which Fubo doesn't list, and want no extra fee. U.S. prices as of December 2026.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The main plans are $1 apart: Fubo Core ${P.fuboCore}, YouTube TV ${P.youtubeTv}.
- Where Fubo's regional sports fee applies, Core costs $101.98 to $105.98 a month.
- Fubo includes local NBA, NHL and MLB games in the areas it covers. YouTube TV's national lineup has no regional sports networks.
- YouTube TV has TNT, TBS, CNN and NBA TV. Fubo's plans don't list TNT, TBS or CNN.
- Existing YouTube TV members pay ${P.youtubeTv} on bills from January 6, 2027; it was $82.99.

## What each one costs

| | YouTube TV | Fubo |
| --- | --- | --- |
| Main plan | ${P.youtubeTv}, 100+ channels | Core ${P.fuboCore}, 204 channels |
| Bigger plan | None | Ultra ${P.fuboUltra}, 266 channels, 4K |
| Regional sports fee | None | $12.99 to $16.99 where it applies |
| Offer for new customers | $74.99 for 4 months, ends February 28, 2027 | $63.99 for the first month on Core |
| Spanish-language plan | None | Latino ${P.fuboLatino}, 62 channels |

*Table: U.S. monthly prices before tax, December 2026. In some areas Fubo calls its plans Pro and Elite instead of Core and Ultra.*

Over a year at full price, YouTube TV is $1,079.88 and Fubo Core is $1,067.88, or up to $1,271.76 with the highest regional sports fee.

## Already on YouTube TV? What changes in January

Your bill goes up by $7 a month if it's dated January 6, 2027 or later. If you're on a discount, you keep it until it ends.

Moving to Fubo saves $1 a month only if no regional sports fee applies where you live. It's worth switching for the games, not the price: if you follow a local team on its regional sports network, Fubo is far more likely to carry it.

## Channels and sports

Both carry local ABC, CBS, FOX and NBC in most areas, and both include ESPN Unlimited. The differences:

- **Local NBA, NHL and MLB games:** Fubo, through regional sports networks. YouTube TV's national list has none, so enter your ZIP code to see if your team's channel is there.
- **TNT and TBS:** YouTube TV only.
- **CNN:** YouTube TV only.
- **NBA TV, AMC and NFL Network:** in YouTube TV's main plan. Check Fubo's channel finder for your ZIP code.

Local channels depend on your ZIP code at both, so enter it on each site before you pay.

## Recording and screens

| | YouTube TV | Fubo |
| --- | --- | --- |
| Cloud DVR | Unlimited | Unlimited |
| Recordings kept | 9 months | 9 months |
| Screens at once | 3 | Up to 10 |
| 4K | Paid add-on | Included on Ultra |

*Table: features of each main plan, December 2026.*

## Who should pick which

- **Pick Fubo if** you follow a local NBA, NHL or MLB team, or your household watches on more than three screens.
- **Pick YouTube TV if** you watch TNT, TBS or CNN, or want a fixed price with no regional fee.
- **Pick Fubo Latino if** you mainly want Spanish-language channels: ${P.fuboLatino} a month.

See also [YouTube TV vs DIRECTV](/compare/youtube-tv-vs-directv), [YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live) and [what the YouTube TV price increase means for you](/blog/youtube-tv-price-increase).`;

const BUILT = buildEditorialComparison({
  slug: "youtube-tv-vs-fubo",
  title: "YouTube TV vs Fubo",
  shortAnswer: SHORT_ANSWER,
  verdict:
    `Fubo is the better pick for local team sports: its ${P.fuboCore} Core plan carries regional sports networks, at up to $105.98 a month once its regional sports fee is added. YouTube TV is the better pick for TNT, TBS and CNN at a fixed ${P.youtubeTv}, with no regional fee.\n\nU.S. prices as of December 2026.`,
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: YT,
      slug: YT,
      name: "YouTube TV",
      shortDesc: `Google's live TV service: 100+ channels, unlimited DVR and three streams, ${P.youtubeTv} a month.`,
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "TNT, TBS, CNN and NBA TV included",
        "No regional sports fee",
        "Unlimited DVR, kept 9 months",
      ],
      cons: [
        "Up $7 a month for existing members from January 6, 2027",
        "No regional sports networks in its national lineup",
        "Three screens at once",
      ],
      bestFor: "National sports and news at a fixed price",
    },
    {
      id: FUBO,
      slug: FUBO,
      name: "Fubo",
      shortDesc: `Sports-first live TV service: 204 channels on Core for ${P.fuboCore} a month, with local NBA, NHL and MLB games.`,
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Regional sports networks for local NBA, NHL and MLB games",
        "Up to 10 screens at once",
        "4K included on Ultra",
      ],
      cons: [
        "Regional sports fee of $12.99 to $16.99 where it applies",
        "No TNT, TBS or CNN listed",
        "Plan names and channels vary by area",
      ],
      bestFor: "Fans of a local NBA, NHL or MLB team",
    },
  ],
  keyDifferences: [
    { label: "Monthly price", entityAValue: P.youtubeTv, entityBValue: `${P.fuboCore}, plus up to $16.99 regional fee`, winner: "tie" },
    { label: "Local NBA, NHL and MLB games", entityAValue: "None in national lineup", entityBValue: "Regional sports networks", winner: "b" },
    { label: "TNT, TBS and CNN", entityAValue: "Included", entityBValue: "Not listed", winner: "a" },
    { label: "Screens at once", entityAValue: "3", entityBValue: "Up to 10", winner: "b" },
    { label: "Extra fees", entityAValue: "None", entityBValue: "Regional sports fee in some areas", winner: "a" },
  ],
  attributes: [
    textAttr("price", "Main plan", "Price", YT, FUBO, `${P.youtubeTv} a month`, `${P.fuboCore} a month, Core`),
    textAttr("fee", "Regional sports fee", "Price", YT, FUBO, "None", "$12.99 to $16.99 where it applies"),
    textAttr("offer", "New customer offer", "Price", YT, FUBO, "$74.99 for 4 months, ends February 28, 2027", "$63.99 for the first month"),
    textAttr("channels", "Live channels", "Channels", YT, FUBO, "100+", "204 on Core, 266 on Ultra"),
    textAttr("rsn", "Regional sports networks", "Channels", YT, FUBO, "None in national lineup", "Included where available"),
    textAttr("turner", "TNT, TBS and CNN", "Channels", YT, FUBO, "Included", "Not listed"),
    textAttr("espn", "ESPN", "Channels", YT, FUBO, "ESPN Unlimited", "ESPN Unlimited"),
    textAttr("dvr", "Cloud DVR", "Features", YT, FUBO, "Unlimited, kept 9 months", "Unlimited, kept 9 months"),
    textAttr("screens", "Screens at once", "Features", YT, FUBO, "3", "Up to 10"),
    textAttr("4k", "4K", "Features", YT, FUBO, "Paid add-on", "Included on Ultra"),
  ],
  faqs: [
    {
      question: "Is Fubo cheaper than YouTube TV?",
      answer:
        `By $1 before fees: Fubo Core is ${P.fuboCore} a month and YouTube TV is ${P.youtubeTv}. Where Fubo's regional sports fee applies, Core costs $101.98 to $105.98, so YouTube TV is cheaper there.`,
    },
    {
      question: "Does Fubo have TNT, TBS and CNN?",
      answer:
        "Fubo's plans don't list TNT, TBS or CNN. YouTube TV's main plan includes all three. Check Fubo's channel finder for your ZIP code before you switch.",
    },
    {
      question: "Which is better for local sports?",
      answer:
        "Fubo. Its plans include local NBA, NHL and MLB games through regional sports networks, where they're available. YouTube TV's national channel list has no regional sports networks.",
    },
    {
      question: "What is Fubo's regional sports fee?",
      answer:
        "An extra charge of $12.99 to $16.99 a month in areas where Fubo carries a regional sports network. The amount depends on your region.",
    },
    {
      question: "When does YouTube TV go up to $89.99?",
      answer:
        "For new members it went up on December 3, 2026. Existing members pay $89.99 on bills dated January 6, 2027 or later, up from $82.99.",
    },
    {
      question: "How many screens do Fubo and YouTube TV allow?",
      answer:
        "Fubo allows up to 10 screens at once on Core and Ultra, and 2 on Latino. YouTube TV allows 3 at once across six accounts.",
    },
  ],
  relatedComparisons: [
    { slug: "youtube-tv-vs-directv", title: "YouTube TV vs DIRECTV", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
    { slug: "hulu-vs-peacock", title: "Hulu vs Peacock", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: `Fubo for local NBA, NHL and MLB games; YouTube TV for TNT, TBS and CNN at a fixed ${P.youtubeTv}.`,
    keyFact: `YouTube TV: ${P.youtubeTv} a month, 3 screens. Fubo Core: ${P.fuboCore} plus up to $16.99 regional fee, up to 10 screens.`,
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 32,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-28",
    sources: [SRC.youtubePrice, SRC.youtubePlans, SRC.youtubeWelcome, SRC.fuboPlans, SRC.fuboChannels, SRC.fuboPlanList].map(
      ({ name, url }) => ({ name, url }),
    ),
  },
  resources: [SRC.youtubePrice, SRC.youtubePlans, SRC.youtubeWelcome, SRC.fuboPlans, SRC.fuboChannels, SRC.fuboPlanList].map(
    ({ name, url, description }) => ({ type: "external" as const, label: name, url, description }),
  ),
  metaTitle: "YouTube TV vs Fubo: Price, Sports & Channels",
});

BUILT.metadata.metaDescription =
  `YouTube TV is ${P.youtubeTv} a month and Fubo Core is ${P.fuboCore} plus a regional sports fee in some areas. Compare local sports, TNT and CNN, screens and DVR.`;

export const YOUTUBE_TV_VS_FUBO: EditorialComparison = BUILT;
