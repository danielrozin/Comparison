import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Chanel vs Hermès, new page, 1 January 2027.
 * Sources, read 1 January 2027:
 * - Chanel Limited results release for 2025: revenue $19,269 million (up 1.8% comparable), operating
 *   profit $4,712 million, 37,984 employees at year end, over $700 million spent on suppliers.
 *   2023 release: revenue $19.7 billion, operating profit $6,407 million, over 600 boutiques.
 * - Hermès 2025 results release: revenue EUR 16,002 million, recurring operating income 6,569,
 *   26,494 employees. Nine months 2026: EUR 12.3 billion, up 6% at constant exchange rates.
 * - Hermès 2025 universal registration document: 294 stores, 75% made in France, 55% in-house.
 * - IRS yearly average exchange rate for 2025: 0.886 euro per US dollar.
 * - chanel.com/us and hermes.com/us: US prices, warranty, where things are made, store-only bags.
 * Chanel is private and publishes once a year, so there is no 2026 figure for it. No current US price
 * was readable for an Hermès bag, so none is given. winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const CHANEL = "chanel";
const HERMES = "hermes";

const SOURCES = [
  {
    name: "Chanel Limited: 2025 financial results",
    url: "https://www.chanel.com/puls-img/1779118002743-fy25-results-press-release-en-final.pdf",
    description: "Sales, operating profit, employees and supplier purchases for 2025.",
  },
  {
    name: "Chanel Limited: 2023 financial results",
    url: "https://www.chanel.com/puls-img/1716301904618-pressrelease2023resultsengfinalpdf.pdf",
    description: "Sales and operating profit for 2023 and the number of boutiques.",
  },
  {
    name: "Hermès: 2025 full-year results",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-02/1770842738/hermes_20260212_pr_2025fullyearresults_va.pdf",
    description: "Sales, recurring operating income, employees and sales by product line for 2025.",
  },
  {
    name: "Hermès: third quarter 2026 revenue",
    url: "https://finance.hermes.com/en/publications/third-quarter-2026-revenue/",
    description: "Sales for the first nine months of 2026, October 22, 2026.",
  },
  {
    name: "Hermès: 2025 universal registration document",
    url: "https://assets-finance.hermes.com/s3fs-public/node/pdf_file/2026-04/1777391712/260320_hermes_urd2025_en.pdf",
    description: "Store count, in-house and made-in-France shares, and company history.",
  },
  {
    name: "Hermès: circular economy and repairs",
    url: "https://finance.hermes.com/en/circular-economy/",
    description: "Number of repairs in 2025 and number of repair workshops.",
  },
  {
    name: "IRS: yearly average currency exchange rates",
    url: "https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates",
    description: "Average euro to dollar rate for 2025.",
  },
  {
    name: "Chanel US: CHANEL & moi",
    url: "https://www.chanel.com/us/fashion/services/chanel-et-moi/",
    description: "Five-year warranty on bags and the restoration service.",
  },
  {
    name: "Chanel US: fashion FAQ",
    url: "https://www.chanel.com/us/faq/fashion/",
    description: "Where bags, shoes and small leather goods are made.",
  },
  {
    name: "Chanel US: history, 1910",
    url: "https://www.chanel.com/us/about-chanel/the-history/1910/",
    description: "Gabrielle Chanel's first boutique at 21 rue Cambon.",
  },
  {
    name: "Chanel US: CHANEL 25 large handbag",
    url: "https://www.chanel.com/us/fashion/p/AS5553B2030494305/chanel-25-large-handbag-grained-calfskin-gold-tone-metal/",
    description: "US suggested retail price.",
  },
  {
    name: "Chanel US: Maxi Classic Handbag",
    url: "https://www.chanel.com/us/fashion/p/A58601Y01864C3906/maxi-classic-handbag-grained-calfskin-gold-tone-metal/",
    description: "US suggested retail price.",
  },
  {
    name: "Chanel US: Classic Card Holder",
    url: "https://www.chanel.com/us/fashion/p/AP0213Y01864C3906/classic-card-holder-grained-calfskin-gold-tone-metal/",
    description: "US suggested retail price.",
  },
  {
    name: "Chanel US: silk twill square scarf",
    url: "https://www.chanel.com/us/fashion/p/AAC621B27175UG178/square-scarf-silk-twill/",
    description: "US suggested retail price and size.",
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
    name: "Hermès US: product availability FAQ",
    url: "https://www.hermes.com/us/en/faq/products/availability/",
    description: "Birkin, Kelly and Constance bags are sold only in stores.",
  },
  {
    name: "Hermès US: care and repair FAQ",
    url: "https://www.hermes.com/us/en/faq/products/care-and-repair/",
    description: "How repairs work and the five-year watch coverage.",
  },
];

const SHORT_ANSWER =
  "Pick Hermès for leather and silk, made mostly in France and backed by a large repair service. Pick Chanel for a quilted bag with a five-year warranty, or for clothes and fragrance. They sit close together on price: Hermès asks $660 for a silk scarf and Chanel $575, and their card holders are $15 apart.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- If "higher end" means price, Hermès leads slightly on the two small pieces you can match.
- Chanel gives every bag bought since April 2021 a five-year warranty. Hermès states no set warranty for bags in its US care FAQ.
- Chanel publishes its bag prices: $8,100 for the large CHANEL 25 and $13,200 for the Maxi Classic.
- Chanel sells slightly more in total. Hermès sells about a third more per employee and earns more than twice the profit per employee.

## What you pay

| | Chanel | Hermès |
| --- | --- | --- |
| Silk twill scarf, 90 cm | $575 | $660 |
| Card holder | $525, Classic, grained calfskin | $540, Calvi, goatskin |
| Bag | $8,100, CHANEL 25 large; $13,200, Maxi Classic | No current price found |

*Table: U.S. prices on each brand's own site, January 2027, before tax. Chanel's are suggested retail prices.*

Both card holders are leather, so this is a fair match: $15 apart. The scarf gap is $85.

## Buying the famous bags

Hermès sells the Birkin, Kelly and Constance only in its stores, and each store chooses its own stock. You may leave with nothing. Hermès doesn't say how long a wait might be.

Chanel's US site lets you browse bags with prices, then sends you to a boutique to see what's in stock. So with Chanel you know the price before you walk in, and with a Birkin you usually won't.

## Where things are made

Chanel says its handbags and shoes are made in France and Italy, and its small leather goods in Italy and Spain. It also owns more of its supply chain than before: in 2025 it spent over $700 million buying long-standing suppliers.

Hermès says 75% of its objects are made in France and 55% come out of in-house and exclusive workshops. Both pieces in our price table are made in France.

## Warranty and repair

This is Chanel's best argument. A bag or wallet on chain bought since April 2021 has a five-year warranty from the day you buy it. Read the terms for what it covers. Chanel also restores older bags through a boutique appointment.

Hermès has no stated term for bags, but it repairs at scale: more than 96,000 repairs in 2025 across fifteen workshops. A store looks at your piece, then gives you a price and a date. Its watches are covered for five years.

## What each house is really selling

Hermès is a leather company first. Leather goods and saddlery brought in €7,070 million in 2025, or 44% of sales. Silk and textiles added €964 million.

Chanel doesn't split its sales by product line. It covers fashion, fragrance and beauty, and watches and fine jewelry, and says ready-to-wear led its fashion growth in 2025. If you want one brand for a jacket, a lipstick and a bag, Chanel is the more natural fit.

The roots match. Thierry Hermès opened a harness workshop in 1837. Gabrielle Chanel opened a hat shop at 21 rue Cambon in Paris in 1910.

## Sales and profit per employee

| 2025 | Chanel | Hermès |
| --- | --- | --- |
| Sales | $19,269 million | €16,002 million, or $18,061 million |
| Operating profit | $4,712 million | €6,569 million, or $7,414 million |
| Employees at year end | 37,984 | 26,494 |
| **Sales per employee** | **$507,000** | **$682,000** |
| **Profit per employee** | **$124,000** | **$280,000** |

*Table: Full-year 2025. Our calculation: sales or profit divided by year-end employees, rounded to the nearest thousand. Euros converted at the IRS average for 2025, 0.886 euro per dollar.*

Hermès uses "recurring" operating profit, which can leave out one-off items, so treat the profit row as close rather than exact. Put another way, Hermès keeps $41 of every $100 it sells and Chanel keeps $24.

Hermès is also growing faster. Its 2025 sales rose 9% at constant exchange rates, and Chanel's rose 2% on a comparable basis. Chanel had been higher before: $19.7 billion in 2023, with $6,407 million in operating profit. In the first nine months of 2026, Hermès was up a further 6%. Chanel is private and reports once a year, so its 2026 results aren't out.

These figures don't measure how good a bag is. They do suggest that Hermès is under no pressure to cut prices.

## Who should pick which

- **Pick Hermès if** you want plain leather, silk or a piece made in France.
- **Pick Chanel if** you want a known price, a written bag warranty, or clothes and beauty from the same house.
- **For a gift under $600,** both card holders and Chanel's scarf fit. Hermès's scarf doesn't.

See also [Hermès vs Louis Vuitton](/compare/hermes-vs-louis-vuitton) and [Gucci vs Louis Vuitton](/compare/gucci-vs-louis-vuitton).`;

const BUILT = buildEditorialComparison({
  slug: "chanel-vs-hermes",
  title: "Chanel vs Hermès",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Hermès is the better pick for leather and silk, and slightly the higher-end brand on price. Chanel is the better pick if you want a bag with a known price and a five-year warranty, or clothes and beauty from the same house.\n\nU.S. prices as of January 2027.",
  category: "brands",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: CHANEL,
      slug: CHANEL,
      name: "Chanel",
      shortDesc: "Private fashion and beauty house started in Paris in 1910, with $19.3 billion in 2025 sales.",
      imageUrl: null,
      entityType: "brand",
      position: 0,
      pros: ["Five-year warranty on bags bought since April 2021", "Bag prices are on its US site", "Clothes, fragrance, beauty and jewelry from one house"],
      cons: ["Bags cost thousands: $8,100 for the large CHANEL 25", "You need a boutique to see what's in stock", "Reports its results only once a year"],
      bestFor: "Quilted bags, fashion and fragrance",
    },
    {
      id: HERMES,
      slug: HERMES,
      name: "Hermès",
      shortDesc: "French leather and silk house founded in 1837, with 294 stores and €16.0 billion in 2025 sales.",
      imageUrl: null,
      entityType: "brand",
      position: 1,
      pros: ["75% of its objects are made in France", "More than 96,000 repairs in 2025", "Silk scarves and card holders are on its US site"],
      cons: ["Birkin, Kelly and Constance bags are sold only in stores", "No stated bag warranty in its US care FAQ", "Silk scarf costs $85 more than Chanel's"],
      bestFor: "Leather, silk and long-term repair",
    },
  ],
  keyDifferences: [
    { label: "Silk scarf and leather card holder", entityAValue: "$575 and $525", entityBValue: "$660 and $540", winner: "a" },
    { label: "Bag warranty", entityAValue: "Five years, bought since April 2021", entityBValue: "None stated in its US care FAQ", winner: "a" },
    { label: "Famous bags", entityAValue: "Priced online, from a boutique", entityBValue: "Birkin and Kelly, stores only" },
    { label: "Where it's made", entityAValue: "Handbags: France and Italy", entityBValue: "75% of objects made in France" },
    { label: "Sales per employee, 2025", entityAValue: "$507,000", entityBValue: "$682,000", winner: "b" },
    { label: "Profit per employee, 2025", entityAValue: "$124,000", entityBValue: "$280,000", winner: "b" },
  ],
  attributes: [
    textAttr("started", "Started", "Brand", CHANEL, HERMES, "1910, Paris", "1837"),
    textAttr("ownership", "Ownership", "Brand", CHANEL, HERMES, "Private: Chanel Limited", "Listed: Hermès International"),
    textAttr("scarf", "90 cm silk scarf", "Price", CHANEL, HERMES, "$575", "$660"),
    textAttr("card-holder", "Card holder", "Price", CHANEL, HERMES, "$525, grained calfskin", "$540, goatskin"),
    textAttr("bag", "Bag price", "Price", CHANEL, HERMES, "$8,100, CHANEL 25 large", "No current price found"),
    textAttr("warranty", "Bag warranty", "Care", CHANEL, HERMES, "Five years", "None stated"),
    textAttr("repairs", "Repairs", "Care", CHANEL, HERMES, "Through a boutique appointment", "Fifteen workshops, more than 96,000 repairs in 2025"),
    textAttr("made", "Where it's made", "Making", CHANEL, HERMES, "Handbags and shoes: France and Italy", "75% of objects made in France"),
    textAttr("sales", "2025 sales", "Business", CHANEL, HERMES, "$19,269 million", "€16,002 million"),
    textAttr("profit", "2025 operating profit", "Business", CHANEL, HERMES, "$4,712 million", "€6,569 million"),
    textAttr("stores", "Stores", "Business", CHANEL, HERMES, "Over 600 in 2023", "294 at the end of 2025"),
  ],
  faqs: [
    {
      question: "Is Hermès more expensive than Chanel?",
      answer:
        "Slightly, on the small pieces we could match in January 2027. A 90 cm silk scarf is $660 at Hermès and $575 at Chanel. A leather card holder is $540 at Hermès and $525 at Chanel.",
    },
    {
      question: "Which is higher end, Chanel or Hermès?",
      answer:
        "Hermès, by a small margin. It asks a little more for a silk scarf and a card holder, and it sells its Birkin and Kelly bags only in stores. Chanel's bags still run to $13,200 for the Maxi Classic.",
    },
    {
      question: "Does Chanel have a warranty on bags?",
      answer:
        "Yes. Each bag or wallet on chain bought from April 2021 has a five-year warranty that starts on the purchase date. Read Chanel's terms for what it covers.",
    },
    {
      question: "How much is a Chanel bag in 2027?",
      answer:
        "In January 2027, Chanel's US site lists the CHANEL 25 large handbag at $8,100 and the Maxi Classic Handbag at $13,200. Both are suggested retail prices before tax.",
    },
    {
      question: "Are Chanel bags made in France?",
      answer:
        "Some are. Chanel says its handbags and shoes are made in France and Italy, and its small leather goods in Italy and Spain.",
    },
    {
      question: "Which company is bigger, Chanel or Hermès?",
      answer:
        "Chanel, by a little. It had $19,269 million in sales in 2025. Hermès had €16,002 million, which is about $18,061 million at the average 2025 exchange rate.",
    },
  ],
  relatedComparisons: [
    { slug: "hermes-vs-louis-vuitton", title: "Hermès vs Louis Vuitton", category: "brands" },
    { slug: "gucci-vs-louis-vuitton", title: "Gucci vs Louis Vuitton", category: "brands" },
    { slug: "arcteryx-vs-patagonia", title: "Arc'teryx vs Patagonia", category: "brands" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Hermès for leather, silk and repair; Chanel for a bag with a known price and warranty, fashion and fragrance.",
    keyFact: "90 cm silk scarf: $575 at Chanel, $660 at Hermès. Chanel bags carry a five-year warranty.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 42,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Chanel vs Hermès: Which Is Higher End?",
});

BUILT.metadata.metaDescription =
  "A silk scarf is $575 at Chanel and $660 at Hermès. Compare bag prices, Chanel's five-year warranty, Hermès repairs, where things are made and profits.";

export const CHANEL_VS_HERMES: EditorialComparison = BUILT;
