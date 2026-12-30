import { buildEditorialComparison, textAttr } from "./helpers";
import { P, SRC } from "./streaming-shared";
import type { EditorialComparison } from "./types";

/**
 * YouTube TV vs DIRECTV, new page, 28 December 2026 (daily build, trend log Dec 28 pick 1).
 * Why now: YouTube TV's $89.99 price reaches existing members on bills from January 6, 2027.
 * Demand: "youtube tv vs directv" about 1,600 US searches a month, KD 26 (Semrush, Dec 25 2026).
 * Sources:
 * - support.google.com/youtubetv/answer/9285852 (read Dec 28): $89.99; new members from
 *   December 3, 2026; existing members from bills on January 6, 2027.
 * - tv.youtube.com/learn/explore-plans: channel list (TNT, TBS, CNN, AMC, NFL Network, NBA TV in;
 *   A&E, HISTORY, Lifetime, MLB Network and regional sports networks not listed) and genre plans.
 * - tv.youtube.com/welcome: unlimited DVR kept 9 months, 6 accounts, 3 streams.
 * - directv.com/tv-plans (read Dec 28): Entertainment $94.99 (90+ channels), $49.99 for 2 months,
 *   $104.99 with a Gemini device lease; Choice $99.99 (125+, NFL Network, most regional sports
 *   networks); Ultimate $129.99 (160+); Premier $174.99 (185+); Genre Packs MyEntertainment $42.99,
 *   MySports $64.99; all "plus taxes & fees"; 5-day trial; no annual contract. DVR and screens
 *   aren't listed there.
 * - directv.com/stream (copy of Dec 27): unlimited cloud DVR on every streaming plan, kept 9 months;
 *   no DIRECTV device needed. Screens at once not stated.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-28T00:00:00Z";

const YT = "youtube-tv";
const DTV = "directv";

const SHORT_ANSWER =
  `YouTube TV is the cheaper way to get a full channel lineup with NFL Network: ${P.youtubeTv} a month against ${P.directvChoice} for DIRECTV Choice. Pick DIRECTV if you want your local team's regional sports network, which YouTube TV's national lineup doesn't include, or if you only want entertainment channels: its MyEntertainment pack is $42.99. DIRECTV's prices are before taxes and fees. U.S. prices as of December 2026.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- YouTube TV costs ${P.youtubeTv} a month. Existing members pay that on bills dated January 6, 2027 or later; it was $82.99.
- DIRECTV's cheapest full package, Entertainment, is ${P.directvEntertainment}, or $104.99 if you lease DIRECTV's Gemini streaming device.
- NFL Network is in YouTube TV's main plan. At DIRECTV it starts with Choice at ${P.directvChoice}.
- DIRECTV Choice is the package DIRECTV recommends for regional sports networks. YouTube TV's national channel list has none.
- For sports only, the two cost the same: $64.99 for YouTube TV Sports and DIRECTV MySports.

## What each one costs

| | YouTube TV | DIRECTV |
| --- | --- | --- |
| Main plan | ${P.youtubeTv}, 100+ channels | Entertainment ${P.directvEntertainment}, 90+ channels |
| With NFL Network | ${P.youtubeTv} | Choice ${P.directvChoice}, 125+ channels |
| Bigger packages | None | Ultimate ${P.directvUltimate}, Premier ${P.directvPremier} |
| Offer for new customers | $74.99 for 4 months, ends February 28, 2027 | Entertainment $49.99 for 2 months |
| Taxes and fees | Price is before tax | Extra, not itemized in DIRECTV's plan list |
| Free trial | Varies by offer | 5 days |

*Table: U.S. monthly prices, December 2026. DIRECTV's Entertainment price is $104.99 with its Gemini device.*

Over a year at full price, YouTube TV is $1,079.88 and DIRECTV Entertainment is $1,139.88 before fees. DIRECTV Choice, which matches YouTube TV on NFL Network, is $1,199.88.

## Already on YouTube TV? What changes in January

Your bill goes up by $7 a month if it's dated January 6, 2027 or later. If you're on a discount, you keep it until it ends. If you pay through Verizon, Frontier or WOW!, that company tells you its own date.

Switching to DIRECTV only saves money if you'd take Entertainment and can live without NFL Network, or if a smaller pack covers what you watch:

| Smaller plan | YouTube TV | DIRECTV |
| --- | --- | --- |
| Entertainment | $54.99, 50+ channels | MyEntertainment $42.99, 60+ channels |
| Sports | $64.99, 30+ channels | MySports $64.99, 20+ channels |

*Table: genre plans, U.S. monthly prices, December 2026.*

## Channels and sports

Both have local ABC, CBS, FOX and NBC in most areas, plus FS1, CNN, TNT and HGTV. The differences:

- **NFL Network:** in YouTube TV's main plan; DIRECTV Choice and up.
- **Regional sports networks** (local NBA, NHL and MLB games): DIRECTV, from Choice. YouTube TV's national list has none, so enter your ZIP code to see if your team's channel is there.
- **NBA TV, AMC, TBS and FOX News:** in YouTube TV's main plan. DIRECTV doesn't list which package has each, so ask before you sign up.
- **A&E, HISTORY and Lifetime:** not on YouTube TV.

Local channels depend on your ZIP code at both, so enter it on each site first.

## Recording and screens

Both include unlimited cloud DVR and keep recordings for 9 months. YouTube TV lets three people watch at once on six accounts. DIRECTV doesn't state its screen limit, so ask before you pay. You don't need DIRECTV's Gemini device: its app works on devices such as Apple TV and Roku.

## Who should pick which

- **Pick YouTube TV if** you want NFL Network, TNT and TBS for the lowest price, or you don't follow a local NBA, NHL or MLB team.
- **Pick DIRECTV Choice if** watching your local team on its regional sports network matters most.
- **Pick a genre plan if** you mostly watch one kind of TV: DIRECTV's $42.99 entertainment pack is the cheapest of the four.

See also [YouTube TV vs Fubo](/compare/youtube-tv-vs-fubo), [YouTube TV vs Hulu + Live TV](/compare/youtube-tv-vs-hulu-live) and [what the YouTube TV price increase means for you](/blog/youtube-tv-price-increase).`;

const BUILT = buildEditorialComparison({
  slug: "youtube-tv-vs-directv",
  title: "YouTube TV vs DIRECTV",
  shortAnswer: SHORT_ANSWER,
  verdict:
    `YouTube TV is the better value for most homes: ${P.youtubeTv} a month gets NFL Network, TNT and TBS, while DIRECTV needs Choice at ${P.directvChoice} plus taxes and fees for NFL Network. DIRECTV is the better fit if you want your local team's regional sports network, or only entertainment channels for $42.99.\n\nU.S. prices as of December 2026.`,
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
        `NFL Network, TNT and TBS for ${P.youtubeTv}`,
        "Unlimited DVR, kept 9 months",
        "Price is before tax with no extra fees listed",
      ],
      cons: [
        "Up $7 a month for existing members from January 6, 2027",
        "No regional sports networks in its national lineup",
        "No A&E, HISTORY or Lifetime",
      ],
      bestFor: "A full lineup with NFL Network at the lower price",
    },
    {
      id: DTV,
      slug: DTV,
      name: "DIRECTV",
      shortDesc: `Satellite and streaming TV: packages from ${P.directvEntertainment} for 90+ channels to ${P.directvPremier} for 185+.`,
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Regional sports networks from the Choice package",
        "MyEntertainment pack for $42.99",
        "No annual contract and a 5-day trial",
      ],
      cons: [
        "Prices are before taxes and fees",
        `NFL Network starts at ${P.directvChoice}`,
        "Entertainment is $104.99 if you lease its Gemini device",
      ],
      bestFor: "Fans who want their local team's sports network",
    },
  ],
  keyDifferences: [
    { label: "Monthly price", entityAValue: P.youtubeTv, entityBValue: `${P.directvEntertainment} to ${P.directvPremier}, plus fees`, winner: "a" },
    { label: "NFL Network", entityAValue: "Main plan", entityBValue: `Choice, ${P.directvChoice}`, winner: "a" },
    { label: "Regional sports networks", entityAValue: "None in national lineup", entityBValue: "From Choice", winner: "b" },
    { label: "Entertainment-only plan", entityAValue: "$54.99", entityBValue: "$42.99", winner: "b" },
    { label: "Sports-only plan", entityAValue: "$64.99", entityBValue: "$64.99", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Main plan", "Price", YT, DTV, `${P.youtubeTv} a month`, `${P.directvEntertainment} a month, Entertainment`),
    textAttr("nfl", "Cheapest plan with NFL Network", "Price", YT, DTV, P.youtubeTv, `${P.directvChoice}, Choice`),
    textAttr("fees", "Taxes and fees", "Price", YT, DTV, "Price is before tax", "Extra, not itemized"),
    textAttr("offer", "New customer offer", "Price", YT, DTV, "$74.99 for 4 months, ends February 28, 2027", "$49.99 for 2 months, Entertainment"),
    textAttr("trial", "Free trial", "Price", YT, DTV, "Varies by offer", "5 days"),
    textAttr("channels", "Live channels", "Channels", YT, DTV, "100+", "90+ to 185+"),
    textAttr("rsn", "Regional sports networks", "Channels", YT, DTV, "None in national lineup", "From Choice"),
    textAttr("dvr", "Cloud DVR", "Features", YT, DTV, "Unlimited, kept 9 months", "Unlimited, kept 9 months"),
    textAttr("screens", "Screens at once", "Features", YT, DTV, "3", "Not listed"),
    textAttr("contract", "Contract", "Features", YT, DTV, "Monthly", "No annual contract"),
  ],
  faqs: [
    {
      question: "Is YouTube TV or DIRECTV cheaper?",
      answer:
        `YouTube TV is ${P.youtubeTv} a month. DIRECTV Entertainment is ${P.directvEntertainment} plus taxes and fees, or $104.99 with its Gemini device. DIRECTV's smaller MyEntertainment pack is cheaper at $42.99.`,
    },
    {
      question: "Does YouTube TV have regional sports networks?",
      answer:
        "Not in its national lineup, so most local NBA, NHL and MLB games aren't on it. Enter your ZIP code at YouTube TV to see local channels. DIRECTV carries regional sports networks from its Choice package, which it recommends for regional sports.",
    },
    {
      question: "Which DIRECTV package has NFL Network?",
      answer:
        `Choice, at ${P.directvChoice} a month plus taxes and fees, and every bigger DIRECTV package. YouTube TV includes NFL Network in its ${P.youtubeTv} main plan.`,
    },
    {
      question: "When does the YouTube TV price increase start?",
      answer:
        `New members have paid ${P.youtubeTv} since December 3, 2026. Existing members pay it on bills dated January 6, 2027 or later, up from $82.99.`,
    },
    {
      question: "Does DIRECTV have a contract?",
      answer:
        "No. DIRECTV's streaming packages have no annual contract and can be cancelled at any time, and there's a 5-day free trial.",
    },
    {
      question: "Which is better for sports only?",
      answer:
        "They cost the same: $64.99 a month for YouTube TV Sports or DIRECTV MySports. YouTube TV's sports plan lists 30+ channels and DIRECTV's 20+, but only DIRECTV adds regional sports networks, through its MyHome Team add-on.",
    },
  ],
  relatedComparisons: [
    { slug: "youtube-tv-vs-fubo", title: "YouTube TV vs Fubo", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: `YouTube TV for NFL Network and a full lineup at ${P.youtubeTv}; DIRECTV Choice for regional sports networks.`,
    keyFact: `YouTube TV: ${P.youtubeTv} a month with NFL Network. DIRECTV: ${P.directvEntertainment} for Entertainment, ${P.directvChoice} for Choice with NFL Network, plus fees.`,
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-28",
    sources: [SRC.youtubePrice, SRC.youtubePlans, SRC.youtubeWelcome, SRC.directvPlans, SRC.directvStream].map(({ name, url }) => ({ name, url })),
  },
  resources: [SRC.youtubePrice, SRC.youtubePlans, SRC.youtubeWelcome, SRC.directvPlans, SRC.directvStream].map(({ name, url, description }) => ({
    type: "external" as const,
    label: name,
    url,
    description,
  })),
  metaTitle: "YouTube TV vs DIRECTV: Price & Channels",
});

BUILT.metadata.metaDescription =
  `YouTube TV is ${P.youtubeTv} a month; DIRECTV runs ${P.directvEntertainment} to ${P.directvPremier} plus fees. Compare NFL Network, regional sports, genre packs and the 2027 price rise.`;

export const YOUTUBE_TV_VS_DIRECTV: EditorialComparison = BUILT;
