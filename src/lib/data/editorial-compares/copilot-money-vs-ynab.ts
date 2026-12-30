import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Copilot Money vs YNAB, opened 25 December 2026 (budgeting apps, daily build 6).
 * Official sources, read 22-25 December 2026:
 * - copilot.money/pricing (re-read 25 Dec): one plan, $109 billed yearly, limited-time, instead of
 *   $119; iPhone, iPad, Mac and web; up to 3 people at no extra cost. Month-to-month price not in
 *   the pricing text, so left out.
 * - copilot.money/faq: 1-month free trial for new users; no Android listed.
 * - ynab.com/pricing: $14.99/month or $109/year; 34-day trial; college students free 365 days;
 *   up to six people.
 * - ynab.com/guide/where-does-my-money-go: give every dollar a job with money you have now.
 * - copilot.money: first budget from real spending; cleans up messy bank data; subscriptions and
 *   recurring charges; investments (stocks, crypto, retirement); web, iPhone, iPad, Mac.
 * - support.ynab.com The YNAB App: mobile and web-based app; iPhone, iPad, Android and web named.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const COPILOT_PRICING = "https://copilot.money/pricing/";
const COPILOT_FAQ = "https://www.copilot.money/faq";
const COPILOT_HOME = "https://www.copilot.money/";
const YNAB_APP = "https://support.ynab.com/en_us/the-ynab-app-SyP94gTjkx";
const YNAB_PRICING = "https://www.ynab.com/pricing";
const YNAB_RULES = "https://www.ynab.com/guide/where-does-my-money-go";

const SHORT_ANSWER =
  "Both cost $109 a year, so pick on fit. Pick Copilot if your household is all on Apple devices and you want budgets built from your real spending, with investments tracked too, for up to 3 people. Pick YNAB if you want a strict zero-based plan, an Android app, monthly billing at $14.99, or sharing with up to six people. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Yearly, both are $109. Copilot calls its price a limited-time offer, down from $119.
- YNAB also bills monthly at $14.99. Copilot doesn't publish a month-to-month price in its pricing text.
- Copilot runs on iPhone, iPad, Mac and the web, with no Android app listed. YNAB has web and mobile apps, including Android.
- Copilot's trial is 1 month; YNAB's is 34 days, and college students get a free 365-day trial.
- Copilot covers up to 3 people; YNAB up to six.

## How they differ

YNAB asks you to give every dollar you already have a job before you spend it. It's a hands-on method that suits people who want control of each dollar.

Copilot starts from what you actually spend. It suggests a first budget from your real spending, cleans up messy bank data, tracks subscriptions and recurring charges, and follows your investments.

## What each costs

| | Copilot | YNAB |
| --- | --- | --- |
| Yearly | $109 (limited time, normally $119) | $109 |
| Monthly | Not published in its pricing text | $14.99 |
| Free trial | 1 month | 34 days |
| Students | None listed | Free 365-day trial |
| Devices | iPhone, iPad, Mac, web | Web and mobile, including Android |
| Sharing | Up to 3 people | Up to six people |

*Table: list prices in US dollars, December 2026, before tax.*

## Who should pick which

- **Pick Copilot if** everyone in your home uses Apple devices and you want budgets that start from your spending.
- **Pick YNAB if** anyone uses Android, you'd rather pay monthly, or you want a zero-based plan for every dollar.

See also [YNAB vs EveryDollar](/compare/ynab-vs-everydollar), [YNAB vs Rocket Money](/compare/ynab-vs-rocket-money) and [Monarch vs Copilot](/compare/monarch-money-vs-copilot-money), or read [the zero-based budgeting apps worth paying for](/blog/zero-based-budgeting-apps).`;

const BUILT = buildEditorialComparison({
  slug: "copilot-money-vs-ynab",
  title: "Copilot Money vs YNAB",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Both are $109 a year. Copilot suits all-Apple households that want budgets built from real spending, with investments tracked, for up to 3 people. YNAB suits people who want a zero-based plan, an Android app, monthly billing or sharing with up to six.\n\nPrices as of December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "copilot-money",
      slug: "copilot-money",
      name: "Copilot Money",
      shortDesc: "Budgeting app for iPhone, iPad, Mac and web; $109 a year for up to 3 people.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Budgets built from your real spending",
        "Tracks investments and recurring charges",
        "1-month free trial",
      ],
      cons: [
        "No Android app listed",
        "$109 is a limited-time price, normally $119",
        "No month-to-month price published",
      ],
      bestFor: "All-Apple households",
    },
    {
      id: "ynab",
      slug: "ynab",
      name: "YNAB",
      shortDesc: "Zero-based budgeting app (You Need A Budget); $14.99 a month or $109 a year.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Zero-based plan for every dollar",
        "Monthly billing at $14.99",
        "Up to six people, free year for college students",
      ],
      cons: [
        "Takes regular upkeep",
        "No free plan after the trial",
        "Doesn't build the budget for you",
      ],
      bestFor: "Families who want a zero-based plan",
    },
  ],
  keyDifferences: [
    { label: "Yearly price", entityAValue: "$109 (normally $119)", entityBValue: "$109", winner: "tie" },
    { label: "Android", entityAValue: "Not listed", entityBValue: "Yes", winner: "tie" },
    { label: "Approach", entityAValue: "Budgets from real spending", entityBValue: "Zero-based plan", winner: "tie" },
    { label: "Sharing", entityAValue: "Up to 3 people", entityBValue: "Up to six people", winner: "tie" },
  ],
  attributes: [
    textAttr("yearly", "Yearly price", "Pricing", "copilot-money", "ynab", "$109, normally $119", "$109"),
    textAttr("monthly", "Monthly price", "Pricing", "copilot-money", "ynab", "Not published in its pricing text", "$14.99"),
    textAttr("trial", "Free trial", "Pricing", "copilot-money", "ynab", "1 month", "34 days"),
    textAttr("devices", "Devices", "Features", "copilot-money", "ynab", "iPhone, iPad, Mac, web", "Web and mobile, including Android"),
    textAttr("sharing", "Sharing", "Features", "copilot-money", "ynab", "Up to 3 people", "Up to six people"),
    textAttr("students", "Student offer", "Pricing", "copilot-money", "ynab", "None listed", "Free 365-day trial"),
  ],
  faqs: [
    {
      question: "Is Copilot cheaper than YNAB?",
      answer:
        "Not yearly: both are $109, and Copilot calls its price a limited-time offer down from $119. YNAB also bills monthly at $14.99. Prices as of December 2026.",
    },
    {
      question: "Is Copilot Money on Android?",
      answer: "Copilot lists iPhone, iPad, Mac and a web app, with no Android app. YNAB has an Android app.",
    },
    {
      question: "How long are the Copilot and YNAB free trials?",
      answer:
        "Copilot gives new users a 1-month free trial. YNAB's trial is 34 days, and college students get a free 365-day trial.",
    },
    {
      question: "Can I share Copilot or YNAB with my family?",
      answer: "Copilot covers up to 3 people at no extra cost. One YNAB subscription covers up to six people.",
    },
    {
      question: "What is the difference between Copilot's and YNAB's budgets?",
      answer:
        "YNAB is zero-based: you give every dollar you already have a job before you spend it. Copilot suggests a budget from your real spending and adjusts it with you.",
    },
  ],
  relatedComparisons: [
    { slug: "ynab-vs-everydollar", title: "YNAB vs EveryDollar", category: "finance" },
    { slug: "ynab-vs-rocket-money", title: "YNAB vs Rocket Money", category: "finance" },
    { slug: "monarch-money-vs-copilot-money", title: "Monarch Money vs Copilot Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Copilot for all-Apple households; YNAB for a zero-based plan, Android or monthly billing.",
    keyFact: "Both are $109 a year; YNAB also bills monthly at $14.99 and runs on Android.",
  },
  citationStats: {
    sourceCount: 6,
    dataPointCount: 16,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-25",
    sources: [
      { name: "Copilot Money: Pricing", url: COPILOT_PRICING },
      { name: "Copilot Money: FAQs", url: COPILOT_FAQ },
      { name: "Copilot Money: Home", url: COPILOT_HOME },
      { name: "YNAB: Pricing", url: YNAB_PRICING },
      { name: "YNAB: Where did my money go?", url: YNAB_RULES },
      { name: "YNAB Support: The YNAB app", url: YNAB_APP },
    ],
  },
  resources: [
    { type: "external", label: "Copilot Money: Pricing", url: COPILOT_PRICING, description: "One plan at $109 billed yearly, normally $119; iPhone, iPad, Mac and web; up to 3 people." },
    { type: "external", label: "Copilot Money: FAQs", url: COPILOT_FAQ, description: "1-month free trial for new users; households share with up to two other people." },
    { type: "external", label: "Copilot Money: Home", url: COPILOT_HOME, description: "Budgets from real spending; subscriptions and recurring charges; investments; web, iPhone, iPad and Mac." },
    { type: "external", label: "YNAB: Pricing", url: YNAB_PRICING, description: "$14.99 a month or $109 a year; 34-day trial; college students free for 365 days; up to six people." },
    { type: "external", label: "YNAB: Where did my money go?", url: YNAB_RULES, description: "YNAB's rules: give every dollar a job, embrace true expenses, roll with the punches." },
    { type: "external", label: "YNAB Support: The YNAB app", url: YNAB_APP, description: "YNAB runs as a web app and on iPhone, iPad and Android." },
  ],
  metaTitle: "Copilot Money vs YNAB: Price & Devices",
});

BUILT.metadata.metaDescription =
  "Copilot Money vs YNAB in December 2026: both $109 a year, Apple-only vs Android, 1-month vs 34-day trials, zero-based budgeting and family sharing.";

export const COPILOT_MONEY_VS_YNAB: EditorialComparison = BUILT;
