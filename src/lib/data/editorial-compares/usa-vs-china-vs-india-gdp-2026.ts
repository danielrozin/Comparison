import { buildEditorialComparison, textAttrN } from "./helpers";
import { ECON_SRC, IMF, W } from "./economy-shared";
import type { EditorialComparison } from "./types";

/**
 * USA vs China vs India GDP, refreshed 2 January 2027 (daily build; fixes flagged by the scale-up
 * thread). The live page gave unsourced 2026 figures ($32.4T, $20.9T, $4.2T, PPP $43.5T, per
 * person ~$96,100) and growth paths to 2030. Figures now come from economy-shared.ts (World Bank
 * 2025, IMF October 2026). Own arithmetic: 30.77 / 19.50 = 1.58; 41.26 / 30.77 = 1.34;
 * 90,027 / 29,333 = 3.1; 90,027 / 11,825 = 7.6.
 * winnerName null.
 */

const PUBLISHED = "2026-06-24T11:55:28.116Z";
const UPDATED = "2027-01-02T00:00:00Z";

const US = "usa";
const CN = "china";
const IN = "india";

const SOURCES = [ECON_SRC.wbGdp, ECON_SRC.wbPpp, ECON_SRC.wbPc, ECON_SRC.wbPppPc, ECON_SRC.imfGrowth, ECON_SRC.imfGdp, ECON_SRC.imfPop];

const SHORT_ANSWER = `It depends on the measure. In current dollars the US is largest, at ${W.usGdp} in 2025, ahead of China at ${W.cnGdp} and India at ${W.inGdp} (World Bank). At purchasing power parity China leads, at ${W.cnPpp}, then the US at ${W.usPpp} and India at ${W.inPpp}. Per person the US is far ahead, and India grows fastest, at ${IMF.inGrowth25} in 2025.`;

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- In dollars, the US economy was about 1.6 times China's in 2025 and nearly 8 times India's.
- At purchasing power parity, China's economy was about 1.3 times the US economy.
- GDP per person at purchasing power parity: ${W.usPppPc} in the US, ${W.cnPppPc} in China, ${W.inPppPc} in India.
- Real growth in 2025: India ${IMF.inGrowth25}, China ${IMF.cnGrowth25}, US ${IMF.usGrowth25}. The IMF expects ${IMF.inGrowth26}, ${IMF.cnGrowth26} and ${IMF.usGrowth26} in 2026.

## The three measures

| 2025 | United States | China | India |
| --- | --- | --- | --- |
| GDP, current dollars | ${W.usGdp} | ${W.cnGdp} | ${W.inGdp} |
| GDP, PPP | ${W.usPpp} | ${W.cnPpp} | ${W.inPpp} |
| GDP per person | ${W.usPc} | ${W.cnPc} | ${W.inPc} |
| GDP per person, PPP | ${W.usPppPc} | ${W.cnPppPc} | ${W.inPppPc} |
| Population | ${IMF.usPop} | ${IMF.cnPop} | ${IMF.inPop} |

*Table: World Bank (updated December 16, 2026) for GDP, IMF October 2026 for population.*

The US figure is the same in both GDP rows because purchasing power parity is measured in US prices.

## Growth

| | United States | China | India |
| --- | --- | --- | --- |
| Real growth, 2025 | ${IMF.usGrowth25} | ${IMF.cnGrowth25} | ${IMF.inGrowth25} |
| IMF forecast, 2026 | ${IMF.usGrowth26} | ${IMF.cnGrowth26} | ${IMF.inGrowth26} |

*Table: IMF World Economic Outlook, October 2026.*

The IMF expects China's GDP to reach ${IMF.cnGdp26} and India's ${IMF.inGdp26} in 2026, in current dollars.

## Which figure to use

- **Who has the biggest economy in the world's markets:** current dollars, where the US leads.
- **Who produces the most:** purchasing power parity, where China leads.
- **Who is richest per person:** the US, about 3 times China and over 7 times India at purchasing power parity.
- **Who is growing fastest:** India.

See also [US vs China GDP](/compare/us-vs-china-gdp), [India vs Japan economy](/compare/india-vs-japan-economy) and [US vs EU GDP](/compare/us-vs-eu-gdp). See [more country economies side by side](/hub/economies).`;

const row = (label: string, a: string, b: string, c: string, winnerIndex: number | "tie") => ({
  label,
  entityAValue: a,
  entityBValue: b,
  values: [a, b, c],
  winner: (winnerIndex === 0 ? "a" : winnerIndex === 1 ? "b" : "tie") as "a" | "b" | "tie",
  winnerIndex,
});

const BUILT = buildEditorialComparison({
  slug: "usa-vs-china-vs-india-gdp-2026",
  title: "USA vs China vs India GDP",
  shortAnswer: SHORT_ANSWER,
  verdict: `The US has the largest economy in current dollars, ${W.usGdp} in 2025, and by far the highest GDP per person. China is largest at purchasing power parity, at ${W.cnPpp}. India is the fastest-growing of the three.\n\nWorld Bank and IMF figures, read January 2, 2027.`,
  category: "countries",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: US,
      slug: US,
      name: "United States",
      shortDesc: `GDP of ${W.usGdp} in 2025, ${W.usPppPc} per person.`,
      imageUrl: null,
      entityType: "concept",
      position: 0,
      pros: [`${W.usGdp} GDP in current dollars`, `${W.usPppPc} per person`],
      cons: [`${IMF.usGrowth25} growth in 2025`],
      bestFor: "Size in dollars and income per person",
    },
    {
      id: CN,
      slug: CN,
      name: "China",
      shortDesc: `GDP of ${W.cnGdp} in 2025, ${W.cnPpp} at purchasing power parity.`,
      imageUrl: null,
      entityType: "concept",
      position: 1,
      pros: [`${W.cnPpp} GDP at PPP`, `${IMF.cnGrowth25} growth in 2025`],
      cons: [`${W.cnPppPc} per person at PPP`],
      bestFor: "Total output at purchasing power parity",
    },
    {
      id: IN,
      slug: IN,
      name: "India",
      shortDesc: `GDP of ${W.inGdp} in 2025, growing ${IMF.inGrowth25}.`,
      imageUrl: null,
      entityType: "concept",
      position: 2,
      pros: [`${IMF.inGrowth25} growth in 2025`, `${W.inPpp} GDP at PPP`],
      cons: [`${W.inPppPc} per person at PPP`],
      bestFor: "Growth",
    },
  ],
  keyDifferences: [
    row("GDP, current dollars, 2025", W.usGdp, W.cnGdp, W.inGdp, 0),
    row("GDP, PPP, 2025", W.usPpp, W.cnPpp, W.inPpp, 1),
    row("GDP per person, PPP", W.usPppPc, W.cnPppPc, W.inPppPc, 0),
    row("Real growth, 2025", IMF.usGrowth25, IMF.cnGrowth25, IMF.inGrowth25, 2),
    row("Population, 2025", IMF.usPop, IMF.cnPop, IMF.inPop, "tie"),
  ],
  attributes: [
    textAttrN("gdp", "GDP, current dollars, 2025", "Size", [
      { entityId: US, text: W.usGdp, winner: true },
      { entityId: CN, text: W.cnGdp },
      { entityId: IN, text: W.inGdp },
    ]),
    textAttrN("ppp", "GDP, PPP, 2025", "Size", [
      { entityId: US, text: W.usPpp },
      { entityId: CN, text: W.cnPpp, winner: true },
      { entityId: IN, text: W.inPpp },
    ]),
    textAttrN("pc", "GDP per person", "Income", [
      { entityId: US, text: W.usPc, winner: true },
      { entityId: CN, text: W.cnPc },
      { entityId: IN, text: W.inPc },
    ]),
    textAttrN("ppppc", "GDP per person, PPP", "Income", [
      { entityId: US, text: W.usPppPc, winner: true },
      { entityId: CN, text: W.cnPppPc },
      { entityId: IN, text: W.inPppPc },
    ]),
    textAttrN("growth", "Real growth, 2025", "Growth", [
      { entityId: US, text: IMF.usGrowth25 },
      { entityId: CN, text: IMF.cnGrowth25 },
      { entityId: IN, text: IMF.inGrowth25, winner: true },
    ]),
    textAttrN("forecast", "Growth forecast, 2026", "Growth", [
      { entityId: US, text: IMF.usGrowth26 },
      { entityId: CN, text: IMF.cnGrowth26 },
      { entityId: IN, text: IMF.inGrowth26, winner: true },
    ]),
  ],
  faqs: [
    {
      question: "Which is the biggest economy: the US, China or India?",
      answer: `In current dollars, the US: ${W.usGdp} in 2025, against ${W.cnGdp} for China and ${W.inGdp} for India. At purchasing power parity, China: ${W.cnPpp}.`,
    },
    {
      question: "Why is China bigger at purchasing power parity?",
      answer: "Purchasing power parity values output at the same prices everywhere. Goods and services cost less in China than in the US, so the same output counts for more.",
    },
    {
      question: "Which is growing fastest?",
      answer: `India: ${IMF.inGrowth25} in 2025, against ${IMF.cnGrowth25} for China and ${IMF.usGrowth25} for the US. The IMF forecasts ${IMF.inGrowth26}, ${IMF.cnGrowth26} and ${IMF.usGrowth26} for 2026.`,
    },
    {
      question: "How do incomes per person compare?",
      answer: `At purchasing power parity, ${W.usPppPc} in the US, ${W.cnPppPc} in China and ${W.inPppPc} in India in 2025.`,
    },
    {
      question: "How big will China's and India's economies be in 2026?",
      answer: `The IMF's October 2026 estimates are ${IMF.cnGdp26} for China and ${IMF.inGdp26} for India, in current dollars.`,
    },
  ],
  relatedComparisons: [
    { slug: "us-vs-china-gdp", title: "US vs China GDP", category: "countries" },
    { slug: "india-vs-japan-economy", title: "India vs Japan Economy", category: "countries" },
    { slug: "us-vs-eu-gdp", title: "US vs EU GDP", category: "countries" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "The US in dollars and per person; China at purchasing power parity; India for growth.",
    keyFact: `2025 GDP: US ${W.usGdp}, China ${W.cnGdp}, India ${W.inGdp}. At PPP: ${W.usPpp}, ${W.cnPpp}, ${W.inPpp}.`,
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 30,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-02",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "USA vs China vs India GDP: Size and Growth",
});

BUILT.metadata.metaDescription = `US GDP was ${W.usGdp}, China's ${W.cnGdp} and India's ${W.inGdp} in 2025. Compare PPP, GDP per person and growth from World Bank and IMF data.`;

export const USA_VS_CHINA_VS_INDIA_GDP: EditorialComparison = BUILT;
