/**
 * Shared economy figures for the US, China, Japan and India, read 2 January 2027.
 * - World Bank API (last updated 2026-12-16), 2025: NY.GDP.MKTP.CD US 30,769,700,000,000,
 *   China 19,498,039,388,042.6, Japan 4,435,162,999,976.94, India 3,908,963,178,796.46;
 *   NY.GDP.PCAP.CD 90,026.52, 13,861.97, 35,951.04, 2,670.30; NY.GDP.MKTP.PP.CD 30,769.7 bn,
 *   41,259.82 bn, 6,837.22 bn, 17,310.57 bn; NY.GDP.PCAP.PP.CD 90,026.52, 29,333.33, 55,421.88,
 *   11,825.25.
 * - IMF DataMapper, World Economic Outlook (October 2026): NGDP_RPCH 2025 US 2.3, CHN 5.0, JPN 1.2,
 *   IND 7.8; 2026 2.3, 4.5, 0.7, 7.0. LUR 2025 4.3, 5.1, 2.5, 5.0. PCPIPCH 2025 2.7, 0.0, 3.2, 2.0.
 *   GGXWDG_NGDP 2025 124.4, 98.6, 204.8, 84.3. LP 2025 341.89, 1,404.89, 123.291, 1,463.866 million.
 *   NGDPD 2026 CHN 21,546.403, JPN 4,341.986, IND 4,060.207; 2027 22,939.132, 4,467.61, 4,521.197.
 *   The US rows of NGDPD, NGDPDPC, PPPGDP and PPPPC were cut off in our reader, so dollar GDP
 *   comes from the World Bank for all four countries, to keep them on one basis.
 */

export const ECON_YEAR = "2025";

export const W = {
  usGdp: "$30.77 trillion",
  cnGdp: "$19.50 trillion",
  jpGdp: "$4.44 trillion",
  inGdp: "$3.91 trillion",
  usPc: "$90,027",
  cnPc: "$13,862",
  jpPc: "$35,951",
  inPc: "$2,670",
  usPpp: "$30.77 trillion",
  cnPpp: "$41.26 trillion",
  jpPpp: "$6.84 trillion",
  inPpp: "$17.31 trillion",
  usPppPc: "$90,027",
  cnPppPc: "$29,333",
  jpPppPc: "$55,422",
  inPppPc: "$11,825",
} as const;

export const IMF = {
  usGrowth25: "2.3%",
  cnGrowth25: "5.0%",
  jpGrowth25: "1.2%",
  inGrowth25: "7.8%",
  usGrowth26: "2.3%",
  cnGrowth26: "4.5%",
  jpGrowth26: "0.7%",
  inGrowth26: "7.0%",
  usUnemp: "4.3%",
  cnUnemp: "5.1%",
  jpUnemp: "2.5%",
  inUnemp: "5.0%",
  usInfl: "2.7%",
  cnInfl: "0.0%",
  jpInfl: "3.2%",
  inInfl: "2.0%",
  usDebt: "124.4%",
  cnDebt: "98.6%",
  jpDebt: "204.8%",
  inDebt: "84.3%",
  usPop: "341.9 million",
  cnPop: "1.40 billion",
  jpPop: "123.3 million",
  inPop: "1.46 billion",
  cnGdp26: "$21.55 trillion",
  jpGdp26: "$4.34 trillion",
  inGdp26: "$4.06 trillion",
  jpGdp27: "$4.47 trillion",
  inGdp27: "$4.52 trillion",
} as const;

export interface EconSource {
  name: string;
  url: string;
  description: string;
}

export const ECON_SRC = {
  wbGdp: { name: "World Bank: GDP (current US$)", url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.CD?locations=US-CN-JP-IN", description: "2025 GDP in current dollars, database updated December 16, 2026." },
  wbPc: { name: "World Bank: GDP per capita (current US$)", url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD?locations=US-CN-JP-IN", description: "2025 GDP per person in current dollars." },
  wbPpp: { name: "World Bank: GDP, PPP (current international $)", url: "https://data.worldbank.org/indicator/NY.GDP.MKTP.PP.CD?locations=US-CN-JP-IN", description: "2025 GDP at purchasing power parity." },
  wbPppPc: { name: "World Bank: GDP per capita, PPP", url: "https://data.worldbank.org/indicator/NY.GDP.PCAP.PP.CD?locations=US-CN-JP-IN", description: "2025 GDP per person at purchasing power parity." },
  imfGrowth: { name: "IMF: real GDP growth, October 2026", url: "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO/USA/CHN/JPN/IND", description: "Growth in 2025 and the IMF's forecast for 2026." },
  imfUnemp: { name: "IMF: unemployment rate, October 2026", url: "https://www.imf.org/external/datamapper/LUR@WEO/USA/CHN/JPN/IND", description: "Unemployment rate, 2025." },
  imfInfl: { name: "IMF: inflation, October 2026", url: "https://www.imf.org/external/datamapper/PCPIPCH@WEO/USA/CHN/JPN/IND", description: "Average consumer price inflation, 2025." },
  imfDebt: { name: "IMF: government debt, October 2026", url: "https://www.imf.org/external/datamapper/GGXWDG_NGDP@WEO/USA/CHN/JPN/IND", description: "General government gross debt as a share of GDP, 2025." },
  imfGdp: { name: "IMF: GDP in current dollars, October 2026", url: "https://www.imf.org/external/datamapper/NGDPD@WEO/USA/CHN/JPN/IND", description: "Estimates for 2026 and forecasts for 2027." },
  imfPop: { name: "IMF: population, October 2026", url: "https://www.imf.org/external/datamapper/LP@WEO/USA/CHN/JPN/IND", description: "Population, 2025." },
} satisfies Record<string, EconSource>;
