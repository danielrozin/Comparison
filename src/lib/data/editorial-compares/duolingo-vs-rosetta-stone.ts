import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * ROO-224: Duolingo vs Rosetta Stone.
 * Opened 16 October 2026 from official sources. Refreshed 24 December 2026 (daily build 5):
 * - rosettastone.com/buy: Monthly $19.99 billed monthly; Yearly $159 ($13.25 a month); both "Access to
 *   25 languages". Rosetta Stone prices added.
 * - rosettastone.com (re-read): Dynamic Immersion, TruAccent, Chat Missions, Sapphire Studio, certified
 *   tutors, IXL Learning, 12,000 corporations and 22,000 educational institutions, "Try a lesson".
 *   Not found on re-read, so removed: "500+ flashcard sets", "free trial", "without translations" and
 *   the list of language variants.
 * - blog.duolingo.com/is-duolingo-free: every course free; Super ad-free; Max uses GPT-4 roleplay.
 * - blog.duolingo.com/plus-family-plan: six Super accounts, one annual fee.
 * - investors.duolingo.com: launched in 2012.
 * No Super or Max price on those Duolingo pages, so none is stated. No winner.
 */

const PUBLISHED = "2026-10-16T00:00:00Z";
const UPDATED = "2026-12-24T00:00:00Z";

const DUO_IR = "https://investors.duolingo.com/";
const DUO_FREE = "https://blog.duolingo.com/is-duolingo-free/";
const DUO_FAMILY = "https://blog.duolingo.com/plus-family-plan/";
const RS_HOME = "https://www.rosettastone.com/";
const RS_BUY = "https://www.rosettastone.com/buy";

const SHORT_ANSWER =
  "Pick Duolingo if you want to learn for free: every course is free, in short game-style lessons, with Super to remove ads and a Family plan for six. Pick Rosetta Stone if you'll pay for immersion-first lessons with TruAccent speaking feedback and optional certified tutors: $159 a year or $19.99 a month, with all 25 of its languages included. Rosetta Stone prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Every Duolingo course is free. Super Duolingo removes ads, Duolingo Max adds AI roleplay and explanations of your mistakes, and a Family plan covers six Super accounts.
- Rosetta Stone costs $159 a year ($13.25 a month) or $19.99 month to month, and both plans include all 25 languages.
- Rosetta Stone teaches through Dynamic Immersion and scores your speaking with TruAccent.
- You can try a Rosetta Stone lesson before you pay.
- Duolingo also offers chess lessons and the Duolingo English Test.

How lessons work

Duolingo lessons are short, game-style exercises built for a daily habit, with streaks and levels. Rosetta Stone lessons immerse you in the new language from the start and use TruAccent to give feedback on your speaking. Rosetta Stone adds Chat Missions for conversation practice and Sapphire Studio for building activities on any topic.

Cost

| | Duolingo | Rosetta Stone |
| --- | --- | --- |
| Free | Every course | Try a lesson |
| Yearly | Super, Max or Family; no price on its blog | $159 ($13.25 a month) |
| Month to month | No price on its blog | $19.99 |
| Languages | Many courses, plus chess | 25, all included |

*Table: Rosetta Stone list prices in US dollars, December 2026. Duolingo doesn't list Super or Max prices on its blog or Family plan pages.*

Extras

1. Duolingo: chess course, Duolingo English Test, Duolingo for Business.
2. Rosetta Stone: coaching with certified tutors, plus enterprise and school editions used by 12,000 corporations and 22,000 educational institutions.

Who should pick which

Pick Duolingo for free, game-style daily practice. Pick Rosetta Stone for immersion-first lessons, pronunciation feedback and optional tutoring, at $159 a year.

See also [Duolingo vs Babbel](/compare/duolingo-vs-babbel) and [Babbel vs Rosetta Stone](/compare/babbel-vs-rosetta-stone), or read [how much Babbel costs](/blog/how-much-does-babbel-cost).`;

const BUILT = buildEditorialComparison({
  slug: "duolingo-vs-rosetta-stone",
  title: "Duolingo vs Rosetta Stone: Free App vs Immersion",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Duolingo: free, game-style lessons, with Super to remove ads and a Family plan for six.\n\nRosetta Stone: Dynamic Immersion with TruAccent and optional tutors, $159 a year or $19.99 a month for all 25 languages.\n\nRosetta Stone prices as of December 2026.",
  category: "software",
  publishedAt: PUBLISHED,
  updatedAt: UPDATED,
  entities: [
    {
      id: "duolingo",
      slug: "duolingo",
      name: "Duolingo",
      shortDesc: "Free learning app launched in 2012, with Super, Max and Family subscriptions.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Every course is free",
        "Short game-style lessons on mobile and desktop",
        "Also teaches chess, and offers the Duolingo English Test",
      ],
      cons: ["Paid tier needed for an ad-free experience", "No live tutoring"],
      bestFor: "Daily practice on a budget",
    },
    {
      id: "rosetta-stone",
      slug: "rosetta-stone",
      name: "Rosetta Stone",
      shortDesc: "Paid immersion-based language program, part of IXL Learning; $159 a year for 25 languages.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Dynamic Immersion method with TruAccent speech feedback",
        "All 25 languages in every plan",
        "Optional coaching with certified tutors",
      ],
      cons: ["$159 a year or $19.99 a month", "No free plan beyond a trial lesson"],
      bestFor: "Learners who want structured immersion and pronunciation feedback",
    },
  ],
  keyDifferences: [
    { label: "Cost", entityAValue: "Free, optional Super", entityBValue: "$159 a year or $19.99 a month", winner: "tie" },
    { label: "Method", entityAValue: "Short game-style lessons", entityBValue: "Dynamic Immersion", winner: "tie" },
    { label: "Speaking feedback", entityAValue: "Speaking exercises", entityBValue: "TruAccent speech tool", winner: "tie" },
    { label: "Tutoring", entityAValue: "None", entityBValue: "Certified tutors (optional)", winner: "tie" },
  ],
  attributes: [
    textAttr("a0", "Launched", "Language learning", "duolingo", "rosetta-stone", "2012", "Part of IXL Learning"),
    textAttr("a1", "Languages", "Language learning", "duolingo", "rosetta-stone", "Many language courses plus chess", "25 languages"),
    textAttr("a2", "Conversation practice", "Language learning", "duolingo", "rosetta-stone", "In-app exercises; roleplay on Max", "Chat Missions"),
    textAttr("a3", "Price", "Language learning", "duolingo", "rosetta-stone", "Free; Super, Max and Family paid", "$159 a year or $19.99 a month"),
    textAttr("a4", "Other products", "Language learning", "duolingo", "rosetta-stone", "Duolingo English Test, Duolingo for Business", "Editions for enterprise and schools"),
  ],
  faqs: [
    {
      question: "Is Duolingo free?",
      answer:
        "Yes. Every Duolingo course is free, paid for by ads and subscriptions. Super Duolingo removes ads, and a Family plan covers six Super accounts for one yearly fee.",
    },
    {
      question: "How much does Rosetta Stone cost?",
      answer:
        "$159 a year ($13.25 a month) or $19.99 billed monthly, and both plans include all 25 languages. You can try a lesson before paying. Prices as of December 2026.",
    },
    {
      question: "Which is better for speaking?",
      answer:
        "Rosetta Stone puts speaking at the centre with its TruAccent speech tool, Chat Missions and optional tutors. Duolingo includes speaking exercises within short lessons, and Duolingo Max adds AI roleplay.",
    },
    {
      question: "How many languages does Rosetta Stone offer?",
      answer: "Rosetta Stone teaches 25 languages, and both its monthly and yearly plans include all of them.",
    },
    {
      question: "Does Duolingo teach anything besides languages?",
      answer: "Yes. Duolingo also offers chess lessons, and runs the Duolingo English Test for English proficiency.",
    },
    {
      question: "Can I use both?",
      answer:
        "Yes. Some learners use Duolingo for a daily habit and Rosetta Stone or a tutor for immersion and speaking practice.",
    },
  ],
  relatedComparisons: [
    { slug: "duolingo-vs-babbel", title: "Duolingo vs Babbel", category: "software" },
    { slug: "babbel-vs-rosetta-stone", title: "Babbel vs Rosetta Stone", category: "software" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Duolingo for free game-style practice; Rosetta Stone for immersion, pronunciation feedback and tutoring.",
    keyFact: "Every Duolingo course is free; Rosetta Stone is $159 a year for all 25 languages.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 16,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-24",
    sources: [
      { name: "Duolingo Investor Relations", url: DUO_IR },
      { name: "Duolingo Blog: Is Duolingo free?", url: DUO_FREE },
      { name: "Duolingo Blog: Family Plan", url: DUO_FAMILY },
      { name: "Rosetta Stone", url: RS_HOME },
      { name: "Rosetta Stone: Plans and pricing", url: RS_BUY },
    ],
  },
  resources: [
    { type: "external", label: "Duolingo Investor Relations", url: DUO_IR, description: "Duolingo launched in 2012." },
    { type: "external", label: "Duolingo Blog: Is Duolingo free?", url: DUO_FREE, description: "Every course free; Super removes ads; Max adds GPT-4 roleplay and explanations." },
    { type: "external", label: "Duolingo Blog: Family Plan", url: DUO_FAMILY, description: "Six Super accounts on one plan for one yearly fee." },
    { type: "external", label: "Rosetta Stone", url: RS_HOME, description: "Dynamic Immersion, TruAccent, Chat Missions, tutoring; part of IXL Learning." },
    { type: "external", label: "Rosetta Stone: Plans and pricing", url: RS_BUY, description: "$19.99 a month or $159 a year, each with access to 25 languages." },
  ],
  metaTitle: "Duolingo vs Rosetta Stone: Price & Method",
});

BUILT.metadata.metaDescription =
  "Duolingo vs Rosetta Stone in December 2026: free courses vs $159 a year for 25 languages, game-style lessons vs immersion, speaking feedback and tutors.";

export const DUOLINGO_VS_ROSETTA_STONE: EditorialComparison = BUILT;
