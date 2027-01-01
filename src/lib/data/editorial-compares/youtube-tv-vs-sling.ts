import { buildEditorialComparison, textAttr } from "./helpers";
import { P, SRC } from "./streaming-shared";
import type { EditorialComparison } from "./types";

/**
 * YouTube TV vs Sling, new page, 1 January 2027 (daily build; Dec 25 trend list item 7).
 * Why now: existing YouTube TV members pay $89.99 on bills from January 6, 2027.
 * Demand: "youtube tv vs sling" about 1,900 US searches a month, KD 39 (Semrush, Dec 25 2026).
 * Sources, read 1 January 2027:
 * - support.google.com/youtubetv/answer/9285852: $89.99, new members from Dec 3, 2026,
 *   existing members from bills on or after Jan 6, 2027, was $82.99.
 * - tv.youtube.com/welcome and /learn/explore-plans: 100+ channels, unlimited DVR kept 9 months,
 *   3 streams, 6 accounts; $74.99 for 4 months to Feb 28, 2027; genre plans.
 * - sling.com/service: Select $19.99, Essentials $24.99, Essentials and Select from $34.99,
 *   Orange from $45.99, Blue from $45.99, Orange and Blue from $60.99; locals "in select markets".
 * - sling.com/plans/sling-orange: 30+ channels, ESPN, TNT, TBS, CNN; "Local channels are not
 *   included with Sling Orange"; one stream; 50 hours of DVR; unlimited $5 a month.
 * - sling.com/plans/sling-blue: 40+ channels, FOX News, USA, Bravo; FOX, ABC and NBC in select
 *   markets; 3 streams. ESPN not in the Blue list.
 * - sling.com/plans/sling-orange-and-blue: 50 channels, up to four streams split between the two.
 * Sling's pages name ABC, NBC and FOX for locals, never CBS: the page says so without guessing.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";

const YT = "youtube-tv";
const SLING = "sling-tv";

const SOURCES = [SRC.youtubePrice, SRC.youtubePlans, SRC.youtubeWelcome, SRC.slingService, SRC.slingOrange, SRC.slingBlue, SRC.slingOrangeBlue, SRC.slingDvr];

const SHORT_ANSWER =
  `Pick Sling to pay less: Orange & Blue starts at ${P.slingOrangeBlue} a month, $29 under YouTube TV, and Orange alone starts at ${P.slingOrange} with ESPN, TNT and CNN. Pick YouTube TV at ${P.youtubeTv} for local channels in most areas, unlimited DVR and three screens on one plan. Existing YouTube TV members pay ${P.youtubeTv} on bills from January 6, 2027.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Over a year at full price, YouTube TV costs $1,079.88 and Sling Orange & Blue $731.88.
- Sling Orange has ESPN but no local channels and one screen. Sling Blue has local FOX, ABC and NBC in select markets and three screens, but no ESPN.
- Sling's pages name ABC, NBC and FOX as local channels, not CBS.
- YouTube TV includes unlimited DVR. Sling includes 50 hours and charges $5 a month for unlimited.
- YouTube TV's bill for existing members goes from $82.99 to ${P.youtubeTv} on bills dated January 6, 2027 or later.

## What each one costs

| | YouTube TV | Sling |
| --- | --- | --- |
| Main plan | ${P.youtubeTv}, 100+ channels | Orange & Blue from ${P.slingOrangeBlue}, 50 channels |
| Smaller plans | Genre plans | Orange from ${P.slingOrange}, Blue from ${P.slingBlue} |
| Cheapest plan | Genre plans | Select ${P.slingSelect}, Essentials ${P.slingEssentials} |
| Unlimited DVR | Included | $5 a month extra |
| Offer for new customers | $74.99 for 4 months, ends February 28, 2027 | None listed |

*Table: U.S. monthly prices before tax, January 2027. Sling writes "from" or "starting at" on Orange, Blue and the combined plan.*

With unlimited DVR added, Sling Orange & Blue costs $65.99 a month, still $24 under YouTube TV.

## Already on YouTube TV? What changes on January 6

Your bill goes up by $7 a month if it's dated January 6, 2027 or later. If you're on a discount, you keep it until it ends.

Moving to Sling Orange & Blue saves $29 a month, or $348 a year, if you can live with its limits: 50 channels instead of 100+, local channels only in select markets, and 50 hours of recordings unless you pay $5 more.

## Channels

- **ESPN:** YouTube TV, Sling Orange, and Sling's Essentials plan. Not on Sling Blue.
- **TNT, TBS and CNN:** YouTube TV and Sling Orange.
- **FOX News, USA and Bravo:** YouTube TV and Sling Blue.
- **Local ABC, CBS, FOX and NBC:** YouTube TV in most areas. Sling Blue has FOX, ABC and NBC in select markets. Sling Orange has none.

Enter your ZIP code on both sites before you pay, since local channels depend on where you live.

## Screens and recording

| | YouTube TV | Sling Orange | Sling Blue | Sling Orange & Blue |
| --- | --- | --- | --- | --- |
| Screens at once | 3 | 1 | 3 | Up to 4 |
| Cloud DVR | Unlimited, kept 9 months | 50 hours | 50 hours | 50 hours |

*Table: January 2027. Sling's four screens on Orange & Blue are one on Orange channels and three on Blue channels.*

## Who should pick which

- **Pick Sling Orange if** you live alone and mainly want ESPN, TNT and CNN.
- **Pick Sling Blue if** you want news and entertainment channels and local FOX, ABC or NBC where Sling has them.
- **Pick Sling Orange & Blue if** you want most of both for $29 less than YouTube TV.
- **Pick YouTube TV if** you want local channels, CBS included, unlimited DVR and three screens on one plan.

See also [YouTube TV vs Fubo](/compare/youtube-tv-vs-fubo), [YouTube TV vs DIRECTV](/compare/youtube-tv-vs-directv) and [what the YouTube TV price increase means for you](/blog/youtube-tv-price-increase).`;

const BUILT = buildEditorialComparison({
  slug: "youtube-tv-vs-sling",
  title: "YouTube TV vs Sling",
  shortAnswer: SHORT_ANSWER,
  verdict:
    `Sling is the better pick on price: Orange & Blue starts at ${P.slingOrangeBlue} a month, $348 a year less than YouTube TV. YouTube TV is the better pick for local channels in most areas, unlimited DVR and three screens at ${P.youtubeTv}.\n\nU.S. prices as of January 2027.`,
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
      pros: ["Local ABC, CBS, FOX and NBC in most areas", "Unlimited DVR, kept 9 months", "ESPN, TNT, CNN and FOX News on one plan"],
      cons: ["Up $7 a month for existing members from January 6, 2027", `${P.youtubeTv} a month`, "Three screens at once"],
      bestFor: "Local channels and recording without add-ons",
    },
    {
      id: SLING,
      slug: SLING,
      name: "Sling TV",
      shortDesc: `Live TV service in two main plans: Orange from ${P.slingOrange}, Blue from ${P.slingBlue}, or both from ${P.slingOrangeBlue} a month.`,
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [`Orange & Blue from ${P.slingOrangeBlue}, $29 under YouTube TV`, `Select at ${P.slingSelect} and Essentials at ${P.slingEssentials}`, "ESPN on Orange"],
      cons: ["Local channels only on Blue, in select markets", "50 hours of DVR unless you add $5 a month", "One screen on Orange"],
      bestFor: "Paying less for cable channels",
    },
  ],
  keyDifferences: [
    { label: "Monthly price", entityAValue: P.youtubeTv, entityBValue: `From ${P.slingOrangeBlue} for Orange & Blue`, winner: "b" },
    { label: "Local channels", entityAValue: "ABC, CBS, FOX, NBC in most areas", entityBValue: "FOX, ABC, NBC on Blue in select markets", winner: "a" },
    { label: "Cloud DVR", entityAValue: "Unlimited", entityBValue: "50 hours, unlimited for $5", winner: "a" },
    { label: "Screens at once", entityAValue: "3", entityBValue: "1 on Orange, 3 on Blue", winner: "a" },
    { label: "Cheapest plan", entityAValue: "Genre plans", entityBValue: `Select ${P.slingSelect}`, winner: "b" },
  ],
  attributes: [
    textAttr("price", "Main plan", "Price", YT, SLING, `${P.youtubeTv} a month`, `Orange & Blue from ${P.slingOrangeBlue} a month`),
    textAttr("smaller", "Smaller plans", "Price", YT, SLING, "Genre plans", `Orange from ${P.slingOrange}, Blue from ${P.slingBlue}`),
    textAttr("offer", "New customer offer", "Price", YT, SLING, "$74.99 for 4 months, ends February 28, 2027", "None listed"),
    textAttr("channels", "Live channels", "Channels", YT, SLING, "100+", "30+ Orange, 40+ Blue, 50 both"),
    textAttr("locals", "Local channels", "Channels", YT, SLING, "ABC, CBS, FOX, NBC in most areas", "FOX, ABC, NBC on Blue in select markets"),
    textAttr("espn", "ESPN", "Channels", YT, SLING, "Included", "Orange and Essentials, not Blue"),
    textAttr("dvr", "Cloud DVR", "Features", YT, SLING, "Unlimited, kept 9 months", "50 hours, unlimited for $5 a month"),
    textAttr("screens", "Screens at once", "Features", YT, SLING, "3", "1 Orange, 3 Blue, up to 4 both"),
  ],
  faqs: [
    {
      question: "Is Sling cheaper than YouTube TV?",
      answer:
        `Yes. Sling Orange & Blue starts at ${P.slingOrangeBlue} a month, $29 under YouTube TV's ${P.youtubeTv}. Orange or Blue alone starts at ${P.slingOrange}.`,
    },
    {
      question: "Does Sling have local channels?",
      answer:
        "Sling Blue has FOX, ABC and NBC in select markets. Sling Orange has no local channels. Sling's pages don't name CBS, so check your ZIP code on Sling's site before you switch.",
    },
    {
      question: "Which Sling plan has ESPN?",
      answer: "Sling Orange, Orange & Blue, and the Essentials plans. Sling Blue doesn't include ESPN.",
    },
    {
      question: "How much DVR does Sling include?",
      answer: "50 hours of cloud DVR. Unlimited DVR costs $5 a month more. YouTube TV includes unlimited DVR and keeps recordings for 9 months.",
    },
    {
      question: "When does YouTube TV go up to $89.99?",
      answer:
        "For new members it went up on December 3, 2026. Existing members pay $89.99 on bills dated January 6, 2027 or later, up from $82.99.",
    },
    {
      question: "How many screens do Sling and YouTube TV allow?",
      answer:
        "Sling Orange allows one screen, Blue three, and Orange & Blue up to four. YouTube TV allows three at once across six accounts.",
    },
  ],
  relatedComparisons: [
    { slug: "youtube-tv-vs-fubo", title: "YouTube TV vs Fubo", category: "entertainment" },
    { slug: "youtube-tv-vs-directv", title: "YouTube TV vs DIRECTV", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: `Sling for a lower bill; YouTube TV for local channels, unlimited DVR and three screens at ${P.youtubeTv}.`,
    keyFact: `YouTube TV: ${P.youtubeTv} a month. Sling: Orange or Blue from ${P.slingOrange}, both from ${P.slingOrangeBlue}.`,
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 34,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "YouTube TV vs Sling: Price, Channels & DVR",
});

BUILT.metadata.metaDescription =
  `Sling Orange & Blue starts at ${P.slingOrangeBlue} a month and YouTube TV is ${P.youtubeTv} from January 6, 2027. Compare local channels, ESPN, DVR and screens.`;

export const YOUTUBE_TV_VS_SLING: EditorialComparison = BUILT;
