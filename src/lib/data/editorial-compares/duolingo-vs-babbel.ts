import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Duolingo vs Babbel, opened 24 December 2026 (language learning, daily build 5).
 * Official sources, read 23-24 December 2026:
 * - blog.duolingo.com/is-duolingo-free (modified 2026-03-23): every course free, funded by ads and
 *   subscriptions; Super Duolingo = ad-free plus practice perks; Duolingo Max uses GPT-4 for roleplay
 *   and explanations of your mistakes. No prices.
 * - blog.duolingo.com/plus-family-plan (modified 2026-08-10): six Super accounts on one plan, one annual fee.
 * - investors.duolingo.com: launched in 2012.
 * - babbel.com/babbel-review: 14 languages; 12 months $107.40 ($8.95 a month); 6 months $80.70
 *   ($13.45 a month); lifetime $299.99 one payment; 1- and 3-month prices not listed; Babbel Live no
 *   longer available to individuals.
 * - babbel.com/test-babbel-for-free: first lesson free in every language, no card until you subscribe;
 *   Babbel Speak AI conversation practice; lifetime covers all languages.
 * No Super or Max price on Duolingo's blog or Family plan pages (product pages didn't render), so none is stated. winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-24T00:00:00Z";

const DUO_FREE = "https://blog.duolingo.com/is-duolingo-free/";
const DUO_FAMILY = "https://blog.duolingo.com/plus-family-plan/";
const DUO_IR = "https://investors.duolingo.com/";
const BABBEL_REVIEW = "https://www.babbel.com/babbel-review";
const BABBEL_FREE = "https://www.babbel.com/test-babbel-for-free";

const SHORT_ANSWER =
  "Pick Duolingo if you want free daily practice: every course is free, with short game-style lessons, and Super removes ads. Pick Babbel if you'll pay for structured lessons that explain the grammar, in one of 14 languages: $107.40 for a year ($8.95 a month) or $299.99 once for lifetime access to all of them. Babbel prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Every Duolingo course is free, paid for by ads and subscriptions. Super Duolingo removes ads and adds practice perks, and Duolingo Max adds AI roleplay and explanations of your mistakes.
- Babbel's first lesson is free in every language, with no card needed until you subscribe.
- Babbel costs $107.40 for 12 months, $80.70 for 6 months, or $299.99 once for lifetime access to all its languages.
- A Duolingo Family plan covers six Super accounts for one yearly fee.
- Duolingo doesn't list Super or Max prices on its blog or Family plan pages.

## How each one teaches

Duolingo builds a daily habit with short, game-style lessons, streaks and levels. You can learn for free and pay only to remove ads or for extra practice tools.

Babbel teaches through structured lessons that break down new grammar rules as they come up. Babbel Speak adds AI conversation practice with hints. Babbel Live, its live classes, is no longer sold to individual learners.

## What each costs

| | Duolingo | Babbel |
| --- | --- | --- |
| Free option | Every course | First lesson in each language |
| Paid plans | Super, Max, Family (six accounts) | 6 months $80.70, 12 months $107.40 |
| Lifetime | Not offered | $299.99 once, all languages |
| Languages | Many courses, plus chess | 14 |

*Table: Babbel list prices in US dollars, December 2026. Duolingo doesn't list Super or Max prices on its blog or Family plan pages.*

## Who should pick which

- **Pick Duolingo if** you want to learn for free or keep a daily habit going.
- **Pick Duolingo Family if** up to six people in your home want Super.
- **Pick Babbel if** you want grammar explained and will study one of its 14 languages for a year or more.
- **Pick Babbel Lifetime if** you expect to learn more than one language over time.

See also [Babbel vs Rosetta Stone](/compare/babbel-vs-rosetta-stone) and [Duolingo vs Rosetta Stone](/compare/duolingo-vs-rosetta-stone), or read [how much Babbel costs](/blog/how-much-does-babbel-cost).`;

const BUILT = buildEditorialComparison({
  slug: "duolingo-vs-babbel",
  title: "Duolingo vs Babbel",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Duolingo is the better fit for free, game-style daily practice, with Super to remove ads and a Family plan for six. Babbel is the better fit for learners who want grammar explained in structured lessons and will pay $107.40 a year, or $299.99 once for every language.\n\nBabbel prices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "duolingo",
      slug: "duolingo",
      name: "Duolingo",
      shortDesc: "Free language app launched in 2012, with Super, Max and Family subscriptions.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Every course is free",
        "Short game-style lessons with streaks",
        "Family plan covers six Super accounts",
      ],
      cons: [
        "Ads unless you pay for Super",
        "AI roleplay and mistake explanations need Max",
        "Super and Max prices not listed on its blog",
      ],
      bestFor: "Free daily practice",
    },
    {
      id: "babbel",
      slug: "babbel",
      name: "Babbel",
      shortDesc: "Paid language app with structured lessons in 14 languages; $107.40 a year or $299.99 lifetime.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Lessons break down new grammar rules",
        "Lifetime plan for all languages at $299.99",
        "First lesson free in every language",
      ],
      cons: [
        "Paid after the first lesson",
        "14 languages",
        "Live classes no longer sold to individuals",
      ],
      bestFor: "Learners who want grammar explained",
    },
  ],
  keyDifferences: [
    { label: "Free option", entityAValue: "Every course", entityBValue: "First lesson in each language", winner: "tie" },
    { label: "Yearly price", entityAValue: "Not listed on its blog", entityBValue: "$107.40 ($8.95 a month)", winner: "tie" },
    { label: "Lifetime", entityAValue: "Not offered", entityBValue: "$299.99, all languages", winner: "tie" },
    { label: "Style", entityAValue: "Short game-style lessons", entityBValue: "Structured lessons with grammar", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free option", "Pricing", "duolingo", "babbel", "Every course", "First lesson in each language"),
    textAttr("yearly", "12 months", "Pricing", "duolingo", "babbel", "Not listed on its blog", "$107.40 ($8.95 a month)"),
    textAttr("six", "6 months", "Pricing", "duolingo", "babbel", "Not offered", "$80.70 ($13.45 a month)"),
    textAttr("lifetime", "Lifetime", "Pricing", "duolingo", "babbel", "Not offered", "$299.99, all languages"),
    textAttr("family", "Family plan", "Pricing", "duolingo", "babbel", "Six Super accounts, one yearly fee", "Not listed"),
    textAttr("ai", "AI conversation", "Features", "duolingo", "babbel", "Roleplay on Duolingo Max", "Babbel Speak"),
  ],
  faqs: [
    {
      question: "Is Duolingo free and Babbel paid?",
      answer:
        "Yes. Every Duolingo course is free, with ads; Super and Max are optional. Babbel lets you take the first lesson in every language for free, then you subscribe.",
    },
    {
      question: "How much does Babbel cost?",
      answer:
        "$107.40 for 12 months ($8.95 a month), $80.70 for 6 months ($13.45 a month), or $299.99 once for lifetime access to all languages. Prices as of December 2026.",
    },
    {
      question: "How much does Super Duolingo cost?",
      answer:
        "Duolingo doesn't list Super or Max prices on its blog or Family plan pages. A Family plan covers six Super accounts for one yearly fee.",
    },
    {
      question: "Which is better for grammar, Duolingo or Babbel?",
      answer:
        "Babbel's lessons break down each new grammar rule as it comes up. Duolingo teaches mainly through practice, and Duolingo Max adds explanations of your mistakes.",
    },
    {
      question: "How many languages do Duolingo and Babbel teach?",
      answer:
        "Babbel teaches 14 languages, from Spanish and French to Turkish and Indonesian. Duolingo offers many language courses and also teaches chess.",
    },
  ],
  relatedComparisons: [
    { slug: "babbel-vs-rosetta-stone", title: "Babbel vs Rosetta Stone", category: "software" },
    { slug: "duolingo-vs-rosetta-stone", title: "Duolingo vs Rosetta Stone", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Duolingo for free daily practice; Babbel for structured lessons with grammar explained.",
    keyFact: "Every Duolingo course is free; Babbel is $107.40 a year or $299.99 for lifetime access.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 16,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-24",
    sources: [
      { name: "Duolingo Blog: Is Duolingo free?", url: DUO_FREE },
      { name: "Duolingo Blog: Family Plan", url: DUO_FAMILY },
      { name: "Duolingo Investor Relations", url: DUO_IR },
      { name: "Babbel: Babbel review", url: BABBEL_REVIEW },
      { name: "Babbel: Test Babbel for free", url: BABBEL_FREE },
    ],
  },
  resources: [
    { type: "external", label: "Duolingo Blog: Is Duolingo free?", url: DUO_FREE, description: "Every course free; Super removes ads; Max adds GPT-4 roleplay and explanations." },
    { type: "external", label: "Duolingo Blog: Family Plan", url: DUO_FAMILY, description: "Six Super accounts on one plan for one yearly fee." },
    { type: "external", label: "Duolingo Investor Relations", url: DUO_IR, description: "Duolingo launched in 2012." },
    { type: "external", label: "Babbel: Babbel review", url: BABBEL_REVIEW, description: "14 languages; $107.40 a year, $80.70 for 6 months, $299.99 lifetime." },
    { type: "external", label: "Babbel: Test Babbel for free", url: BABBEL_FREE, description: "First lesson free in every language; Babbel Speak; lifetime covers all languages." },
  ],
  metaTitle: "Duolingo vs Babbel: Price & Method",
});

BUILT.metadata.metaDescription =
  "Duolingo vs Babbel in December 2026: free courses vs $107.40 a year or $299.99 lifetime, game-style practice vs grammar lessons, and family plans.";

export const DUOLINGO_VS_BABBEL: EditorialComparison = BUILT;
