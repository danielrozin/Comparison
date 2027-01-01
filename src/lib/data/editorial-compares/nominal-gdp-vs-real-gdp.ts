import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Nominal GDP vs real GDP. New page, 1 January 2027.
 * Read 1 January 2027 (BEA data, published by BEA and carried on FRED, St. Louis Fed):
 * - GDPA: 2024 29,380.991 and 2025 30,861.292 billion dollars (updated September 30, 2026).
 * - GDPCA: 2024 23,394.892 and 2025 23,943.305 billion chained 2017 dollars (same date).
 * - A191RG3A086NBEA, chain-type price index, 2017=100: 2024 125.591, 2025 128.904 (same date).
 * - A191RD3A086NBEA, implicit price deflator: 2025 128.893 (same date).
 * - GDP and GDPC1, Q3 2026: 33,067.806 and 24,663.360 (updated December 23, 2026).
 * - BEA release, December 23, 2026: Q3 2026 current-dollar GDP 6.3%, real GDP 4.3%, annual rates.
 * - GDP Q1 and Q2 2026: 31,906.274 and 32,563.030, so 8.5% at an annual rate (our sum); real 2.2% is BEA's.
 * - BEA GDP price index page: 2.1% in Q3 2026, 6.1% in Q2 2026.
 * - BEA glossary: real GDP, chained-dollar estimates, implicit price deflator, GDP price index.
 * Annual figures are used for the worked example because all three series carry one release date;
 * the quarterly price index copy we could read was from the November release.
 * Own arithmetic: nominal / index x 100, compared with BEA's own real figure.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const NOMINAL = "nominal-gdp";
const REAL = "real-gdp";

const SOURCES = [
  {
    name: "US Bureau of Economic Analysis: GDP, third quarter 2026, third estimate",
    url: "https://www.bea.gov/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd",
    description: "Real and current-dollar GDP growth, December 23, 2026.",
  },
  {
    name: "BEA data on FRED: Gross Domestic Product, annual",
    url: "https://fred.stlouisfed.org/series/GDPA",
    description: "Nominal US GDP in billions of dollars, 2024 and 2025.",
  },
  {
    name: "BEA data on FRED: Real Gross Domestic Product, annual",
    url: "https://fred.stlouisfed.org/series/GDPCA",
    description: "Real US GDP in billions of chained 2017 dollars, 2024 and 2025.",
  },
  {
    name: "BEA data on FRED: GDP chain-type price index, annual",
    url: "https://fred.stlouisfed.org/series/A191RG3A086NBEA",
    description: "The GDP price index, 2017 = 100.",
  },
  {
    name: "US Bureau of Economic Analysis: GDP price index",
    url: "https://www.bea.gov/data/prices-inflation/gdp-price-index",
    description: "What the index covers, and its change in recent quarters.",
  },
  {
    name: "US Bureau of Economic Analysis: glossary, real GDP",
    url: "https://www.bea.gov/help/glossary/real-gross-domestic-product-real-gdp",
    description: "How BEA defines real GDP.",
  },
  {
    name: "US Bureau of Economic Analysis: glossary, implicit price deflator",
    url: "https://www.bea.gov/help/glossary/implicit-price-deflator-ipd",
    description: "The ratio of current-dollar to chained-dollar value, times 100.",
  },
  {
    name: "US Bureau of Labor Statistics: Consumer Price Index questions and answers",
    url: "https://www.bls.gov/cpi/questions-and-answers.htm",
    description: "What the CPI measures, including prices of imported goods.",
  },
];

const SHORT_ANSWER =
  "Use real GDP to see whether an economy grew, and nominal GDP to see how big it is in today's money. Nominal GDP counts output at current prices. Real GDP removes inflation. In 2025 US nominal GDP rose 5.0%, but real GDP rose 2.3%. The rest was higher prices.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- US nominal GDP was $30.86 trillion in 2025. Real GDP was $23.94 trillion in chained 2017 dollars.
- Both describe the same year and the same output. Only the prices used are different.
- To turn nominal into real, divide by the GDP price index and multiply by 100.
- Doing that by hand for 2025 lands about $2 billion away from the official figure, a miss of less than 0.01%.
- The growth rate in the news is nearly always real GDP.

## What is the difference?

**Nominal GDP** adds up everything a country produces in a period, valued at the prices of that period. US statisticians call it current-dollar GDP. It goes up when people make more, when prices rise, or both.

**Real GDP** measures the same production with inflation taken out. The US Bureau of Economic Analysis (BEA) states it in chained 2017 dollars, so 2017 is the year when the two figures match. It goes up only when the quantity of goods and services goes up.

That is why real GDP looks so much smaller today. Prices across the US economy were 28.9% higher in 2025 than in 2017.

## A worked example with US figures

Here are BEA's numbers for two years, and what happens when you remove inflation yourself.

| Step | 2024 | 2025 | Change |
| --- | --- | --- | --- |
| 1. Nominal GDP | $29,381.0 billion | $30,861.3 billion | +5.0% |
| 2. GDP price index, 2017 = 100 | 125.591 | 128.904 | +2.6% |
| 3. Our real GDP: step 1 divided by step 2, times 100 | $23,394.2 billion | $23,941.3 billion | +2.3% |
| 4. BEA's real GDP | $23,394.9 billion | $23,943.3 billion | +2.3% |
| Difference, step 4 minus step 3 | $0.7 billion | $2.0 billion | |

*Table: annual US figures, BEA data as revised September 30, 2026. Real GDP is in chained 2017 dollars.*

For 2025 the sum is 30,861.3 ÷ 128.904 × 100 = 23,941.3. BEA gets 23,943.3. The tiny difference exists because BEA calculates real GDP with its own chained quantity index instead of dividing one total by one price index.

Now read the last column. Nominal GDP grew by $1,480 billion. If prices had stayed at 2024 levels, 2025 output would have been worth $30,068 billion, which is $687 billion more than in 2024. The other $793 billion was inflation. So for every dollar that nominal GDP gained, about 46 cents was extra output and 54 cents was higher prices.

## What does it look like in the latest quarter?

In July to September 2026, nominal GDP grew at an annual rate of 6.3% and real GDP at 4.3%. The first number says how fast spending rose in dollars. The second says how fast production rose.

The level was $33.07 trillion in nominal terms and $24.66 trillion in chained 2017 dollars, both at annual rates. An annual rate takes one quarter's pace and stretches it over a full year, so don't compare it with a three-month total.

The quarter before is a good warning. In April to June 2026, nominal GDP grew at an annual rate of about 8.5%, which looks very strong. But the GDP price index rose 6.1%, and real GDP only 2.2%.

## Price index, deflator and CPI

- **GDP price index:** covers the prices of goods and services produced in the United States, exports included. Import prices are left out.
- **Implicit price deflator:** nominal GDP divided by real GDP, times 100. For 2025 it is 128.893, almost the same as the price index at 128.904. Dividing by the deflator gives back real GDP exactly, because that is how it is defined.
- **Consumer price index:** tracks what households buy, including imported goods. It is the right tool for wages and rent, and the wrong one for GDP.

## Which one should you use?

- **Use real GDP** for growth, recessions and comparing one year with another.
- **Use nominal GDP** for ratios where both sides are in current money, such as public debt or a budget deficit as a share of GDP.
- **Use nominal GDP in US dollars** to rank economies by market size, and PPP to compare what they produce at equal prices. That is a different adjustment: real GDP removes price changes over time, and PPP removes price differences between countries.
- **Don't compare real GDP levels across countries** unless they share a base year and a currency. Growth rates are safe to compare. The dollar levels usually are not.

Chained dollars have one more limit. BEA warns that the parts of real GDP don't add up to the total outside the reference year, so don't use them to work out shares such as consumer spending as a percentage of GDP.

To see these measures at work, read [US vs EU GDP](/compare/us-vs-eu-gdp) for nominal dollars and PPP, [India vs Japan economy](/compare/india-vs-japan-economy) for a ranking that turns on exchange rates, and [US vs China economic growth](/compare/us-vs-china-economic-growth) for growth rates. See [more country economies side by side](/hub/economies).`;

const BUILT = buildEditorialComparison({
  slug: "nominal-gdp-vs-real-gdp",
  title: "Nominal GDP vs Real GDP",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Use real GDP for growth over time, because it removes inflation. Use nominal GDP for the size of an economy in today's money and for ratios such as debt to GDP.\n\nUS example, 2025: nominal GDP rose 5.0% and real GDP rose 2.3%.",
  category: "economy",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: NOMINAL,
      slug: NOMINAL,
      name: "Nominal GDP",
      shortDesc: "The value of everything produced, at the prices of the same period. US, 2025: $30.86 trillion.",
      imageUrl: null,
      entityType: "concept",
      position: 0,
      pros: ["Matches today's money", "Right for debt and deficit ratios", "Used to rank economies by market size"],
      cons: ["Rises with inflation even if output is flat", "Misleading for growth over several years"],
      bestFor: "Size in today's money and ratios to GDP",
    },
    {
      id: REAL,
      slug: REAL,
      name: "Real GDP",
      shortDesc: "The same output with inflation removed. US, 2025: $23.94 trillion in chained 2017 dollars.",
      imageUrl: null,
      entityType: "concept",
      position: 1,
      pros: ["Tracks what is actually produced", "Makes different years comparable", "The usual headline growth rate"],
      cons: ["Tied to a reference year, 2017 in the US", "Chained parts don't add up to the total"],
      bestFor: "Growth and comparing years",
    },
  ],
  keyDifferences: [
    { label: "Prices used", entityAValue: "Current prices", entityBValue: "Inflation removed, 2017 dollars in the US", winner: "tie" },
    { label: "US GDP, 2025", entityAValue: "$30.86 trillion", entityBValue: "$23.94 trillion, chained 2017 dollars", winner: "tie" },
    { label: "US growth, 2025", entityAValue: "5.0%", entityBValue: "2.3%", winner: "tie" },
    { label: "US growth, Q3 2026, annual rate", entityAValue: "6.3%", entityBValue: "4.3%", winner: "tie" },
    { label: "Measuring growth over time", entityAValue: "Mixes output and prices", entityBValue: "Output only", winner: "b" },
    { label: "Debt as a share of GDP", entityAValue: "Right measure", entityBValue: "Wrong measure", winner: "a" },
  ],
  attributes: [
    textAttr("also-called", "Also called", "Definition", NOMINAL, REAL, "Current-dollar GDP", "Inflation-adjusted GDP, chained-dollar GDP"),
    textAttr("prices", "Prices used", "Definition", NOMINAL, REAL, "Those of the same period", "Inflation removed, reference year 2017 in the US"),
    textAttr("rises-when", "Rises when", "Definition", NOMINAL, REAL, "Output or prices rise", "Output rises"),
    textAttr("us-2024", "US GDP, 2024", "US figures", NOMINAL, REAL, "$29,381.0 billion", "$23,394.9 billion, chained 2017 dollars"),
    textAttr("us-2025", "US GDP, 2025", "US figures", NOMINAL, REAL, "$30,861.3 billion", "$23,943.3 billion, chained 2017 dollars"),
    textAttr("growth-2025", "US growth, 2025", "US figures", NOMINAL, REAL, "5.0%", "2.3%"),
    textAttr("level-q3", "US level, Q3 2026, annual rate", "US figures", NOMINAL, REAL, "$33.07 trillion", "$24.66 trillion, chained 2017 dollars"),
    textAttr("growth-q3", "US growth, Q3 2026, annual rate", "US figures", NOMINAL, REAL, "6.3%", "4.3%"),
    textAttr("use-for", "Use it for", "Use", NOMINAL, REAL, "Economy size, debt and deficit ratios", "Growth, recessions, comparing years"),
  ],
  faqs: [
    {
      question: "What is the difference between nominal and real GDP?",
      answer:
        "Nominal GDP values output at the prices of the same period. Real GDP removes inflation, so it changes only when the quantity produced changes. US nominal GDP rose 5.0% in 2025 and real GDP rose 2.3%.",
    },
    {
      question: "How do you calculate real GDP from nominal GDP?",
      answer:
        "Divide nominal GDP by the GDP price index and multiply by 100. For the US in 2025: 30,861.3 ÷ 128.904 × 100 = 23,941.3 billion dollars, about $2 billion away from the official figure.",
    },
    {
      question: "Why is US nominal GDP higher than real GDP?",
      answer:
        "Real GDP is stated in 2017 dollars, and prices have risen since then. The GDP price index was 128.904 in 2025 with 2017 set at 100, so prices were 28.9% higher.",
    },
    {
      question: "Can real GDP be higher than nominal GDP?",
      answer:
        "Yes, for any year when prices were lower than in the reference year. The price index is then under 100, and dividing by it gives a larger number.",
    },
    {
      question: "Is the GDP growth rate in the news real or nominal?",
      answer:
        "Usually real. The US headline for the third quarter of 2026 was 4.3%, which is real GDP at an annual rate. Nominal GDP grew 6.3% in the same quarter.",
    },
    {
      question: "Is the GDP deflator the same as the CPI?",
      answer:
        "No. The GDP deflator covers what the country produces, including exports and leaving out imports. The CPI covers what households buy, including imported goods.",
    },
  ],
  relatedComparisons: [
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
    { slug: "us-vs-china-gdp", title: "US vs China GDP", category: "countries" },
    { slug: "us-vs-china-economic-growth", title: "US vs China Economic Growth", category: "countries" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Real GDP for growth over time; nominal GDP for size in today's money and ratios to GDP.",
    keyFact: "US, 2025: nominal GDP $30.86 trillion, real GDP $23.94 trillion in chained 2017 dollars.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 22,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Nominal GDP vs Real GDP, With a Worked Example",
});

BUILT.metadata.metaDescription =
  "US nominal GDP rose 5.0% in 2025 and real GDP 2.3%. See the difference, the formula and a worked example with official BEA figures.";

export const NOMINAL_GDP_VS_REAL_GDP: EditorialComparison = BUILT;
