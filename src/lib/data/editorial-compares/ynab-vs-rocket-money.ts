import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * YNAB vs Rocket Money, opened 25 December 2026 (budgeting apps, daily build 6).
 * Official sources, read 22-25 December 2026:
 * - ynab.com/pricing: $14.99/month or $109/year; 34-day free trial; college students free 365 days;
 *   up to six people.
 * - ynab.com/guide/where-does-my-money-go: give every dollar a job with money you have now.
 * - rocketmoney.com/learn/.../how-much-does-rocket-money-cost (re-read 25 Dec): free plan with account
 *   linking, subscription tracking, spending breakdowns, credit score, alerts; Premium "pay what you
 *   think is fair", $7 to $14 a month, subject to change, adds unlimited budgets, cancellation by its
 *   team, net worth, goals, partner sharing; Premium+ $15 a month.
 * - help.rocketmoney.com How much does Rocket Money cost: 7-day Premium trial; Premium+ monthly only;
 *   bill negotiation only on Premium+ from 2 November 2026, no success fee.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-25T00:00:00Z";

const YNAB_PRICING = "https://www.ynab.com/pricing";
const YNAB_RULES = "https://www.ynab.com/guide/where-does-my-money-go";
const ROCKET_COST = "https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost";
const ROCKET_HELP_COST = "https://help.rocketmoney.com/en/articles/2217739-how-much-does-rocket-money-cost";

const SHORT_ANSWER =
  "Pick Rocket Money if you mainly want to see and cut your subscriptions: the free app tracks them, and Premium (you pick a price, typically $7 to $14 a month) has its team cancel them for you. Pick YNAB if you want a full zero-based budget where every dollar gets a job before you spend it: $109 a year or $14.99 a month, after a 34-day trial. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Rocket Money's free plan links your accounts and lists your subscriptions, but budgets need Premium.
- Rocket Money Premium is pay-what-you-think-is-fair, typically $7 to $14 a month. YNAB is $14.99 a month or $109 a year.
- YNAB is a zero-based budget: you plan every dollar you already have. Rocket Money starts from tracking what you spend.
- Since November 2, 2026, Rocket Money's bill negotiation is only on Premium+, at $15 a month, with no success fee.
- YNAB covers up to six people; Rocket Money includes partner sharing on Premium.

## How they differ

Rocket Money is built around your recurring charges. Free shows every subscription, your spending by category and your credit score. Premium adds unlimited budgets, net worth, savings goals, and cancellation done by Rocket Money's team.

YNAB is built around a plan. You give each dollar you have a job, set money aside each month for irregular costs, and move dollars around when plans change. It doesn't cancel anything for you, but it makes every expense part of the plan.

## What each costs

| | YNAB | Rocket Money |
| --- | --- | --- |
| Free | 34-day trial | Free plan, no budgets |
| Monthly | $14.99 | Premium, typically $7 to $14 |
| Yearly | $109 | Not listed |
| Top plan | One plan | Premium+ $15 a month |
| Sharing | Up to six people | Partner on Premium |

*Table: list prices in US dollars, December 2026, before tax. Rocket Money says its Premium range can change.*

## Who should pick which

- **Pick Rocket Money free if** you want to find forgotten subscriptions and nothing more.
- **Pick Rocket Money Premium if** you want subscriptions cancelled for you and a simple budget.
- **Pick YNAB if** you want to plan every dollar, share with family, or you're a college student (a free year).

See also [YNAB vs EveryDollar](/compare/ynab-vs-everydollar), [Copilot vs YNAB](/compare/copilot-money-vs-ynab) and [Monarch vs Rocket Money](/compare/monarch-money-vs-rocket-money), or read [the zero-based budgeting apps worth paying for](/blog/zero-based-budgeting-apps).`;

const BUILT = buildEditorialComparison({
  slug: "ynab-vs-rocket-money",
  title: "YNAB vs Rocket Money",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Rocket Money suits people who mainly want to find and cancel subscriptions, starting free. YNAB suits people who want a zero-based budget that plans every dollar, at $109 a year or $14.99 a month.\n\nBill negotiation needs Rocket Money Premium+ at $15 a month. Prices as of December 2026.",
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
        "Zero-based budget that plans every dollar",
        "34-day free trial, free year for college students",
        "One subscription covers up to six people",
      ],
      cons: [
        "No free plan after the trial",
        "Doesn't cancel subscriptions for you",
        "Takes regular upkeep",
      ],
      bestFor: "People who want to plan every dollar",
    },
    {
      id: "rocket-money",
      slug: "rocket-money",
      name: "Rocket Money",
      shortDesc: "Subscription tracking and budgeting app; free plan, Premium typically $7 to $14 a month, Premium+ $15 a month.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "Free plan tracks subscriptions and spending",
        "Premium includes cancellation by its team",
        "You choose your Premium price",
      ],
      cons: [
        "Budgets need Premium",
        "Bill negotiation only on Premium+ since November 2026",
        "No yearly price listed",
      ],
      bestFor: "Cutting subscriptions",
    },
  ],
  keyDifferences: [
    { label: "Free option", entityAValue: "34-day trial", entityBValue: "Free plan, no budgets", winner: "tie" },
    { label: "Monthly price", entityAValue: "$14.99", entityBValue: "Premium, typically $7 to $14", winner: "tie" },
    { label: "Approach", entityAValue: "Zero-based plan for every dollar", entityBValue: "Tracks spending and subscriptions", winner: "tie" },
    { label: "Cancels subscriptions for you", entityAValue: "No", entityBValue: "Yes, on Premium", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free option", "Pricing", "ynab", "rocket-money", "34-day trial", "Free plan, no budgets"),
    textAttr("monthly", "Monthly price", "Pricing", "ynab", "rocket-money", "$14.99", "Premium, typically $7 to $14"),
    textAttr("yearly", "Yearly price", "Pricing", "ynab", "rocket-money", "$109", "Not listed"),
    textAttr("top", "Top plan", "Pricing", "ynab", "rocket-money", "One plan", "Premium+ $15 a month"),
    textAttr("cancel", "Subscription cancellation", "Features", "ynab", "rocket-money", "Not offered", "Team cancels them on Premium"),
    textAttr("sharing", "Sharing", "Features", "ynab", "rocket-money", "Up to six people", "Partner on Premium"),
  ],
  faqs: [
    {
      question: "Is Rocket Money cheaper than YNAB?",
      answer:
        "Usually. Rocket Money has a free plan, and Premium lets you pick a price, typically $7 to $14 a month. YNAB is $14.99 a month or $109 a year. Prices as of December 2026.",
    },
    {
      question: "Can Rocket Money replace YNAB?",
      answer:
        "Only if tracking spending is enough for you. Rocket Money Premium has budgets, but YNAB's zero-based method has you plan every dollar before you spend it, which Rocket Money doesn't.",
    },
    {
      question: "Does YNAB cancel subscriptions?",
      answer:
        "No. YNAB helps you plan for subscriptions and other costs, but you cancel them yourself. Rocket Money Premium has its team cancel subscriptions for you.",
    },
    {
      question: "Does Rocket Money still negotiate bills?",
      answer:
        "Yes, but since November 2, 2026, only on Premium+, which costs $15 a month and charges no success fee.",
    },
    {
      question: "How long are the YNAB and Rocket Money free trials?",
      answer:
        "YNAB's trial is 34 days. Rocket Money's core app is free, and new Premium members get a 7-day trial.",
    },
  ],
  relatedComparisons: [
    { slug: "ynab-vs-everydollar", title: "YNAB vs EveryDollar", category: "finance" },
    { slug: "copilot-money-vs-ynab", title: "Copilot Money vs YNAB", category: "finance" },
    { slug: "monarch-money-vs-rocket-money", title: "Monarch Money vs Rocket Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Rocket Money for cutting subscriptions; YNAB for a zero-based plan for every dollar.",
    keyFact: "Rocket Money Premium is typically $7 to $14 a month; YNAB is $14.99 a month or $109 a year.",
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
      { name: "YNAB: Where did my money go?", url: YNAB_RULES },
      { name: "Rocket Money: How much does Rocket Money cost?", url: ROCKET_COST },
      { name: "Rocket Money Help: How much does Rocket Money cost?", url: ROCKET_HELP_COST },
    ],
  },
  resources: [
    { type: "external", label: "YNAB: Pricing", url: YNAB_PRICING, description: "$14.99 a month or $109 a year; 34-day trial; college students free for 365 days; up to six people." },
    { type: "external", label: "YNAB: Where did my money go?", url: YNAB_RULES, description: "YNAB's rules: give every dollar a job, embrace true expenses, roll with the punches." },
    { type: "external", label: "Rocket Money: How much does Rocket Money cost?", url: ROCKET_COST, description: "Free plan; Premium typically $7 to $14 a month; Premium+ $15 a month; what each plan includes." },
    { type: "external", label: "Rocket Money Help: How much does Rocket Money cost?", url: ROCKET_HELP_COST, description: "7-day Premium trial; Premium+ billed monthly; bill negotiation on Premium+ only from November 2, 2026." },
  ],
  metaTitle: "YNAB vs Rocket Money: Cost & Approach",
});

BUILT.metadata.metaDescription =
  "YNAB vs Rocket Money in December 2026: $109 a year vs a free plan or Premium at $7 to $14 a month, zero-based budgeting vs cancelling subscriptions.";

export const YNAB_VS_ROCKET_MONEY: EditorialComparison = BUILT;
