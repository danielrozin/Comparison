import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Peacock vs Hulu (slug hulu-vs-peacock), refresh of the live page on 26 December 2026.
 * The repo copy replaces the DB row, which had no sources and up to four different prices per plan
 * (Peacock $4.99 to $16.99, Hulu $5.99 to $14.99). Peacock stays first, as on the live page.
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 26 December 2026 (US prices before tax):
 * - peacocktv.com help, "How much does a Peacock subscription cost": Select $8.99, Premium $12.99,
 *   Premium Plus $19.99, yearly prices; what Select leaves out.
 * - peacocktv.com help: three streams at once; local NBC channel on Premium Plus.
 * - nbcuniversal.com fall 2026 sports line-up, and peacocktv.com's sports schedule (Dec 23, 2026).
 * - nbcuniversal.com (Sept 23, 2026): new NBC shows next day on Peacock.
 * - help.hulu.com: Hulu prices from September 23, 2026, two screens at once.
 * - hulu.com bundle page: most new episodes the day after they air.
 * - foxflash.com (Nov 21, 2024): multi-year deal for FOX prime time shows next day on Hulu.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-04-25T10:28:36.767Z";
const UPDATED = "2026-12-26T00:00:00Z";

const PEACOCK = "peacock";
const HULU = "hulu";

const PEACOCK_PRICE = "https://www.peacocktv.com/help/article/how-much-does-a-peacock-subscription-cost";
const PEACOCK_STREAMS = "https://www.peacocktv.com/help/article/how-many-streams-can-i-view-concurrently";
const PEACOCK_LOCAL = "https://www.peacocktv.com/help/article/nbc-local-news-channel";
const NBCU_SPORTS = "https://www.nbcuniversal.com/article/how-watch-everything-2026-fall-sports-lineup-across-nbcuniversal";
const PEACOCK_SPORTS = "https://www.peacocktv.com/blog/peacock-sports-streaming-live-this-week";
const NBCU_SHOWS = "https://www.nbcuniversal.com/article/nbc-and-peacock-kick-fall-three-new-series";
const HULU_PRICE = "https://help.hulu.com/article/hulu-how-much-does-hulu-cost";
const HULU_STREAMS = "https://help.hulu.com/article/hulu-streams";
const HULU_BUNDLE = "https://www.hulu.com/disney-hulu-espn-select-bundle";
const FOX_HULU = "https://www.foxflash.com/releases/print/fox-entertainment-and-hulu-announce-new-multi-year-content-partnership-deal";

const SHORT_ANSWER =
  "Pick Peacock if you want live sports without a cable-style plan: Premium is $12.99 a month and includes NFL Sunday nights, the NBA and Premier League soccer. Pick Hulu if you mostly watch shows: it's $12.49 a month with ads, with FX, FOX and ABC series and Hulu originals, but no live channels. Without ads, Peacock Premium Plus is $19.99 and Hulu is $21.49. U.S. prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- The main plans with ads are 50 cents apart, so choose by what you watch.
- Peacock's cheapest plan, Select at $8.99, leaves out live sports, movies and Peacock originals.
- Hulu has no live sports unless you pay $99.99 a month for Hulu + Live TV.
- Hulu with Disney+ added is $12.99, the same price as Peacock Premium.

## What each one costs

| | Peacock | Hulu |
| --- | --- | --- |
| Cheapest plan | $8.99, Select | $12.49, with ads |
| Main plan with ads | $12.99, Premium | $12.49 |
| Without most ads | $19.99, Premium Plus | $21.49, Premium |
| Yearly, with ads | $129.99, Premium | $124.99 |
| Best bundle | $17.99 with Apple TV | $12.99 with Disney+ |

*Table: U.S. monthly prices before tax unless marked yearly, December 2026.*

Both went up in 2026: Peacock on August 18 and Hulu on September 23. There's no plan that includes both. Peacock Premium plus Hulu, each with ads, comes to $25.48 a month.

## What you can watch

- **Peacock:** NBC and Bravo shows, Peacock originals such as The Paper and The Traitors, movies, and live sports. New NBC series such as Line of Fire arrive the day after they air.
- **Hulu:** FX series, originals such as Paradise and Tell Me Lies, and current shows from ABC and FOX. Most new episodes arrive the day after they air.

If you follow shows on several networks, Hulu covers more of them. If you follow NBC or Bravo, they're on Peacock.

## Live sports

| | Peacock Premium | Hulu, standard plan |
| --- | --- | --- |
| NFL | Every NBC game, including Sunday nights | No |
| NBA | About 100 games, on Sundays, Mondays and Tuesdays | No |
| Premier League | Yes, some matches only here | No |
| College football and basketball | Big Ten, Notre Dame | No |

*Table: 2026-27 season line-ups on plans with ads.*

One NFL game this season is only on Peacock: Saturday, January 2, 2027. Hulu's route to live sports is [Hulu + Live TV](/blog/does-hulu-have-live-sports), which costs $99.99 a month and includes NBC, ABC, CBS, FOX and ESPN.

## Screens and local channels

Peacock lets three devices play at once, and Hulu lets two. Your local NBC station streams live only on Peacock Premium Plus. Standard Hulu has no local channels.

## Who should pick which

- **Pick Peacock Premium if** you want football, basketball or soccer for $12.99 a month.
- **Pick Peacock Select if** you only want NBC and Bravo shows for $8.99.
- **Pick Hulu if** you want series from several networks. Take the $12.99 bundle, since Disney+ adds only 50 cents.

Comparing more services? See [Disney+ vs Hulu](/compare/disney-plus-vs-hulu) and [the best streaming services of 2026](/blog/best-streaming-services-of-2026-top-picks-for-movies-tv-sports).`;

const BUILT = buildEditorialComparison({
  slug: "hulu-vs-peacock",
  title: "Peacock vs Hulu",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Peacock Premium is the better fit for sports fans, with the NFL, NBA and Premier League for $12.99 a month. Hulu is the better fit for people who follow shows, and adding Disney+ brings it to the same $12.99.\n\nU.S. prices as of December 2026.",
  category: "entertainment",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: PEACOCK,
      slug: PEACOCK,
      name: "Peacock",
      shortDesc: "NBCUniversal's service: NBC and Bravo shows, originals and live sports, from $8.99 a month.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "NFL, NBA and Premier League from $12.99",
        "NBC and Bravo shows",
        "Three devices at once",
      ],
      cons: [
        "No sports or movies on the $8.99 plan",
        "Local NBC station only on Premium Plus",
        "Fewer networks than Hulu",
      ],
      bestFor: "Live sports without a live TV plan",
    },
    {
      id: HULU,
      slug: HULU,
      name: "Hulu",
      shortDesc: "Disney's TV service: FX, ABC and FOX shows and Hulu originals, from $12.49 a month.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Current shows from several networks",
        "FX series and Hulu originals",
        "Disney+ added for 50 cents more",
      ],
      cons: [
        "No live sports on the standard plan",
        "Two devices at once",
        "$21.49 a month without ads",
      ],
      bestFor: "People who follow current TV shows",
    },
  ],
  keyDifferences: [
    { label: "Main plan with ads", entityAValue: "$12.99 a month", entityBValue: "$12.49 a month", winner: "tie" },
    { label: "Without most ads", entityAValue: "$19.99 a month", entityBValue: "$21.49 a month", winner: "tie" },
    { label: "Live sports", entityAValue: "NFL, NBA, Premier League", entityBValue: "Only with Hulu + Live TV", winner: "tie" },
    { label: "Current TV", entityAValue: "NBC, Bravo", entityBValue: "ABC, FOX, FX", winner: "tie" },
    { label: "Devices at once", entityAValue: "3", entityBValue: "2", winner: "tie" },
  ],
  attributes: [
    textAttr("cheapest", "Cheapest plan", "Price", PEACOCK, HULU, "$8.99 a month, Select", "$12.49 a month, with ads"),
    textAttr("price-ads", "Main plan with ads", "Price", PEACOCK, HULU, "$12.99 a month", "$12.49 a month"),
    textAttr("price-premium", "Without most ads", "Price", PEACOCK, HULU, "$19.99 a month", "$21.49 a month"),
    textAttr("yearly", "Yearly plan with ads", "Price", PEACOCK, HULU, "$129.99", "$124.99"),
    textAttr("bundle", "Cheapest bundle", "Price", PEACOCK, HULU, "$17.99 with Apple TV", "$12.99 with Disney+"),
    textAttr("shows", "Current TV", "Content", PEACOCK, HULU, "NBC, Bravo", "ABC, FOX, FX"),
    textAttr("originals", "Originals", "Content", PEACOCK, HULU, "The Paper, The Traitors", "Paradise, Tell Me Lies"),
    textAttr("sports", "Live sports", "Content", PEACOCK, HULU, "NFL, NBA, Premier League, Big Ten", "Only with Hulu + Live TV, $99.99 a month"),
    textAttr("local", "Local station", "Content", PEACOCK, HULU, "NBC, on Premium Plus", "Only with Hulu + Live TV"),
    textAttr("screens", "Devices at once", "Features", PEACOCK, HULU, "3", "2"),
  ],
  faqs: [
    {
      question: "Is Peacock or Hulu cheaper?",
      answer:
        "With ads, Hulu is $12.49 a month and Peacock Premium is $12.99. Peacock also has a smaller $8.99 plan, Select, which leaves out live sports, movies and originals. Without most ads, Peacock is cheaper at $19.99 against $21.49.",
    },
    {
      question: "Which is better for sports, Hulu or Peacock?",
      answer:
        "Peacock. Its $12.99 Premium plan includes NBC's NFL games, about 100 NBA games and Premier League soccer. Hulu needs the $99.99 Live TV plan for live sports, though that plan carries more channels.",
    },
    {
      question: "Can you get Hulu and Peacock in one bundle?",
      answer:
        "No. Hulu's bundles are with Disney+, ESPN and HBO Max, and Peacock's is with Apple TV. Paying for Hulu and Peacock Premium separately comes to $25.48 a month with ads.",
    },
    {
      question: "Does Hulu include NBC shows?",
      answer:
        "New NBC shows stream on Peacock the day after they air. On Hulu, you get NBC as a live channel with Hulu + Live TV, not with the standard plan.",
    },
    {
      question: "Does Peacock have a free plan?",
      answer:
        "Peacock's price list for new customers starts at $8.99 a month for Select. The full plans are $12.99 for Premium and $19.99 for Premium Plus.",
    },
    {
      question: "How many screens can use Peacock and Hulu?",
      answer:
        "Peacock allows three devices at once. Hulu allows two on its standard plans.",
    },
  ],
  relatedComparisons: [
    { slug: "disney-plus-vs-hulu", title: "Disney+ vs Hulu", category: "entertainment" },
    { slug: "youtube-tv-vs-hulu-live", title: "YouTube TV vs Hulu + Live TV", category: "entertainment" },
    { slug: "hbo-max-vs-hulu", title: "Hulu vs HBO Max", category: "entertainment" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Peacock Premium for live sports at $12.99; Hulu for current shows from several networks at $12.49, or $12.99 with Disney+.",
    keyFact: "Peacock Premium: $12.99 a month with NFL, NBA and Premier League. Hulu: $12.49 a month, shows only.",
  },
  citationStats: {
    sourceCount: 10,
    dataPointCount: 32,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Peacock Help: plans and prices", url: PEACOCK_PRICE },
      { name: "Peacock Help: devices at once", url: PEACOCK_STREAMS },
      { name: "Peacock Help: local NBC channel", url: PEACOCK_LOCAL },
      { name: "NBCUniversal: fall 2026 sports", url: NBCU_SPORTS },
      { name: "Peacock: live sports this week", url: PEACOCK_SPORTS },
      { name: "NBCUniversal: new NBC and Peacock shows", url: NBCU_SHOWS },
      { name: "Hulu Help Center: what Hulu costs", url: HULU_PRICE },
      { name: "Hulu Help Center: devices at once", url: HULU_STREAMS },
      { name: "Hulu: Disney+, Hulu and ESPN bundles", url: HULU_BUNDLE },
      { name: "FOX: shows next day on Hulu", url: FOX_HULU },
    ],
  },
  resources: [
    { type: "external", label: "Peacock Help: plans and prices", url: PEACOCK_PRICE, description: "Select, Premium and Premium Plus, monthly and yearly, and what Select leaves out." },
    { type: "external", label: "Peacock Help: devices at once", url: PEACOCK_STREAMS, description: "Up to three streams at once." },
    { type: "external", label: "Peacock Help: local NBC channel", url: PEACOCK_LOCAL, description: "Your local NBC station comes with Premium Plus." },
    { type: "external", label: "NBCUniversal: fall 2026 sports", url: NBCU_SPORTS, description: "NFL, NBA, college football, Premier League and games only on Peacock." },
    { type: "external", label: "Peacock: live sports this week", url: PEACOCK_SPORTS, description: "Leagues on the schedule for the last week of December 2026." },
    { type: "external", label: "NBCUniversal: new NBC and Peacock shows", url: NBCU_SHOWS, description: "New NBC series stream on Peacock the next day, September 2026." },
    { type: "external", label: "Hulu Help Center: what Hulu costs", url: HULU_PRICE, description: "Hulu alone, bundles and Live TV, prices from September 23, 2026." },
    { type: "external", label: "Hulu Help Center: devices at once", url: HULU_STREAMS, description: "Two screens on a standard Hulu plan." },
    { type: "external", label: "Hulu: Disney+, Hulu and ESPN bundles", url: HULU_BUNDLE, description: "Most new episodes arrive the day after they air." },
    { type: "external", label: "FOX: shows next day on Hulu", url: FOX_HULU, description: "The multi-year deal for FOX prime time shows, November 2024." },
  ],
  metaTitle: "Peacock vs Hulu: Price, Shows and Sports",
});

BUILT.metadata.metaDescription =
  "Peacock Premium is $12.99 a month with the NFL, NBA and Premier League. Hulu is $12.49 with FX, ABC and FOX shows. Compare plans, sports and screens.";

export const HULU_VS_PEACOCK: EditorialComparison = BUILT;
