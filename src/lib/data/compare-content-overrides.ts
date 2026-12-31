// Slug-keyed content corrections + fan-out Q&A for DB-backed /compare pages
// (Nov 2026 AI Mode research).
//
// Two jobs:
// 1. Correct stored facts that are wrong (the DB row is left unchanged; the
//    override is applied in getStaticProps, so the table, takeaways, FAQ block
//    and FAQPage JSON-LD all read the corrected value).
// 2. Prepend "fan-out" Q&A: short, self-contained answers to the long,
//    conversational queries GSC shows this page getting impressions for. Each
//    answer names both products and opens with a sentence of ≤160 chars, the
//    shape AI Mode quotes.
//
// Every value here was checked by hand. Prices are approximate on purpose
// ("about"): the sources are third-party price trackers, not the publishers'
// own pricing pages.

import type { CitationStats, ComparisonPageData as Comparison, FAQData, KeyDifference } from "@/types";
import { FACT_FIXES_2026_11 } from "@/lib/data/compare-fact-fixes-2026-11";
import { FACT_FIXES_2026_12 } from "@/lib/data/compare-fact-fixes-2026-12";
import { VERDICTS_2026_12 } from "@/lib/data/compare-verdicts-2026-12";
import { FRESHNESS_2027_01 } from "@/lib/data/compare-freshness-2027-01";
import { SOFTWARE_FACTS } from "@/lib/data/compare-software-facts";
import { layerCompareOverrides } from "@/lib/data/merge-compare-override";
import { normalizeMetricLabel } from "@/lib/services/table-consistency-guard";

interface AttributeValueOverride {
  valueText: string;
  valueNumber?: number | null;
  winner?: boolean;
}

export interface CompareContentOverride {
  /**
   * Key differences removed, by label (compared after normalizeMetricLabel).
   * For stored rows with no source behind them, where patching a value would
   * mean inventing one. The key takeaways read keyDifferences, so they drop too.
   */
  dropKeyDifferences?: string[];
  /** Attribute rows removed, by row name (compared after normalizeMetricLabel). */
  dropAttributes?: string[];
  /**
   * Attribute rows removed by exact slug. For pages where a duplicate and the
   * row to keep differ only in brackets ("Monthly Price (Best Plan)" vs
   * "Monthly Price (Annual Plan)"), which dropAttributes treats as one name.
   */
  dropAttributeSlugs?: string[];
  /**
   * The only stored attribute rows shown, by slug. For a page whose every row
   * was checked: the table shows at most 25 rows, so dropping one can bring up
   * an unchecked row that was waiting behind it, and enrichment can add more.
   * Rows built from the key differences still show.
   */
  keepAttributeSlugs?: string[];
  /** attribute slug → unit shown beside the row's name, or null when the corrected text says it itself. */
  attributeUnits?: Record<string, string | null>;
  /** Attribute slug -> row name, for a stored name that doesn't fit the corrected values. */
  attributeNames?: Record<string, string>;
  /** keyDifferences patched by stored label. A patch may reword the label itself. */
  keyDifferences?: Record<string, Partial<Pick<KeyDifference, "label" | "entityAValue" | "entityBValue" | "winner">>>;
  /** attribute slug → entity name → value. A product with no stored value for the row gets one. */
  attributes?: Record<string, Record<string, AttributeValueOverride>>;
  /** entity name → old pro/con text → new text. */
  prosCons?: Record<string, Record<string, string>>;
  /** Existing FAQ answers replaced by exact question text. */
  faqAnswers?: Record<string, string>;
  /** Fan-out Q&A shown first in the FAQ block (and FAQPage JSON-LD). */
  fanoutFaqs?: FAQData[];
  /** Replaces a stored short answer that states wrong facts. */
  shortAnswer?: string;
  /** Replaces a stored verdict that states wrong facts. */
  verdict?: string;
  /** Replaces a stored Quick Answer TL;DR that states wrong facts. */
  quickAnswerTldr?: string;
  /**
   * Exact passages of the stored expert analysis replaced with corrected text
   * (stale prices or counts the other patches can't reach). A passage that is
   * not found is left alone, so a later edit to the stored row can't break the page.
   */
  expertAnalysisReplacements?: Record<string, string>;
  /** Replaces a stored meta description that states wrong or outdated facts. */
  metaDescription?: string;
  /**
   * Replaces a stored meta title that states a wrong year or figure. The page
   * headline and the schema WebPage name read it, so they agree with <title>.
   */
  metaTitle?: string;
  /** Replaces a stored page title that names an old version of a product. Goes with entityNames. */
  title?: string;
  /** Stored entity name → the name shown. Every other patch stays keyed by the stored name. */
  entityNames?: Record<string, string>;
  /** entity name → replacement short description and/or "best for" line. */
  entityText?: Record<string, { shortDesc?: string; bestFor?: string }>;
  /** Replaces the stored Quick Answer key fact. */
  quickAnswerKeyFact?: string;
  /** Replaces the stored Quick Answer winner reason. */
  quickAnswerWinnerReason?: string;
  /** Replaces the stored Quick Answer winner. Null when neither side wins, so no "… wins" badge or "Best pick" shows. */
  quickAnswerWinnerName?: string | null;
  /**
   * Existing FAQ questions reworded, by exact old question text. Applied after
   * faqAnswers, so faqAnswers stays keyed by the stored question.
   */
  faqQuestions?: Record<string, string>;
  /** Where each corrected claim was checked. Rendered as "Sources checked". */
  sources?: { claim: string; url: string }[];
  /** ISO date the sources were checked; defaults to the Nov 2026 round. */
  checkedOn?: string;
  /**
   * True when every checkable claim on the page was read again for this
   * override. The strip near the top then names these sources and this date,
   * not the ones the stored text was first written from.
   */
  replacesStoredSources?: boolean;
  /** Reader who reported the error, credited in "Sources checked" and /corrections. */
  credit?: FactCheckCredit;
  /**
   * Stale figures this override replaced, matched as case-insensitive text.
   * Not applied at render time: `npm run audit:retired-claims` lists every
   * section that still states one (sections the patches above can't reach),
   * so a page never states a fact two
   * ways. Keep each entry specific enough not to match a correct figure.
   */
  retiredClaims?: string[];
}

export interface FactCheckCredit {
  name: string;
  /** Link shown with the credit (the reporter's own resource). */
  url: string;
  label: string;
}

const BASE_OVERRIDES: Record<string, CompareContentOverride> = {
  ...FACT_FIXES_2026_11,
  ...FACT_FIXES_2026_12,
  ...VERDICTS_2026_12,
  // GSC Aug–Nov 2026: 264 impressions from 10+-word prompts, avg position ~5.
  // The stored row treated the $24K+ Terminal as Bloomberg's only option and
  // said there was no personal or student plan — Bloomberg.com sells both.
  "bloomberg-vs-the-wall-street-journal": {
    keyDifferences: {
      "Subscription Cost (Digital)": {
        entityAValue: "Intro offers about $1–2/week, then about $45 every 4 weeks",
        entityBValue: "Bloomberg.com about $40/month; Terminal $24K+/year (institutions)",
        winner: "tie",
      },
      "Best For Students": {
        entityBValue: "Student plan available (about $10/month)",
        winner: "tie",
      },
      "Free Tier Availability": {
        entityBValue: "A few free articles; most stories are paywalled",
      },
    },
    attributes: {
      "digital-subscription-price": {
        "The Wall Street Journal": { valueText: "About $45 / 4 weeks (after intro offer)", valueNumber: 45, winner: false },
        Bloomberg: { valueText: "About $40 / month (Bloomberg.com)", valueNumber: 40, winner: false },
      },
    },
    prosCons: {
      "The Wall Street Journal": {
        "Affordable digital subscription ($39/month)": "Frequent intro offers (about $1–2/week)",
      },
      Bloomberg: {
        "Excellent free website and mobile app access": "Bloomberg.com subscription for individuals (about $40/month)",
      },
    },
    faqAnswers: {
      "How much does Bloomberg cost vs WSJ?":
        "Bloomberg.com costs about $40 a month, and the WSJ about $45 every 4 weeks after an intro offer of roughly $1–2 a week. The $24,000+ a year Bloomberg Terminal is a separate professional product.",
      "Is Bloomberg or WSJ better for investors?":
        "Bloomberg is better for investors who follow markets daily and need fast data and alerts; the WSJ is better for individual investors who want analysis and context. Professionals who need the Terminal pay $24,000+ a year for it.",
      "Can you get Bloomberg or WSJ for free?":
        "Neither is fully free: both show a small number of free articles and paywall the rest. Both sell discounted intro offers, and Bloomberg also has a student plan of about $10 a month.",
    },
    fanoutFaqs: [
      {
        question: "How does The Wall Street Journal compare to Bloomberg in business reporting?",
        answer:
          "The Wall Street Journal covers business alongside general news, politics and investigations. Bloomberg focuses more narrowly on markets, companies and economic data, and reports it faster.",
      },
      {
        question: "Which is the better financial news subscription, The Wall Street Journal or Bloomberg?",
        answer:
          "For most readers The Wall Street Journal is better value: intro offers run about $1–2 a week, then about $45 every 4 weeks. Bloomberg.com costs about $40 a month and suits readers who follow markets daily.",
      },
      {
        question: "Is The Wall Street Journal or Bloomberg stronger for workplace and career reporting?",
        answer:
          "The Wall Street Journal is stronger on workplace, management and career coverage. Bloomberg is stronger on pure market coverage such as stocks, bonds, currencies and commodities.",
      },
      {
        question: "Is it worth paying for news tailored to professional investors?",
        answer:
          "Paying for investor-focused news is worth it if you trade or manage money and need fast market news. Bloomberg.com covers that for individuals, while the $24,000+ a year Bloomberg Terminal is built for institutions.",
      },
      {
        question: "Which is the better stock market news site, The Wall Street Journal or Bloomberg?",
        answer:
          "Bloomberg is better for real-time stock market news and data. The Wall Street Journal is better at explaining what market moves mean for ordinary investors.",
      },
    ],
  },
  // GSC Nov 2026: the site's top page by impressions (3.8K in 14 days, avg
  // position 8.7). The stored row swapped values between the two services
  // (YouTube Music shown with Amazon's Prime discount and lossless audio) and
  // used pre-2026 prices. Prices: YouTube Music Premium $11.99 (raised April
  // 2026), YouTube Premium $15.99; Amazon Music Unlimited $11.99 with Prime,
  // $12.99 without (raised March 2026). Third-party trackers, hence "about".
  "youtube-music-vs-amazon-music": {
    shortAnswer:
      "Amazon Music Unlimited and YouTube Music Premium both cost about $11.99 a month (Amazon is about $12.99 without Prime). Amazon includes lossless and Dolby Atmos audio; YouTube Music streams at up to 256 kbps but adds music videos, live versions and covers. Pick Amazon for sound quality and Alexa, YouTube Music for video and discovery.",
    verdict:
      "Choose Amazon Music Unlimited if sound quality matters: lossless HD, Ultra HD and Dolby Atmos are included, and it is built into Alexa and Echo speakers. Choose YouTube Music if you watch music videos, live performances and covers, or already pay for YouTube Premium, which includes YouTube Music Premium. At about $11.99 a month each, price is not the deciding factor; audio quality versus video is.",
    keyDifferences: {
      "Pricing for Prime/YouTube Members": {
        entityAValue: "About $11.99/month (included in YouTube Premium, about $15.99)",
        entityBValue: "About $11.99/month with Prime, about $12.99 without",
        winner: "tie",
      },
      "Maximum Audio Bitrate": {
        entityAValue: "Up to 256 kbps AAC (no lossless)",
        entityBValue: "Lossless HD and Ultra HD (up to 24-bit/192 kHz)",
        winner: "b",
      },
      "Free Tier Availability": {
        entityAValue: "Free with ads (no background play or downloads)",
        entityBValue: "Free with ads; Prime members also get Amazon Music Prime",
        winner: "tie",
      },
      "Echo Device Compatibility": {
        entityAValue: "Not a built-in Alexa music service; best on Google and Nest speakers",
        entityBValue: "Built into Alexa and Echo devices",
        winner: "b",
      },
    },
    attributes: {
      "scorecard-audio-bitrate-maximum": {
        "YouTube Music": { valueText: "Up to 256 kbps AAC (no lossless)", winner: false },
        "Amazon Music Unlimited": { valueText: "Lossless HD and Ultra HD (up to 24-bit/192 kHz)", winner: true },
      },
      "scorecard-availability-free-tier": {
        "YouTube Music": { valueText: "Free with ads (no background play or downloads)", winner: false },
        "Amazon Music Unlimited": { valueText: "Free with ads; Prime members also get Amazon Music Prime", winner: false },
      },
      "maximum-audio-quality": {
        "YouTube Music": { valueText: "Up to 256 kbps AAC" },
      },
      "monthly-subscription-cost-premium-": {
        "YouTube Music": { valueText: "About $11.99/month", valueNumber: 11.99 },
      },
    },
    prosCons: {
      "YouTube Music": {
        "256 kbps AAC codec streaming quality": "Official videos, live versions and covers alongside studio tracks",
        "$8.99/month for YouTube Premium members (includes ad-free YouTube)":
          "Included in YouTube Premium (about $15.99/month), which also removes ads on YouTube",
        "Requires YouTube Premium subscription for full features ($14.99/month standalone)":
          "Music Premium alone costs about $11.99/month; ad-free YouTube needs full Premium",
      },
      "Amazon Music Unlimited": {
        "256 kbps streaming standard with lossless upgrade available": "Lossless and Dolby Atmos included at no extra cost",
        "$8.99/month for Prime members (vs $11.99 for non-Prime)":
          "About $11.99/month for Prime members (about $12.99 without Prime)",
        "$14.99/month for non-Prime members (more expensive than YouTube Music Premium)":
          "About $12.99/month without Prime, $1 more than YouTube Music Premium",
      },
    },
    fanoutFaqs: [
      {
        question: "Is Amazon Music Unlimited cheaper than YouTube Music?",
        answer:
          "For Prime members they cost the same, about $11.99 a month. Without Prime, Amazon Music Unlimited is about $12.99, so YouTube Music Premium is $1 cheaper.",
      },
      {
        question: "Which sounds better, Amazon Music or YouTube Music?",
        answer:
          "Amazon Music Unlimited sounds better: it streams lossless HD and Ultra HD plus Dolby Atmos. YouTube Music tops out at 256 kbps AAC and has no lossless option.",
      },
      {
        question: "Is YouTube Music included with YouTube Premium?",
        answer:
          "Yes. YouTube Premium (about $15.99 a month) includes YouTube Music Premium, so Premium subscribers should not pay for both.",
      },
    ],
  },
  // GSC Nov 2026: 2.2K impressions in 14 days at position ~11. The stored row
  // mixed launch prices ($699 vs $499) with 2026 prices in the FAQ. Current US
  // list prices: PS5 Pro $899.99 from April 2 2026 (PlayStation Blog); Xbox
  // Series X disc $799.99 from August 2026 (press reports); Game Pass Ultimate
  // $22.99 from April 21 2026 (Xbox Wire). The PS5 Pro has no disc drive.
  "ps5-pro-vs-xbox-series-x": {
    shortAnswer:
      "The PS5 Pro has the stronger GPU (16.7 TFLOPS, marketed as 33.5 with dual-issue, vs 12 TFLOPS) and PSSR upscaling, so it wins on graphics and PlayStation exclusives. The Xbox Series X costs about $100 less in the US ($799.99 vs $899.99 after 2026 price rises), includes a disc drive, and works with Game Pass.",
    verdict:
      "PS5 Pro is more powerful on specs: a stronger GPU, better ray tracing and PSSR AI upscaling give it a clear technical edge, and PlayStation exclusives (Spider-Man 2, God of War, Gran Turismo 7) stay on PlayStation. The Xbox Series X costs about $100 less ($799.99 vs $899.99 in the US after 2026 price rises), includes a disc drive the PS5 Pro lacks, and Game Pass Ultimate ($22.99/month) adds day-one first-party games. Buy the PS5 Pro for the best graphics and PlayStation exclusives; buy the Xbox Series X for value, a built-in disc drive and Game Pass.",
    keyDifferences: {
      "Launch Price": {
        entityAValue: "$899.99 now ($699.99 at launch); no disc drive",
        entityBValue: "$799.99 now ($499 at launch); disc drive included",
        winner: "b",
      },
      "Game Subscription Included": {
        entityBValue: "Xbox Game Pass: hundreds of games, Ultimate $22.99/month",
      },
      "GPU Performance (TFLOPS)": {
        entityAValue: "16.7 TFLOPS (33.5 counting dual-issue)",
      },
    },
    attributes: {
      "price-usd": {
        "PS5 Pro": { valueText: "$899.99 (from April 2026, no disc drive)", valueNumber: 899.99, winner: false },
        "Xbox Series X": { valueText: "$799.99 (disc model, from August 2026)", valueNumber: 799.99, winner: true },
      },
      "launch-price": {
        "PS5 Pro": { valueText: "$699.99 (November 2024)", valueNumber: 699.99 },
      },
      "launch-price-msrp-": {
        "PS5 Pro": { valueText: "$699.99", valueNumber: 699.99 },
      },
    },
    prosCons: {
      "PS5 Pro": {
        "Costs $699 — $200 more than Xbox Series X ($499)":
          "Costs $899.99, about $100 more than Xbox Series X, and the disc drive is extra",
      },
      "Xbox Series X": {
        "Better value at $499 — $200 cheaper than PS5 Pro": "About $100 cheaper than PS5 Pro ($799.99) with a disc drive included",
        "Xbox Game Pass Ultimate: 500+ games included for ~$15/month (PC + console)":
          "Xbox Game Pass Ultimate ($22.99/month) adds day-one first-party games on console and PC",
      },
    },
    faqAnswers: {
      "How much does the PS5 Pro cost?":
        "The PS5 Pro costs $899.99 in the United States since April 2, 2026, when Sony raised prices; it launched at $699.99 in November 2024. It has a 2TB SSD but no disc drive, which is sold separately. The Xbox Series X disc model is $799.99, about $100 less.",
      "Is PS5 Pro worth it over Xbox Series X?":
        "The PS5 Pro is worth it if you want the best graphics and PlayStation exclusives: it has the stronger GPU (16.7 vs 12.15 TFLOPS), PSSR upscaling and a 2TB SSD. At $899.99 it costs about $100 more than the $799.99 Xbox Series X, which includes a disc drive and supports Game Pass Ultimate ($22.99/month). If value, Game Pass or Windows cross-buy matter more, the Xbox Series X is the better buy.",
      "Which has better exclusive games — PS5 or Xbox?":
        "PlayStation 5 has the stronger exclusive library in 2026, including God of War Ragnarök, Spider-Man 2, Horizon Forbidden West, Gran Turismo 7, Demon's Souls and Ratchet & Clank: Rift Apart. Microsoft has released several former Xbox exclusives on PlayStation. Xbox's main draw is Game Pass Ultimate ($22.99/month), with day-one access to first-party games such as Forza and Halo.",
    },
  },
  // ps6-vs-xbox-series-x: rewritten in the repo on 28 Dec 2026 (editorial-compares/ps6-vs-xbox-series-x.ts).
  // GSC Nov 2026: 527 impressions for "ea play vs steam" at position ~8.6,
  // 0 clicks. Stored row gave the EA app a 60-day/10-hour refund window and
  // old EA Play prices. EA refund policy: within 24 hours of first launch or
  // 14 days from purchase, whichever comes first (help.ea.com). EA Play on
  // Steam: $5.99/month or $39.99/year (Steam store, Nov 2026).
  "steam-vs-ea-app": {
    verdict:
      "Choose Steam if you want a versatile gaming platform with the largest library, a simple refund policy (14 days, under 2 hours played), better community tools and reliability across thousands of titles. Choose the EA app only if you mostly play Electronic Arts games or want EA Play Pro, which is PC-only through the EA app. Many EA games bought on Steam still open the EA app to launch, and EA Play itself is sold on Steam, so Steam is the more practical choice for most players.",
    keyDifferences: {
      "Refund Policy Window": {
        entityBValue: "24 hours after first launch or 14 days from purchase, whichever comes first",
        winner: "a",
      },
    },
    prosCons: {
      "EA App": {
        "60-day refund window (longest in industry) with 10-hour playtime allowance":
          "EA refund policy: 24 hours after first launch or 14 days from purchase",
        "Direct connection to EA Play subscription service with 700+ games included":
          "Home of EA Play Pro (new EA games at launch on PC)",
      },
    },
    faqAnswers: {
      "Is EA Play worth it?":
        "EA Play ($5.99 a month or $39.99 a year) is good value if you play several EA games: you get trials of new releases, 10% off EA purchases, and a vault of older EA games. EA Play Pro (about $16.99 a month, PC only through the EA app) adds new EA games at launch.",
    },
    fanoutFaqs: [
      {
        question: "Can you get EA Play on Steam?",
        answer:
          "Yes. EA Play is sold on Steam for $5.99 a month or $39.99 a year. EA Play Pro is not on Steam; it is PC-only through the EA app.",
      },
      {
        question: "Is EA Play or Steam better?",
        answer:
          "Steam and EA Play do different jobs: Steam is a store with 38,000+ games, and EA Play is a $5.99-a-month EA game subscription. You can use EA Play inside Steam.",
      },
    ],
  },
};

/** Date the Nov 2026 fact-check rounds (PRs #573–#575) were researched and shipped. */
export const NOV_2026_CHECK_DATE = "2026-11-30";

// January 2027 freshness round, then the software facts corrected with the user
// experience section, each layered onto a page's earlier corrections (see
// merge-compare-override.ts) instead of replacing them.
export const COMPARE_CONTENT_OVERRIDES: Record<string, CompareContentOverride> = layerCompareOverrides(
  layerCompareOverrides(BASE_OVERRIDES, FRESHNESS_2027_01),
  SOFTWARE_FACTS,
);

/**
 * ISO day of the last recorded fact check for a compare page (the date its
 * "Sources checked" box shows), or null when no checked source is logged.
 */
export function compareFactCheckDate(slug: string): string | null {
  const override = COMPARE_CONTENT_OVERRIDES[slug];
  if (!override?.sources?.some((source) => /^https?:\/\//.test(source.url))) return null;
  return override.checkedOn ?? NOV_2026_CHECK_DATE;
}

function patchList(list: string[], map: Record<string, string>): string[] {
  return (list ?? []).map((item) => map[item] ?? item);
}

function replacePassages(text: string, map: Record<string, string>): string {
  return Object.entries(map).reduce((out, [from, to]) => out.split(from).join(to), text);
}

/** The strip near the top of the page, from the sources checked by hand: one entry per site. */
function checkedSourceStats(sources: { url: string }[], checkedOn: string): CitationStats {
  const firstBySite = new Map<string, string>();
  for (const { url } of sources) {
    const site = new URL(url).hostname.replace(/^www\./, "");
    if (!firstBySite.has(site)) firstBySite.set(site, url);
  }
  return {
    sourceCount: new Set(sources.map((source) => source.url)).size,
    dataPointCount: 0,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: checkedOn,
    sources: [...firstBySite].map(([name, url]) => ({ name, url })),
  };
}

/** Returns a corrected copy of the comparison; the input is not mutated. */
export function applyCompareContentOverride<T extends Comparison>(slug: string, comparison: T): T {
  const o = COMPARE_CONTENT_OVERRIDES[slug];
  if (!o) return comparison;

  const idByName = new Map(comparison.entities.map((e) => [e.name, e.id]));

  const droppedDiffs = new Set((o.dropKeyDifferences ?? []).map(normalizeMetricLabel));
  const droppedRows = new Set((o.dropAttributes ?? []).map(normalizeMetricLabel));
  const droppedSlugs = new Set(o.dropAttributeSlugs ?? []);
  const keptSlugs = o.keepAttributeSlugs && new Set(o.keepAttributeSlugs);

  const keyDifferences = (comparison.keyDifferences ?? [])
    // Two old three-product pages keep the name under "attribute" instead of "label".
    .filter((d) => !droppedDiffs.has(normalizeMetricLabel(d.label ?? (d as { attribute?: string }).attribute ?? "")))
    .map((d) => (o.keyDifferences?.[d.label] ? { ...d, ...o.keyDifferences[d.label] } : d));

  const attributes = (comparison.attributes ?? [])
    .filter((attr) => !droppedRows.has(normalizeMetricLabel(attr.name)) && !droppedSlugs.has(attr.slug))
    // A "scorecard:" id marks a row the metric table wrote itself for a kept row, on an earlier pass.
    .filter((attr) => !keptSlugs || keptSlugs.has(attr.slug) || attr.id.startsWith("scorecard:"))
    .map((attr) => (o.attributeUnits && attr.slug in o.attributeUnits ? { ...attr, unit: o.attributeUnits[attr.slug] } : attr))
    .map((attr) => (o.attributeNames?.[attr.slug] ? { ...attr, name: o.attributeNames[attr.slug] } : attr))
    .map((attr) => {
    const byName = o.attributes?.[attr.slug];
    if (!byName) return attr;
    const stored = new Set(attr.values.map((v) => v.entityId));
    const missing = [...idByName].filter(([name, id]) => byName[name] && !stored.has(id));
    // The tables read values by position, so a value added here goes in its product's place.
    const place = new Map(comparison.entities.map((e, i) => [e.id, i]));
    return {
      ...attr,
      values: [
        ...attr.values.map((v) => {
          const name = [...idByName.entries()].find(([, id]) => id === v.entityId)?.[0];
          const patch = name ? byName[name] : undefined;
          return patch ? { ...v, ...patch } : v;
        }),
        ...missing.map(([name, entityId]) => ({ entityId, valueNumber: null, valueBoolean: null, ...byName[name] })),
      ].sort((x, y) => (place.get(x.entityId) ?? 0) - (place.get(y.entityId) ?? 0)),
    };
  });

  const entities = comparison.entities.map((e) => {
    const map = o.prosCons?.[e.name];
    const text = o.entityText?.[e.name];
    const patched = map ? { ...e, pros: patchList(e.pros, map), cons: patchList(e.cons, map) } : e;
    const name = o.entityNames?.[e.name];
    return { ...patched, ...text, ...(name ? { name } : {}) };
  });

  const existing = (comparison.faqs ?? [])
    .map((f) => (o.faqAnswers?.[f.question] ? { ...f, answer: o.faqAnswers[f.question] } : f))
    .map((f) => (o.faqQuestions?.[f.question] ? { ...f, question: o.faqQuestions[f.question] } : f));
  const fanout = o.fanoutFaqs ?? [];
  const fanoutQs = new Set(fanout.map((f) => f.question.toLowerCase()));
  const faqs = [...fanout, ...existing.filter((f) => !fanoutQs.has(f.question.toLowerCase()))];

  return {
    ...comparison,
    ...(o.title ? { title: o.title } : {}),
    ...(o.shortAnswer ? { shortAnswer: o.shortAnswer } : {}),
    ...(o.verdict ? { verdict: o.verdict } : {}),
    ...((o.quickAnswerTldr || o.quickAnswerKeyFact || o.quickAnswerWinnerReason || o.quickAnswerWinnerName !== undefined) &&
    (comparison.quickAnswer || o.quickAnswerWinnerName === null)
      ? {
          quickAnswer: {
            // No stored quick answer: only the "no winner" mark, so the verdict card crowns nobody.
            ...(comparison.quickAnswer ?? { tldr: "", keyFact: "", winnerReason: null, winnerName: null }),
            ...(o.quickAnswerTldr ? { tldr: o.quickAnswerTldr } : {}),
            ...(o.quickAnswerKeyFact ? { keyFact: o.quickAnswerKeyFact } : {}),
            ...(o.quickAnswerWinnerReason ? { winnerReason: o.quickAnswerWinnerReason } : {}),
            ...(o.quickAnswerWinnerName !== undefined ? { winnerName: o.quickAnswerWinnerName } : {}),
          },
        }
      : {}),
    ...((o.metaDescription || o.metaTitle) && comparison.metadata
      ? {
          metadata: {
            ...comparison.metadata,
            ...(o.metaDescription ? { metaDescription: o.metaDescription } : {}),
            ...(o.metaTitle ? { metaTitle: o.metaTitle } : {}),
          },
        }
      : {}),
    ...(o.replacesStoredSources && o.sources?.length && o.checkedOn
      ? { citationStats: checkedSourceStats(o.sources, o.checkedOn) }
      : {}),
    ...(o.expertAnalysisReplacements && comparison.expertAnalysis
      ? { expertAnalysis: replacePassages(comparison.expertAnalysis, o.expertAnalysisReplacements) }
      : {}),
    keyDifferences,
    attributes,
    entities,
    faqs,
  };
}
