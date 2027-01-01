import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * India vs Japan economy. New page, 1 January 2027.
 * Read 1 January 2027:
 * - IMF DataMapper API, World Economic Outlook October 2026: NGDPD (billion US dollars) India 2025
 *   3,908.964, 2026 4,060.207, 2027 4,521.197, 2028 4,995.623, 2029 5,542.035, 2030 6,129.559,
 *   2031 6,744.026; Japan 4,453.094, 4,341.986, 4,467.610, 4,647.178, 4,771.837, 4,879.015, 4,999.053.
 *   PPPGDP 2026 India 19,192.617, Japan 7,324.055. NGDPDPC 2026 2,749.652 and 35,399.602. PPPPC 2026
 *   12,997.619 and 59,711.992. PPPGDP 2009: 4,244.16 and 4,203.514 (first year India is ahead). LP 2026 1,476.626 and 122.656. NGDP_RPCH 2026 7.0 and 0.7.
 * - IMF statistical appendix: yen at 158.8 (2026) and 158.4 (2027); India reports April to March.
 * - World Bank API (updated 2026-12-16), 2025: India 3,908.963 bn, Japan 4,435.163 bn; in own currency
 *   345,367.96 bn rupees and 663,757.3 bn yen; official rates 2021: 73.92 and 109.75.
 * - Cabinet Office Japan, December 22, 2026: CY2025 Japan 4,490.9, India 3,956.1 (bn dollars).
 * - Cabinet Office Japan, December 8, 2026: Jul-Sep 2026 year on year 1.1% real, 3.6% nominal.
 * - MoSPI, August 31, 2026: FY2025-26 nominal GDP Rs 3,45,36,796 crore, the same as the World Bank's 2025.
 * - MoSPI, November 30, 2026: Jul-Sep 2026 7.9% real, 12.5% nominal; next estimate January 7, 2027.
 * - PIB, December 29, 2025: "With GDP valued at USD 4.18 trillion, India has surpassed Japan".
 * - ECB reference rates 31 December 2026 per euro: 1.0585 dollars, 172.11 yen, 99.0043 rupees.
 * Own arithmetic: cross rates 162.6 yen and 93.53 rupees per dollar; break-even yen for 2027 =
 * 4,467.610 x 158.4 / 4,521.197 = 156.5; conversions of 2025 GDP at 2021 and year-end 2026 rates.
 * Not found: the rupee rate behind the IMF's dollar figures for India.
 * winnerName null.
 */

const PUBLISHED = "2027-01-01T00:00:00Z";
const UPDATED = "2027-01-01T00:00:00Z";

const INDIA = "india";
const JAPAN = "japan";

const SOURCES = [
  {
    name: "IMF DataMapper: GDP, current prices, October 2026",
    url: "https://www.imf.org/external/datamapper/NGDPD@WEO/USA/EU/IND/JPN",
    description: "GDP in US dollars for India and Japan, with estimates and forecasts to 2031.",
  },
  {
    name: "IMF: World Economic Outlook, October 2026, statistical appendix",
    url: "https://www.imf.org/-/media/files/publications/weo/2026/october/english/statsappendix.pdf",
    description: "Yen rate assumptions for 2026 and 2027, and India's April to March reporting year.",
  },
  {
    name: "World Bank: GDP (current US$), India and Japan",
    url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=IN-JP",
    description: "2025 GDP in current US dollars, database updated December 16, 2026.",
  },
  {
    name: "Cabinet Office, Government of Japan: Annual Report on National Accounts for 2025",
    url: "https://www.esri.cao.go.jp/en/sna/data/kakuhou/files/2025/pdf/point_flow_en20261222.pdf",
    description: "International comparison of 2025 GDP, including Japan and India, December 22, 2026.",
  },
  {
    name: "Cabinet Office, Government of Japan: quarterly GDP, July to September 2026",
    url: "https://www.esri.cao.go.jp/en/sna/data/sokuhou/files/2026/qe263_2/pdf/gaiyou2632_e.pdf",
    description: "Second preliminary estimates, December 8, 2026.",
  },
  {
    name: "India's Ministry of Statistics: GDP estimates for July to September 2026",
    url: "https://www.mospi.gov.in/uploads/release_calendar/1796035887893_Press_Note_on_GDP_Estimates_for_Q2_2026-27.pdf",
    description: "Real and nominal growth, and the date of the next estimate, November 30, 2026.",
  },
  {
    name: "India's Press Information Bureau: 2025, A Defining Year for India's Growth",
    url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/dec/doc20251229746901.pdf",
    description: "The government's statement that India had passed Japan, December 29, 2025.",
  },
  {
    name: "European Central Bank: euro reference rates",
    url: "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html",
    description: "Dollar, yen and rupee rates on December 31, 2026.",
  },
];

const SHORT_ANSWER =
  "Japan's economy is still bigger than India's in dollars. The IMF puts 2026 GDP at $4.34 trillion for Japan and $4.06 trillion for India, and forecasts that India moves ahead in 2027. At purchasing power parity India is already 2.6 times larger. Per person, Japan is far richer: $35,400 against $2,750.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- India has not passed Japan in nominal GDP in any finished year in the IMF's data. World Bank and Japanese government figures for 2025 agree.
- The IMF forecasts India ahead by $54 billion in 2027, a lead of 1.2%.
- A yen stronger than about 156.5 per dollar would erase that 2027 lead.
- On the IMF's path, India is more than 10% ahead by 2029.
- Japan's GDP per person is about 12.9 times India's in dollars, and 4.6 times at local prices.

## Has India passed Japan?

Not yet. Three sources cover 2025, and all three put Japan first:

| 2025 GDP | India | Japan | Japan's lead |
| --- | --- | --- | --- |
| IMF, October 2026 | $3.91 trillion | $4.45 trillion | $0.54 trillion |
| World Bank, December 2026 | $3.91 trillion | $4.44 trillion | $0.53 trillion |
| Japan's Cabinet Office, December 2026 | $3.96 trillion | $4.49 trillion | $0.53 trillion |

*Table: nominal GDP in current US dollars. India's 2025 is the fiscal year from April 2025 to March 2026. Japan's is the calendar year. The Cabinet Office takes India's figure from the World Bank.*

You may have read the opposite. On December 29, 2025, an Indian government release valued India's GDP at $4.18 trillion and said the country had passed Japan to become the fourth-largest economy. India's fiscal year was not over, and the figures published since are lower. In February 2026 India also moved its national accounts to a new base year, 2022-23.

## When does India move ahead?

| IMF, current US dollars | India | Japan | India compared with Japan |
| --- | --- | --- | --- |
| 2026 estimate | $4.06 trillion | $4.34 trillion | 6.5% smaller |
| 2027 forecast | $4.52 trillion | $4.47 trillion | 1.2% larger |
| 2028 forecast | $5.00 trillion | $4.65 trillion | 7.5% larger |
| 2029 forecast | $5.54 trillion | $4.77 trillion | 16.1% larger |
| 2031 forecast | $6.74 trillion | $5.00 trillion | 34.9% larger |

*Table: IMF World Economic Outlook, October 2026. The last column is our division of the two.*

If you want a lead too large for a currency swing to undo, 10% is a fair test. India passes it in 2029 on these numbers, two years after it first moves ahead.

The 2027 lead is thin. The IMF assumes 158.4 yen per dollar that year, which makes its forecast for Japan about 708 trillion yen. Divide that by India's $4.52 trillion and the two tie at 156.5 yen per dollar. A yen just 1.2% stronger than the IMF assumes would keep Japan in front, if India's figure stayed the same.

## How much is the yen, and how much is growth?

Both matter. In its own currency, India's GDP grew 46% from 2021 to 2025, and Japan's grew 16%. Over the same years a yen lost 27% of its dollar value. Convert the same 2025 output at three different exchange rates and you can see the effect:

| Rates used for 2025 GDP | India | Japan | Japan's lead |
| --- | --- | --- | --- |
| 2021 average: 73.92 rupees, 109.75 yen | $4.67 trillion | $6.05 trillion | $1.38 trillion |
| 2025 rates, World Bank | $3.91 trillion | $4.44 trillion | $0.53 trillion |
| December 31, 2026: 93.53 rupees, 162.6 yen | $3.69 trillion | $4.08 trillion | $0.39 trillion |

*Table: our calculation. 345.4 trillion rupees and 663.8 trillion yen, divided by each rate per dollar. Year-end rates come from European Central Bank reference rates.*

At 2021 exchange rates, Japan would still be well clear. So the race is close partly because India is growing fast and partly because the yen is weak. The rupee has fallen too, which has slowed India's climb in dollars.

Recent growth is not close. In July to September 2026, India's real GDP was 7.9% higher than a year earlier, and Japan's was 1.1% higher.

## Who is ahead on other measures?

- **Purchasing power parity:** India, by a wide margin. The IMF's 2026 estimate is $19.19 trillion for India and $7.32 trillion for Japan, in international dollars. In the IMF's data, India first passed Japan on this measure in 2009.
- **GDP per person:** Japan. In 2026 it is $35,400 against $2,750 in current dollars, and $59,712 against $12,998 at PPP.
- **Population:** India has 1.48 billion people and Japan has 122.7 million, so India needs only about a twelfth of Japan's output per person to match its total.

## Which measure should you use?

- **Use nominal dollars** for rankings, trade and financial weight. "Fourth-largest economy" headlines normally mean this measure.
- **Use PPP** to compare how much each country produces and consumes at home.
- **Use GDP per person at PPP** to compare average living standards. A bigger total does not make the average Indian household richer than a Japanese one.

India's first estimate for the fiscal year that ends in March 2027 is due on January 7, 2027. Expect new headlines then, and look at which year and which exchange rate they use.

For more on both countries, see [India vs China](/compare/india-vs-china), [China economy vs Japan](/compare/china-economy-vs-japan) and [Japan economy vs US](/compare/japan-economy-vs-us). The difference between current prices and real growth is explained in [nominal GDP vs real GDP](/compare/nominal-gdp-vs-real-gdp). See [more country economies side by side](/hub/economies).`;

const BUILT = buildEditorialComparison({
  slug: "india-vs-japan-economy",
  title: "India vs Japan Economy",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Japan is still ahead in nominal GDP, by $282 billion in the IMF's 2026 estimate. The IMF forecasts India ahead in 2027. India already has the larger economy at purchasing power parity, and Japan has much higher GDP per person.\n\nIMF World Economic Outlook, October 2026.",
  category: "countries",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: INDIA,
      slug: INDIA,
      name: "India",
      shortDesc: "GDP of $4.06 trillion in 2026 on the IMF's estimate, growing 7.0% a year in real terms.",
      imageUrl: null,
      entityType: "place",
      position: 0,
      pros: ["7.0% real growth estimated for 2026", "$19.19 trillion at PPP, 2.6 times Japan", "Forecast to pass Japan in dollars in 2027"],
      cons: ["$2,750 of GDP per person", "Rupee has weakened against the dollar", "6.5% smaller than Japan in 2026 dollars"],
      bestFor: "Fast growth and size at local prices",
    },
    {
      id: JAPAN,
      slug: JAPAN,
      name: "Japan",
      shortDesc: "GDP of $4.34 trillion in 2026 on the IMF's estimate, with $35,400 per person.",
      imageUrl: null,
      entityType: "place",
      position: 1,
      pros: ["$35,400 of GDP per person", "Larger nominal GDP in 2025 and 2026", "$59,712 per person at PPP"],
      cons: ["0.7% real growth estimated for 2026", "Weak yen cuts its dollar total", "Population of 122.7 million is falling"],
      bestFor: "Higher income per person",
    },
  ],
  keyDifferences: [
    { label: "Nominal GDP, 2026 estimate", entityAValue: "$4.06 trillion", entityBValue: "$4.34 trillion", winner: "b" },
    { label: "Nominal GDP, 2027 forecast", entityAValue: "$4.52 trillion", entityBValue: "$4.47 trillion", winner: "a" },
    { label: "GDP at PPP, 2026 estimate", entityAValue: "$19.19 trillion", entityBValue: "$7.32 trillion", winner: "a" },
    { label: "GDP per person, 2026", entityAValue: "$2,750", entityBValue: "$35,400", winner: "b" },
    { label: "Real growth, 2026 estimate", entityAValue: "7.0%", entityBValue: "0.7%", winner: "a" },
    { label: "Population, 2026", entityAValue: "1.48 billion", entityBValue: "122.7 million", winner: "tie" },
  ],
  attributes: [
    textAttr("gdp-2025", "Nominal GDP, 2025, IMF", "Size", INDIA, JAPAN, "$3.91 trillion", "$4.45 trillion"),
    textAttr("gdp-2026", "Nominal GDP, 2026 IMF estimate", "Size", INDIA, JAPAN, "$4.06 trillion", "$4.34 trillion"),
    textAttr("gdp-2027", "Nominal GDP, 2027 IMF forecast", "Size", INDIA, JAPAN, "$4.52 trillion", "$4.47 trillion"),
    textAttr("gdp-ppp", "GDP at PPP, 2026 IMF estimate", "Size", INDIA, JAPAN, "$19.19 trillion", "$7.32 trillion"),
    textAttr("per-person", "GDP per person, 2026, current dollars", "People", INDIA, JAPAN, "$2,750", "$35,400"),
    textAttr("per-person-ppp", "GDP per person, 2026, PPP", "People", INDIA, JAPAN, "$12,998", "$59,712"),
    textAttr("population", "Population, 2026", "People", INDIA, JAPAN, "1.48 billion", "122.7 million"),
    textAttr("growth-2026", "Real GDP growth, 2026 IMF estimate", "Growth", INDIA, JAPAN, "7.0%", "0.7%"),
    textAttr("growth-quarter", "Real growth on a year earlier, July to September 2026", "Growth", INDIA, JAPAN, "7.9%", "1.1%"),
    textAttr("nominal-quarter", "Nominal growth on a year earlier, July to September 2026", "Growth", INDIA, JAPAN, "12.5%", "3.6%"),
    textAttr("reporting-year", "Reporting year", "Method", INDIA, JAPAN, "April to March", "Calendar year"),
  ],
  faqs: [
    {
      question: "Has India overtaken Japan's economy?",
      answer:
        "Not in nominal GDP for a finished year. The IMF has Japan ahead in 2025, $4.45 trillion to $3.91 trillion, and in its 2026 estimate, $4.34 trillion to $4.06 trillion. It forecasts India ahead in 2027.",
    },
    {
      question: "Why did some reports say India passed Japan in 2025?",
      answer:
        "An Indian government release on December 29, 2025 valued India's GDP at $4.18 trillion and said it had passed Japan. Later IMF and World Bank figures for 2025 put India at $3.91 trillion.",
    },
    {
      question: "When will India's GDP pass Japan's?",
      answer:
        "The IMF's October 2026 forecast has India ahead in 2027, $4.52 trillion to $4.47 trillion. That 1.2% lead would vanish with the yen at about 156.5 per dollar instead of the 158.4 the IMF assumes.",
    },
    {
      question: "Is India richer than Japan?",
      answer:
        "No. GDP per person in 2026 is about $2,750 in India and $35,400 in Japan. At purchasing power parity the gap is smaller, but Japan is still at 4.6 times India's level.",
    },
    {
      question: "Which country has the larger GDP at PPP?",
      answer:
        "India. The IMF's 2026 estimate is $19.19 trillion for India and $7.32 trillion for Japan in international dollars, so India is 2.6 times larger.",
    },
    {
      question: "How does the weak yen affect the ranking?",
      answer:
        "It lowers Japan's GDP in dollars. At 2021 exchange rates, Japan's 2025 output would be worth $6.05 trillion and India's $4.67 trillion. At actual 2025 rates Japan's was $4.44 trillion in World Bank data.",
    },
  ],
  relatedComparisons: [
    { slug: "india-vs-china", title: "India vs China", category: "countries" },
    { slug: "china-economy-vs-japan", title: "China Economy vs Japan", category: "countries" },
    { slug: "japan-economy-vs-us", title: "Japan Economy vs US", category: "countries" },
    { slug: "usa-vs-china-vs-india-gdp-2026", title: "USA vs China vs India GDP 2026", category: "countries" },
    { slug: "nominal-gdp-vs-real-gdp", title: "Nominal GDP vs Real GDP", category: "economy" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Japan leads in nominal GDP and income per person; India leads at PPP and in growth.",
    keyFact: "IMF, 2026: Japan $4.34 trillion, India $4.06 trillion. 2027 forecast: India $4.52 trillion, Japan $4.47 trillion.",
  },
  citationStats: {
    sourceCount: SOURCES.length,
    dataPointCount: 46,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2027-01-01",
    sources: SOURCES.map(({ name, url }) => ({ name, url })),
  },
  resources: SOURCES.map(({ name, url, description }) => ({ type: "external" as const, label: name, url, description })),
  metaTitle: "India vs Japan Economy: Who Is Bigger?",
});

BUILT.metadata.metaDescription =
  "Japan leads India in 2026 GDP, $4.34 trillion to $4.06 trillion. The IMF has India ahead in 2027 by 1.2%. See what the yen changes.";

export const INDIA_VS_JAPAN_ECONOMY: EditorialComparison = BUILT;
