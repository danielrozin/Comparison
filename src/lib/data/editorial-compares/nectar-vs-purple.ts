import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Nectar vs Purple, rebuilt 31 December 2026 from the hidden-pages queue (8 of 10) and unhidden.
 * The DB row gave "2025" prices ($599-$799 vs $1,399-$1,699), firmness scores out of 10, edge-support
 * grades and star ratings with review counts, none sourced.
 * Demand: "nectar vs purple" about 1,600 US searches a month, KD 12 (Semrush, Dec 26 2026).
 * Original publish date kept; entity slugs kept from the DB row.
 * Sources (makers' own pages, read Dec 30-31, 2026):
 * - nectarsleep.com/mattress: Nectar Classic 12" memory foam, queen $699; layers: cooling cover, 1"
 *   memory foam, 3" support foam, 8" base foam; Nectar calls it firm; NectarCool upgrade $99;
 *   365-night trial; CertiPUR-US; free shipping and free returns in the contiguous U.S.
 * - nectarsleep.com/l/nectar-mattress-warranty: Forever Warranty, replacement for the first 10 years,
 *   repair or replace after; $50 each way unless a defect is confirmed; sag over 1.5".
 * - nectarsleep.com/white-glove-service: $199 for up to two items, old mattress removed.
 * - purple.com/mattresses and the Purple Mattress page: queen $1,199 (was $1,599); 9.25" tall; 2"
 *   GelFlex Grid; Restore Hybrid queen $2,299, 11.5", medium, GelFlex over 8" coils; 10-year
 *   warranty; free shipping.
 * - purple.com/returns: 100 days from delivery, at least 21 nights, refund less discounts and transport
 *   charges, one exchange.
 * - purple.com/blog/purple-mattress-differences: Purple Mattress medium-firm.
 * Not found: when either sale ends, Purple's return transport charge, the Purple Mattress's own layer list.
 * winnerName null. No affiliate links, no star ratings.
 */

const PUBLISHED = "2026-04-26T07:07:22.271Z";
const UPDATED = "2026-12-31T00:00:00Z";

const NECTAR = "nectar-memory-foam-mattress";
const PURPLE = "purple-hybrid-mattress";

const NECTAR_CLASSIC = "https://www.nectarsleep.com/mattress/";
const NECTAR_WARRANTY = "https://www.nectarsleep.com/l/nectar-mattress-warranty";
const NECTAR_WHITE_GLOVE = "https://www.nectarsleep.com/white-glove-service";
const PURPLE_LINEUP = "https://purple.com/mattresses";
const PURPLE_RETURNS = "https://purple.com/returns";
const PURPLE_FEEL = "https://purple.com/blog/purple-mattress-differences";

const SHORT_ANSWER =
  "Pick the Nectar Classic for price and a long trial: a queen is $699, you get 365 nights to try it, and returns are free in the contiguous U.S. Pick Purple if you want its GelFlex Grid instead of memory foam: the Purple Mattress queen is $1,199 on sale, with 100 days to return it and transport charges taken off the refund. Prices as listed by Nectar and Purple on December 31, 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- **Price:** Nectar Classic queen $699. Purple Mattress queen $1,199, marked down from $1,599. Purple's Restore Hybrid queen is $2,299.
- **Feel:** Nectar calls the Classic firm, with a layer of memory foam on top. Purple's GelFlex Grid is a stretchy grid of columns; Purple rates its Purple Mattress medium-firm.
- **Trial:** Nectar gives 365 nights and free returns. Purple gives 100 days, asks you to sleep on it for at least 21 nights, and takes transport charges off the refund.
- **Warranty:** Nectar's Forever Warranty replaces the mattress for the first 10 years and repairs or replaces it after. Purple's warranty runs 10 years.

## Specs compared

| Queen | Nectar Classic | Purple Mattress |
| --- | --- | --- |
| Price | $699 | $1,199 (list $1,599) |
| Height | 12 inches | 9.25 inches |
| Comfort layer | 1" memory foam under a cooling cover | 2" GelFlex Grid |
| Feel, as the maker rates it | Firm | Medium-firm |
| Trial | 365 nights | 100 days, at least 21 nights |
| Returns | Free in the contiguous U.S. | Refund minus transport charges |
| Warranty | Forever: replaced for 10 years, then repaired or replaced | 10 years |

*Table: Nectar's and Purple's own sites, December 31, 2026. Both were running sales; sale end dates weren't given.*

## Cooling and feel

Nectar's Classic has a cover with cooling fibers over 1 inch of memory foam, 3 inches of support foam and 8 inches of base foam. A NectarCool cover is a $99 upgrade.

Purple's top layer is its GelFlex Grid, 2 inches on the Purple Mattress. Purple says the grid is breathable and cradles pressure points. If you want coils under it, the Restore Hybrid puts 2 inches of grid over 8 inches of coils, 11.5 inches in all, with a medium feel.

## Trial, returns and delivery

Nectar gives you a full year from delivery, and returns are free in the contiguous U.S. Shipping is free there too; white glove setup costs $199 for up to two items and includes removing your old mattress.

Purple gives 100 calendar days from delivery. You must sleep on it for at least 21 nights first, the mattress must be clean with its law tag, and the refund is the price you paid minus transport charges. Purple allows one exchange. Shipping is free.

## Who should pick which

- **Pick the Nectar Classic if** you want the lowest price, a year to decide, or a firmer memory foam bed.
- **Pick the Purple Mattress if** you prefer the GelFlex Grid to memory foam and are sure enough to keep it past 21 nights.
- **Pick Purple's Restore Hybrid if** you want the grid over coils and can spend $2,299.

Also compare [Casper vs Purple](/compare/casper-vs-purple).`;

const BUILT = buildEditorialComparison({
  slug: "nectar-vs-purple",
  title: "Nectar vs Purple Mattress",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Nectar is the better value and the lower-risk buy: a queen Nectar Classic is $699, comes with a 365-night trial and free returns, and is replaced for the first 10 years under its warranty. Purple costs more ($1,199 for the Purple Mattress queen on sale) and is for people who want its GelFlex Grid rather than memory foam; its 100-day trial needs 21 nights first and keeps back transport charges.\n\nPrices and terms as listed by Nectar and Purple, December 31, 2026.",
  category: "products",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: NECTAR,
      slug: NECTAR,
      name: "Nectar Classic Memory Foam Mattress",
      shortDesc: "12-inch memory foam mattress, $699 for a queen, with a 365-night trial.",
      imageUrl: null,
      entityType: "product",
      position: 0,
      pros: ["$699 for a queen", "365-night trial, free returns", "Replaced for the first 10 years"],
      cons: ["Firm, which side sleepers may not want", "Only one feel in the Classic", "Cooling cover upgrade is $99 extra"],
      bestFor: "Buyers who want a low price and a full year to decide",
    },
    {
      id: PURPLE,
      slug: PURPLE,
      name: "Purple Mattress",
      shortDesc: "Mattress with a 2-inch GelFlex Grid, $1,199 for a queen on sale.",
      imageUrl: null,
      entityType: "product",
      position: 1,
      pros: ["GelFlex Grid instead of memory foam", "Hybrid with coils available (Restore)", "Free shipping"],
      cons: ["$500 more than the Nectar Classic", "100-day trial, 21 nights minimum", "Transport charges taken off refunds"],
      bestFor: "Sleepers who want the grid's feel and are sure they'll keep it",
    },
  ],
  keyDifferences: [
    { label: "Queen price", entityAValue: "$699", entityBValue: "$1,199 on sale", winner: "a" },
    { label: "Trial", entityAValue: "365 nights", entityBValue: "100 days, 21 nights minimum", winner: "a" },
    { label: "Returns", entityAValue: "Free in the contiguous U.S.", entityBValue: "Refund minus transport charges", winner: "a" },
    { label: "Comfort layer", entityAValue: "Memory foam", entityBValue: "GelFlex Grid", winner: "tie" },
  ],
  attributes: [
    textAttr("price", "Queen price", "Price", NECTAR, PURPLE, "$699", "$1,199 on sale, list $1,599", "a"),
    textAttr("height", "Height", "Build", NECTAR, PURPLE, "12 inches", "9.25 inches"),
    textAttr("comfort", "Comfort layer", "Build", NECTAR, PURPLE, "1\" memory foam, cooling cover", "2\" GelFlex Grid"),
    textAttr("feel", "Feel, as the maker rates it", "Build", NECTAR, PURPLE, "Firm", "Medium-firm"),
    textAttr("trial", "Sleep trial", "Buying", NECTAR, PURPLE, "365 nights", "100 days, at least 21 nights", "a"),
    textAttr("returns", "Returns", "Buying", NECTAR, PURPLE, "Free in the contiguous U.S.", "Refund minus transport charges", "a"),
    textAttr("warranty", "Warranty", "Buying", NECTAR, PURPLE, "Forever: replaced for 10 years", "10 years"),
    textAttr("delivery", "Delivery", "Buying", NECTAR, PURPLE, "Free; white glove $199", "Free shipping"),
  ],
  faqs: [
    {
      question: "Which is cheaper, Nectar or Purple?",
      answer:
        "Nectar. A queen Nectar Classic is $699, and a queen Purple Mattress is $1,199 on sale (list $1,599). Both were running sales on December 31, 2026.",
    },
    {
      question: "Which has the better trial?",
      answer:
        "Nectar: 365 nights and free returns in the contiguous U.S. Purple gives 100 days, asks for at least 21 nights first, and takes transport charges off the refund.",
    },
    {
      question: "Is Nectar or Purple firmer?",
      answer:
        "Nectar calls the Classic firm. Purple rates the Purple Mattress medium-firm and its Restore Hybrid medium.",
    },
    {
      question: "What is Purple's GelFlex Grid?",
      answer:
        "A stretchy grid of open columns that Purple uses as the top layer of every mattress, 2 inches deep on the Purple Mattress. Purple says it is breathable and cradles pressure points.",
    },
    {
      question: "What warranty do Nectar and Purple give?",
      answer:
        "Nectar's Forever Warranty replaces the mattress for the first 10 years and repairs or replaces it after that. Purple's warranty runs 10 years from purchase.",
    },
  ],
  relatedComparisons: [{ slug: "casper-vs-purple", title: "Casper vs Purple Mattresses", category: "products" }],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Nectar for price and a 365-night trial; Purple for the GelFlex Grid.",
    keyFact: "Queen: Nectar Classic $699 with 365 nights; Purple Mattress $1,199 on sale with 100 days.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-31",
    sources: [
      { name: "Nectar: Classic memory foam mattress", url: NECTAR_CLASSIC },
      { name: "Nectar: Forever Warranty", url: NECTAR_WARRANTY },
      { name: "Nectar: white glove delivery", url: NECTAR_WHITE_GLOVE },
      { name: "Purple: mattresses", url: PURPLE_LINEUP },
      { name: "Purple: returns", url: PURPLE_RETURNS },
      { name: "Purple: mattress differences", url: PURPLE_FEEL },
    ],
  },
  resources: [
    { type: "external", label: "Nectar: Classic memory foam mattress", url: NECTAR_CLASSIC, description: "Queen price, layers, firmness, cooling, trial and shipping." },
    { type: "external", label: "Nectar: Forever Warranty", url: NECTAR_WARRANTY, description: "Replacement for 10 years, then repair or replacement." },
    { type: "external", label: "Nectar: white glove delivery", url: NECTAR_WHITE_GLOVE, description: "$199 setup and old mattress removal." },
    { type: "external", label: "Purple: mattresses", url: PURPLE_LINEUP, description: "Prices, GelFlex Grid, warranty and shipping." },
    { type: "external", label: "Purple: returns", url: PURPLE_RETURNS, description: "100-day trial, 21-night minimum and refund terms." },
    { type: "external", label: "Purple: mattress differences", url: PURPLE_FEEL, description: "How firm each Purple mattress feels." },
  ],
  metaTitle: "Nectar vs Purple Mattress: Price, Trial, Feel",
});

BUILT.metadata.metaDescription =
  "A queen Nectar Classic is $699 with a 365-night trial; a queen Purple Mattress is $1,199 on sale with 100 days and the GelFlex Grid. Compare feel and returns.";

export const NECTAR_VS_PURPLE: EditorialComparison = BUILT;
