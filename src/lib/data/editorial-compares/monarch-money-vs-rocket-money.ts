import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Monarch Money vs Rocket Money, opened 23 December 2026 (budgeting apps, daily build 4).
 * Official sources, read 22-23 December 2026:
 * - monarch.com/pricing: Core $14.99/month or $99.99/year; Plus $199.99/year; first week free;
 *   money-back guarantee.
 * - help.monarch.com Add Members: adding household members is free.
 * - rocketmoney.com/learn/.../how-much-does-rocket-money-cost (published 19 Jan 2026): Premium is
 *   "pay what you think is fair", typically $7 to $14 a month, subject to change; Premium+ $15/month.
 *   Free: subscription tracking, spending breakdown, credit score, balance alerts, iOS and Android.
 *   Premium adds cancellation by Rocket Money's team, unlimited budgets, net worth, goals, partner
 *   sharing, desktop access.
 * - help.rocketmoney.com How much does Rocket Money cost: 7-day Premium trial; Premium+ $15/month plus
 *   tax, monthly only; Bill Negotiations exclusive to Premium+ from 2 November 2026 with no success fee.
 * - help.rocketmoney.com Introduction to Premium+: Rowan AI agent, bill negotiation with no added
 *   success fee, high-yield savings account access, phone support.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-23T00:00:00Z";

const MONARCH_PRICING = "https://www.monarch.com/pricing";
const MONARCH_MEMBERS = "https://help.monarch.com/hc/en-us/articles/360048393452-Add-Members-to-an-Existing-Account";
const ROCKET_COST = "https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost";
const ROCKET_HELP_COST = "https://help.rocketmoney.com/en/articles/2217739-how-much-does-rocket-money-cost";
const ROCKET_PREMIUM_PLUS = "https://help.rocketmoney.com/en/articles/16802386-introduction-to-premium";

const SHORT_ANSWER =
  "Pick Rocket Money if your main goal is finding and cancelling subscriptions: the free app tracks them, and Premium (you choose a price, typically $7 to $14 a month) has its team cancel them for you. Pick Monarch if you want a full household budget with investments, net worth and free extra logins for $99.99 a year. Bill negotiation now needs Rocket Money Premium+ at $15 a month. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Rocket Money has a free plan; Monarch does not, but its first week is free.
- Rocket Money Premium is pay-what-you-think-is-fair, typically $7 to $14 a month, so $84 to $168 a year. Monarch Core is $99.99 a year or $14.99 a month.
- Rocket Money Premium+ is $15 a month, billed monthly only. Since 2 November 2026 it is the only plan with bill negotiation, and it charges no success fee.
- Both let a partner in: Rocket Money with Premium, Monarch with free household logins.
- Monarch Plus ($199.99 a year) adds forecasting, business tracking and deeper investment analysis.

## What each one is for

Rocket Money starts from your subscriptions. The free app lists recurring charges, breaks down spending and shows your credit score. Premium adds budgets, net worth, savings goals and cancellation done by Rocket Money's team. Premium+ adds Rowan, an AI assistant you text, bill negotiation and phone support.

Monarch starts from your whole picture. It connects bank, card, loan and investment accounts, tracks net worth, and gives you a flex budget or a budget for each category. Recurring subscriptions are detected too, but Monarch doesn't cancel them for you.

## What each costs

| | Monarch | Rocket Money |
| --- | --- | --- |
| Free plan | No (first week free) | Yes |
| Main paid plan | Core $14.99 a month or $99.99 a year | Premium, typically $7 to $14 a month |
| Top plan | Plus $199.99 a year | Premium+ $15 a month |
| Bill negotiation | Not offered | Premium+ only, no success fee |
| Partner access | Household members free | Included with Premium |

*Table: list prices in US dollars, December 2026, before tax. Rocket Money says its Premium range can change.*

## Who should pick which

- **Pick Rocket Money free if** you only want to see every subscription and get balance alerts.
- **Pick Rocket Money Premium if** you want someone else to cancel subscriptions and a simple budget.
- **Pick Monarch Core if** you want a full household budget with investments and net worth.
- **Pick Monarch Plus if** you need forecasting or side-business tracking.

See also [YNAB vs Monarch](/compare/ynab-vs-monarch-money) and [Monarch vs Copilot](/compare/monarch-money-vs-copilot-money), or read [how much budgeting apps really cost](/blog/how-much-do-budgeting-apps-cost).`;

const BUILT = buildEditorialComparison({
  slug: "monarch-money-vs-rocket-money",
  title: "Monarch Money vs Rocket Money",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Rocket Money suits people who mainly want to find and cancel subscriptions, starting free. Monarch suits households that want a full budget with investments and net worth, at $99.99 a year for Core.\n\nBill negotiation needs Rocket Money Premium+ at $15 a month. Prices as of December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "monarch-money",
      slug: "monarch-money",
      name: "Monarch Money",
      shortDesc: "Budgeting and net worth app; Core $14.99 a month or $99.99 a year, Plus $199.99 a year.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Budgets, investments and net worth in one app",
        "Household members added for free",
        "Flex budgeting or category budgeting",
      ],
      cons: [
        "No free plan, only a free first week",
        "Doesn't cancel subscriptions for you",
        "Forecasting needs Plus at $199.99 a year",
      ],
      bestFor: "Households that want a complete budget",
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
        "Premium includes cancellation by Rocket Money's team",
        "Premium+ bill negotiation has no success fee",
      ],
      cons: [
        "Budgets and net worth need Premium",
        "Bill negotiation only on Premium+ since November 2026",
        "Premium+ is billed monthly only",
      ],
      bestFor: "People who want to cut subscriptions first",
    },
  ],
  keyDifferences: [
    { label: "Free plan", entityAValue: "No, first week free", entityBValue: "Yes", winner: "tie" },
    { label: "Main paid plan", entityAValue: "Core $99.99 a year", entityBValue: "Premium, typically $7 to $14 a month", winner: "tie" },
    { label: "Cancels subscriptions for you", entityAValue: "No", entityBValue: "Yes, on Premium", winner: "tie" },
    { label: "Bill negotiation", entityAValue: "Not offered", entityBValue: "Premium+ at $15 a month", winner: "tie" },
  ],
  attributes: [
    textAttr("free", "Free plan", "Pricing", "monarch-money", "rocket-money", "None; first week free", "Yes"),
    textAttr("paid", "Main paid plan", "Pricing", "monarch-money", "rocket-money", "Core $14.99 a month or $99.99 a year", "Premium, typically $7 to $14 a month"),
    textAttr("top", "Top plan", "Pricing", "monarch-money", "rocket-money", "Plus $199.99 a year", "Premium+ $15 a month"),
    textAttr("cancel", "Subscription cancellation", "Features", "monarch-money", "rocket-money", "Detects subscriptions", "Team cancels them on Premium"),
    textAttr("partner", "Partner access", "Features", "monarch-money", "rocket-money", "Household members free", "Included with Premium"),
    textAttr("trial", "Free trial", "Pricing", "monarch-money", "rocket-money", "First week", "7 days of Premium"),
  ],
  faqs: [
    {
      question: "Is Rocket Money cheaper than Monarch?",
      answer:
        "It can be. Rocket Money has a free plan, and Premium lets you pick a price, typically $7 to $14 a month ($84 to $168 a year). Monarch Core is $99.99 a year or $14.99 a month. Prices as of December 2026.",
    },
    {
      question: "Does Rocket Money still negotiate bills?",
      answer:
        "Yes, but since 2 November 2026 bill negotiation is only on Premium+, which costs $15 a month and charges no success fee. You can have one negotiation running at a time.",
    },
    {
      question: "Can Monarch cancel my subscriptions?",
      answer:
        "No. Monarch detects recurring subscriptions so you can spot ones to drop, but you cancel them yourself. Rocket Money Premium has its team cancel them for you.",
    },
    {
      question: "Can I share Monarch or Rocket Money with a partner?",
      answer:
        "Yes. Monarch lets you add household members for free, each with a separate login. Rocket Money includes account sharing with a partner on Premium.",
    },
    {
      question: "Do Monarch and Rocket Money have free trials?",
      answer:
        "Monarch's first week is free and it offers a money-back guarantee. Rocket Money's core app is free, and new Premium members get a 7-day trial.",
    },
  ],
  relatedComparisons: [
    { slug: "ynab-vs-monarch-money", title: "YNAB vs Monarch Money", category: "finance" },
    { slug: "monarch-money-vs-copilot-money", title: "Monarch Money vs Copilot Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Rocket Money for cutting subscriptions; Monarch for a full household budget with investments and net worth.",
    keyFact: "Rocket Money Premium is typically $7 to $14 a month; Monarch Core is $99.99 a year.",
  },
  citationStats: {
    sourceCount: 5,
    dataPointCount: 20,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-23",
    sources: [
      { name: "Monarch: Pricing", url: MONARCH_PRICING },
      { name: "Monarch Help: Add members to an existing account", url: MONARCH_MEMBERS },
      { name: "Rocket Money: How much does Rocket Money cost?", url: ROCKET_COST },
      { name: "Rocket Money Help: How much does Rocket Money cost?", url: ROCKET_HELP_COST },
      { name: "Rocket Money Help: Introduction to Premium+", url: ROCKET_PREMIUM_PLUS },
    ],
  },
  resources: [
    { type: "external", label: "Monarch: Pricing", url: MONARCH_PRICING, description: "Core $14.99 a month or $99.99 a year; Plus $199.99 a year; first week free." },
    { type: "external", label: "Monarch Help: Add members to an existing account", url: MONARCH_MEMBERS, description: "Household members can be added for free, each with a separate login." },
    { type: "external", label: "Rocket Money: How much does Rocket Money cost?", url: ROCKET_COST, description: "Free plan; Premium typically $7 to $14 a month; Premium+ $15 a month; what each plan includes." },
    { type: "external", label: "Rocket Money Help: How much does Rocket Money cost?", url: ROCKET_HELP_COST, description: "7-day Premium trial; Premium+ billed monthly; bill negotiation on Premium+ only from 2 November 2026." },
    { type: "external", label: "Rocket Money Help: Introduction to Premium+", url: ROCKET_PREMIUM_PLUS, description: "Premium+ adds Rowan, bill negotiation with no success fee, savings account access and phone support." },
  ],
  metaTitle: "Monarch vs Rocket Money: Cost & Features",
});

BUILT.metadata.metaDescription =
  "Monarch vs Rocket Money in December 2026: free plan vs $99.99 a year, Premium at $7 to $14 a month, bill negotiation on Premium+ and partner sharing.";

export const MONARCH_MONEY_VS_ROCKET_MONEY: EditorialComparison = BUILT;
