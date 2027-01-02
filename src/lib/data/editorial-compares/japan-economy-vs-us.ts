import { buildEditorialComparison, textAttr } from "./helpers";
import { ECON_SRC, IMF, W } from "./economy-shared";
import type { EditorialComparison } from "./types";

/**
 * Japan economy vs US economy, refreshed 2 January 2027 (daily build; fixes flagged by the
 * scale-up thread). The live page said Japan had "higher per capita income at $39,285" beside
 * $82,623 for the US, gave US GDP as $27.4 trillion (a 2023-level figure labelled 2025), and
 * quoted wages with no source. Figures now come from economy-shared.ts (World Bank 2025, IMF
 * October 2026). Own arithmetic: 30.77 / 4.44 = 6.9; 90,027 / 35,951 = 2.5; 90,027 / 55,422 = 1.6.
 * winnerName null.
 */

const PUBLISHED = "2026-11-25T09:08:56.222Z";
const UPDATED = "2027-01-02T00:00:00Z";

const US = "united-states-economy";
const JP = "japan-economy";

const SOURCES = [ECON_SRC.wbGdp, ECON_SRC.wbPc, ECON_SRC.wbPppPc, ECON_SRC.imfGrowth, ECON_SRC.imfUnemp, ECON_SRC.imfInfl, ECON_SRC.imfDebt, ECON_SRC.imfPop];

const SHORT_ANSWER = `The US economy is about 6.9 times the size of Japan's: ${W.usGdp} against ${W.jpGdp} in 2025, in current dollars (World Bank). Americans also produce more per person, ${W.usPc} against ${W.jpPc}, or ${W.usPppPc} against ${W.jpPppPc} once prices are taken into account. Japan has lower unemployment, at ${IMF.jpUnemp}, but far higher government debt.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- GDP in 2025: United States ${W.usGdp}, Japan ${W.jpGdp}.
- GDP per person: ${W.usPc} in the US and ${W.jpPc} in Japan, 2.5 times apart in dollars and 1.6 times at purchasing power parity.
- Growth in 2025: ${IMF.usGrowth25} in the US and ${IMF.jpGrowth25} in Japan. The IMF expects ${IMF.usGrowth26} and ${IMF.jpGrowth26} in 2026.
- Government debt: ${IMF.jpDebt} of GDP in Japan and ${IMF.usDebt} in the US.
- Inflation in 2025 was higher in Japan, at ${IMF.jpInfl}, than in the US, at ${IMF.usInfl}.

## Size and income

| 2025 | United States | Japan |
| --- | --- | --- |
| GDP, current dollars | ${W.usGdp} | ${W.jpGdp} |
| GDP per person | ${W.usPc} | ${W.jpPc} |
| GDP per person, PPP | ${W.usPppPc} | ${W.jpPppPc} |
| Population | ${IMF.usPop} | ${IMF.jpPop} |

*Table: World Bank (updated December 16, 2026) for GDP, IMF October 2026 for population.*

The gap per person narrows at purchasing power parity because prices in Japan are lower for the same goods. A weak yen also shrinks Japan's figures when they're converted to dollars.

## Growth, jobs and prices

| 2025 | United States | Japan |
| --- | --- | --- |
| Real GDP growth | ${IMF.usGrowth25} | ${IMF.jpGrowth25} |
| 2026 forecast | ${IMF.usGrowth26} | ${IMF.jpGrowth26} |
| Unemployment | ${IMF.usUnemp} | ${IMF.jpUnemp} |
| Inflation | ${IMF.usInfl} | ${IMF.jpInfl} |
| Government debt | ${IMF.usDebt} of GDP | ${IMF.jpDebt} of GDP |

*Table: IMF World Economic Outlook, October 2026.*

Japan's government debt is about twice its GDP. Its unemployment has stayed around ${IMF.jpUnemp}, well under the US rate.

## Which figure to use

- **For the size of each economy:** GDP in current dollars. The US is about 6.9 times bigger.
- **For living standards:** GDP per person at purchasing power parity, where the US leads by about 1.6 times.
- **For momentum:** real growth, where the US has grown faster in both years.

See also [India vs Japan economy](/compare/india-vs-japan-economy), [US vs EU GDP](/compare/us-vs-eu-gdp) and [China vs Japan economy](/compare/china-economy-vs-japan). See [more country economies side by side](/hub/economies).`;

const BUILT = buildEditorialComparison({
  slug: "japan-economy-vs-us",
  title: "Japan Economy vs US Economy",
  shortAnswer: SHORT_ANSWER,
  verdict: `The US economy is far larger, at ${W.usGdp} against ${W.jpGdp} in 2025, and richer per person, at ${W.usPppPc} against ${W.jpPppPc} at purchasing power parity. Japan has lower unemployment and much higher government debt.\n\nWorld Bank and IMF figures, read January 2, 2027.`,
  category: "economy",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: US,
      slug: US,
      name: "United States Economy",
      shortDesc: `A ${W.usGdp} economy in 2025, ${W.usPc} per person.`,
      imageUrl: null,
      entityType: "concept",
      position: 0,
      pros: [`${W.usGdp} GDP in 2025`, `${W.usPppPc} per person at PPP`, `${IMF.usGrowth25} growth in 2025`],
      cons: [`Government debt ${IMF.usDebt} of GDP`, `Unemployment ${IMF.usUnemp}`, `Inflation ${IMF.usInfl} in 2025`],
      bestFor: "Size and income per person",
    },
    {
      id: JP,
      slug: JP,
      name: "Japan Economy",
      shortDesc: `A ${W.jpGdp} economy in 2025, with ${W.jpPppPc} per person at purchasing power parity.`,
      imageUrl: null,
      entityType: "concept",
      position: 1,
      pros: [`Unemployment ${IMF.jpUnemp}`, `${W.jpPppPc} per person at PPP`, "Lower prices than the US for the same goods"],
      cons: [`Government debt ${IMF.jpDebt} of GDP`, `${IMF.jpGrowth25} growth in 2025`, "Shrinking population"],
      bestFor: "Low unemployment",
    },
  ],
  keyDifferences: [
    { label: "GDP, 2025", entityAValue: W.usGdp, entityBValue: W.jpGdp, winner: "a" },
    { label: "GDP per person, PPP", entityAValue: W.usPppPc, entityBValue: W.jpPppPc, winner: "a" },
    { label: "Growth, 2025", entityAValue: IMF.usGrowth25, entityBValue: IMF.jpGrowth25, winner: "a" },
    { label: "Unemployment, 2025", entityAValue: IMF.usUnemp, entityBValue: IMF.jpUnemp, winner: "b" },
    { label: "Government debt", entityAValue: `${IMF.usDebt} of GDP`, entityBValue: `${IMF.jpDebt} of GDP`, winner: "a" },
  ],
  attributes: [
    textAttr("gdp", "GDP, 2025", "Size", US, JP, W.usGdp, W.jpGdp),
    textAttr("pc", "GDP per person", "Income", US, JP, W.usPc, W.jpPc),
    textAttr("ppppc", "GDP per person, PPP", "Income", US, JP, W.usPppPc, W.jpPppPc),
    textAttr("pop", "Population", "Size", US, JP, IMF.usPop, IMF.jpPop),
    textAttr("growth", "Real growth, 2025", "Growth", US, JP, IMF.usGrowth25, IMF.jpGrowth25),
    textAttr("forecast", "Growth forecast, 2026", "Growth", US, JP, IMF.usGrowth26, IMF.jpGrowth26),
    textAttr("unemp", "Unemployment", "Jobs", US, JP, IMF.usUnemp, IMF.jpUnemp),
    textAttr("infl", "Inflation, 2025", "Prices", US, JP, IMF.usInfl, IMF.jpInfl),
    textAttr("debt", "Government debt", "Debt", US, JP, `${IMF.usDebt} of GDP`, `${IMF.jpDebt} of GDP`),
  ],
  faqs: [
    {
      question: "How much bigger is the US economy than Japan's?",
      answer: `About 6.9 times in 2025: ${W.usGdp} against ${W.jpGdp} in current dollars, World Bank figures.`,
    },
    {
      question: "Is Japan richer than the US per person?",
      answer: `No. GDP per person was ${W.usPc} in the US and ${W.jpPc} in Japan in 2025. At purchasing power parity it was ${W.usPppPc} and ${W.jpPppPc}.`,
    },
    {
      question: "Which has more government debt?",
      answer: `Japan: ${IMF.jpDebt} of GDP in 2025, against ${IMF.usDebt} for the US, IMF figures.`,
    },
    {
      question: "Which economy grew faster?",
      answer: `The US: ${IMF.usGrowth25} in 2025 against ${IMF.jpGrowth25} for Japan. The IMF forecasts ${IMF.usGrowth26} and ${IMF.jpGrowth26} for 2026.`,
    },
    {
      question: "Which has lower unemployment?",
      answer: `Japan, at ${IMF.jpUnemp} in 2025, against ${IMF.usUnemp} in the US.`,
    },
  ],
  relatedComparisons: [
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
    { slug: "china-economy-vs-japan", title: "China Economy vs Japan Economy", category: "economy" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The US for size, income and growth; Japan for lower unemployment.",
    keyFact: `2025 GDP: US ${W.usGdp}, Japan ${W.jpGdp}. Per person at PPP: ${W.usPppPc} and ${W.jpPppPc}.`,
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 26,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-02",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "Japan vs US Economy: GDP, Income and Debt",
});

BUILT.metadata.metaDescription = `US GDP was ${W.usGdp} and Japan's ${W.jpGdp} in 2025. Compare GDP per person, growth, unemployment, inflation and government debt.`;

export const JAPAN_ECONOMY_VS_US: EditorialComparison = BUILT;
