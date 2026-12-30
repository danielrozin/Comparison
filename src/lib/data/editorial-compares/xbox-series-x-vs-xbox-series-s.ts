import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Xbox Series X vs Xbox Series S, opened 26 December 2026 (daily build 7).
 * Demand: "xbox series s vs x" 12,100 and "xbox series x vs series s" 9,900 US searches a month,
 * KD 37-40 (Semrush, December 2026); "xbox" 20K+ on Google Trends over Christmas.
 * Sources:
 * - news.xbox.com, June 25, 2026: prices up worldwide on August 1, 2026, by US$100 on 512 GB models and
 *   US$150 on 1 TB models; the 2 TB model is being retired.
 * - microsoft.com Xbox consoles store (read October 24, 2026, after the rise): Series S $499.99,
 *   Series S 1TB $599.99, Series X 1TB Digital Edition $749.99, Series X from $799.99.
 * - microsoft.com Series X page: 12 TFLOPS (52 CUs at 1.825 GHz), 16GB GDDR6, 4K, up to 120 FPS,
 *   1 TB SSD, 4K UHD Blu-ray drive; Series S page: 4 TFLOPS (20 CUs at 1.565 GHz), 10GB GDDR6,
 *   1440p, up to 120 FPS, 512GB or 1TB, all-digital, 4.25 lb.
 * - xbox.com/consoles/compare (read December 25, 2026): line-up and sizes, Series X 9.8 lb.
 * The Microsoft Store copies are from October; the June post's increases match them, and a news
 * search on December 26 found no later US list-price change. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-26T00:00:00Z";

const PRICE_POST = "https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/";
const STORE = "https://www.microsoft.com/en-us/store/b/XBOXconsoles";
const SERIES_X = "https://www.microsoft.com/en-us/d/xbox-series-x/8wj714n3rbtl";
const SERIES_S = "https://www.microsoft.com/en-us/d/xbox-series-s/942j774tp9jn";
const COMPARE = "https://www.xbox.com/en-US/consoles/compare";

const SHORT_ANSWER =
  "Get the Xbox Series S if you play on a 1080p or 1440p screen and buy games digitally: it starts at $499.99 and plays the same Xbox games. Get the Series X if you have a 4K TV or buy games on disc: it has three times the graphics power, 16GB of memory and a disc drive, from $799.99. Prices are Microsoft Store US prices since the August 1, 2026 increase.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Xbox raised console prices on August 1, 2026: $100 more on 512GB models and $150 more on 1TB models.
- Series S: $499.99 with 512GB, $599.99 with 1TB. Both are all-digital.
- Series X: $749.99 for the 1TB Digital Edition, $799.99 with a 4K Blu-ray drive.
- Series X: 12 teraflops, 16GB of memory, aimed at 4K. Series S: 4 teraflops, 10GB, aimed at 1440p.
- Both target up to 120 frames per second in supported games on a supported display.

## What each costs

| Console | Storage | Disc drive | Price |
| --- | --- | --- | --- |
| Xbox Series S | 512GB | No | $499.99 |
| Xbox Series S | 1TB | No | $599.99 |
| Xbox Series X Digital Edition | 1TB | No | $749.99 |
| Xbox Series X | 1TB | 4K UHD Blu-ray | $799.99 |

*Table: Microsoft Store US prices after the August 1, 2026 rise. Microsoft is retiring the 2TB Series X.*

The 1TB Series S costs $150 less than the Series X Digital Edition with the same storage. The step from the cheapest Series S to the cheapest Series X is $250.

## Power and picture

| | Series S | Series X |
| --- | --- | --- |
| Graphics | 4 teraflops, 20 compute units | 12 teraflops, 52 compute units |
| Memory | 10GB GDDR6 | 16GB GDDR6 |
| Target resolution | 1440p | 4K |
| Frame rate target | Up to 120 FPS | Up to 120 FPS |
| Weight | 4.25 lb | 9.8 lb |

On a 4K TV, the Series X gives a sharper picture in most big games. On a 1080p or 1440p monitor, the difference is much smaller, and the Series S is the better use of money.

## Who should buy which

- **Pick the Series S if** you play on a smaller screen, buy games digitally, want a small console, or are buying for a child.
- **Pick the Series X if** you have a 4K TV, buy games or watch films on disc, or want the most power from an Xbox.

See also [PS5 vs Xbox Series X](/compare/ps5-vs-xbox-series-x), [PS5 Pro vs Xbox Series X](/compare/ps5-pro-vs-xbox-series-x) and [PS5 vs PS5 Pro](/compare/ps5-vs-ps5-pro), or read [PS5 or Xbox: which console to buy](/blog/ps5-or-xbox).`;

const BUILT = buildEditorialComparison({
  slug: "xbox-series-x-vs-xbox-series-s",
  title: "Xbox Series X vs Xbox Series S",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The Series S is the better buy for 1080p or 1440p screens and digital games, from $499.99. The Series X is worth $250 more if you play on a 4K TV or want a disc drive, with three times the graphics power and 16GB of memory.\n\nPrices are Microsoft Store US prices since August 1, 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "xbox-series-x",
      slug: "xbox-series-x",
      name: "Xbox Series X",
      shortDesc: "Microsoft's 4K Xbox with 12 teraflops; $799.99 with a disc drive, $749.99 digital (since August 2026).",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "12 teraflops and 16GB of memory",
        "Aimed at 4K, up to 120 FPS",
        "4K UHD Blu-ray drive on the $799.99 model",
      ],
      cons: [
        "$250 more than the Series S",
        "9.8 lb and large",
        "Digital Edition has no disc drive",
      ],
      bestFor: "4K TVs and disc buyers",
    },
    {
      id: "xbox-series-s",
      slug: "xbox-series-s",
      name: "Xbox Series S",
      shortDesc: "Microsoft's small all-digital Xbox; $499.99 with 512GB or $599.99 with 1TB (since August 2026).",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "From $499.99",
        "Plays the same Xbox games",
        "4.25 lb and compact",
      ],
      cons: [
        "Aimed at 1440p, not 4K",
        "No disc drive",
        "512GB fills up fast",
      ],
      bestFor: "Smaller screens, digital games and kids",
    },
  ],
  keyDifferences: [
    { label: "Price", entityAValue: "$799.99 ($749.99 digital)", entityBValue: "$499.99 ($599.99 with 1TB)", winner: "tie" },
    { label: "Graphics", entityAValue: "12 teraflops", entityBValue: "4 teraflops", winner: "tie" },
    { label: "Target resolution", entityAValue: "4K", entityBValue: "1440p", winner: "tie" },
    { label: "Disc drive", entityAValue: "Yes, except Digital Edition", entityBValue: "No", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Price (US)", "Pricing", "xbox-series-x", "xbox-series-s", "$799.99; Digital Edition $749.99", "$499.99 (512GB); $599.99 (1TB)"),
    textAttr("gpu", "Graphics", "Performance", "xbox-series-x", "xbox-series-s", "12 teraflops, 52 compute units", "4 teraflops, 20 compute units"),
    textAttr("memory", "Memory", "Performance", "xbox-series-x", "xbox-series-s", "16GB GDDR6", "10GB GDDR6"),
    textAttr("resolution", "Target resolution", "Performance", "xbox-series-x", "xbox-series-s", "4K", "1440p"),
    textAttr("storage", "Storage", "Hardware", "xbox-series-x", "xbox-series-s", "1TB", "512GB or 1TB"),
    textAttr("weight", "Weight", "Design", "xbox-series-x", "xbox-series-s", "9.8 lb", "4.25 lb"),
  ],
  faqs: [
    {
      question: "How much are the Xbox Series X and Series S?",
      answer:
        "At the Microsoft Store in the US, the Series S is $499.99 with 512GB or $599.99 with 1TB. The Series X is $749.99 for the Digital Edition and $799.99 with a disc drive. Prices since the August 1, 2026 increase.",
    },
    {
      question: "Why did Xbox consoles go up in price?",
      answer:
        "Xbox raised console prices worldwide on August 1, 2026, by $100 on 512GB models and $150 on 1TB models, and said it would retire the 2TB Series X.",
    },
    {
      question: "Can the Xbox Series S play 4K?",
      answer:
        "Microsoft aims the Series S at 1440p gaming. For 4K gaming, the Series X has 12 teraflops of graphics power, three times the Series S's 4 teraflops, and 16GB of memory.",
    },
    {
      question: "Do the Series X and Series S play the same games?",
      answer:
        "Yes, current Xbox games run on both. The Series S needs digital copies because it has no disc drive, and games usually run at a lower resolution on it.",
    },
    {
      question: "Does the Xbox Series S have a disc drive?",
      answer:
        "No, both Series S models are all-digital. The only Xbox with a disc drive is the $799.99 Series X, which plays 4K UHD Blu-ray.",
    },
  ],
  relatedComparisons: [
    { slug: "ps5-vs-xbox-series-x", title: "PS5 vs Xbox Series X", category: "technology" },
    { slug: "ps5-pro-vs-xbox-series-x", title: "PS5 Pro vs Xbox Series X", category: "technology" },
    { slug: "ps5-vs-ps5-pro", title: "PS5 vs PS5 Pro", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The Series S for smaller screens and digital games; the Series X for 4K TVs and discs.",
    keyFact: "Series S from $499.99, 4 teraflops, 1440p; Series X from $799.99 with a disc drive, 12 teraflops, 4K.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 24,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "Xbox Wire: Updated Xbox console prices (June 25, 2026)", url: PRICE_POST },
      { name: "Microsoft Store: Xbox consoles", url: STORE },
      { name: "Microsoft Store: Xbox Series X", url: SERIES_X },
      { name: "Microsoft Store: Xbox Series S", url: SERIES_S },
      { name: "Xbox: Compare Series X and Series S", url: COMPARE },
    ],
  },
  resources: [
    { type: "external", label: "Xbox Wire: Updated Xbox console prices (June 25, 2026)", url: PRICE_POST, description: "From August 1, 2026: $100 more on 512GB models, $150 more on 1TB models; 2TB model retired." },
    { type: "external", label: "Microsoft Store: Xbox consoles", url: STORE, description: "Series S $499.99 and $599.99; Series X Digital $749.99; Series X from $799.99." },
    { type: "external", label: "Microsoft Store: Xbox Series X", url: SERIES_X, description: "12 teraflops, 16GB GDDR6, 4K, up to 120 FPS, 1TB, 4K UHD Blu-ray." },
    { type: "external", label: "Microsoft Store: Xbox Series S", url: SERIES_S, description: "4 teraflops, 10GB GDDR6, 1440p, up to 120 FPS, 512GB or 1TB, all-digital." },
    { type: "external", label: "Xbox: Compare Series X and Series S", url: COMPARE, description: "Current models, storage, sizes and weights." },
  ],
  metaTitle: "Xbox Series X vs Series S: Worth $250 More?",
});

BUILT.metadata.metaDescription =
  "Xbox Series X vs Series S at Microsoft's prices since August 2026: $799.99 vs $499.99. Power, 4K vs 1440p, disc drive, storage and which one to buy.";

export const XBOX_SERIES_X_VS_XBOX_SERIES_S: EditorialComparison = BUILT;
