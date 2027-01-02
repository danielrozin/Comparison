import { buildEditorialComparison, textAttr } from "./helpers";
import { ECON_SRC, IMF, W } from "./economy-shared";
import type { EditorialComparison } from "./types";

/**
 * China economy vs Japan economy, refreshed 2 January 2027 (daily build; fixes flagged by the
 * scale-up thread). The live page gave 2024-25 figures with no sources behind them (GDP $17.9
 * trillion, Japan per person $32,140, a 29% manufacturing share and HDI ranks). Figures now come
 * from economy-shared.ts (World Bank 2025, IMF October 2026). Own arithmetic: 19.50 / 4.44 = 4.4;
 * 35,951 / 13,862 = 2.6; 55,422 / 29,333 = 1.9; 41.26 / 6.84 = 6.0.
 * winnerName null.
 */

const PUBLISHED = "2026-11-13T00:17:47.394Z";
const UPDATED = "2027-01-02T00:00:00Z";

const CN = "china-economy";
const JP = "japan-economy";

const SOURCES = [ECON_SRC.wbGdp, ECON_SRC.wbPc, ECON_SRC.wbPpp, ECON_SRC.wbPppPc, ECON_SRC.imfGrowth, ECON_SRC.imfUnemp, ECON_SRC.imfInfl, ECON_SRC.imfDebt, ECON_SRC.imfGdp];

const SHORT_ANSWER = `China's economy is about 4.4 times the size of Japan's: ${W.cnGdp} against ${W.jpGdp} in 2025, in current dollars (World Bank). Japan is richer per person, at ${W.jpPc} against ${W.cnPc}, or ${W.jpPppPc} against ${W.cnPppPc} once prices are taken into account. China grew ${IMF.cnGrowth25} in 2025 and Japan ${IMF.jpGrowth25}.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- GDP in 2025: China ${W.cnGdp}, Japan ${W.jpGdp}. At purchasing power parity, ${W.cnPpp} and ${W.jpPpp}.
- GDP per person: ${W.jpPc} in Japan and ${W.cnPc} in China, 2.6 times apart in dollars and 1.9 times at purchasing power parity.
- Growth: ${IMF.cnGrowth25} in China and ${IMF.jpGrowth25} in Japan in 2025; the IMF expects ${IMF.cnGrowth26} and ${IMF.jpGrowth26} in 2026.
- Prices: flat in China in 2025 (${IMF.cnInfl}), up ${IMF.jpInfl} in Japan.
- Government debt: ${IMF.jpDebt} of GDP in Japan, ${IMF.cnDebt} in China.

## Size and income

| 2025 | China | Japan |
| --- | --- | --- |
| GDP, current dollars | ${W.cnGdp} | ${W.jpGdp} |
| GDP, PPP | ${W.cnPpp} | ${W.jpPpp} |
| GDP per person | ${W.cnPc} | ${W.jpPc} |
| GDP per person, PPP | ${W.cnPppPc} | ${W.jpPppPc} |
| Population | ${IMF.cnPop} | ${IMF.jpPop} |

*Table: World Bank (updated December 16, 2026) for GDP, IMF October 2026 for population.*

China's lead grows at purchasing power parity, to about 6 times Japan's output, because the same goods cost less in China. The IMF expects China's GDP to reach ${IMF.cnGdp26} in 2026 and Japan's ${IMF.jpGdp26}.

## Growth, jobs, prices and debt

| 2025 | China | Japan |
| --- | --- | --- |
| Real GDP growth | ${IMF.cnGrowth25} | ${IMF.jpGrowth25} |
| 2026 forecast | ${IMF.cnGrowth26} | ${IMF.jpGrowth26} |
| Unemployment | ${IMF.cnUnemp} | ${IMF.jpUnemp} |
| Inflation | ${IMF.cnInfl} | ${IMF.jpInfl} |
| Government debt | ${IMF.cnDebt} of GDP | ${IMF.jpDebt} of GDP |

*Table: IMF World Economic Outlook, October 2026.*

## Which figure to use

- **For the size of each economy:** GDP in current dollars, where China is about 4.4 times larger.
- **For living standards:** GDP per person at purchasing power parity, where Japan leads by about 1.9 times.
- **For momentum:** real growth, where China grows several times faster.

See also [Japan vs US economy](/compare/japan-economy-vs-us), [India vs Japan economy](/compare/india-vs-japan-economy) and [US vs China GDP](/compare/us-vs-china-gdp). See [more country economies side by side](/hub/economies).`;

const BUILT = buildEditorialComparison({
  slug: "china-economy-vs-japan",
  title: "China Economy vs Japan Economy",
  shortAnswer: SHORT_ANSWER,
  verdict: `China's economy is far larger, at ${W.cnGdp} against ${W.jpGdp} in 2025, and grows faster. Japan is richer per person, at ${W.jpPppPc} against ${W.cnPppPc} at purchasing power parity, with lower unemployment and much higher government debt.\n\nWorld Bank and IMF figures, read January 2, 2027.`,
  category: "economy",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: CN,
      slug: CN,
      name: "China Economy",
      shortDesc: `A ${W.cnGdp} economy in 2025, ${W.cnPc} per person.`,
      imageUrl: null,
      entityType: "concept",
      position: 0,
      pros: [`${W.cnGdp} GDP in 2025`, `${IMF.cnGrowth25} growth in 2025`, `Government debt ${IMF.cnDebt} of GDP`],
      cons: [`${W.cnPppPc} per person at PPP`, `Unemployment ${IMF.cnUnemp}`, `Inflation ${IMF.cnInfl} in 2025`],
      bestFor: "Size and growth",
    },
    {
      id: JP,
      slug: JP,
      name: "Japan Economy",
      shortDesc: `A ${W.jpGdp} economy in 2025, with ${W.jpPppPc} per person at purchasing power parity.`,
      imageUrl: null,
      entityType: "concept",
      position: 1,
      pros: [`${W.jpPppPc} per person at PPP`, `Unemployment ${IMF.jpUnemp}`, `${W.jpPc} per person in dollars`],
      cons: [`Government debt ${IMF.jpDebt} of GDP`, `${IMF.jpGrowth25} growth in 2025`, "Shrinking population"],
      bestFor: "Income per person",
    },
  ],
  keyDifferences: [
    { label: "GDP, 2025", entityAValue: W.cnGdp, entityBValue: W.jpGdp, winner: "a" },
    { label: "GDP per person, PPP", entityAValue: W.cnPppPc, entityBValue: W.jpPppPc, winner: "b" },
    { label: "Growth, 2025", entityAValue: IMF.cnGrowth25, entityBValue: IMF.jpGrowth25, winner: "a" },
    { label: "Unemployment, 2025", entityAValue: IMF.cnUnemp, entityBValue: IMF.jpUnemp, winner: "b" },
    { label: "Government debt", entityAValue: `${IMF.cnDebt} of GDP`, entityBValue: `${IMF.jpDebt} of GDP`, winner: "a" },
  ],
  attributes: [
    textAttr("gdp", "GDP, 2025", "Size", CN, JP, W.cnGdp, W.jpGdp),
    textAttr("ppp", "GDP, PPP", "Size", CN, JP, W.cnPpp, W.jpPpp),
    textAttr("pc", "GDP per person", "Income", CN, JP, W.cnPc, W.jpPc),
    textAttr("ppppc", "GDP per person, PPP", "Income", CN, JP, W.cnPppPc, W.jpPppPc),
    textAttr("growth", "Real growth, 2025", "Growth", CN, JP, IMF.cnGrowth25, IMF.jpGrowth25),
    textAttr("forecast", "Growth forecast, 2026", "Growth", CN, JP, IMF.cnGrowth26, IMF.jpGrowth26),
    textAttr("unemp", "Unemployment", "Jobs", CN, JP, IMF.cnUnemp, IMF.jpUnemp),
    textAttr("infl", "Inflation, 2025", "Prices", CN, JP, IMF.cnInfl, IMF.jpInfl),
    textAttr("debt", "Government debt", "Debt", CN, JP, `${IMF.cnDebt} of GDP`, `${IMF.jpDebt} of GDP`),
  ],
  faqs: [
    {
      question: "How much bigger is China's economy than Japan's?",
      answer: `About 4.4 times in 2025: ${W.cnGdp} against ${W.jpGdp} in current dollars. At purchasing power parity it's about 6 times.`,
    },
    {
      question: "Is Japan richer than China per person?",
      answer: `Yes. GDP per person was ${W.jpPc} in Japan and ${W.cnPc} in China in 2025, or ${W.jpPppPc} and ${W.cnPppPc} at purchasing power parity.`,
    },
    {
      question: "Which economy is growing faster?",
      answer: `China: ${IMF.cnGrowth25} in 2025 against ${IMF.jpGrowth25} for Japan. The IMF forecasts ${IMF.cnGrowth26} and ${IMF.jpGrowth26} for 2026.`,
    },
    {
      question: "Which has higher inflation?",
      answer: `Japan: consumer prices rose ${IMF.jpInfl} in 2025, while China's were flat at ${IMF.cnInfl}, IMF figures.`,
    },
    {
      question: "Which has more government debt?",
      answer: `Japan, at ${IMF.jpDebt} of GDP in 2025, against ${IMF.cnDebt} for China, IMF figures.`,
    },
  ],
  relatedComparisons: [
    { slug: "japan-economy-vs-us", title: "Japan Economy vs US Economy", category: "economy" },
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
    { slug: "us-vs-china-gdp", title: "US vs China GDP", category: "countries" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "China for size and growth; Japan for income per person and lower unemployment.",
    keyFact: `2025 GDP: China ${W.cnGdp}, Japan ${W.jpGdp}. Per person at PPP: ${W.cnPppPc} and ${W.jpPppPc}.`,
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 28,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-02",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "China vs Japan Economy: GDP and Income",
});

BUILT.metadata.metaDescription = `China's GDP was ${W.cnGdp} and Japan's ${W.jpGdp} in 2025. Compare GDP per person, PPP, growth, unemployment, inflation and debt.`;

export const CHINA_ECONOMY_VS_JAPAN: EditorialComparison = BUILT;
