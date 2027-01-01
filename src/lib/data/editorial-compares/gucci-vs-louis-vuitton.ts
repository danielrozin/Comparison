import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Gucci vs Louis Vuitton, rebuilt 1 January 2027. None of the old figures were kept: the resale
 * percentages and average bag prices had no primary source.
 * Sources, read 1 January 2027:
 * - Kering 2025 results financial document: Gucci revenue EUR 5,992 million, recurring operating
 *   margin 16.1%, 497 directly operated stores at December 31, 2025, 92% of sales through them,
 *   about 11% of retail sales online, 49% of sales from leather goods.
 * - Kering 2024 results: Gucci 2023 revenue EUR 9,873 million, recurring operating income 3,264.
 * - Kering first-half 2026 report: 478 stores at June 30, 2026. Third quarter 2026: EUR 1,291 million.
 * - LVMH 2025 results and universal registration document: Fashion & Leather Goods revenue
 *   EUR 37,770 million, 95% retail, around 2,300 stores at December 31, 2025.
 * - gucci.com/us and us.louisvuitton.com: US prices, outlets, purchase limits, repairs, origin.
 * LVMH does not break out Louis Vuitton's own sales or store count, and the text says so.
 * winnerName null.
 */

const PUBLISHED = "2025-06-01T00:00:00.000Z";
const UPDATED = "2027-01-01T00:00:00Z";

const GUCCI = "gucci";
const LV = "louis-vuitton";

const SOURCES = [
  {
    name: "Kering: 2025 results, financial document",
    url: "https://www.kering.com/api/download-file/?path=Kering_2025_Results_Financial_Document_975124ec5f.pdf",
    description: "Gucci's 2025 sales, margin, store count, share of sales in its own stores and product mix.",
  },
  {
    name: "Kering: 2024 annual results",
    url: "https://www.kering.com/api/download-file/?path=Kering_Press_Release_Annual_Results_2024_110225_d0961a25d1.pdf",
    description: "Gucci's sales and recurring operating income for 2024 and 2023.",
  },
  {
    name: "Kering: first-half 2026 report",
    url: "https://www.kering.com/api/download-file/?path=02_First_Half_Report_2026_EN_d6129bcfad.pdf",
    description: "Gucci's store count on June 30, 2026.",
  },
  {
    name: "Kering: third quarter 2026 revenue",
    url: "https://www.kering.com/en/news/revenue-for-the-3rd-quarter-of-2026/",
    description: "Gucci's third-quarter sales, October 2026.",
  },
  {
    name: "Kering: Italy, a key territory",
    url: "https://www.kering.com/en/group/kering-highlights/italy-a-key-territory-for-kering/",
    description: "Gucci ArtLab: size, opening year and staff.",
  },
  {
    name: "Kering: Gucci",
    url: "https://www.kering.com/en/houses/fashion-and-leather-goods/gucci/",
    description: "Founding in Florence in 1921 and house milestones.",
  },
  {
    name: "LVMH: 2025 full-year results",
    url: "https://www.lvmh.com/en/publications/solid-performance-in-a-disrupted-global-economic-and-geopolitical-environment",
    description: "Fashion & Leather Goods sales for 2025.",
  },
  {
    name: "LVMH: 2024 full-year results",
    url: "https://www.lvmh.com/en/publications/lvmh-achieves-a-solid-performance-despite-an-unfavorable-global-economic-environment",
    description: "Fashion & Leather Goods sales for 2024 and 2023.",
  },
  {
    name: "LVMH: third quarter 2026 revenue",
    url: "https://www.lvmh.com/en/publications/continued-growth-in-the-third-quarter-of-2026",
    description: "Fashion & Leather Goods organic growth in the third quarter of 2026.",
  },
  {
    name: "LVMH: 2025 universal registration document",
    url: "https://urd.lvmh.com/en/2025",
    description: "Fashion & Leather Goods stores and retail share, and Louis Vuitton's workshops.",
  },
  {
    name: "LVMH: Louis Vuitton",
    url: "https://www.lvmh.com/en/our-maisons/fashion-leather-good/louis-vuitton",
    description: "Founding in Paris in 1854.",
  },
  {
    name: "Gucci US: Ophidia medium tote bag",
    url: "https://www.gucci.com/us/en/pr/women/handbags/shoulder-bags-for-women/ophidia-medium-tote-bag-p-836849FAE0J9867",
    description: "US price, size, materials and country of manufacture.",
  },
  {
    name: "Gucci US: card holders",
    url: "https://www.gucci.com/us/en/pr/women/wallets-and-small-accessories-for-women/card-holders-for-women/ophidia-card-case-p-52315996IWG8745",
    description: "US prices of card cases, including the Ophidia card case.",
  },
  {
    name: "Gucci US: Printed Flora silk twill carré",
    url: "https://www.gucci.com/us/en/pr/women/accessories-for-women/silks-and-scarves-for-women/square-scarves-for-women/printed-flora-silk-twill-carre-p-8234863G0019888",
    description: "US price, size and country of manufacture of a silk scarf.",
  },
  {
    name: "Gucci US: outlet stores",
    url: "https://www.gucci.com/us/en/st/capsule/gucci-outlet",
    description: "What Gucci's outlet stores sell.",
  },
  {
    name: "Gucci US: FAQ",
    url: "https://www.gucci.com/us/en/st/faq",
    description: "Where products are made, repairs and the online limit per style.",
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
    name: "Louis Vuitton US: outlets and sales",
    url: "https://us.louisvuitton.com/eng-us/louis-vuitton-outlet",
    description: "Louis Vuitton's statement that it has no outlets and never marks down prices.",
  },
  {
    name: "Louis Vuitton US: legal notices",
    url: "https://us.louisvuitton.com/eng-us/legal-notices",
    description: "Purchase limits for online and telephone orders.",
  },
  {
    name: "Louis Vuitton US: repair services FAQ",
    url: "https://us.louisvuitton.com/eng-us/faq/services/what-repair-services-does-louis-vuitton-offer",
    description: "How repairs work and how long they can take.",
  },
];

const SHORT_ANSWER =
  "Pick Louis Vuitton if you want a brand that never discounts: it has no sales and no outlets, and its card holder starts at $295. Pick Gucci if you want a cheaper canvas tote, $1,980 against $2,240, Italian-made goods, or a chance to pay less at an outlet store.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Gucci isn't cheaper across the board. Its Ophidia tote costs $260 less, but Louis Vuitton's card holder and silk scarf both cost less than Gucci's.
- Gucci runs outlet stores. Louis Vuitton says outlets claiming to sell its bags have nothing to do with it.
- Most Gucci products are made in Italy. Louis Vuitton makes leather goods in France, Spain, Italy and the United States.
- Gucci is shrinking: sales fell 39% between 2023 and 2025, and it's closing stores.

## What the same kind of item costs

| | Gucci | Louis Vuitton |
| --- | --- | --- |
| Logo canvas tote | $1,980, Ophidia medium | $2,240, Neverfull MM |
| Logo card holder | $350, Ophidia card case | $295, Monogram Card Holder |
| Silk scarf, 90 cm | $540, Printed Flora | $520, Monogram Silhouette |

*Table: U.S. prices on each brand's own site, January 2027, before tax. Louis Vuitton's three pieces were out of stock online on January 1.*

The totes aren't the same size. The Ophidia medium is 12.2 inches wide and 9.4 high. The Neverfull MM is 18.5 inches wide and 11 high, so you get a lot more bag for the extra $260.

Both are coated fabric or canvas with leather trim, not all leather. Gucci also sells cheaper card cases, from $320.

## Discounts, outlets and limits

**Gucci** has outlet stores that sell handbags, small leather goods, shoes and clothes. They aren't online, so you have to go in person. On Gucci.com you can buy up to five items per style.

**Louis Vuitton** says it "never has sales" and never marks down its prices. Online and by phone, it also caps you at 3 leather goods a day and 2 identical products in four weeks.

If you hate seeing something you bought go cheaper later, that's a real point for Louis Vuitton. If you'd rather hunt for a deal, it's a point for Gucci.

## Where they are made and repaired

Gucci opened in Florence in 1921 and still says most of its products are made in Italy. Watches come mainly from Switzerland. Its ArtLab site in Italy, opened in 2018, covers 37,000 square meters, and nearly 1,000 people work there on leather goods and shoes.

Louis Vuitton runs 29 leather goods workshops, 18 of them in France. A Neverfull can be made in France, Spain, Italy or the United States.

Both repair what they sell. Gucci takes items bought in its stores, on Gucci.com or from authorized retailers, and gives no time for bags. Louis Vuitton says to allow up to six weeks and takes requests in any store or in its app.

## Sales per store: how busy each one is

| | Gucci | LVMH Fashion & Leather Goods |
| --- | --- | --- |
| 2025 sales | €5,992 million | €37,770 million |
| Share sold through its own retail | 92% | 95% |
| Retail sales | €5,513 million | €35,882 million |
| Stores on December 31, 2025 | 497 | Around 2,300 |
| **Retail sales per store** | **€11.1 million** | **€15.6 million** |

*Table: Full-year 2025, in euros. Our calculation: sales times retail share, divided by year-end stores.*

LVMH's stores sold about 41% more each. Two limits on that number. LVMH doesn't give Louis Vuitton's own sales or store count, so the right-hand column covers its whole fashion division. Retail also includes online sales at Gucci, about 11% of its retail total, and LVMH doesn't say how it counts them.

## Gucci is in the middle of a reset

Gucci's sales went from €9,873 million in 2023 to €5,992 million in 2025. Its operating margin dropped from 33.1% to 16.1%. LVMH's fashion division also slipped, but by 10%, from €42,169 million to €37,770 million.

In 2026, the slide slowed without stopping. Gucci's third-quarter sales were €1,291 million, down 6% on a comparable basis. LVMH's fashion division was down 5% on an organic basis in the same quarter. Gucci had 478 stores on June 30, 2026, down from 497 six months earlier.

For you, that mostly means two things: new designs under a new artistic director, and possibly a longer drive to a Gucci store. It says nothing about how well a bag is made.

## Who should pick which

- **Pick Louis Vuitton if** you want a large everyday tote, or a brand that holds its price in its own stores.
- **Pick Gucci if** you want goods made in Italy, a smaller logo tote or an outlet trip.
- **For a small gift,** Louis Vuitton's $295 card holder is the cheaper way in.

See also [Hermès vs Louis Vuitton](/compare/hermes-vs-louis-vuitton) and [Chanel vs Hermès](/compare/chanel-vs-hermes).`;

const BUILT = buildEditorialComparison({
  slug: "gucci-vs-louis-vuitton",
  title: "Gucci vs Louis Vuitton",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Louis Vuitton is the better pick if you want a brand that never discounts and a bigger everyday tote. Gucci is the better pick if you want Italian-made goods, a $1,980 logo tote or the option of an outlet store.\n\nU.S. prices as of January 2027.",
  category: "brands",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: GUCCI,
      slug: GUCCI,
      name: "Gucci",
      shortDesc: "Italian house founded in Florence in 1921 and owned by Kering, with 478 stores in June 2026.",
      imageUrl: null,
      entityType: "brand",
      position: 0,
      pros: ["Ophidia medium tote at $1,980", "Most products are made in Italy", "Outlet stores sell bags, shoes and clothes"],
      cons: ["Card holder and silk scarf cost more than Louis Vuitton's", "Closing stores: 497 to 478 in the first half of 2026", "No repair time given for bags"],
      bestFor: "Italian-made goods and outlet shopping",
    },
    {
      id: LV,
      slug: LV,
      name: "Louis Vuitton",
      shortDesc: "French house owned by LVMH, known for Monogram canvas, with 29 leather goods workshops in four countries.",
      imageUrl: null,
      entityType: "brand",
      position: 1,
      pros: ["Never marks down its prices", "Neverfull MM is 18.5 inches wide", "Card holder at $295"],
      cons: ["Tote costs $260 more than Gucci's Ophidia medium", "No outlets or sales", "Repairs can take up to six weeks"],
      bestFor: "Large canvas totes at a steady price",
    },
  ],
  keyDifferences: [
    { label: "Logo canvas tote", entityAValue: "$1,980, Ophidia medium", entityBValue: "$2,240, Neverfull MM", winner: "a" },
    { label: "Logo card holder", entityAValue: "$350", entityBValue: "$295", winner: "b" },
    { label: "Silk scarf, 90 cm", entityAValue: "$540", entityBValue: "$520", winner: "b" },
    { label: "Discounts", entityAValue: "Outlet stores, in person only", entityBValue: "No sales, no outlets" },
    { label: "Where it's made", entityAValue: "Mostly Italy", entityBValue: "Leather goods from France, Spain, Italy and the U.S." },
    { label: "Retail sales per store, 2025", entityAValue: "€11.1 million", entityBValue: "€15.6 million, LVMH's whole fashion division" },
  ],
  attributes: [
    textAttr("founded", "Founded", "Brand", GUCCI, LV, "1921, Florence", "1854, Paris"),
    textAttr("owner", "Owner", "Brand", GUCCI, LV, "Kering", "LVMH"),
    textAttr("tote", "Logo canvas tote", "Price", GUCCI, LV, "$1,980, Ophidia medium", "$2,240, Neverfull MM"),
    textAttr("tote-size", "Tote width and height", "Size", GUCCI, LV, "12.2 by 9.4 in", "18.5 by 11 in"),
    textAttr("card-holder", "Card holder", "Price", GUCCI, LV, "$350, Ophidia", "$295, Monogram"),
    textAttr("scarf", "90 cm silk scarf", "Price", GUCCI, LV, "$540", "$520"),
    textAttr("outlets", "Outlet stores", "Buying", GUCCI, LV, "Yes, not online", "No"),
    textAttr("limits", "Online purchase limits", "Buying", GUCCI, LV, "Five items per style", "3 leather goods a day"),
    textAttr("made", "Where it's made", "Making", GUCCI, LV, "Mostly Italy", "29 leather workshops, 18 in France"),
    textAttr("repair", "Repair time", "Care", GUCCI, LV, "Not stated for bags", "Up to six weeks"),
    textAttr("sales", "2025 sales", "Business", GUCCI, LV, "€5,992 million", "Not published; LVMH's fashion division: €37,770 million"),
  ],
  faqs: [
    {
      question: "Is Gucci cheaper than Louis Vuitton?",
      answer:
        "It depends on the item. Gucci's Ophidia medium tote is $1,980 and Louis Vuitton's Neverfull MM is $2,240. But Louis Vuitton's Monogram card holder is $295 and Gucci's Ophidia card case is $350. Prices are from January 2027.",
    },
    {
      question: "Does Louis Vuitton have outlet stores?",
      answer:
        "No. Louis Vuitton says it has no outlets and never has sales. Gucci does have outlet stores, which sell bags, shoes, clothes and small leather goods in person only.",
    },
    {
      question: "Are Gucci and Louis Vuitton owned by the same company?",
      answer: "No. Gucci is owned by Kering. Louis Vuitton is owned by LVMH. The two groups are rivals.",
    },
    {
      question: "Is Gucci made in Italy?",
      answer:
        "Gucci says most of its products are made in Italy. Watches are mainly made in Switzerland, fragrances in France and the UK, and some eyewear in Japan.",
    },
    {
      question: "Is Gucci losing popularity?",
      answer:
        "Its sales have fallen a lot: from €9,873 million in 2023 to €5,992 million in 2025. In the third quarter of 2026 they were down 6% on a comparable basis.",
    },
    {
      question: "Which brand makes the bigger tote?",
      answer:
        "Louis Vuitton's Neverfull MM is 18.5 inches wide and 11 inches high. Gucci's Ophidia medium tote is 12.2 inches wide and 9.4 inches high.",
    },
  ],
  relatedComparisons: [
    { slug: "hermes-vs-louis-vuitton", title: "Hermès vs Louis Vuitton", category: "brands" },
    { slug: "chanel-vs-hermes", title: "Chanel vs Hermès", category: "brands" },
    { slug: "nike-vs-adidas", title: "Nike vs Adidas", category: "brands" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Louis Vuitton for a brand that never discounts and a bigger tote; Gucci for Italian-made goods and outlets.",
    keyFact: "Logo tote: $1,980 at Gucci, $2,240 at Louis Vuitton. Card holder: $350 at Gucci, $295 at Louis Vuitton.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 44,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Gucci vs Louis Vuitton: Which to Buy in 2027",
});

BUILT.metadata.metaDescription =
  "Gucci's Ophidia tote is $1,980 vs $2,240 for the Neverfull MM, but Louis Vuitton's card holder costs less. Compare prices, outlets, repairs and origin.";

export const GUCCI_VS_LOUIS_VUITTON: EditorialComparison = BUILT;
