import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * PS6 vs Xbox Series X, refresh of the live page on 28 December 2026 (trend log Dec 28 pick 3).
 * The repo copy replaces the DB row, which said the PS6 "does not exist" yet gave it a Zen 5 CPU,
 * "16GB GDDR7", "18-20 TFLOPs" and "8K", and claimed it would be "significantly more powerful";
 * it also listed Xbox Game Pass at $19.99 in one place and $22.99 in another, and Xbox RAM as 10GB
 * and 16GB. Sony has confirmed no price, specs or date, so the PS6 side carries none, and neither
 * side has pros or cons (no score).
 * Demand: "ps6 price" 2K+ on Google Trends, Dec 27-28 2026 (one hour). Original publish date kept.
 * Sources:
 * - digitaltrends.com, August 16, 2026: Sony CEO Hiroki Totoki (to the Wall Street Journal) said no
 *   PS6 launch date is fixed; 2027 is only analysts' expectation. A news search on Dec 28 found no
 *   announcement since.
 * - blog.playstation.com, March 27, 2026: PS5 $649.99, Digital Edition $599.99, PS5 Pro $899.99
 *   from April 2, 2026.
 * - news.xbox.com, June 25, 2026: Xbox prices up August 1, 2026.
 * - microsoft.com store (read Oct 24, 2026, after the rise): Series X $799.99, Digital $749.99;
 *   Series X page: 12 TFLOPS, 16GB GDDR6, 4K up to 120 FPS, 1TB SSD, 4K UHD Blu-ray drive.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-03-27T15:01:53.185Z";
const UPDATED = "2026-12-28T00:00:00Z";

const PS6 = "playstation-6-ps6";
const XSX = "xbox-series-x";

const CEO = "https://www.digitaltrends.com/gaming/sony-ps6-launch-date-not-fixed-entertainment-strategy/";
const SONY_PRICES = "https://blog.playstation.com/2026/03/27/new-price-changes-for-ps5-ps5-pro-and-playstation-portal-remote-player/";
const XBOX_PRICES = "https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/";
const STORE = "https://www.microsoft.com/en-us/store/b/XBOXconsoles";
const SERIES_X = "https://www.microsoft.com/en-us/d/xbox-series-x/8wj714n3rbtl";

const SHORT_ANSWER =
  "There's no PS6 to compare yet. Sony hasn't announced its price, specs or release date, and in August 2026 Sony's CEO said no launch date was set. If you want a console now, the Xbox Series X is $799.99 with a disc drive; Sony's current consoles are the PS5 at $649.99 and the PS5 Pro at $899.99. U.S. prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Sony has announced nothing about the PS6: no price, no specs, no date.
- Sony's CEO, Hiroki Totoki, told the Wall Street Journal in August 2026 that no PS6 launch date was set.
- Any PS6 price or spec you read elsewhere is a leak or a guess until Sony announces it.
- The Xbox Series X costs $799.99 with a 4K Blu-ray drive, or $749.99 as the Digital Edition.

## What we know about the PS6

Nothing official. Sony hasn't named a price, a release date or any hardware details.

That means there's nothing to weigh the Xbox Series X against. The real choice today is between the consoles you can buy.

## Buy now or wait?

- **Buy now if** you want to play this year. No PS6 date has been set, so waiting could mean a long wait.
- **Wait if** you already own a PS4 or Xbox One that still does what you need, and you'd rather see what Sony announces.

## The consoles you can buy today

| Console | Disc drive | Graphics | Price |
| --- | --- | --- | --- |
| PS5 Digital Edition | Add for $79 | 4K | $599.99 |
| PS5 | Yes | 4K | $649.99 |
| Xbox Series X Digital Edition | No | 4K, 12 teraflops | $749.99 |
| Xbox Series X | Yes, 4K Blu-ray | 4K, 12 teraflops | $799.99 |
| PS5 Pro | Add for $79 | 4K | $899.99 |

*Table: U.S. list prices, December 2026. Sony's prices date from April 2, 2026, and Microsoft's from August 1, 2026.*

## What the Xbox Series X offers

Microsoft lists 12 teraflops of graphics power, 16GB of memory, a 1TB SSD and 4K gaming at up to 120 frames per second. The $799.99 model plays 4K Blu-ray discs; the $749.99 Digital Edition has no drive.

For more, see [PS5 vs Xbox Series X](/compare/ps5-vs-xbox-series-x), [PS5 Pro vs Xbox Series X](/compare/ps5-pro-vs-xbox-series-x) and [Xbox Series X vs Series S](/compare/xbox-series-x-vs-xbox-series-s).`;

const BUILT = buildEditorialComparison({
  slug: "ps6-vs-xbox-series-x",
  title: "PlayStation 6 vs Xbox Series X",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The PS6 can't be compared yet: Sony hasn't announced its price, specs or release date. If you want to play now, the Xbox Series X is $799.99 with a disc drive, and Sony's own current consoles start at $599.99 for the PS5 Digital Edition. If your current console still works, waiting for Sony's announcement costs nothing.\n\nU.S. prices as of December 2026.",
  category: "gaming",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: PS6,
      slug: PS6,
      name: "PlayStation 6 (PS6)",
      shortDesc: "Sony's next PlayStation. Not announced: no price, specs or release date as of December 2026.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [],
      cons: [],
      bestFor: "Not on sale. Wait for Sony's announcement.",
    },
    {
      id: XSX,
      slug: XSX,
      name: "Xbox Series X",
      shortDesc: "Microsoft's 4K Xbox with 12 teraflops; $799.99 with a disc drive, $749.99 digital (since August 2026).",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [],
      cons: [],
      bestFor: "Playing in 4K now, with or without discs",
    },
  ],
  keyDifferences: [
    { label: "Price", entityAValue: "Not announced", entityBValue: "$799.99, or $749.99 digital", winner: "tie" },
    { label: "Release date", entityAValue: "Not announced", entityBValue: "On sale now", winner: "tie" },
    { label: "Graphics", entityAValue: "Not announced", entityBValue: "12 teraflops, 4K", winner: "tie" },
    { label: "Disc drive", entityAValue: "Not announced", entityBValue: "4K Blu-ray on the $799.99 model", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Price", "Price", PS6, XSX, "Not announced", "$799.99 with disc drive, $749.99 digital"),
    textAttr("release", "Release date", "Availability", PS6, XSX, "Not announced", "On sale now"),
    textAttr("gpu", "Graphics", "Performance", PS6, XSX, "Not announced", "12 teraflops"),
    textAttr("memory", "Memory", "Performance", PS6, XSX, "Not announced", "16GB GDDR6"),
    textAttr("storage", "Storage", "Performance", PS6, XSX, "Not announced", "1TB SSD"),
    textAttr("resolution", "Resolution", "Performance", PS6, XSX, "Not announced", "4K, up to 120 FPS"),
  ],
  faqs: [
    {
      question: "Is the PS6 out yet?",
      answer:
        "No. As of December 2026 Sony hasn't announced the PlayStation 6, its specs, its price or a release date. Sony's newest console is the PS5 Pro, at $899.99 in the U.S.",
    },
    {
      question: "When is the PS6 release date?",
      answer:
        "There isn't one yet. Sony's CEO, Hiroki Totoki, told the Wall Street Journal in August 2026 that no PS6 launch date had been set. Dates you read elsewhere are guesses.",
    },
    {
      question: "How much will the PS6 cost?",
      answer:
        "Sony hasn't said. For reference, Sony's current consoles cost $599.99 to $899.99 in the U.S. since April 2, 2026, and the Xbox Series X costs $799.99 since August 1, 2026.",
    },
    {
      question: "Should I buy an Xbox Series X now or wait for the PS6?",
      answer:
        "Buy now if you want to play this year, since no PS6 date is set. If your current console still does what you need, waiting for Sony's announcement costs nothing.",
    },
    {
      question: "How much is the Xbox Series X?",
      answer:
        "$799.99 with a 4K Blu-ray drive, or $749.99 for the Digital Edition, at the Microsoft Store in the U.S. since the August 1, 2026 price rise.",
    },
  ],
  relatedComparisons: [
    { slug: "ps5-vs-xbox-series-x", title: "PS5 vs Xbox Series X", category: "gaming" },
    { slug: "ps5-pro-vs-xbox-series-x", title: "PS5 Pro vs Xbox Series X", category: "gaming" },
    { slug: "xbox-series-x-vs-xbox-series-s", title: "Xbox Series X vs Xbox Series S", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The PS6 isn't announced, so there's nothing to compare; the Xbox Series X is on sale now at $799.99.",
    keyFact: "PS6: no price, specs or date announced. Xbox Series X: $799.99 with disc drive, 12 teraflops, 4K.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 14,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-28",
    sources: [
      { name: "Digital Trends: Sony hasn't set a PS6 launch date", url: CEO },
      { name: "PlayStation Blog: PS5 price changes", url: SONY_PRICES },
      { name: "Xbox Wire: console price update", url: XBOX_PRICES },
      { name: "Microsoft Store: Xbox consoles", url: STORE },
      { name: "Microsoft Store: Xbox Series X", url: SERIES_X },
    ],
  },
  resources: [
    { type: "external", label: "Digital Trends: Sony hasn't set a PS6 launch date", url: CEO, description: "Sony's CEO, Hiroki Totoki, to the Wall Street Journal, August 2026." },
    { type: "external", label: "PlayStation Blog: PS5 price changes", url: SONY_PRICES, description: "PS5 $649.99, Digital Edition $599.99, PS5 Pro $899.99 from April 2, 2026." },
    { type: "external", label: "Xbox Wire: console price update", url: XBOX_PRICES, description: "Xbox console prices up from August 1, 2026." },
    { type: "external", label: "Microsoft Store: Xbox consoles", url: STORE, description: "Series X $799.99 and Digital Edition $749.99." },
    { type: "external", label: "Microsoft Store: Xbox Series X", url: SERIES_X, description: "12 teraflops, 16GB GDDR6, 1TB SSD, 4K up to 120 FPS, 4K UHD Blu-ray." },
  ],
  metaTitle: "PS6 vs Xbox Series X: Is the PS6 Out Yet?",
});

BUILT.metadata.metaDescription =
  "Sony hasn't announced the PS6's price, specs or release date. What we know, and how the $799.99 Xbox Series X compares with the PS5 and PS5 Pro you can buy now.";

export const PS6_VS_XBOX_SERIES_X: EditorialComparison = BUILT;
