import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * US vs EU GDP. New page, 1 January 2027.
 * Read 1 January 2027:
 * - World Bank API (last updated 2026-12-16), 2025: NY.GDP.MKTP.CD US 30,769,700,000,000, EU
 *   21,325,260,007,168; NY.GDP.MKTP.PP.CD US 30,769,700,000,000, EU 29,667,674,379,903; SP.POP.TOTL
 *   US 341,784,857, EU 452,018,246; NY.GDP.MKTP.KD.ZG 2016 to 2025 for both.
 * - Destatis, Europe in figures (Eurostat data, as at 1 September 2026): EU-27 GDP 2025 18,796 bn euros.
 * - ECB reference rate: 1.0585 on 31 December 2026, 1.1652 on 9 September 2026 (high of Sep to Dec).
 * - Bank of Finland (ECB data): 2025 average 1.1300 dollars per euro.
 * - BEA via FRED: 2025 GDP 30,861.292 bn (September 30, 2026 revision); Q3 2026 33,067.806 bn annual rate.
 * - IMF WEO October 2026, online table A: US 2.3 in 2026 and 2027; euro area 1.1 and 1.2.
 * Own arithmetic: GDP per person = total / population; share of gap = (9.44 - 1.10) / 9.44;
 * EU euro GDP times each euro rate. Ten-year growth = the ten annual rates compounded.
 * Not read: IMF dollar GDP for the US and EU (DataMapper response cut off before those rows);
 * Eurostat's own site (down for maintenance until 4 January).
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const US = "united-states";
const EU = "european-union";

const SOURCES = [
  {
    name: "World Bank: GDP (current US$), United States and European Union",
    url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=US-EU",
    description: "2025 GDP in current US dollars, database updated December 16, 2026.",
  },
  {
    name: "World Bank: GDP, PPP (current international $), United States and European Union",
    url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.CD?locations=US-EU",
    description: "2025 GDP at purchasing power parity, database updated December 16, 2026.",
  },
  {
    name: "Destatis: Europe in figures, economy and finance",
    url: "https://www.destatis.de/Europa/EN/Topic/Key-indicators/EconomyFinance.html",
    description: "EU-27 GDP of 18,796 billion euros in 2025, from Eurostat data, as at September 1, 2026.",
  },
  {
    name: "European Central Bank: US dollar reference rate",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html",
    description: "Dollars per euro, September to December 2026.",
  },
  {
    name: "Bank of Finland: average exchange rates for 2025",
    url: "https://www.suomenpankki.fi/en/statistics/interest-rates-and-exchange-rates/exchange-rates/average-annual-exchange-rates-for-the-year-2025/",
    description: "2025 average of the ECB reference rate: 1.1300 dollars per euro.",
  },
  {
    name: "BEA data on FRED: Gross Domestic Product, quarterly",
    url: "https://fred.stlouisfed.org/series/GDP",
    description: "US GDP at an annual rate through the third quarter of 2026, updated December 23, 2026.",
  },
  {
    name: "BEA data on FRED: Gross Domestic Product, annual",
    url: "https://fred.stlouisfed.org/series/GDPA",
    description: "US GDP for 2025 after the September 30, 2026 revision.",
  },
  {
    name: "IMF: World Economic Outlook, October 2026, statistical tables A",
    url: "https://www.imf.org/-/media/files/publications/weo/2026/october/english/tablea.pdf",
    description: "Real GDP growth for the United States and the euro area, with forecasts for 2026 and 2027.",
  },
];

const SHORT_ANSWER =
  "The US economy is bigger than the EU's. In 2025 US GDP was $30.77 trillion and EU GDP was $21.33 trillion, a gap of $9.44 trillion in current dollars. Adjust for price levels and the gap shrinks to $1.10 trillion. Use dollar GDP for global financial weight, and PPP for what each economy produces.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- In current dollars, the US economy is 44% larger than the EU's.
- At purchasing power parity (PPP), which removes price differences, it is 4% larger.
- About 88% of the dollar gap comes from the exchange rate and lower European prices, not from a difference in output.
- The EU has 110 million more people, so the US leads by more per person: $90,027 against $47,178.
- The euro's move in late 2026 alone shifts the gap by about $2 trillion.

## US and EU GDP side by side

| 2025 | United States | European Union | US lead |
| --- | --- | --- | --- |
| GDP, current US dollars | $30.77 trillion | $21.33 trillion | $9.44 trillion |
| GDP, PPP international dollars | $30.77 trillion | $29.67 trillion | $1.10 trillion |
| Population | 341.8 million | 452.0 million | The EU has 110.2 million more |
| GDP per person, current US dollars | $90,027 | $47,178 | $42,849 |
| GDP per person, PPP international dollars | $90,027 | $65,634 | $24,393 |

*Table: 2025 outcomes, World Bank data updated December 16, 2026. GDP per person is our division of total GDP by population.*

The US figure is the same in both GDP rows because the US is the reference country for PPP. One international dollar buys what one dollar buys in the United States.

These are results for a finished year, not forecasts, but statistics offices still revise them. The US Bureau of Economic Analysis raised its own 2025 figure to $30.86 trillion in September 2026, a little more than the World Bank has. We use the World Bank for both sides so the two totals follow one method.

## How much of the gap is the exchange rate?

Take the $9.44 trillion gap in current dollars and subtract the $1.10 trillion gap at PPP. The $8.34 trillion left over is 88% of the total. It exists because a dollar buys more in the EU than at home, so converting euros at the market rate makes European output look smaller.

You can watch this happen. The EU produced 18.80 trillion euros of GDP in 2025. That number is fixed, but its dollar value depends on the day you convert it.

| Dollars per euro | EU 2025 GDP in dollars | US lead |
| --- | --- | --- |
| 1.0585, December 31, 2026 | $19.90 trillion | $10.87 trillion |
| 1.13, average for 2025 | $21.24 trillion | $9.53 trillion |
| 1.1652, September 9, 2026 | $21.90 trillion | $8.87 trillion |
| 1.578, rate implied by PPP | $29.67 trillion | $1.10 trillion |
| 1.637, rate for a tie | $30.77 trillion | None |

*Table: our calculation. EU GDP of 18,796 billion euros times each rate, subtracted from US GDP of $30.77 trillion. The first three rates are European Central Bank reference rates.*

At the 2025 average rate the result is $21.24 trillion, close to the World Bank's $21.33 trillion. The small difference comes from the Bank's own conversion.

Between September 9 and December 31, 2026, the euro fell from $1.1652 to $1.0585. Nothing about the output of 2025 changed, yet it lost about $2 trillion in dollar terms.

## Is the US pulling away?

On growth, yes. Compounding the World Bank's annual growth rates from 2016 to 2025, the US economy grew about 27% after inflation and the EU about 17%. Real growth rates like these leave out inflation and don't jump around with the euro.

The latest data point the same way:

- **United States:** GDP ran at an annual rate of $33.07 trillion in the third quarter of 2026. The IMF's October 2026 estimate for the whole year is 2.3% growth, with a forecast of 2.3% for 2027.
- **Euro area:** the IMF estimates 1.1% for 2026 and forecasts 1.2% for 2027. That covers only the EU countries that use the euro.

Population explains part of the difference in totals, in Europe's favor. The EU has more people, so its total sits closer to the US than its GDP per person does.

## Which measure should you use?

- **Use current dollars** for anything settled across borders: trade, debt in dollars, company revenue, a country's share of world markets.
- **Use PPP** to compare how much two economies produce, or how large they are once local prices are taken out.
- **Use GDP per person at PPP** for average living standards. On that measure the EU is at 73% of the US level, against 52% in current dollars.
- **Use real growth** for trends. A falling euro can make the EU appear to shrink in dollars during a year when it grew.

GDP per person is an average. It says nothing about how income is shared, how many hours people work or what public services cost them.

For single countries, see [Germany vs United States](/compare/germany-vs-united-states) and [France vs Germany](/compare/france-vs-germany). For the other large rival, see [US vs China GDP](/compare/us-vs-china-gdp), where PPP changes the order. To see why growth figures leave out inflation, read [nominal GDP vs real GDP](/compare/nominal-gdp-vs-real-gdp). See [more country economies side by side](/hub/economies).`;

const BUILT = buildEditorialComparison({
  slug: "us-vs-eu-gdp",
  title: "US vs EU GDP",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "The US has the bigger economy on both measures: by $9.44 trillion in current dollars and by $1.10 trillion at purchasing power parity. Use current dollars for trade and finance, and PPP to compare output and living standards.\n\n2025 figures, World Bank data updated December 16, 2026.",
  category: "countries",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: US,
      slug: US,
      name: "United States",
      shortDesc: "GDP of $30.77 trillion in 2025 with 341.8 million people, or $90,027 per person.",
      imageUrl: null,
      entityType: "place",
      position: 0,
      pros: ["$9.44 trillion larger in current dollars", "$90,027 of GDP per person", "About 27% real growth from 2016 to 2025"],
      cons: ["Only 4% larger once prices are equalized", "110.2 million fewer people than the EU"],
      bestFor: "Largest economy in current dollars",
    },
    {
      id: EU,
      slug: EU,
      name: "European Union",
      shortDesc: "27 countries with a combined GDP of $21.33 trillion in 2025 and 452.0 million people.",
      imageUrl: null,
      entityType: "place",
      position: 1,
      pros: ["$29.67 trillion at PPP, close to the US", "452.0 million people", "Lower prices, so each dollar buys more"],
      cons: ["$47,178 of GDP per person in current dollars", "Slower real growth, about 17% from 2016 to 2025", "Dollar total moves with the euro"],
      bestFor: "Large output at lower prices",
    },
  ],
  keyDifferences: [
    { label: "GDP, current dollars, 2025", entityAValue: "$30.77 trillion", entityBValue: "$21.33 trillion", winner: "a" },
    { label: "GDP, PPP, 2025", entityAValue: "$30.77 trillion", entityBValue: "$29.67 trillion", winner: "a" },
    { label: "GDP per person, current dollars", entityAValue: "$90,027", entityBValue: "$47,178", winner: "a" },
    { label: "GDP per person, PPP", entityAValue: "$90,027", entityBValue: "$65,634", winner: "a" },
    { label: "Population, 2025", entityAValue: "341.8 million", entityBValue: "452.0 million", winner: "tie" },
    { label: "Real growth, 2016 to 2025", entityAValue: "About 27%", entityBValue: "About 17%", winner: "a" },
  ],
  attributes: [
    textAttr("gdp-nominal", "GDP, current US dollars, 2025", "Size", US, EU, "$30.77 trillion", "$21.33 trillion"),
    textAttr("gdp-ppp", "GDP, PPP international dollars, 2025", "Size", US, EU, "$30.77 trillion", "$29.67 trillion"),
    textAttr("gdp-local", "GDP in own currency, 2025", "Size", US, EU, "$30.77 trillion", "18.80 trillion euros"),
    textAttr("population", "Population, 2025", "People", US, EU, "341.8 million", "452.0 million"),
    textAttr("per-person", "GDP per person, current US dollars, 2025", "People", US, EU, "$90,027", "$47,178"),
    textAttr("per-person-ppp", "GDP per person, PPP, 2025", "People", US, EU, "$90,027", "$65,634"),
    textAttr("growth-2025", "Real GDP growth, 2025, World Bank", "Growth", US, EU, "2.2%", "1.4%"),
    textAttr("growth-decade", "Real GDP growth, 2016 to 2025", "Growth", US, EU, "About 27%", "About 17%"),
    textAttr("imf-2026", "IMF growth estimate, 2026", "Growth", US, EU, "2.3%", "1.1%, euro area only"),
    textAttr("members", "What the figure covers", "Coverage", US, EU, "One country", "27 member countries"),
  ],
  faqs: [
    {
      question: "Is the US economy bigger than the EU?",
      answer:
        "Yes. In 2025 US GDP was $30.77 trillion and EU GDP was $21.33 trillion in current dollars. At purchasing power parity the US still leads, $30.77 trillion to $29.67 trillion.",
    },
    {
      question: "How much bigger is US GDP than EU GDP?",
      answer:
        "$9.44 trillion, or 44%, in current 2025 dollars. After adjusting for lower European prices, the gap is $1.10 trillion, or 4%.",
    },
    {
      question: "Why is the gap so much smaller at PPP?",
      answer:
        "PPP values goods and services at the same prices everywhere. A dollar buys more in the EU than in the US, so converting euros at the market rate understates European output. That effect is about 88% of the dollar gap.",
    },
    {
      question: "What is GDP per person in the US and the EU?",
      answer:
        "In 2025 it was $90,027 in the US and $47,178 in the EU in current dollars. At PPP the EU figure rises to $65,634, which is 73% of the US level.",
    },
    {
      question: "What euro rate would make EU GDP equal to US GDP?",
      answer:
        "About $1.637 per euro, using 2025 GDP of 18.80 trillion euros and $30.77 trillion. The euro was at $1.0585 on December 31, 2026.",
    },
    {
      question: "Is EU GDP the same as euro area GDP?",
      answer:
        "No. The EU has 27 member countries, and the euro area covers only those that use the euro. Many growth forecasts, including the IMF's 1.1% estimate for 2026, are for the euro area.",
    },
  ],
  relatedComparisons: [
    { slug: "us-vs-china-gdp", title: "US vs China GDP", category: "countries" },
    { slug: "germany-vs-united-states", title: "Germany vs United States", category: "countries" },
    { slug: "france-vs-germany", title: "France vs Germany", category: "countries" },
    { slug: "nominal-gdp-vs-real-gdp", title: "Nominal GDP vs Real GDP", category: "economy" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The US is larger by $9.44 trillion in current dollars and by $1.10 trillion at PPP.",
    keyFact: "About 88% of the 2025 dollar gap comes from the exchange rate and price levels, not output.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 32,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "US vs EU GDP: Dollars, PPP and Per Person",
});

BUILT.metadata.metaDescription =
  "US GDP was $30.77 trillion in 2025 and EU GDP $21.33 trillion. At equal prices the gap falls from $9.44 trillion to $1.10 trillion. See the math.";

export const US_VS_EU_GDP: EditorialComparison = BUILT;
