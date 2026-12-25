import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * YNAB vs Monarch, opened 23 December 2026 (budgeting apps, daily build 4).
 * Official sources, read 22-23 December 2026:
 * - ynab.com/pricing: $14.99/month or $109/year; 34-day free trial, no card when signing up with YNAB
 *   directly; college students get a free 365-day trial; one subscription shared with up to six people.
 * - ynab.com/features: links accounts and imports transactions; targets; loan planner; YNAB Together.
 * - ynab.com/guide/where-does-my-money-go: Rule Zero to Rule Three (give every dollar a job with money
 *   you have, embrace your true expenses, roll with the punches).
 * - monarch.com/pricing: Core $14.99/month or $99.99/year; Plus $199.99/year; first week free;
 *   money-back guarantee.
 * - help.monarch.com Monarch Plus: forecasting, business tracking, advanced investment analysis; launched
 *   20 April 2026; 7-day trial.
 * - help.monarch.com Using Flex Budgeting: fixed, non-monthly and flex buckets, or category budgets.
 * - help.monarch.com Add Members: adding household members is free.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-23T00:00:00Z";

const YNAB_PRICING = "https://www.ynab.com/pricing";
const YNAB_RULES = "https://www.ynab.com/guide/where-does-my-money-go";
const MONARCH_PRICING = "https://www.monarch.com/pricing";
const MONARCH_FLEX = "https://help.monarch.com/hc/en-us/articles/32125337244052-Using-Flex-Budgeting";
const MONARCH_MEMBERS = "https://help.monarch.com/hc/en-us/articles/360048393452-Add-Members-to-an-Existing-Account";

const SHORT_ANSWER =
  "Pick YNAB if you want a strict zero-based method where every dollar you already have gets a job, or if you're a college student (a free year). Pick Monarch if you want one dashboard for budgets, investments and net worth, with a looser flex budget and free logins for your household. Both cost $14.99 a month; yearly, YNAB is $109 and Monarch Core is $99.99. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Monthly billing costs the same: $14.99 at both.
- Paid yearly, Monarch Core is $99.99 and YNAB is $109, so Monarch is about $9 a year cheaper.
- YNAB's trial is 34 days with no card when you sign up with YNAB directly. Monarch's first week is free.
- YNAB shares one subscription with up to six people. Monarch lets you add household members for free, each with a separate login.
- Monarch Plus ($199.99 a year) adds forecasting, business tracking and deeper investment analysis. YNAB has one plan.

## How each one budgets

YNAB is built on four rules. Rule Zero is deciding what matters. Rule One is giving every dollar a job, using only money you have now. Rule Two sets money aside each month for irregular but predictable costs. Rule Three moves dollars around when plans change. It suits people who want to plan every dollar before it is spent.

Monarch offers two styles. Flex budgeting sorts spending into fixed, non-monthly and flex buckets and tracks flex spending against one number. Category budgeting gives each category its own amount. Monarch also tracks investments, net worth and recurring subscriptions in the same app.

## What each costs

| | YNAB | Monarch |
| --- | --- | --- |
| Monthly | $14.99 | Core $14.99 |
| Yearly | $109 | Core $99.99, Plus $199.99 |
| Free trial | 34 days | First week |
| Students | Free 365-day trial for college students | No student plan listed |
| Sharing | Up to six people on one subscription | Household members free |

*Table: list prices in US dollars, December 2026, before tax.*

## Who should pick which

- **Pick YNAB if** you want a hands-on, zero-based plan for every dollar, or you're a college student.
- **Pick Monarch Core if** you want budgets, investments and net worth in one place and a flex budget that needs less upkeep.
- **Pick Monarch Plus if** you need forecasting or want to keep side-business money apart from household money.

See also [Monarch vs Rocket Money](/compare/monarch-money-vs-rocket-money) and [Monarch vs Copilot](/compare/monarch-money-vs-copilot-money), or read [how much budgeting apps really cost](/blog/how-much-do-budgeting-apps-cost).`;

const BUILT = buildEditorialComparison({
  slug: "ynab-vs-monarch-money",
  title: "YNAB vs Monarch Money",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "YNAB is the better fit for people who want a strict zero-based method and plan every dollar before spending it. Monarch is the better fit for households that want budgets, investments and net worth in one dashboard, with a flex budget and free extra logins.\n\nBoth are $14.99 a month; yearly, YNAB is $109 and Monarch Core $99.99. Prices as of December 2026.",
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
        "34-day free trial with no card when signing up directly",
        "Free 365-day trial for college students",
        "One subscription covers up to six people",
      ],
      cons: [
        "$109 a year, more than Monarch Core's $99.99",
        "Zero-based method takes regular upkeep",
        "One plan, with no forecasting tier",
      ],
      bestFor: "People who want to plan every dollar before they spend it",
    },
    {
      id: "monarch-money",
      slug: "monarch-money",
      name: "Monarch Money",
      shortDesc: "Budgeting and net worth app; Core $14.99 a month or $99.99 a year, Plus $199.99 a year.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Core is $99.99 a year",
        "Flex budgeting or category budgeting",
        "Household members added for free",
      ],
      cons: [
        "Free trial is one week",
        "Forecasting and business tracking need Plus at $199.99 a year",
        "No student plan listed",
      ],
      bestFor: "Households that want budgets, investments and net worth together",
    },
  ],
  keyDifferences: [
    { label: "Monthly price", entityAValue: "$14.99", entityBValue: "$14.99 (Core)", winner: "tie" },
    { label: "Yearly price", entityAValue: "$109", entityBValue: "$99.99 (Core)", winner: "tie" },
    { label: "Free trial", entityAValue: "34 days", entityBValue: "First week", winner: "tie" },
    { label: "Budget style", entityAValue: "Zero-based: every dollar gets a job", entityBValue: "Flex or category budgets", winner: "tie" },
  ],
  attributes: [
    textAttr("monthly", "Monthly price", "Pricing", "ynab", "monarch-money", "$14.99", "Core $14.99"),
    textAttr("yearly", "Yearly price", "Pricing", "ynab", "monarch-money", "$109", "Core $99.99; Plus $199.99"),
    textAttr("trial", "Free trial", "Pricing", "ynab", "monarch-money", "34 days", "First week"),
    textAttr("students", "Student offer", "Pricing", "ynab", "monarch-money", "Free 365-day trial for college students", "None listed"),
    textAttr("sharing", "Sharing", "Features", "ynab", "monarch-money", "Up to six people on one subscription", "Household members free"),
    textAttr("method", "Budget method", "Features", "ynab", "monarch-money", "Zero-based, money you have now", "Flex buckets or category budgets"),
  ],
  faqs: [
    {
      question: "Is Monarch cheaper than YNAB?",
      answer:
        "Paid yearly, yes: Monarch Core is $99.99 and YNAB is $109. Paid monthly, both are $14.99. Monarch Plus, with forecasting and business tracking, is $199.99 a year. Prices as of December 2026.",
    },
    {
      question: "How long are the YNAB and Monarch free trials?",
      answer:
        "YNAB gives 34 days, with no card needed when you sign up with YNAB directly. Monarch gives your first week free and adds a money-back guarantee.",
    },
    {
      question: "Can I share YNAB or Monarch with my partner?",
      answer:
        "Yes. One YNAB subscription can be shared with up to six people. Monarch lets you add household members for free, and each one gets a separate login.",
    },
    {
      question: "What is the difference between YNAB's and Monarch's budgeting?",
      answer:
        "YNAB is zero-based: you give every dollar you already have a job before you spend it. Monarch offers flex budgeting, which tracks fixed, non-monthly and flexible spending, or a budget for each category.",
    },
    {
      question: "Is YNAB free for students?",
      answer:
        "College students get a free 365-day trial through YNAB's college program, after showing proof of enrollment.",
    },
  ],
  relatedComparisons: [
    { slug: "monarch-money-vs-rocket-money", title: "Monarch Money vs Rocket Money", category: "finance" },
    { slug: "monarch-money-vs-copilot-money", title: "Monarch Money vs Copilot Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "YNAB for a strict zero-based plan; Monarch for one dashboard of budgets, investments and net worth.",
    keyFact: "Both are $14.99 a month; yearly, YNAB is $109 and Monarch Core $99.99.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 18,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-23",
    sources: [
      { name: "YNAB: Pricing", url: YNAB_PRICING },
      { name: "YNAB: Where did my money go?", url: YNAB_RULES },
      { name: "Monarch: Pricing", url: MONARCH_PRICING },
      { name: "Monarch Help: Using flex budgeting", url: MONARCH_FLEX },
      { name: "Monarch Help: Add members to an existing account", url: MONARCH_MEMBERS },
    ],
  },
  resources: [
    { type: "external", label: "YNAB: Pricing", url: YNAB_PRICING, description: "$14.99 a month or $109 a year; 34-day trial; college students free for 365 days; up to six people." },
    { type: "external", label: "YNAB: Where did my money go?", url: YNAB_RULES, description: "YNAB's rules: decide what matters, give every dollar a job, embrace true expenses, roll with the punches." },
    { type: "external", label: "Monarch: Pricing", url: MONARCH_PRICING, description: "Core $14.99 a month or $99.99 a year; Plus $199.99 a year; first week free." },
    { type: "external", label: "Monarch Help: Using flex budgeting", url: MONARCH_FLEX, description: "Fixed, non-monthly and flex buckets, or a budget for each category." },
    { type: "external", label: "Monarch Help: Add members to an existing account", url: MONARCH_MEMBERS, description: "Household members can be added for free, each with a separate login." },
  ],
  metaTitle: "YNAB vs Monarch: Price, Trial & Method",
});

BUILT.metadata.metaDescription =
  "YNAB vs Monarch Money in December 2026: $109 vs $99.99 a year, 34-day vs one-week trials, zero-based vs flex budgeting, and sharing with a partner.";

export const YNAB_VS_MONARCH_MONEY: EditorialComparison = BUILT;
