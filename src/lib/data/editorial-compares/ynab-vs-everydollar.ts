import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * YNAB vs EveryDollar, opened 25 December 2026 (budgeting apps, daily build 6).
 * Official sources, read 24-25 December 2026:
 * - ynab.com/pricing: $14.99/month or $109/year; 34-day free trial, no card when signing up with YNAB
 *   directly; college students get a free 365-day trial; one subscription shared with up to six people.
 * - ynab.com/features: links accounts and imports transactions automatically; targets; loan planner.
 * - ramseysolutions.com/money/everydollar: free version (manual entry) on computer, phone or tablet;
 *   Premium adds bank connection, paycheck planning, custom reports and group or one-on-one coaching;
 *   $79.99 a year ($6.67 a month) or $17.99 billed monthly; 14-day free trial for new users; iOS and Android.
 * - everydollar.help.ramseysolutions.com Premium cost: $17.99/month, $79.99/year, 14-day free trial
 *   (new users only); Premium is US-only.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const YNAB_PRICING = "https://www.ynab.com/pricing";
const YNAB_FEATURES = "https://www.ynab.com/features";
const ED_HOME = "https://www.ramseysolutions.com/money/everydollar";
const ED_COST = "https://everydollar.help.ramseysolutions.com/hc/en-us/articles/21544207900685-EveryDollar-Premium-Subscription-Cost";

const SHORT_ANSWER =
  "Pick EveryDollar if you'll type in your own transactions: its zero-based budget is free, and Premium is $79.99 a year when you want your bank connected. Pick YNAB if you want bank import from day one, sharing with up to six people or a free year as a college student: it's $109 a year or $14.99 a month, against EveryDollar's $17.99 a month. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Both are zero-based: you give every dollar a job before you spend it.
- EveryDollar has a free version where you enter transactions by hand. YNAB has no free plan, but its trial lasts 34 days.
- Paid yearly, EveryDollar Premium is $79.99 and YNAB is $109. Paid monthly, YNAB is $14.99 and EveryDollar Premium $17.99.
- EveryDollar Premium adds bank connection, paycheck planning, custom reports and coaching. YNAB includes bank import in its one plan.
- YNAB covers up to six people on one subscription and gives college students a free 365-day trial.

## How they differ

The method is the same, so the choice comes down to price and what's included. EveryDollar's free version is a full budget if you don't mind typing in what you spend. Premium connects your bank, plans around paydays and bill dates, and adds group or one-on-one coaching.

YNAB has one plan with bank import, spending and savings targets, and a loan planner that shows how much interest an extra payment saves. Its 34-day trial needs no card when you sign up with YNAB directly.

## What each costs

| | YNAB | EveryDollar |
| --- | --- | --- |
| Free | 34-day trial | Free version, manual entry |
| Yearly | $109 | Premium $79.99 |
| Monthly | $14.99 | Premium $17.99 |
| Premium trial | Not separate | 14 days, new users |
| Students | Free 365-day trial | None listed |
| Sharing | Up to six people | Not listed |

*Table: list prices in US dollars, December 2026, before tax.*

## Who should pick which

- **Pick EveryDollar free if** you want a zero-based budget and will enter transactions yourself.
- **Pick EveryDollar Premium if** you want your bank connected for the lowest yearly price.
- **Pick YNAB if** you'd pay monthly, share the budget with family, or are a college student.

See also [YNAB vs Rocket Money](/compare/ynab-vs-rocket-money), [Copilot vs YNAB](/compare/copilot-money-vs-ynab) and [YNAB vs Monarch](/compare/ynab-vs-monarch-money), or read [the zero-based budgeting apps worth paying for](/blog/zero-based-budgeting-apps).`;

const BUILT = buildEditorialComparison({
  slug: "ynab-vs-everydollar",
  title: "YNAB vs EveryDollar",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "EveryDollar suits people who'll enter transactions by hand, free, or who want the lowest yearly price with a bank connection at $79.99. YNAB suits people who pay monthly, share a budget with family or are college students, at $109 a year or $14.99 a month.\n\nPrices as of December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "ynab",
      slug: "ynab",
      name: "YNAB",
      shortDesc: "Zero-based budgeting app (You Need A Budget); $14.99 a month or $109 a year.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Bank import included in its one plan",
        "34-day free trial, free year for college students",
        "One subscription covers up to six people",
      ],
      cons: [
        "No free plan after the trial",
        "$109 a year, more than EveryDollar Premium",
        "Zero-based method takes regular upkeep",
      ],
      bestFor: "Families and students who want bank import",
    },
    {
      id: "everydollar",
      slug: "everydollar",
      name: "EveryDollar",
      shortDesc: "Ramsey's zero-based budget app; free with manual entry, Premium $79.99 a year or $17.99 a month.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free version with no time limit",
        "Premium is $79.99 a year",
        "Premium includes group or one-on-one coaching",
      ],
      cons: [
        "Bank connection needs Premium",
        "$17.99 billed monthly",
        "Premium is US-only",
      ],
      bestFor: "Budgeting free by hand, or the lowest yearly price",
    },
  ],
  keyDifferences: [
    { label: "Free option", entityAValue: "34-day trial", entityBValue: "Free version, manual entry", winner: "tie" },
    { label: "Yearly price", entityAValue: "$109", entityBValue: "Premium $79.99", winner: "tie" },
    { label: "Monthly price", entityAValue: "$14.99", entityBValue: "Premium $17.99", winner: "tie" },
    { label: "Bank connection", entityAValue: "Included", entityBValue: "Premium only", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free option", "Pricing", "ynab", "everydollar", "34-day trial", "Free version, manual entry"),
    textAttr("yearly", "Yearly price", "Pricing", "ynab", "everydollar", "$109", "Premium $79.99"),
    textAttr("monthly", "Monthly price", "Pricing", "ynab", "everydollar", "$14.99", "Premium $17.99"),
    textAttr("bank", "Bank connection", "Features", "ynab", "everydollar", "Included", "Premium only"),
    textAttr("students", "Student offer", "Pricing", "ynab", "everydollar", "Free 365-day trial for college students", "None listed"),
    textAttr("coaching", "Coaching", "Features", "ynab", "everydollar", "Not included", "Group or one-on-one on Premium"),
  ],
  faqs: [
    {
      question: "Is EveryDollar free?",
      answer:
        "Yes. EveryDollar's free version lets you build a zero-based budget and enter transactions by hand, with no time limit. Premium, at $79.99 a year or $17.99 a month, connects your bank. Prices as of December 2026.",
    },
    {
      question: "Is EveryDollar cheaper than YNAB?",
      answer:
        "Paid yearly, yes: EveryDollar Premium is $79.99 and YNAB is $109. Paid monthly, YNAB is cheaper at $14.99 against EveryDollar Premium's $17.99.",
    },
    {
      question: "Do YNAB and EveryDollar use the same method?",
      answer:
        "Yes. Both are zero-based budgets, where you give every dollar a job before you spend it. The differences are price, bank connection and sharing.",
    },
    {
      question: "How long are the YNAB and EveryDollar free trials?",
      answer:
        "YNAB's trial is 34 days, with no card needed when you sign up with YNAB directly. EveryDollar Premium has a 14-day free trial for new users, and the basic version stays free.",
    },
    {
      question: "Can I share YNAB or EveryDollar with family?",
      answer:
        "One YNAB subscription can be shared with up to six people. EveryDollar doesn't list a sharing option on its plan pages.",
    },
  ],
  relatedComparisons: [
    { slug: "ynab-vs-rocket-money", title: "YNAB vs Rocket Money", category: "finance" },
    { slug: "copilot-money-vs-ynab", title: "Copilot Money vs YNAB", category: "finance" },
    { slug: "ynab-vs-monarch-money", title: "YNAB vs Monarch Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "EveryDollar for a free manual budget or the lowest yearly price; YNAB for monthly billing, sharing and students.",
    keyFact: "EveryDollar is free by hand or $79.99 a year with bank connection; YNAB is $109 a year or $14.99 a month.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 18,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "YNAB: Pricing", url: YNAB_PRICING },
      { name: "YNAB: Features", url: YNAB_FEATURES },
      { name: "Ramsey Solutions: EveryDollar", url: ED_HOME },
      { name: "EveryDollar Help: Premium subscription cost", url: ED_COST },
    ],
  },
  resources: [
    { type: "external", label: "YNAB: Pricing", url: YNAB_PRICING, description: "$14.99 a month or $109 a year; 34-day trial; college students free for 365 days; up to six people." },
    { type: "external", label: "YNAB: Features", url: YNAB_FEATURES, description: "Bank import, targets and a loan planner in one plan." },
    { type: "external", label: "Ramsey Solutions: EveryDollar", url: ED_HOME, description: "Free version with manual entry; Premium adds bank connection, paycheck planning, reports and coaching." },
    { type: "external", label: "EveryDollar Help: Premium subscription cost", url: ED_COST, description: "$17.99 a month or $79.99 a year; 14-day free trial for new users; Premium is US-only." },
  ],
  metaTitle: "YNAB vs EveryDollar: Price & Features",
});

BUILT.metadata.metaDescription =
  "YNAB vs EveryDollar in December 2026: $109 vs $79.99 a year, free manual budget vs 34-day trial, bank connection, coaching and family sharing.";

export const YNAB_VS_EVERYDOLLAR: EditorialComparison = BUILT;
