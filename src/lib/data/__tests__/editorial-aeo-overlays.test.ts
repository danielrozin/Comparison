import { describe, it, expect } from "vitest";
import {
  applyEditorialAeoOverlay,
  getEditorialAeoOverlay,
} from "../editorial-aeo-overlays";
import { comparisonPageSchema } from "@/lib/seo/schema";
import { findSelfContradictions } from "@/lib/services/numeric-claim-guard";
import { getMockComparison } from "@/lib/services/mock-data";
import type { ComparisonPageData } from "@/types";

const BRIEF_GDP_FAQS = [
  "Is China’s economy bigger than the US?",
  "What is US vs China nominal GDP?",
  "Which country spends more on its military, the United States or China?",
  "Why can nominal GDP totals for the US and China differ?",
  "What is GDP per capita for the US vs China?",
  "Will China overtake the US in nominal GDP this decade?",
  "Which GDP measure should journalists and students cite?",
];

const BRIEF_JAPAN_CHINA_FAQS = [
  "Is China’s economy bigger than Japan’s?",
  "What is Japan vs China GDP?",
  "What is Japan vs China GDP per capita?",
  "Which country has the larger population, Japan or China?",
  "Which country spends more on defence, Japan or China?",
  "Which country has higher life expectancy, Japan or China?",
];

const BRIEF_MESSI_FAQS = [
  "Who is better, Messi or Ronaldo?",
  "Who has more Ballon d'Or awards, Messi or Ronaldo?",
  "Who won the World Cup, Messi or Ronaldo?",
];

const BRIEF_PS5_FAQS = [
  "Which console is better, PS5 or Xbox Series X?",
  "Which has the higher GPU rating, PS5 or Xbox Series X?",
  "What is the SSD speed of the PS5 vs the Xbox Series X?",
  "Which should you buy, a PS5 or an Xbox Series X?",
];

const BRIEF_FIGMA_FAQS = [
  "Which is better, Figma or Sketch?",
  "Does Figma work on Windows, and does Sketch?",
  "Is Figma free?",
];

const BRIEF_CANVA_FAQS = [
  "Which is better, Canva or Photoshop?",
  "Is Canva replacing Photoshop?",
  "Which is the better fit for a simple layout, Canva or Photoshop?",
  "Which is the better fit for photo editing, Canva or Photoshop?",
];

const BRIEF_CURSOR_FAQS = [
  "Which is better, Cursor or GitHub Copilot?",
  "How much do Cursor and GitHub Copilot cost?",
  "Which works in more editors, Cursor or GitHub Copilot?",
  "What are the Cursor and Copilot team prices?",
];

const BRIEF_ANDROID_FAQS = [
  "Which is better, Android or iOS?",
  "What is Android vs iOS global market share?",
];

const BRIEF_NVIDIA_FAQS = [
  "Which is better, NVIDIA or AMD?",
  "Which company has the larger market value, NVIDIA or AMD?",
  "Who designs CPUs, NVIDIA or AMD?",
];

const BRIEF_US_ECONOMY_CHINA_FAQS = [
  "Which economy is bigger, the US or China?",
  "What is US vs China nominal GDP?",
  "What is GDP per capita for the US vs China?",
  "Which economy is growing faster, the US or China?",
  "Is there one overall winner between the US and China economies?",
];

const BRIEF_USA_CHINA_FAQS = [
  "Which is ahead, the USA or China?",
  "What is USA vs China GDP?",
  "Which country has the larger population, the USA or China?",
  "Which country spends more on the military, the USA or China?",
  "What is GDP per capita for the USA vs China?",
];

const BRIEF_GERMANY_US_FAQS = [
  "Which is ahead, Germany or the United States?",
  "What is Germany vs United States nominal GDP?",
  "What is GDP per capita for Germany vs the United States?",
  "Which economy is growing faster, Germany or the United States?",
  "Which country has the larger population, Germany or the United States?",
  "Is there one overall winner between Germany and the United States?",
];

const BRIEF_LYFT_UBER_FAQS = [
  "Which is bigger, Uber or Lyft?",
  "Where do Uber and Lyft operate?",
  "What services do Uber and Lyft offer?",
];

// Published lyft-vs-uber Key Differences cells only. The slug is not in the mock map.
const LYFT_UBER_SCORECARD = [
  "71%",
  "29%",
  "Rideshare, Uber Eats, Uber Freight, Uber Jump, Uber Elevate",
  "Rideshare only",
  "25-30% platform fee",
  "Approximately 25% platform fee",
  "$52.017 billion, FY2025",
  "$6.316 billion, FY2025",
  "2025",
  "70+ countries",
  "15,000+ cities",
  "11 countries: US, Canada and 9 in Europe (FREENOW)",
  "6+ million globally",
  "600,000-700,000 in North America",
  "4.6+ stars to remain active",
  "2024 Annual Revenue",
];

const BRIEF_CHATGPT_FAQS = [
  "Which AI is better, ChatGPT or Gemini?",
];

/** Reader copy must not point at the page furniture. Word boundaries avoid hits inside real words such as "growth" or "browser". */
const PAGE_FURNITURE =
  /\brows?\b|\btable\b|\bcolumns?\b|quote the|listed above|\bshown\b|\bquoted\b|\bprints?\b|\bprinted\b|\bincluded\b|\bchecked\b|\bpage\b|\babove\b|\bscorecard\b|key facts|page-level winner/i;

const CITATION_SLUGS = [
  "us-vs-china-gdp",
  "us-economy-vs-china-economy",
  "usa-vs-china",
  "lyft-vs-uber",
  "japan-vs-china",
  "messi-vs-ronaldo",
  "ps5-vs-xbox-series-x",
  "cursor-vs-copilot",
  "android-vs-ios",
  "nvidia-vs-amd",
  "chatgpt-vs-gemini",
  "canva-vs-photoshop",
  "figma-vs-sketch",
  "discord-vs-microsoft-teams",
  "germany-vs-united-states",
];

const BRIEF_DISCORD_TEAMS_FAQS = [
  "Which is better, Discord or Microsoft Teams?",
  "How much do Discord and Microsoft Teams cost?",
  "What voice quality does Discord Help Center list?",
  "What does Microsoft Learn state about Teams and HIPAA?",
  "How long can a Microsoft Teams meeting last?",
];

function stubGdpPage(): ComparisonPageData {
  return {
    id: "us-vs-china-gdp",
    slug: "us-vs-china-gdp",
    title: "USA vs China GDP 2026",
    shortAnswer: "Old buried answer.",
    verdict: "Existing verdict.",
    category: "countries",
    entities: [
      { id: "us", slug: "united-states-economy", name: "United States Economy", shortDesc: null, imageUrl: null, entityType: "country", position: 0, pros: [], cons: [], bestFor: null },
      { id: "cn", slug: "china-economy", name: "China Economy", shortDesc: null, imageUrl: null, entityType: "country", position: 1, pros: [], cons: [], bestFor: null },
    ],
    attributes: [],
    keyDifferences: [
      { label: "Nominal GDP Size", entityAValue: "$30+ trillion", entityBValue: "$19 trillion", winner: "a" },
    ],
    faqs: [{ question: "Old Q", answer: "Old A" }],
    relatedComparisons: [],
    relatedBlogPosts: [],
    metadata: {
      metaTitle: "USA vs China GDP",
      metaDescription: "Compare US and China GDP.",
      publishedAt: "2026-03-27T00:00:00Z",
      updatedAt: "2026-09-15T00:00:00Z",
      isAutoGenerated: false,
      isHumanReviewed: true,
      viewCount: 1,
      status: "published",
    },
  };
}

function stubJapanChinaPage(): ComparisonPageData {
  return {
    id: "japan-vs-china",
    slug: "japan-vs-china",
    title: "Japan vs China",
    shortAnswer: "Old buried answer.",
    verdict: "Existing verdict.",
    category: "countries",
    entities: [
      { id: "ent-3", slug: "japan", name: "Japan", shortDesc: null, imageUrl: null, entityType: "country", position: 0, pros: [], cons: [], bestFor: null },
      { id: "ent-4", slug: "china", name: "China", shortDesc: null, imageUrl: null, entityType: "country", position: 1, pros: [], cons: [], bestFor: null },
    ],
    attributes: [],
    keyDifferences: [
      { label: "Population", entityAValue: "125M", entityBValue: "1.4B", winner: "b" },
      { label: "GDP", entityAValue: "$4.2T", entityBValue: "$17.7T", winner: "b" },
      { label: "GDP per Capita", entityAValue: "$33,800", entityBValue: "$12,500", winner: "a" },
    ],
    faqs: [{ question: "Old Q", answer: "Old A" }],
    relatedComparisons: [],
    relatedBlogPosts: [],
    metadata: {
      metaTitle: "Japan vs China",
      metaDescription: "Compare Japan and China.",
      publishedAt: "2024-03-01T00:00:00Z",
      updatedAt: "2026-03-15T00:00:00Z",
      isAutoGenerated: false,
      isHumanReviewed: true,
      viewCount: 1,
      status: "published",
    },
  };
}

function stubMessiPage(): ComparisonPageData {
  return {
    id: "comp-1",
    slug: "messi-vs-ronaldo",
    title: "Messi vs Ronaldo",
    shortAnswer: "Old buried answer.",
    verdict: "Existing verdict.",
    category: "sports",
    entities: [
      { id: "ent-1", slug: "lionel-messi", name: "Lionel Messi", shortDesc: null, imageUrl: null, entityType: "person", position: 0, pros: [], cons: [], bestFor: null },
      { id: "ent-2", slug: "cristiano-ronaldo", name: "Cristiano Ronaldo", shortDesc: null, imageUrl: null, entityType: "person", position: 1, pros: [], cons: [], bestFor: null },
    ],
    attributes: [],
    keyDifferences: [
      { label: "Ballon d'Or Awards", entityAValue: "8", entityBValue: "5", winner: "a" },
      { label: "Career Goals", entityAValue: "838", entityBValue: "899", winner: "b" },
    ],
    faqs: [{ question: "Old Q", answer: "Old A" }],
    relatedComparisons: [],
    relatedBlogPosts: [],
    metadata: {
      metaTitle: "Messi vs Ronaldo",
      metaDescription: "Compare Messi and Ronaldo.",
      publishedAt: "2024-01-15T00:00:00Z",
      updatedAt: "2026-03-15T00:00:00Z",
      isAutoGenerated: false,
      isHumanReviewed: true,
      viewCount: 1,
      status: "published",
    },
  };
}

function numbersIn(text: string): string[] {
  return text.match(/\d+(?:\.\d+)?/g) ?? [];
}

function overlayProse(overlay: NonNullable<ReturnType<typeof getEditorialAeoOverlay>>): string {
  return [
    overlay.shortAnswer,
    overlay.quickAnswer.winnerReason,
    overlay.quickAnswer.keyFact,
    ...overlay.faqs.flatMap((f) => [f.question, f.answer]),
  ].join("\n");
}

function mockMessiAllowedNumbers(): Set<string> {
  const mock = getMockComparison("messi-vs-ronaldo");
  if (!mock) throw new Error("expected messi-vs-ronaldo mock comparison");
  const texts = [
    mock.shortAnswer,
    mock.verdict,
    mock.metadata.metaTitle,
    mock.metadata.metaDescription,
    ...mock.keyDifferences.flatMap((d) => [d.label, d.entityAValue, d.entityBValue]),
    ...mock.faqs.flatMap((f) => [f.question, f.answer]),
    ...mock.entities.flatMap((e) => [e.shortDesc, e.bestFor, ...(e.pros || []), ...(e.cons || [])]),
    ...mock.attributes.flatMap((a) => [
      a.name,
      ...a.values.map((v) => v.valueText),
    ]),
  ];
  const set = new Set<string>();
  for (const t of texts) {
    if (!t) continue;
    for (const n of numbersIn(t)) set.add(n);
  }
  return set;
}

describe("ROO-27 GDP AEO overlay", () => {
  it("rewrites speakable Quick Answer and FAQ to the brief’s 7 questions", () => {
    const overlay = getEditorialAeoOverlay("us-vs-china-gdp");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_GDP_FAQS);

    const next = applyEditorialAeoOverlay(stubGdpPage());
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs.map((f) => f.question)).toEqual(BRIEF_GDP_FAQS);
    const nominal = next.keyDifferences.find((row) => row.label === "Nominal GDP");
    expect(nominal?.entityAValue).toContain("$32.38 trillion");
    expect(nominal?.entityBValue).toContain("$20.85 trillion");
    expect(next.keyDifferences.some((row) => row.entityAValue.includes("$30+"))).toBe(false);
  });

  it("states the IMF April 2026 figures and does not repeat conflicting dollar totals", () => {
    const overlay = getEditorialAeoOverlay("us-vs-china-gdp")!;
    const blob = overlayProse(overlay);
    expect(blob).toMatch(/The IMF estimates US nominal GDP at \$32\.38 trillion in 2026/);
    expect(blob).toMatch(/\$32\.38 trillion vs \$20\.85 trillion/);
    expect(blob).toMatch(/Output per person is higher in the United States/);
    expect(blob).not.toMatch(/\$94,430/);
    expect(blob).not.toMatch(/\$14,874/);
    expect(blob).toMatch(/\$997 billion vs \$314 billion/);
    expect(blob).toMatch(/2026 real GDP growth at 2\.3% in the United States and 4\.4% in China/);
    expect(blob).toMatch(/4\.4% vs 2\.3%/);
    expect(blob).toMatch(/Neither is named the winner/);
    expect(blob).not.toMatch(/\$28\.7/);
    expect(blob).not.toMatch(/\$30\+/);
    expect(blob).not.toMatch(/\$17\.9/);
    expect(blob).not.toMatch(/\$89,000/);
    expect(blob).not.toMatch(/\$925\.8/);
    expect(blob).not.toMatch(/\$28\.8/);
    expect(blob).not.toMatch(/\$18\.5/);
    expect(blob).not.toMatch(/282%/);
    expect(blob).not.toMatch(/126%/);
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const sourceUrls = [
      ...(overlay.resources ?? []).map((resource) => resource.url),
      ...(overlay.citationStats?.sources ?? []).map((source) => source.url),
    ].filter((url): url is string => Boolean(url));
    expect(sourceUrls.some((url) => url.includes("worldometers.info"))).toBe(false);
    expect(sourceUrls.some((url) => url.includes("imf.org"))).toBe(true);
    expect(overlay.resources?.some((resource) => resource.url.includes("datamapper/api/v1/NGDPD"))).toBe(true);
  });
});

describe("japan-vs-china citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and FAQ to the citation questions", () => {
    const overlay = getEditorialAeoOverlay("japan-vs-china");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs).toHaveLength(BRIEF_JAPAN_CHINA_FAQS.length);
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_JAPAN_CHINA_FAQS);

    const original = stubJapanChinaPage();
    const next = applyEditorialAeoOverlay(original);
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs.map((f) => f.question)).toEqual(BRIEF_JAPAN_CHINA_FAQS);
    const gdp = next.keyDifferences.find((row) => row.label === "Nominal GDP");
    expect(gdp?.entityAValue).toContain("$4.38 trillion");
    expect(gdp?.entityBValue).toContain("$20.85 trillion");
    const life = next.keyDifferences.find((row) => row.label === "Life expectancy");
    expect(life?.entityAValue).toContain("84.04");
    expect(life?.entityBValue).toContain("78.02");
    const hdi = next.attributes.find((attr) => attr.name === "HDI");
    expect(hdi?.values.find((value) => value.entityId === "ent-4")?.valueText).toContain("High");
    expect(hdi?.values.find((value) => value.entityId === "ent-4")?.valueText).not.toMatch(/Very high/);
    expect(next.keyDifferences.some((row) => row.label === "Population")).toBe(true);
    expect(next.verdict).toBe(original.verdict);
  });

  it("states the official totals and does not repeat euros or the old life-expectancy pair", () => {
    const overlay = getEditorialAeoOverlay("japan-vs-china")!;
    const perCapita = overlay.faqs.find((f) => f.question.includes("per capita"));
    expect(perCapita?.answer).toMatch(/higher in Japan/);
    const blob = overlayProse(overlay);
    expect(blob).toMatch(/The IMF estimates Japan’s 2026 nominal GDP at \$4\.38 trillion/);
    expect(blob).toMatch(/\$20\.85 trillion vs \$4\.38 trillion/);
    expect(blob).toMatch(/The IMF estimates Japan’s 2026 real GDP growth at 0\.7%/);
    expect(blob).toMatch(/4\.4% vs 0\.7%/);
    expect(blob).toMatch(/\$314 billion vs \$55\.3 billion/);
    expect(blob).toMatch(/The World Bank estimates 2024 life expectancy at 84\.04 years/);
    expect(blob).toMatch(/78\.02 years/);
    expect(blob).toMatch(/2023 HDI at 0\.925 for Japan and 0\.797 for China/);
    expect(blob).toMatch(/higher in Japan/);
    expect(blob).not.toMatch(/\$35,703/);
    expect(blob).not.toMatch(/\$14,874/);
    expect(blob).not.toMatch(/€/);
    expect(blob).not.toMatch(/0\.920/);
    expect(blob).not.toMatch(/84\.6/);
    expect(blob).not.toMatch(/377,975/);
    expect(blob).not.toMatch(/Very High/);
    expect(blob).not.toMatch(/1\.417/);
    expect(blob).not.toMatch(/1\.42/);
  });
});

describe("Messi vs Ronaldo Copilot AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    const overlay = getEditorialAeoOverlay("messi-vs-ronaldo");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs).toHaveLength(BRIEF_MESSI_FAQS.length);
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_MESSI_FAQS);
    expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
    expect(overlay!.quickAnswer.winnerName).toBeNull();

    const page = stubMessiPage();
    const next = applyEditorialAeoOverlay(page);
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs).toEqual(overlay!.faqs);
    expect(next.faqs.map((f) => f.question)).toEqual(BRIEF_MESSI_FAQS);
    expect(next.keyDifferences).toEqual(page.keyDifferences);
    expect(next.verdict).toBe(page.verdict);

    const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
    const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
      speakable: { "@type": string };
    };
    expect(faqPage).toBeTruthy();
    expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(BRIEF_MESSI_FAQS);
    expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
      overlay!.faqs.map((f) => f.answer),
    );
  });

  it("keeps the Ballon d'Or count and the 2022 World Cup, and drops unverified goal totals", () => {
    const overlay = getEditorialAeoOverlay("messi-vs-ronaldo")!;
    const allowed = mockMessiAllowedNumbers();
    const prose = overlayProse(overlay);

    for (const n of numbersIn(prose)) {
      expect(allowed.has(n), `overlay invented number ${n} not present in mock messi-vs-ronaldo data`).toBe(true);
    }

    expect(prose).toMatch(/8 Ballon d'Or/);
    expect(prose).toMatch(/won 5/);
    expect(prose).toMatch(/2022 World Cup/);
    expect(prose).not.toMatch(/\b14[0-9]\b/);
    expect(prose).not.toMatch(/\b900\b/);
    expect(prose).not.toMatch(/\b810\b/);
    expect(prose).not.toMatch(/\b890\b/);
    expect(prose).not.toMatch(/\b895\b/);
    expect(prose).not.toMatch(/\b838\b/);
    expect(prose).not.toMatch(/\b899\b/);
    expect(prose).not.toMatch(/\b369\b/);
    expect(prose).not.toMatch(/\b112\b/);
    expect(prose).not.toMatch(/Champions League/);
  });

  it("does not self-contradict quoted (A vs B) order", () => {
    const overlay = getEditorialAeoOverlay("messi-vs-ronaldo")!;
    expect(
      findSelfContradictions({
        shortAnswer: overlay.shortAnswer,
        quickAnswer: overlay.quickAnswer,
        faqs: overlay.faqs,
      }),
    ).toHaveLength(0);
  });

  it("applies on the mock comparison fallback without rewriting the scorecard", () => {
    const mock = getMockComparison("messi-vs-ronaldo");
    expect(mock).toBeTruthy();
    const scorecard = mock!.keyDifferences.map((d) => ({ ...d }));
    const next = applyEditorialAeoOverlay(mock!);
    expect(next.faqs.map((f) => f.question)).toEqual(BRIEF_MESSI_FAQS);
    expect(next.shortAnswer).toBe(getEditorialAeoOverlay("messi-vs-ronaldo")!.shortAnswer);
    expect(next.keyDifferences).toEqual(scorecard);
  });
});

function mockPs5AllowedNumbers(): Set<string> {
  const mock = getMockComparison("ps5-vs-xbox-series-x");
  if (!mock) throw new Error("expected ps5-vs-xbox-series-x mock comparison");
  const texts = [
    mock.shortAnswer,
    mock.verdict,
    mock.metadata.metaTitle,
    mock.metadata.metaDescription,
    ...mock.keyDifferences.flatMap((d) => [d.label, d.entityAValue, d.entityBValue]),
    ...mock.faqs.flatMap((f) => [f.question, f.answer]),
    ...mock.entities.flatMap((e) => [e.name, e.shortDesc, e.bestFor, ...(e.pros || []), ...(e.cons || [])]),
    ...mock.attributes.flatMap((a) => [a.name, a.unit, ...a.values.map((v) => v.valueText)]),
  ];
  const set = new Set<string>();
  for (const t of texts) {
    if (!t) continue;
    for (const n of numbersIn(t)) set.add(n);
  }
  return set;
}

describe("ps5-vs-xbox-series-x citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    const overlay = getEditorialAeoOverlay("ps5-vs-xbox-series-x");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs).toHaveLength(BRIEF_PS5_FAQS.length);
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_PS5_FAQS);
    expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
    expect(overlay!.quickAnswer.winnerName).toBeNull();
    expect(getEditorialAeoOverlay("playstation-5-vs-xbox-series-x")).toBeNull();

    const mock = getMockComparison("ps5-vs-xbox-series-x");
    expect(mock).toBeTruthy();
    const next = applyEditorialAeoOverlay(mock!);
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs).toEqual(overlay!.faqs);
    expect(next.faqs.map((f) => f.question)).toEqual(BRIEF_PS5_FAQS);
    const gpu = next.keyDifferences.find((row) => row.label === "GPU");
    expect(gpu?.entityAValue).toContain("10.3 TFLOPS");
    expect(gpu?.entityBValue).toContain("12 TFLOPS");
    const drive = next.keyDifferences.find((row) => row.label === "SSD capacity");
    expect(drive?.entityAValue).toMatch(/825GB/);
    expect(drive?.entityAValue).toMatch(/drive size/);
    expect(next.verdict).toBe(mock!.verdict);

    const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
    const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
      speakable: { "@type": string };
    };
    expect(faqPage).toBeTruthy();
    expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
    expect(faqPage.mainEntity).toHaveLength(overlay!.faqs.length);
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(BRIEF_PS5_FAQS);
    expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
      overlay!.faqs.map((f) => f.answer),
    );
  });

  it("keeps the official SSD speeds and drops figures that do not match one official spec", () => {
    const overlay = getEditorialAeoOverlay("ps5-vs-xbox-series-x")!;
    const allowed = mockPs5AllowedNumbers();
    const prose = overlayProse(overlay);

    for (const n of numbersIn(prose)) {
      expect(allowed.has(n), `overlay invented number ${n} not present in live ps5-vs-xbox-series-x figures`).toBe(true);
    }

    expect(prose).toMatch(/5\.5 GB\/s vs 2\.4 GB\/s/);
    expect(prose).toMatch(/12 TFLOPS vs 10\.3 TFLOPS/);
    expect(prose).toMatch(/825GB/);
    expect(prose).toMatch(/drive size/);
    expect(prose).not.toMatch(/10\.28/);
    expect(prose).not.toMatch(/\$499/);
    expect(prose).not.toMatch(/11\.99/);
    expect(prose).not.toMatch(/9\.99/);
    expect(prose).not.toMatch(/\b50\s*M/i);
    expect(prose).not.toMatch(/4K/);
  });

  it("does not self-contradict quoted (A vs B) order", () => {
    const overlay = getEditorialAeoOverlay("ps5-vs-xbox-series-x")!;
    expect(
      findSelfContradictions({
        shortAnswer: overlay.shortAnswer,
        quickAnswer: overlay.quickAnswer,
        faqs: overlay.faqs,
      }),
    ).toHaveLength(0);
  });
});

function mockAllowedNumbers(slug: string): Set<string> {
  const mock = getMockComparison(slug);
  if (!mock) throw new Error(`expected ${slug} mock comparison`);
  const texts = [
    mock.shortAnswer,
    mock.verdict,
    mock.metadata.metaTitle,
    mock.metadata.metaDescription,
    ...mock.keyDifferences.flatMap((d) => [d.label, d.entityAValue, d.entityBValue]),
    ...mock.faqs.flatMap((f) => [f.question, f.answer]),
    ...mock.entities.flatMap((e) => [e.name, e.shortDesc, e.bestFor, ...(e.pros || []), ...(e.cons || [])]),
    ...mock.attributes.flatMap((a) => [a.name, a.unit, ...a.values.map((v) => v.valueText)]),
  ];
  const set = new Set<string>();
  for (const t of texts) {
    if (!t) continue;
    for (const n of numbersIn(t)) set.add(n);
  }
  return set;
}

function expectCitationOverlay(
  slug: string,
  questions: string[],
  extraNumbers: string[] = [],
) {
  const overlay = getEditorialAeoOverlay(slug);
  expect(overlay).toBeTruthy();
  expect(overlay!.faqs).toHaveLength(questions.length);
  expect(overlay!.faqs.map((f) => f.question)).toEqual(questions);
  expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
  expect(overlay!.quickAnswer.winnerName).toBeNull();

  const mock = getMockComparison(slug);
  expect(mock).toBeTruthy();
  const scorecard = mock!.keyDifferences.map((d) => ({ ...d }));
  const next = applyEditorialAeoOverlay(mock!);
  expect(next.shortAnswer).toBe(overlay!.shortAnswer);
  expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
  expect(next.faqs).toEqual(overlay!.faqs);
  if (overlay!.metricMerge && overlay!.facts) {
    for (const fact of overlay!.facts) {
      const row = next.keyDifferences.find((diff) => diff.label === fact.label);
      expect(row, `${slug} ${fact.label}`).toBeTruthy();
      const texts = [row!.entityAValue, row!.entityBValue];
      for (const cell of fact.cells) {
        expect(texts, `${slug} ${fact.label}`).toContain(cell.text);
      }
    }
  } else {
    expect(next.keyDifferences).toEqual(scorecard);
  }
  expect(next.verdict).toBe(mock!.verdict);

  const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
  const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
    mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
    speakable: { "@type": string };
  };
  expect(faqPage).toBeTruthy();
  expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
  expect(faqPage.mainEntity).toHaveLength(overlay!.faqs.length);
  expect(faqPage.mainEntity.map((q) => q.name)).toEqual(questions);
  expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
    overlay!.faqs.map((f) => f.answer),
  );

  const allowed = mockAllowedNumbers(slug);
  for (const n of extraNumbers) allowed.add(n);
  const prose = overlayProse(overlay!);
  for (const n of numbersIn(prose)) {
    expect(allowed.has(n), `overlay invented number ${n} not present in mock or live ${slug} figures`).toBe(true);
  }

  expect(
    findSelfContradictions({
      shortAnswer: overlay!.shortAnswer,
      quickAnswer: overlay!.quickAnswer,
      faqs: overlay!.faqs,
    }),
  ).toHaveLength(0);
}

describe("figma-vs-sketch citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("sketch-vs-figma")).toBeNull();
    expectCitationOverlay("figma-vs-sketch", BRIEF_FIGMA_FAQS);
  });

  it("keeps the browser and Mac-editor facts and drops unverified prices and shares", () => {
    const overlay = getEditorialAeoOverlay("figma-vs-sketch")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/web browser/);
    expect(prose).toMatch(/Mac app/);
    expect(prose).toMatch(/free Starter plan/);
    expect(prose).toMatch(/\$16\/mo/);
    expect(prose).toMatch(/does not list a \$9\/mo plan or a \$99\/yr plan/);
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).not.toMatch(/~80%/);
    expect(prose).not.toMatch(/4M\+/);
    expect(prose).not.toMatch(/\$12\+/);
    expect(prose).not.toMatch(/3 projects/);
  });
});

describe("canva-vs-photoshop citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("photoshop-vs-canva")).toBeNull();
    expectCitationOverlay("canva-vs-photoshop", BRIEF_CANVA_FAQS);
  });

  it("keeps the product roles and drops conflicting prices and user counts", () => {
    const overlay = getEditorialAeoOverlay("canva-vs-photoshop")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/layouts made from templates/);
    expect(prose).toMatch(/photo editor/);
    expect(prose).not.toMatch(/\$13/);
    expect(prose).not.toMatch(/12\.99/);
    expect(prose).not.toMatch(/22\.99/);
    expect(prose).not.toMatch(/170M/);
    expect(prose).not.toMatch(/10,000/);
    expect(prose).not.toMatch(/\b54\.99\b/);
  });
});

describe("chatgpt-vs-gemini citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("gemini-vs-chatgpt")).toBeNull();
    expectCitationOverlay("chatgpt-vs-gemini", BRIEF_CHATGPT_FAQS);
  });

  it("names the makers and drops conflicting model specs", () => {
    const overlay = getEditorialAeoOverlay("chatgpt-vs-gemini")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/OpenAI makes ChatGPT/);
    expect(prose).toMatch(/Google makes Gemini/);
    expect(prose).not.toMatch(/1,000,000/);
    expect(prose).not.toMatch(/128,000/);
    expect(prose).not.toMatch(/256,000/);
    expect(prose).not.toMatch(/\$2\.50/);
    expect(prose).not.toMatch(/\$0\.075/);
    expect(prose).not.toMatch(/0\.8 seconds/);
    expect(prose).not.toMatch(/200M/);
    expect(prose).not.toMatch(/benchmark/i);
  });
});

describe("cursor-vs-copilot citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("copilot-vs-cursor")).toBeNull();
    expect(getEditorialAeoOverlay("cursor-vs-github-copilot")).toBeNull();
    expectCitationOverlay("cursor-vs-copilot", BRIEF_CURSOR_FAQS);
  });

  it("keeps winnerName null and cites only printed plan prices", () => {
    const overlay = getEditorialAeoOverlay("cursor-vs-copilot")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/\$10 per month vs \$20 per month/);
    expect(prose).toMatch(/Teams is \$40 per user per month/);
    expect(prose).toMatch(/\$39 per month/);
    expect(prose).toMatch(/\$100 per month/);
    expect(prose).not.toMatch(/\$192/);
    expect(prose).not.toMatch(/\$100\/yr/);
    expect(prose).not.toMatch(/\$19 per user/);
    expect(prose).not.toMatch(/two months free/);
    expect(prose).not.toMatch(/SOC 2/);
    expect(prose).not.toMatch(/\b3\.7\b/);
    expect(prose).not.toMatch(/\bGPT-4o\b/);
    expect(prose).not.toMatch(/\b55\b/);
    expect(prose).not.toMatch(/\b2,?000\b/);
    expect(prose).not.toMatch(/\b128\b/);
    expect(prose).not.toMatch(/\b63\b/);
    expect(prose).not.toMatch(/context window/i);
  });
});

describe("android-vs-ios citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("ios-vs-android")).toBeNull();
    expectCitationOverlay("android-vs-ios", BRIEF_ANDROID_FAQS);
  });

  it("keeps the worldwide-share direction and drops conflicting percentages", () => {
    const overlay = getEditorialAeoOverlay("android-vs-ios")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/67\.61% vs 32\.36%/);
    expect(prose).toMatch(/August 2026/);
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).not.toMatch(/72%/);
    expect(prose).not.toMatch(/71%/);
    expect(prose).not.toMatch(/28%/);
    expect(prose).not.toMatch(/2–3 years/);
    expect(prose).not.toMatch(/5–6 years/);
    expect(prose).not.toMatch(/~27%/);
    expect(prose).not.toMatch(/~44%/);
    expect(prose).not.toMatch(/~56%/);
    expect(prose).not.toMatch(/2-4/);
    expect(prose).not.toMatch(/2x/);
  });
});

describe("nvidia-vs-amd citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("amd-vs-nvidia")).toBeNull();
    expectCitationOverlay("nvidia-vs-amd", BRIEF_NVIDIA_FAQS);
  });

  it("keeps winnerName null and cites both printed market-cap figures without the shadowed base specs", () => {
    const overlay = getEditorialAeoOverlay("nvidia-vs-amd")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/\$5\.563 trillion as of October 1, 2026/);
    expect(prose).toMatch(/\$1\.034 trillion as of October 2, 2026/);
    expect(prose).toMatch(/AMD designs CPUs/);
    expect(prose).not.toMatch(/\$2\.5T/);
    expect(prose).not.toMatch(/\$250B/);
    expect(prose).not.toMatch(/80% vs 20%/);
    expect(prose).not.toMatch(/dominant versus growing/i);
    expect(prose).not.toMatch(/\$2T\+/);
    expect(prose).not.toMatch(/\b4090\b/);
    expect(prose).not.toMatch(/\b7800\b/);
    expect(prose).not.toMatch(/\$300/);
    expect(prose).not.toMatch(/\bH100\b/);
    expect(prose).not.toMatch(/\bA100\b/);
    expect(prose).not.toMatch(/\bMI300X\b/);
    expect(prose).not.toMatch(/~80%/);
  });
});

describe("us-economy-vs-china-economy citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expectCitationOverlay("us-economy-vs-china-economy", BRIEF_US_ECONOMY_CHINA_FAQS);
  });

  it("keeps winnerName null and does not repeat conflicting dollar totals", () => {
    const overlay = getEditorialAeoOverlay("us-economy-vs-china-economy")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/The IMF estimates US nominal GDP at \$32\.38 trillion in 2026/);
    expect(prose).toMatch(/\$32\.38 trillion vs \$20\.85 trillion/);
    expect(prose).toMatch(/2026 real GDP growth at 2\.3% in the United States and 4\.4% in China/);
    expect(prose).toMatch(/4\.4% vs 2\.3%/);
    expect(prose).toMatch(/Output per person is higher in the United States/);
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).not.toMatch(/\$94,430/);
    expect(prose).not.toMatch(/\$14,874/);
    expect(prose).not.toMatch(/\$997/);
    expect(prose).not.toMatch(/\$314/);
    expect(prose).not.toMatch(/5\.0%/);
    expect(prose).not.toMatch(/\$25\.5/);
    expect(prose).not.toMatch(/\$17\.9/);
    expect(prose).not.toMatch(/\$17\.7/);
    expect(prose).not.toMatch(/30% vs 16%/);
    expect(prose).not.toMatch(/4\.5% vs 2\.5%/);
    expect(prose).not.toMatch(/27\.4/);
    expect(prose).not.toMatch(/29\.4/);
    expect(prose).not.toMatch(/30\+/);
    expect(prose).not.toMatch(/\$35T/);
    expect(prose).not.toMatch(/5\.2%/);
    expect(prose).not.toMatch(/80,300/);
    expect(prose).not.toMatch(/\$46T/);
    expect(prose).not.toMatch(/125%/);
  });
});

describe("usa-vs-china citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("china-vs-usa")).toBeNull();
    expectCitationOverlay("usa-vs-china", BRIEF_USA_CHINA_FAQS);
  });

  it("keeps winnerName null and does not repeat conflicting counts", () => {
    const overlay = getEditorialAeoOverlay("usa-vs-china")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/The IMF estimates US nominal GDP at \$32\.38 trillion in 2026/);
    expect(prose).toMatch(/\$32\.38 trillion vs \$20\.85 trillion/);
    expect(prose).toMatch(/2026 real GDP growth at 2\.3% in the United States and 4\.4% in China/);
    expect(prose).toMatch(/4\.4% vs 2\.3%/);
    expect(prose).toMatch(/\$997 billion vs \$314 billion/);
    expect(prose).toMatch(/population is larger/);
    expect(prose).not.toMatch(/\$94,430/);
    expect(prose).not.toMatch(/\$14,874/);
    expect(prose).not.toMatch(/\$25\.5/);
    expect(prose).not.toMatch(/\$17\.7/);
    expect(prose).not.toMatch(/1\.4 billion/);
    expect(prose).not.toMatch(/\$877/);
    expect(prose).not.toMatch(/#1/);
    expect(prose).not.toMatch(/0\.340/);
    expect(prose).not.toMatch(/27\.4/);
    expect(prose).not.toMatch(/335M/);
    expect(prose).not.toMatch(/\$916B/);
    expect(prose).not.toMatch(/80,300/);
    expect(prose).not.toMatch(/5,550/);
    expect(prose).not.toMatch(/26\.9/);
    expect(prose).not.toMatch(/\$886/);
  });
});

describe("lyft-vs-uber citation AEO overlay", () => {
  it("is the substitute for the military slug, which has no in-repo comparison", () => {
    expect(getMockComparison("china-vs-us-gdp-military-tech-comparison-2026")).toBeNull();
    expect(getEditorialAeoOverlay("china-vs-us-gdp-military-tech-comparison-2026")).toBeNull();
    expect(getMockComparison("lyft-vs-uber")).toBeNull();
    expect(getEditorialAeoOverlay("uber-vs-lyft")).toBeNull();
  });

  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    const overlay = getEditorialAeoOverlay("lyft-vs-uber");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_LYFT_UBER_FAQS);
    expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
    expect(overlay!.quickAnswer.winnerName).toBeNull();

    const page: ComparisonPageData = {
      id: "lyft-vs-uber",
      slug: "lyft-vs-uber",
      title: "Uber vs Lyft",
      shortAnswer: "Old buried answer.",
      verdict: "Existing verdict.",
      category: "companies",
      entities: [
        { id: "uber", slug: "uber", name: "Uber Technologies Inc.", shortDesc: null, imageUrl: null, entityType: "company", position: 0, pros: [], cons: [], bestFor: null },
        { id: "lyft", slug: "lyft", name: "Lyft Inc.", shortDesc: null, imageUrl: null, entityType: "company", position: 1, pros: [], cons: [], bestFor: null },
      ],
      attributes: [],
      keyDifferences: [
        { label: "US Rideshare Market Share", entityAValue: "71%", entityBValue: "29%", winner: "a" },
      ],
      faqs: [{ question: "Old Q", answer: "Old A" }],
      relatedComparisons: [],
      relatedBlogPosts: [],
      metadata: {
        metaTitle: "Uber vs Lyft",
        metaDescription: "Compare Uber and Lyft.",
        publishedAt: "2024-06-15T00:00:00Z",
        updatedAt: "2026-09-22T00:00:00Z",
        isAutoGenerated: false,
        isHumanReviewed: true,
        viewCount: 1,
        status: "published",
      },
    };
    const next = applyEditorialAeoOverlay(page);
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs).toEqual(overlay!.faqs);
    const revenue = next.keyDifferences.find((row) => row.label === "Annual Revenue");
    expect(revenue?.entityAValue).toContain("$52.017 billion");
    expect(revenue?.entityBValue).toContain("$6.316 billion");
    expect(next.keyDifferences.some((row) => row.entityAValue === "71%")).toBe(true);
    expect(next.verdict).toBe(page.verdict);

    const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
    const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
      speakable: { "@type": string };
    };
    expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(BRIEF_LYFT_UBER_FAQS);
    expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
      overlay!.faqs.map((f) => f.answer),
    );

    const allowed = new Set<string>();
    for (const cell of LYFT_UBER_SCORECARD) {
      for (const n of numbersIn(cell)) allowed.add(n);
    }
    const prose = overlayProse(overlay!);
    for (const n of numbersIn(prose)) {
      expect(allowed.has(n), `overlay invented number ${n} not on the lyft-vs-uber scorecard`).toBe(true);
    }
    expect(prose).not.toMatch(/\b2026\b/);
    expect(
      findSelfContradictions({
        shortAnswer: overlay!.shortAnswer,
        quickAnswer: overlay!.quickAnswer,
        faqs: overlay!.faqs,
      }),
    ).toHaveLength(0);
  });

  it("keeps winnerName null and cites the published scorecard, not the uber-vs-lyft mock", () => {
    const overlay = getEditorialAeoOverlay("lyft-vs-uber")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/Uber reports 2025 revenue of \$52\.017 billion/);
    expect(prose).toMatch(/Lyft reports 2025 revenue of \$6\.316 billion/);
    expect(prose).toMatch(/\$52\.017 billion vs \$6\.316 billion/);
    expect(prose).not.toMatch(/\$43\.978/);
    expect(prose).not.toMatch(/US and Canada only/);
    expect(prose).toMatch(/United States and Canada/);
    expect(prose).toMatch(/Uber Eats/);
    expect(prose).toMatch(/cities around the world/);
    expect(prose).not.toMatch(/72 countries/);
    expect(prose).not.toMatch(/71%/);
    expect(prose).not.toMatch(/25–30%/);
    expect(prose).not.toMatch(/\$38\.1/);
    expect(prose).not.toMatch(/\$38\.7/);
    expect(prose).not.toMatch(/\$4\.3/);
    expect(prose).not.toMatch(/6\+ million/);
    expect(prose).not.toMatch(/4\.6/);
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).not.toMatch(/\b68%/);
    expect(prose).not.toMatch(/\$37/);
    expect(prose).not.toMatch(/\$4\.4B/);
    expect(prose).not.toMatch(/75-80%/);
    expect(prose).not.toMatch(/75–80%/);
  });
});

describe("discord-vs-microsoft-teams citation AEO overlay", () => {
  function stubDiscordTeamsPage(): ComparisonPageData {
    return {
      id: "discord-vs-microsoft-teams",
      slug: "discord-vs-microsoft-teams",
      title: "Discord vs Microsoft Teams",
      shortAnswer:
        "Discord wins for gaming and communities with 50% lower latency; Microsoft Teams wins for enterprises with native Office 365 integration and HIPAA compliance.",
      verdict: "Choose Discord if you want 40-60ms voice latency.",
      category: "software",
      entities: [
        {
          id: "discord",
          slug: "discord",
          name: "Discord",
          shortDesc: "40-60ms voice latency",
          imageUrl: null,
          entityType: "software",
          position: 0,
          pros: ["40-60ms voice latency for gaming-grade real-time communication", "200+ million community users"],
          cons: ["Minimal compliance certifications"],
          bestFor: "Gamers",
        },
        {
          id: "microsoft-teams",
          slug: "microsoft-teams",
          name: "Microsoft Teams",
          shortDesc: "300+ million monthly enterprise users",
          imageUrl: null,
          entityType: "software",
          position: 1,
          pros: ["300+ million monthly active users as of 2025", "Enterprise-grade compliance: HIPAA, FedRAMP, SOC 2, GDPR"],
          cons: ["80-120ms average voice latency"],
          bestFor: "Enterprises",
        },
      ],
      attributes: [],
      keyDifferences: [
        { label: "Voice Latency", entityAValue: "40-60ms average", entityBValue: "80-120ms average", winner: "a" },
        { label: "Active Users (2025)", entityAValue: "200+ million monthly", entityBValue: "300+ million monthly", winner: "b" },
        { label: "Pricing - Basic Paid Tier", entityAValue: "$9.99/month (Nitro)", entityBValue: "$6/month per user (Teams Essentials)", winner: "b" },
      ],
      faqs: [
        {
          question: "Which is better for a gaming guild or esports team?",
          answer: "Discord is significantly better. Its 40-60ms voice latency beats Teams at 80-120ms.",
        },
      ],
      relatedComparisons: [],
      relatedBlogPosts: [],
      metadata: {
        metaTitle: "Discord vs Microsoft Teams",
        metaDescription: "Discord wins on 40-60ms latency. Teams has 300+ million users.",
        publishedAt: "2026-03-01T00:00:00Z",
        updatedAt: "2026-11-02T00:00:00Z",
        isAutoGenerated: true,
        isHumanReviewed: false,
        viewCount: 1,
        status: "published",
      },
    };
  }

  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getMockComparison("discord-vs-microsoft-teams")).toBeNull();
    expect(getEditorialAeoOverlay("microsoft-teams-vs-discord")).toBeNull();
    const overlay = getEditorialAeoOverlay("discord-vs-microsoft-teams");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs).toHaveLength(BRIEF_DISCORD_TEAMS_FAQS.length);
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_DISCORD_TEAMS_FAQS);
    expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
    expect(overlay!.quickAnswer.winnerName).toBeNull();

    const next = applyEditorialAeoOverlay(stubDiscordTeamsPage());
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.winnerName).toBeNull();
    expect(next.faqs).toEqual(overlay!.faqs);
    expect(next.verdict).toBe(overlay!.shortAnswer);

    const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
    const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
      speakable: { "@type": string };
    };
    expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(BRIEF_DISCORD_TEAMS_FAQS);
    expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
      overlay!.faqs.map((f) => f.answer),
    );
    expect(
      findSelfContradictions({
        shortAnswer: overlay!.shortAnswer,
        verdict: next.verdict,
        quickAnswer: overlay!.quickAnswer,
        faqs: overlay!.faqs,
      }),
    ).toHaveLength(0);
  });

  it("keeps winnerName null and drops invented latency, MAU, and named-winner copy", () => {
    const overlay = getEditorialAeoOverlay("discord-vs-microsoft-teams")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    const next = applyEditorialAeoOverlay(stubDiscordTeamsPage());
    const prose = [
      overlayProse(overlay),
      next.verdict,
      ...next.keyDifferences.flatMap((row) => [row.label, row.entityAValue, row.entityBValue]),
      ...next.attributes.flatMap((attr) => [attr.name, ...attr.values.map((value) => value.valueText)]),
      ...next.entities.flatMap((entity) => [entity.shortDesc, entity.bestFor, ...entity.pros, ...entity.cons]),
    ].join("\n");
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).toMatch(/Discord Help Center lists Nitro/);
    expect(prose).toMatch(/\$7\.00 per user per month/);
    expect(prose).toMatch(/\$4\.00 per user per month/);
    expect(prose).toMatch(/128 Kbps/);
    expect(prose).toMatch(/does not on its own achieve HIPAA compliance/);
    expect(prose).not.toMatch(/40-60\s*ms|40–60/);
    expect(prose).not.toMatch(/80-120\s*ms|80–120/);
    expect(prose).not.toMatch(/\b100\s*ms\b/);
    expect(prose).not.toMatch(/50%\s*lower/);
    expect(prose).not.toMatch(/300\+\s*million/);
    expect(prose).not.toMatch(/200\+\s*million/);
    expect(prose).not.toMatch(/million monthly/i);
    expect(prose).not.toMatch(/million users/i);
    expect(prose).not.toMatch(/Discord wins|Teams wins/);
    expect(prose).not.toMatch(/\$9\.99/);
    expect(prose).not.toMatch(/\$6\/month|\$6 per/);
    expect(prose).not.toMatch(/700,000|30fps|30 fps/);
    expect(prose).not.toMatch(/FedRAMP/);
    expect(prose).not.toMatch(/article says/i);
    expect(prose).not.toMatch(PAGE_FURNITURE);
    expect(next.keyDifferences.map((row) => row.label)).toEqual([
      "Paid plans",
      "Voice and meetings",
      "Compliance",
    ]);
    expect(next.keyDifferences.every((row) => row.winner === "tie")).toBe(true);
    expect(next.metadata.isHumanReviewed).toBe(false);
  });
});

function stubGermanyUsPage(usName = "United States", usSlug = "united-states"): ComparisonPageData {
  return {
    id: "germany-vs-united-states",
    slug: "germany-vs-united-states",
    title: "Germany vs United States",
    shortAnswer: "Germany wins on manufacturing and the US wins on everything else.",
    verdict: "Existing verdict.",
    category: "countries",
    entities: [
      { id: "de", slug: "germany", name: "Germany", shortDesc: null, imageUrl: null, entityType: "country", position: 0, pros: [], cons: [], bestFor: null },
      { id: "us", slug: usSlug, name: usName, shortDesc: null, imageUrl: null, entityType: "country", position: 1, pros: [], cons: [], bestFor: null },
    ],
    attributes: [],
    keyDifferences: [
      { label: "Nominal GDP", entityAValue: "$4.5 trillion", entityBValue: "$28 trillion", winner: "b" },
      { label: "Population", entityAValue: "84 million", entityBValue: "330 million", winner: "b" },
      { label: "Official language", entityAValue: "German", entityBValue: "English", winner: "tie" },
    ],
    faqs: [{ question: "Old Q", answer: "Germany wins." }],
    relatedComparisons: [],
    relatedBlogPosts: [],
    metadata: {
      metaTitle: "Germany vs United States",
      metaDescription: "Compare Germany and the United States.",
      publishedAt: "2026-10-01T00:00:00Z",
      updatedAt: "2026-10-01T00:00:00Z",
      isAutoGenerated: true,
      isHumanReviewed: false,
      viewCount: 1,
      status: "provisional",
    },
  };
}

describe("germany-vs-united-states citation AEO overlay", () => {
  it("rewrites speakable Quick Answer and visible FAQs 1:1 with FAQPage", () => {
    expect(getEditorialAeoOverlay("germany-vs-usa")).toBeNull();
    expect(getEditorialAeoOverlay("usa-vs-germany")).toBeNull();
    const overlay = getEditorialAeoOverlay("germany-vs-united-states");
    expect(overlay).toBeTruthy();
    expect(overlay!.faqs).toHaveLength(BRIEF_GERMANY_US_FAQS.length);
    expect(BRIEF_GERMANY_US_FAQS.length).toBeGreaterThanOrEqual(4);
    expect(BRIEF_GERMANY_US_FAQS.length).toBeLessThanOrEqual(6);
    expect(overlay!.faqs.map((f) => f.question)).toEqual(BRIEF_GERMANY_US_FAQS);
    expect(overlay!.quickAnswer.tldr).toBe(overlay!.shortAnswer);
    expect(overlay!.quickAnswer.winnerName).toBeNull();

    const original = stubGermanyUsPage();
    const next = applyEditorialAeoOverlay(original);
    expect(next.shortAnswer).toBe(overlay!.shortAnswer);
    expect(next.quickAnswer?.tldr).toBe(overlay!.shortAnswer);
    expect(next.faqs).toEqual(overlay!.faqs);
    expect(next.verdict).toBe(original.verdict);
    expect(next.metadata.status).toBe("provisional");

    const nominal = next.keyDifferences.find((row) => row.label === "Nominal GDP");
    expect(nominal?.entityAValue).toContain("$5.47 trillion");
    expect(nominal?.entityBValue).toContain("$32.64 trillion");
    expect(nominal?.winner).toBe("b");
    const population = next.keyDifferences.find((row) => row.label === "Population");
    expect(population?.entityAValue).toContain("83,491,249");
    expect(population?.entityBValue).toContain("341,784,857");
    expect(next.keyDifferences.some((row) => row.label === "Official language")).toBe(true);
    expect(next.keyDifferences.some((row) => row.entityAValue === "$4.5 trillion")).toBe(false);
    expect(next.keyDifferences.some((row) => row.entityBValue === "330 million")).toBe(false);

    const schemas = comparisonPageSchema(next) as Array<Record<string, unknown>>;
    const faqPage = schemas.find((s) => s["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }>;
      speakable: { "@type": string };
    };
    expect(faqPage.speakable["@type"]).toBe("SpeakableSpecification");
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(BRIEF_GERMANY_US_FAQS);
    expect(faqPage.mainEntity.map((q) => q.acceptedAnswer.text)).toEqual(
      overlay!.faqs.map((f) => f.answer),
    );
  });

  it("keeps winnerName null and cites the October 2026 IMF and 2025 World Bank figures", () => {
    const overlay = getEditorialAeoOverlay("germany-vs-united-states")!;
    expect(overlay.quickAnswer.winnerName).toBeNull();
    expect(overlay.citationStats?.lastResearched).toBe("2026-11-05");
    const prose = overlayProse(overlay);
    expect(prose).toMatch(/The IMF estimates US nominal GDP at \$32\.64 trillion in 2026/);
    expect(prose).toMatch(/\$32\.64 trillion vs \$5\.47 trillion/);
    expect(prose).toMatch(/\$95,212 in the United States and \$65,699 in Germany/);
    expect(prose).toMatch(/\$95,212 vs \$65,699/);
    expect(prose).toMatch(/2026 real GDP growth at 2\.3% in the United States and 1\.3% in Germany/);
    expect(prose).toMatch(/2\.3% vs 1\.3%/);
    expect(prose).toMatch(/World Bank reports a 2025 population of 341,784,857/);
    expect(prose).toMatch(/83,491,249 in Germany/);
    expect(prose).toMatch(/341,784,857 vs 83,491,249/);
    expect(prose).toMatch(/Neither is named the winner/);
    expect(prose).not.toMatch(/\bwins\b/i);
    expect(prose).not.toMatch(/military|SIPRI|defence/i);
    expect(prose).not.toMatch(/\$32\.38/);
    expect(prose).not.toMatch(/\$4\.5 trillion/);
    expect(prose).not.toMatch(/84 million/);
    expect(prose).not.toMatch(/330 million/);
    expect(prose).not.toMatch(/#1|#3/);
    const sourceUrls = [
      ...(overlay.resources ?? []).map((resource) => resource.url),
      ...(overlay.citationStats?.sources ?? []).map((source) => source.url),
    ].filter((url): url is string => Boolean(url));
    expect(sourceUrls.join("\n")).not.toMatch(/worldometers\.info/);
    expect(sourceUrls.some((url) => url.includes("datamapper/api/v1/NGDPD/USA/DEU"))).toBe(true);
    expect(sourceUrls.some((url) => url.includes("NGDPDPC/USA/DEU"))).toBe(true);
    expect(sourceUrls.some((url) => url.includes("NGDP_RPCH/USA/DEU"))).toBe(true);
    expect(sourceUrls.some((url) => url.includes("world-economic-outlook-october-2026"))).toBe(true);
    expect(sourceUrls.some((url) => url.includes("SP.POP.TOTL"))).toBe(true);
    expect(
      findSelfContradictions({
        shortAnswer: overlay.shortAnswer,
        quickAnswer: overlay.quickAnswer,
        faqs: overlay.faqs,
      }),
    ).toHaveLength(0);

    const usaNamed = applyEditorialAeoOverlay(stubGermanyUsPage("USA", "usa"));
    const usaNominal = usaNamed.keyDifferences.find((row) => row.label === "Nominal GDP");
    expect(usaNominal?.entityAValue).toContain("$5.47 trillion");
    expect(usaNominal?.entityBValue).toContain("$32.64 trillion");
  });
});

describe("AEO overlay scope", () => {
  it("leaves unrelated slugs untouched", () => {
    const page = stubGdpPage();
    page.slug = "neymar-vs-mbappe";
    expect(applyEditorialAeoOverlay(page)).toBe(page);
  });

  it("has no overlay for signal-vs-whatsapp", () => {
    expect(getEditorialAeoOverlay("signal-vs-whatsapp")).toBeNull();
  });

  it("keeps citation copy free of page-furniture phrasing", () => {
    for (const slug of CITATION_SLUGS) {
      const overlay = getEditorialAeoOverlay(slug);
      expect(overlay, slug).toBeTruthy();
      const prose = overlayProse(overlay!);
      const hit = prose.match(PAGE_FURNITURE);
      expect(hit, `${slug} contains banned phrasing ${hit?.[0]}`).toBeNull();
      expect(overlay!.quickAnswer.winnerName, slug).toBeNull();
      const sourceUrls = [
        ...(overlay!.resources ?? []).map((resource) => resource.url),
        ...(overlay!.citationStats?.sources ?? []).map((source) => source.url),
      ].filter((url): url is string => Boolean(url));
      expect(sourceUrls.join("\n"), slug).not.toMatch(/worldometers\.info/);
      expect(prose, slug).toMatch(/Neither is named the winner/);
      expect(
        findSelfContradictions({
          shortAnswer: overlay!.shortAnswer,
          quickAnswer: overlay!.quickAnswer,
          faqs: overlay!.faqs,
        }),
        slug,
      ).toHaveLength(0);
    }
  });
});
