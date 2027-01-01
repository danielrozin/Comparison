import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Hermès vs Louis Vuitton, new page, 1 January 2027.
 * Sources, read 1 January 2027:
 * - Hermès results releases: 2025 (February 12, 2026), 2023 with 2022 figures (February 9, 2024),
 *   nine months 2026 (October 22, 2026). Revenue and recurring operating income, EUR million:
 *   2022 11,602 / 4,697; 2023 13,427 / 5,650; 2024 15,170 / 6,150; 2025 16,002 / 6,569.
 * - Hermès 2025 universal registration document: 294 stores (43 in the US), 79 production and
 *   training sites, 55% made in-house and exclusive workshops, 75% made in France, founded 1837.
 * - LVMH results releases: Fashion & Leather Goods revenue and profit from recurring operations,
 *   EUR million: 2022 38,648 / 15,709; 2023 42,169 / 16,836; 2024 41,060 / 15,230; 2025 37,770 / 13,209.
 * - LVMH 2025 universal registration document: Louis Vuitton's 29 leather goods workshops.
 * - hermes.com/us and us.louisvuitton.com: US prices, store-only bags, purchase limits, repairs.
 * LVMH does not break out Louis Vuitton's own sales or store count, so the division stands in and
 * the text says so. No current US price was readable for an Hermès tote, so none is given.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const HERMES = "hermes";
const LV = "louis-vuitton";

const SOURCES = [
  {
    name: "Hermès: 2025 full-year results",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-02/1770842738/hermes_20260212_pr_2025fullyearresults_va.pdf",
    description: "Sales and recurring operating income for 2025 and 2024, and sales by product line.",
  },
  {
    name: "Hermès: 2023 full-year results",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2024-02/1707422069/hermes_20240209_pr_2023fullyearresults_va.pdf",
    description: "Sales and recurring operating income for 2023 and 2022.",
  },
  {
    name: "Hermès: third quarter 2026 revenue",
    url: "https://finance.hermes.com/en/publications/third-quarter-2026-revenue/",
    description: "Sales for the first nine months of 2026 and the 25th leather workshop, October 22, 2026.",
  },
  {
    name: "Hermès: 2025 universal registration document",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-04/1777391712/260320_hermes_urd2025_en.pdf",
    description: "Store count, production sites, in-house and made-in-France shares, and company history.",
  },
  {
    name: "Hermès: circular economy and repairs",
    url: "https://finance.hermes.com/en/circular-economy/",
    description: "Number of repairs in 2025 and number of repair workshops.",
  },
  {
    name: "Hermès US: product availability FAQ",
    url: "https://www.hermes.com/us/en/faq/products/availability/",
    description: "Birkin, Kelly and Constance bags are sold only in stores.",
  },
  {
    name: "Hermès US: Calvi card holder",
    url: "https://www.hermes.com/us/en/product/calvi-card-holder-H044166CK28/",
    description: "US price, material and country of manufacture.",
  },
  {
    name: "Hermès US: Rewilding Nature scarf 90",
    url: "https://www.hermes.com/us/en/product/rewilding-nature-scarf-90-H004297Sv08/",
    description: "US price, material and country of manufacture.",
  },
  {
    name: "LVMH: 2025 full-year results",
    url: "https://www.lvmh.com/en/publications/solid-performance-in-a-disrupted-global-economic-and-geopolitical-environment",
    description: "Fashion & Leather Goods sales and profit for 2025 and 2024.",
  },
  {
    name: "LVMH: 2023 full-year results",
    url: "https://www.lvmh.com/en/publications/2023-new-record-year-for-lvmh",
    description: "Fashion & Leather Goods sales and profit for 2023 and 2022.",
  },
  {
    name: "LVMH: third quarter 2026 revenue",
    url: "https://www.lvmh.com/en/publications/continued-growth-in-the-third-quarter-of-2026",
    description: "Fashion & Leather Goods sales for the first nine months of 2026.",
  },
  {
    name: "LVMH: 2025 universal registration document",
    url: "https://urd.lvmh.com/en/2025",
    description: "Louis Vuitton's leather goods workshops by country and its use of outside manufacturers.",
  },
  {
    name: "LVMH: Louis Vuitton",
    url: "https://www.lvmh.com/en/our-maisons/fashion-leather-good/louis-vuitton",
    description: "Founding in Paris in 1854 and the Monogram canvas of 1896.",
  },
  {
    name: "Louis Vuitton US: Neverfull MM",
    url: "https://us.louisvuitton.com/eng-us/products/neverfull-mm-monogram-nvprod5350101v/M46975",
    description: "US price, size, materials and where it is made.",
  },
  {
    name: "Louis Vuitton US: Monogram Card Holder",
    url: "https://us.louisvuitton.com/eng-us/products/card-holder-monogram-000931/M60703",
    description: "US price and materials.",
  },
  {
    name: "Louis Vuitton US: Monogram Silhouette Square 90",
    url: "https://us.louisvuitton.com/eng-us/products/monogram-silhouette-square-90-s00-nvprod6520147v/M97189",
    description: "US price, size and material of a silk scarf.",
  },
  {
    name: "Louis Vuitton US: legal notices",
    url: "https://us.louisvuitton.com/eng-us/legal-notices",
    description: "Purchase limits on leather goods for online and telephone orders.",
  },
  {
    name: "Louis Vuitton US: outlets and sales",
    url: "https://us.louisvuitton.com/eng-us/louis-vuitton-outlet",
    description: "Louis Vuitton's statement that it has no outlets and never marks down prices.",
  },
  {
    name: "Louis Vuitton US: repairs",
    url: "https://us.louisvuitton.com/eng-us/stories/louis-vuitton-repairs",
    description: "Number of repair ateliers and repair staff.",
  },
  {
    name: "Louis Vuitton US: repair services FAQ",
    url: "https://us.louisvuitton.com/eng-us/faq/services/what-repair-services-does-louis-vuitton-offer",
    description: "How repairs work and how long they can take.",
  },
];

const SHORT_ANSWER =
  "Hermès is the higher-end brand of the two: a silk scarf costs $660 against $520, a card holder $540 against $295, and its Birkin and Kelly bags are sold only in stores. Pick Louis Vuitton if you want a well-known canvas bag with a listed price, such as the $2,240 Neverfull MM tote.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Hermès charges 27% more for a 90 cm silk scarf and 83% more for a card holder, though its card holder is goatskin and Louis Vuitton's is coated canvas.
- You can't buy a Birkin, Kelly or Constance on hermes.com. Louis Vuitton lists its bags online but caps how many you can order.
- In 2022, Hermès and LVMH's fashion division kept about the same profit from each €100 of sales. In 2025, Hermès kept €41 and the LVMH division €35.
- Hermès reports more than 96,000 repairs in 2025. Louis Vuitton says a repair can take up to six weeks.

## Prices side by side

| | Hermès | Louis Vuitton |
| --- | --- | --- |
| Silk scarf, 90 cm | $660, Rewilding Nature scarf 90 | $520, Monogram Silhouette Square 90 |
| Card holder | $540, Calvi, goatskin | $295, Card Holder, Monogram coated canvas |
| Tote | No current price found | $2,240, Neverfull MM, Monogram coated canvas |

*Table: U.S. prices on each brand's own site, January 2027, before tax, read on January 1. All three Louis Vuitton pieces were out of stock online that day.*

The scarf is the fairest match, since both are square silk scarves of the same size. The Neverfull MM measures 18.5 by 11 by 5.5 inches and has cowhide trim.

## Which bags you can actually buy

**Hermès:** the Kelly, Birkin and Constance are "sold exclusively in Hermès stores." Each store picks its own assortment, so the same bag may be in one city and not in another. Hermès suggests asking your local store, and its US availability FAQ gives no waiting time. Hermès had 43 stores in the United States at the end of 2025, out of 294 worldwide.

**Louis Vuitton:** bags are listed online with prices, though a listed bag isn't always in stock. For online and phone orders, you can buy at most 3 leather goods a day, 6 in four weeks and 12 in twelve months, small leather goods included. Don't wait for a discount: the brand says it never has sales and has no outlets.

## Where they are made

Hermès says 75% of its objects are made in France and 55% come from in-house and exclusive workshops. It opened its 25th leather goods workshop in April 2026.

Louis Vuitton has 29 leather goods workshops: 18 in France, 4 in Spain, 4 in the United States and 3 in Italy. They make most of its leather goods, and outside manufacturers fill in the rest. If a French label matters to you, look inside the bag first, because a Neverfull can come from France, Spain, Italy or the United States.

Both began as craft workshops. Thierry Hermès opened a harness workshop in 1837. Louis Vuitton was founded in Paris in 1854, and its Monogram canvas dates from 1896.

## Repairs

Hermès runs fifteen repair workshops and will look at almost anything it made, from a bag zipper to a silk scarf. A store gives you an estimate and a timeline.

Louis Vuitton has 12 repair ateliers and 1,200 artisans and specialists. You can start at any store or in its app, which gives you a free shipping label. Faults in the workmanship may be fixed free. Otherwise, the price depends on the item's condition and the work it needs.

## Profit kept from each €100 of sales

| Year | Hermès sales | Hermès profit | Kept per €100 | LVMH division sales | LVMH division profit | Kept per €100 |
| --- | --- | --- | --- | --- | --- | --- |
| 2022 | 11,602 | 4,697 | €40 | 38,648 | 15,709 | €41 |
| 2023 | 13,427 | 5,650 | €42 | 42,169 | 16,836 | €40 |
| 2024 | 15,170 | 6,150 | €41 | 41,060 | 15,230 | €37 |
| 2025 | 16,002 | 6,569 | €41 | 37,770 | 13,209 | €35 |

*Table: Full-year sales and recurring operating profit in millions of euros, 2022 to 2025. Our calculation: profit divided by sales, times 100, rounded to the euro.*

LVMH doesn't break out Louis Vuitton's own sales, so these are for its whole Fashion & Leather Goods division, which holds several brands. Louis Vuitton alone may look different.

Over those three years, Hermès sales grew 38% and the LVMH division's fell 2%. The gap stayed open in 2026: in the first nine months, Hermès reached €12.3 billion, up 6% at constant exchange rates, while the LVMH division had €26.4 billion, down 2% on an organic basis.

What that means for you: sales at Hermès are still growing, so there's no sign that its store-only bags will get easier to find.

## Who should pick which

- **Pick Hermès if** you want the more expensive brand for leather or silk, and don't mind asking in a store for its famous bags.
- **Pick Louis Vuitton if** you want to see the price and choose a canvas bag from home.
- **Start with Hermès silk if** you want the brand without hunting for a bag: its US site lists 90 cm scarves at $660.
- **Start with Louis Vuitton's card holder if** $295 is closer to your budget.

See also [Gucci vs Louis Vuitton](/compare/gucci-vs-louis-vuitton) and [Chanel vs Hermès](/compare/chanel-vs-hermes).`;

const BUILT = buildEditorialComparison({
  slug: "hermes-vs-louis-vuitton",
  title: "Hermès vs Louis Vuitton",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Hermès is the higher-end brand: it costs more for similar small pieces, and its Birkin and Kelly bags are sold only in stores. Louis Vuitton is the better pick if you want a canvas bag with a listed price that you can choose from home.\n\nU.S. prices as of January 2027.",
  category: "brands",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: HERMES,
      slug: HERMES,
      name: "Hermès",
      shortDesc: "French house founded in 1837, known for leather goods and silk, with 294 stores and €16.0 billion in 2025 sales.",
      imageUrl: null,
      entityType: "brand",
      position: 0,
      pros: ["75% of its objects are made in France", "More than 96,000 repairs in 2025", "Silk scarves and card holders are on its US site"],
      cons: ["Birkin, Kelly and Constance bags are sold only in stores", "Costs more: $660 for a 90 cm silk scarf", "No waiting time given for its best-known bags"],
      bestFor: "Leather and silk at the top of the price range",
    },
    {
      id: LV,
      slug: LV,
      name: "Louis Vuitton",
      shortDesc: "French house founded in 1854 and owned by LVMH, known for Monogram canvas bags and trunks.",
      imageUrl: null,
      entityType: "brand",
      position: 1,
      pros: ["Bags are listed online with prices", "Card holder from $295", "Repairs through any store or its app"],
      cons: ["Never has sales or outlets", "Caps leather goods at 3 a day for online and phone orders", "Repairs can take up to six weeks"],
      bestFor: "Canvas bags with a listed price",
    },
  ],
  keyDifferences: [
    { label: "Silk scarf, 90 cm", entityAValue: "$660", entityBValue: "$520", winner: "b" },
    { label: "Card holder", entityAValue: "$540, goatskin", entityBValue: "$295, coated canvas", winner: "b" },
    { label: "Best-known bags", entityAValue: "Birkin and Kelly, stores only", entityBValue: "Neverfull MM, $2,240, listed online" },
    { label: "Where it's made", entityAValue: "75% of objects made in France", entityBValue: "Leather goods from France, Spain, Italy and the U.S." },
    { label: "Repair network", entityAValue: "15 repair workshops", entityBValue: "12 repair ateliers", winner: "a" },
    { label: "Profit kept per €100 of sales, 2025", entityAValue: "€41", entityBValue: "€35, LVMH's whole fashion division", winner: "a" },
  ],
  attributes: [
    textAttr("founded", "Founded", "Brand", HERMES, LV, "1837", "1854, Paris"),
    textAttr("owner", "Owner", "Brand", HERMES, LV, "Hermès International", "LVMH"),
    textAttr("scarf", "90 cm silk scarf", "Price", HERMES, LV, "$660", "$520"),
    textAttr("card-holder", "Card holder", "Price", HERMES, LV, "$540, goatskin", "$295, coated canvas"),
    textAttr("tote", "Tote", "Price", HERMES, LV, "No current price found", "$2,240, Neverfull MM"),
    textAttr("buying", "How you buy the best-known bags", "Buying", HERMES, LV, "In stores only", "Stores, online or phone"),
    textAttr("limits", "Purchase limits", "Buying", HERMES, LV, "Reserves the right to set them", "3 leather goods a day, 12 in twelve months"),
    textAttr("workshops", "Leather goods workshops", "Making", HERMES, LV, "25, since April 2026", "29, in four countries"),
    textAttr("repairs", "Repairs", "Care", HERMES, LV, "15 workshops, more than 96,000 repairs in 2025", "12 ateliers, up to six weeks"),
    textAttr("sales", "2025 sales", "Business", HERMES, LV, "€16.0 billion", "Not published; LVMH's fashion division: €37.8 billion"),
  ],
  faqs: [
    {
      question: "Is Hermès more expensive than Louis Vuitton?",
      answer:
        "Yes, on the pieces we could match in January 2027. A 90 cm silk scarf is $660 at Hermès and $520 at Louis Vuitton. A card holder is $540 in goatskin at Hermès and $295 in coated canvas at Louis Vuitton.",
    },
    {
      question: "Is Hermès higher end than Louis Vuitton?",
      answer:
        "Yes, if you go by price and how hard the bags are to buy. Hermès costs more for a similar silk scarf, and it sells the Birkin, Kelly and Constance only in its stores. Louis Vuitton lists its bags online.",
    },
    {
      question: "Can you buy a Birkin online?",
      answer:
        "No. Hermès says the Kelly, Birkin and Constance are sold exclusively in Hermès stores. Each store chooses its own assortment, so ask your local store what it has.",
    },
    {
      question: "Does Louis Vuitton ever go on sale?",
      answer:
        "No. Louis Vuitton says it never has sales, never marks down its prices and has no outlet stores. It warns that discounted items found online may well be counterfeit.",
    },
    {
      question: "Where are Louis Vuitton bags made?",
      answer:
        "Louis Vuitton has 29 leather goods workshops: 18 in France, 4 in Spain, 4 in the United States and 3 in Italy. They make most of its leather goods, with outside manufacturers adding to that.",
    },
    {
      question: "Are Hermès and Louis Vuitton owned by the same company?",
      answer:
        "No. Louis Vuitton belongs to LVMH. Hermès is its own listed company, Hermès International, with €16.0 billion in sales in 2025.",
    },
  ],
  relatedComparisons: [
    { slug: "gucci-vs-louis-vuitton", title: "Gucci vs Louis Vuitton", category: "brands" },
    { slug: "chanel-vs-hermes", title: "Chanel vs Hermès", category: "brands" },
    { slug: "nike-vs-adidas", title: "Nike vs Adidas", category: "brands" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Hermès for higher-end leather and silk; Louis Vuitton for canvas bags with a listed price.",
    keyFact: "90 cm silk scarf: $660 at Hermès, $520 at Louis Vuitton. Birkin and Kelly bags: Hermès stores only.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 48,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Hermès vs Louis Vuitton: Which Is Higher End?",
});

BUILT.metadata.metaDescription =
  "Hermès is higher end: a silk scarf is $660 vs $520 at Louis Vuitton, and Birkins are sold only in stores. Compare prices, repairs and where bags are made.";

export const HERMES_VS_LOUIS_VUITTON: EditorialComparison = BUILT;
