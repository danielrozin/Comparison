import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * PS5 vs PS5 Pro, refresh of the live page on 26 December 2026 (daily build 7).
 * The repo copy replaces the DB row, which gave April 2026's old prices ($499 disc, $399 digital,
 * $799 Pro), a 16.7 TFLOPS figure Sony doesn't publish, 825 GB for the disc PS5 (it's 1 TB now),
 * 8K claims and a storage ratio of +41150%.
 * Demand: "ps5 vs ps5 pro" about 14,800 US searches a month, KD 31 (Semrush, December 2026).
 * Original publish date kept from the live page's metadata; only updatedAt moves.
 * Sources, read 25-26 December 2026:
 * - blog.playstation.com, March 27, 2026: from April 2, 2026, PS5 $649.99, PS5 Digital Edition $599.99,
 *   PS5 Pro $899.99 (US suggested prices).
 * - blog.playstation.com, September 10, 2024: PS5 Pro launch November 7, 2024 at $699.99; 67% more
 *   compute units, 28% faster memory, up to 45% faster rendering, ray tracing at double and at times
 *   triple the speed; PSSR; 2 TB SSD; disc-less with the drive sold separately; Wi-Fi 7; Game Boost on
 *   8,500+ PS4 games.
 * - direct.playstation.com: PS5 Pro $899.00 and PS5 1 TB $649.00, both "Currently Unavailable";
 *   Disc Drive $79.00, works with PS5 Digital Edition and PS5 Pro; box contents.
 * - playstation.com/ps5 and /ps5/ps5-pro: 1 TB disc PS5, 825 GB Digital Edition; Pro plays at 60fps or
 *   up to 120fps with 4K output and ray tracing in compatible games.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-05-07T06:40:38.199Z";
const UPDATED = "2026-12-26T00:00:00Z";

const PRICES_2026 = "https://blog.playstation.com/2026/03/27/new-price-changes-for-ps5-ps5-pro-and-playstation-portal-remote-player/";
const PRO_LAUNCH = "https://blog.playstation.com/2024/09/10/welcome-playstation-5-pro-the-most-visually-impressive-way-to-play-games-on-playstation/";
const PRO_STORE = "https://direct.playstation.com/en-us/buy-consoles/playstation5-pro-console";
const PS5_STORE = "https://direct.playstation.com/en-us/buy-consoles/playstation5-console-1-tb";
const DISC_DRIVE = "https://direct.playstation.com/en-us/buy-accessories/disc-drive-for-ps5-digital-edition-consoles";
const PRO_PAGE = "https://www.playstation.com/en-us/ps5/ps5-pro/";

const SHORT_ANSWER =
  "Get the standard PS5 unless you play on a 4K TV and want the sharpest picture: it plays every PS5 game, includes a disc drive at $649.99, and costs $250 less than the PS5 Pro. The Pro, at $899.99, renders up to 45% faster in Sony's figures and adds 2 TB of storage and AI upscaling, but it has no disc drive. Sony's drive is $79 more. Prices are Sony's US list prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Sony raised prices on April 2, 2026: PS5 $649.99, PS5 Digital Edition $599.99, PS5 Pro $899.99.
- The Pro launched on November 7, 2024 at $699.99, so it now costs $200 more than at launch.
- Every PS5 game runs on both. Games with Pro updates look sharper or run more smoothly on the Pro.
- The Pro has no disc drive. To play discs, add Sony's $79 Disc Drive.
- The Pro has 2 TB of storage. The disc PS5 has 1 TB and the Digital Edition 825 GB.

## What each one costs

| | PS5 | PS5 Digital Edition | PS5 Pro |
| --- | --- | --- | --- |
| Sony list price | $649.99 | $599.99 | $899.99 |
| Disc drive | Built in | $79 extra | $79 extra |
| Storage | 1 TB | 825 GB | 2 TB |
| Gap to the Pro | $250 | $300 | n/a |

*Table: Sony's US suggested prices since April 2, 2026. Sony's own store lists them at $649, $599 and $899, and showed all three out of stock on December 25-26, 2026.*

If you want to play discs on the Pro, it costs $978.99 with the drive, $329 more than the disc PS5.

## What the Pro adds

Sony gives four figures for the Pro's GPU against the PS5: 67% more compute units, 28% faster memory, up to 45% faster rendering in games, and ray tracing at double, and at times triple, the speed. It also uses PlayStation Spectral Super Resolution (PSSR), an AI upscaler that sharpens the picture in supported games.

Sony says compatible games can play on the Pro at 60fps, or up to 120fps, with 4K output and ray tracing. The 120fps modes need a 120Hz TV.

The Pro also has Wi-Fi 7 and Game Boost, which can steady the frame rate of supported PS4 and PS5 games. Sony says Game Boost can apply to more than 8,500 PS4 games.

## Who should buy which

- **Pick the PS5 if** you play on a 1080p or 1440p screen, buy games on disc, or want the most games for the money.
- **Pick the PS5 Digital Edition if** you buy every game online and want the lowest price, $599.99.
- **Pick the PS5 Pro if** you have a 4K TV, mostly play big new games, and would use the extra storage.

On a TV that isn't 4K, most of the Pro's gain is hard to see, and the $250 goes further on games.

See also [PS5 Pro vs Xbox Series X](/compare/ps5-pro-vs-xbox-series-x), [PS5 vs Xbox Series X](/compare/ps5-vs-xbox-series-x) and [Xbox Series X vs Series S](/compare/xbox-series-x-vs-xbox-series-s), or read [PS5 or Xbox: which console to buy](/blog/ps5-or-xbox).`;

const BUILT = buildEditorialComparison({
  slug: "ps5-vs-ps5-pro",
  title: "PS5 vs PS5 Pro",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The standard PS5 is the better buy for most people: it plays the same games, has a disc drive and costs $649.99. The PS5 Pro is worth its $899.99 price if you play on a 4K TV and want sharper, smoother versions of enhanced games, and you don't need discs or will add Sony's $79 drive.\n\nPrices are Sony's US list prices as of December 2026.",
  category: "technology",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "ps5",
      slug: "ps5",
      name: "PS5",
      shortDesc: "Sony PlayStation 5 with a disc drive and 1 TB; $649.99 list price since April 2026.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: [
        "$250 less than the PS5 Pro",
        "Disc drive built in",
        "Plays every PS5 game",
      ],
      cons: [
        "Pro-enhanced games look sharper on the Pro",
        "Half the Pro's storage",
        "No PSSR upscaling",
      ],
      bestFor: "Most players, disc buyers and screens below 4K",
    },
    {
      id: "ps5-pro",
      slug: "ps5-pro",
      name: "PS5 Pro",
      shortDesc: "Sony PlayStation 5 Pro, all-digital with 2 TB; $899.99 list price since April 2026.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: [
        "Up to 45% faster rendering in Sony's figures",
        "PSSR AI upscaling in supported games",
        "2 TB of storage and Wi-Fi 7",
      ],
      cons: [
        "$899.99, $200 more than at launch",
        "No disc drive; Sony's is $79 extra",
        "Gains show mainly on a 4K TV",
      ],
      bestFor: "4K TV owners who play big new games",
    },
  ],
  keyDifferences: [
    { label: "List price", entityAValue: "$649.99", entityBValue: "$899.99", winner: "tie" },
    { label: "Disc drive", entityAValue: "Built in", entityBValue: "$79 extra", winner: "tie" },
    { label: "Storage", entityAValue: "1 TB", entityBValue: "2 TB", winner: "tie" },
    { label: "Rendering", entityAValue: "Standard PS5 GPU", entityBValue: "Up to 45% faster", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "List price (US)", "Pricing", "ps5", "ps5-pro", "$649.99", "$899.99"),
    textAttr("disc", "Disc drive", "Hardware", "ps5", "ps5-pro", "Built in", "Sold separately, $79"),
    textAttr("storage", "Storage", "Hardware", "ps5", "ps5-pro", "1 TB", "2 TB"),
    textAttr("gpu", "Graphics", "Performance", "ps5", "ps5-pro", "Standard PS5 GPU", "67% more compute units, up to 45% faster rendering"),
    textAttr("upscaling", "AI upscaling", "Performance", "ps5", "ps5-pro", "No", "PSSR in supported games"),
  ],
  faqs: [
    {
      question: "How much do the PS5 and PS5 Pro cost?",
      answer:
        "Sony's US list prices since April 2, 2026 are $649.99 for the PS5 with a disc drive, $599.99 for the Digital Edition and $899.99 for the PS5 Pro. Sony's own store lists them at $649, $599 and $899. Prices as of December 2026.",
    },
    {
      question: "Is the PS5 Pro worth $250 more?",
      answer:
        "Only if you play on a 4K TV and mostly play big new games with Pro updates. Sony says the Pro renders up to 45% faster and adds AI upscaling, which shows as a sharper, smoother picture. On a smaller or 1080p screen, the gain is hard to see.",
    },
    {
      question: "Does the PS5 Pro have a disc drive?",
      answer:
        "No. The PS5 Pro is all-digital. Sony's Disc Drive costs $79 and works with the PS5 Pro and the PS5 Digital Edition, which brings a Pro with a drive to $978.99.",
    },
    {
      question: "Do PS5 games run on the PS5 Pro?",
      answer:
        "Yes, every PS5 game runs on the Pro, and so do PS4 games that run on the PS5. Games with a Pro update get the biggest gain, and Game Boost can steady the frame rate of other supported games.",
    },
    {
      question: "Why did the PS5 Pro go up to $899.99?",
      answer:
        "Sony raised the prices of every PS5 model from April 2, 2026, which put the Pro at $899.99. It launched at $699.99 on November 7, 2024.",
    },
  ],
  relatedComparisons: [
    { slug: "ps5-pro-vs-xbox-series-x", title: "PS5 Pro vs Xbox Series X", category: "technology" },
    { slug: "ps5-vs-xbox-series-x", title: "PS5 vs Xbox Series X", category: "technology" },
    { slug: "xbox-series-x-vs-xbox-series-s", title: "Xbox Series X vs Xbox Series S", category: "technology" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The PS5 for most players and disc buyers; the PS5 Pro for 4K TV owners who play big new games.",
    keyFact: "PS5 $649.99 with a disc drive; PS5 Pro $899.99, all-digital, 2 TB, up to 45% faster rendering.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-26",
    sources: [
      { name: "PlayStation Blog: New price changes (March 27, 2026)", url: PRICES_2026 },
      { name: "PlayStation Blog: Welcome PlayStation 5 Pro (September 10, 2024)", url: PRO_LAUNCH },
      { name: "PlayStation Direct: PS5 Pro console", url: PRO_STORE },
      { name: "PlayStation Direct: PS5 console, 1 TB", url: PS5_STORE },
      { name: "PlayStation Direct: Disc Drive", url: DISC_DRIVE },
      { name: "PlayStation: PS5 Pro", url: PRO_PAGE },
    ],
  },
  resources: [
    { type: "external", label: "PlayStation Blog: New price changes (March 27, 2026)", url: PRICES_2026, description: "From April 2, 2026: PS5 $649.99, Digital Edition $599.99, PS5 Pro $899.99 in the US." },
    { type: "external", label: "PlayStation Blog: Welcome PlayStation 5 Pro (September 10, 2024)", url: PRO_LAUNCH, description: "67% more compute units, 28% faster memory, up to 45% faster rendering, PSSR, 2 TB, Wi-Fi 7." },
    { type: "external", label: "PlayStation Direct: PS5 Pro console", url: PRO_STORE, description: "All-digital with 2 TB; Disc Drive sold separately." },
    { type: "external", label: "PlayStation Direct: PS5 console, 1 TB", url: PS5_STORE, description: "Disc drive included, 1 TB SSD, DualSense controller." },
    { type: "external", label: "PlayStation Direct: Disc Drive", url: DISC_DRIVE, description: "$79; works with PS5 Digital Edition and PS5 Pro." },
    { type: "external", label: "PlayStation: PS5 Pro", url: PRO_PAGE, description: "60fps or up to 120fps with 4K output and ray tracing in compatible games." },
  ],
  metaTitle: "PS5 vs PS5 Pro: Is the Pro Worth $250 More?",
});

BUILT.metadata.metaDescription =
  "PS5 vs PS5 Pro at Sony's December 2026 prices: $649.99 vs $899.99. What the Pro's faster GPU, 2 TB and missing disc drive mean, and who should pay more.";

export const PS5_VS_PS5_PRO: EditorialComparison = BUILT;
