/**
 * How much do budgeting apps cost? New repo post, 23 December 2026 (budgeting apps, daily build 4).
 *
 * Sources read 22-23 December 2026:
 * - ynab.com/pricing: $14.99/month or $109/year ("$70 savings"); 34-day trial; college students free 365 days;
 *   up to six people.
 * - monarch.com/pricing: Core $14.99/month or $99.99/year; Plus $199.99/year; first week free.
 * - copilot.money/pricing: $109 billed yearly, limited-time, instead of $119; up to 3 people; Apple + web.
 *   copilot.money/faq: 1-month trial.
 * - rocketmoney.com learn page (19 Jan 2026): free plan; Premium typically $7 to $14 a month; Premium+ $15.
 *   help.rocketmoney.com: Premium+ monthly only; bill negotiation Premium+ only from 2 Nov 2026.
 * - everydollar.help.ramseysolutions.com: Premium $17.99/month or $79.99/year. Trial length conflicts on
 *   that help article (14-day vs 4-day), so no length is stated.
 * Refreshed 25 December 2026: EveryDollar's help article and ramseysolutions.com/money/everydollar both
 *   give a 14-day Premium trial for new users (the "4-day" read on 23 Dec was the article's link markup
 *   splitting "14"); free version with manual entry added; links to the new YNAB compares.
 * Yearly totals for monthly billing are our arithmetic. No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const BUDGETING_APP_COSTS_BLOG_SLUG = "how-much-do-budgeting-apps-cost";

const PUBLISHED_AT = "2026-12-23T00:00:00Z";
const UPDATED_AT = "2026-12-25T00:00:00Z";

const YNAB_PRICING = "https://www.ynab.com/pricing";
const MONARCH_PRICING = "https://www.monarch.com/pricing";
const COPILOT_PRICING = "https://copilot.money/pricing/";
const ROCKET_COST = "https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost";
const EVERYDOLLAR_HOME = "https://www.ramseysolutions.com/money/everydollar";
const EVERYDOLLAR_COST = "https://everydollar.help.ramseysolutions.com/hc/en-us/articles/21544207900685-EveryDollar-Premium-Subscription-Cost";

export const BUDGETING_APP_COSTS_FAQS = [
  {
    question: "How much does Monarch Money cost?",
    answer:
      "Monarch Core is $14.99 a month or $99.99 a year, and Monarch Plus, which adds forecasting and business tracking, is $199.99 a year. Your first week is free. Prices as of December 2026.",
  },
  {
    question: "How much does YNAB cost?",
    answer:
      "YNAB is $14.99 a month or $109 a year, after a 34-day free trial. College students get a free 365-day trial, and one subscription covers up to six people.",
  },
  {
    question: "What is the cheapest budgeting app?",
    answer:
      "Rocket Money's free plan tracks subscriptions and spending, and EveryDollar's free version is a full zero-based budget if you enter transactions yourself. Among paid plans billed yearly, EveryDollar Premium ($79.99) and Monarch Core ($99.99) cost the least, as of December 2026.",
  },
  {
    question: "Is it cheaper to pay for a budgeting app yearly?",
    answer:
      "Yes. Paying monthly for a year costs $179.88 at YNAB or Monarch Core, against $109 and $99.99 paid yearly. EveryDollar Premium is $215.88 a year paid monthly against $79.99 paid yearly.",
  },
  {
    question: "Which budgeting apps let a partner join for free?",
    answer:
      "YNAB covers up to six people on one subscription, Copilot up to 3, and Monarch lets you add household members for free. Rocket Money includes partner sharing on Premium.",
  },
];

const CONTENT = `**Updated December 25, 2026.** Most budgeting apps cost **$80 to $110 a year** if you pay yearly, and nearly **$180 a year** if you pay monthly. Rocket Money and EveryDollar both have free versions. The cheapest paid plans billed yearly are **EveryDollar Premium at $79.99** and **Monarch Core at $99.99**; YNAB and Copilot are both **$109**.

## Price of each app

| App and plan | Paid yearly | Paid monthly | Free trial |
| --- | --- | --- | --- |
| Rocket Money Free | $0 | $0 | Free plan |
| EveryDollar (free version) | $0 | $0 | Free, enter transactions yourself |
| EveryDollar Premium | $79.99 | $17.99 a month | 14 days, new users |
| Monarch Core | $99.99 | $14.99 a month | First week |
| YNAB | $109 | $14.99 a month | 34 days |
| Copilot | $109 (limited time, normally $119) | Not published in its pricing text | 1 month |
| Rocket Money Premium | Not listed | You choose, typically $7 to $14 a month | 7 days |
| Rocket Money Premium+ | Not offered | $15 a month | None listed |
| Monarch Plus | $199.99 | Not offered | 7 days |

*Table: list prices in US dollars before tax, read on each company's own pricing or help pages December 22-25, 2026.*

Sources: [YNAB pricing](${YNAB_PRICING}), [Monarch pricing](${MONARCH_PRICING}), [Copilot pricing](${COPILOT_PRICING}), [Rocket Money cost](${ROCKET_COST}), [EveryDollar](${EVERYDOLLAR_HOME}), [EveryDollar Premium cost](${EVERYDOLLAR_COST}).

## What paying monthly really costs

Monthly billing looks cheaper but adds up. Twelve months at the monthly price:

| App | 12 monthly payments | One yearly payment | You save yearly |
| --- | --- | --- | --- |
| YNAB | $179.88 | $109 | $70.88 |
| Monarch Core | $179.88 | $99.99 | $79.89 |
| EveryDollar Premium | $215.88 | $79.99 | $135.89 |

*Table: our arithmetic on list prices.*

If you plan to stick with an app, use the free trial to decide, then pay yearly.

## What the price buys

- **YNAB ($109 a year):** a strict zero-based method where every dollar you already have gets a job. One subscription covers up to six people, and college students get a free year. See [YNAB vs Monarch](/compare/ynab-vs-monarch-money).
- **Monarch Core ($99.99 a year):** budgets, investments and net worth in one app, on web, iOS and Android, with free household logins. Plus ($199.99) adds forecasting and business tracking.
- **Copilot ($109 a year):** one plan for iPhone, iPad, Mac and the web, for up to 3 people. No Android app is listed. See [Monarch vs Copilot](/compare/monarch-money-vs-copilot-money) and [Copilot vs YNAB](/compare/copilot-money-vs-ynab).
- **Rocket Money (free, Premium typically $7 to $14 a month):** built around finding and cancelling subscriptions. Premium has its team cancel them for you. Since November 2, 2026, bill negotiation needs Premium+ at $15 a month. See [Monarch vs Rocket Money](/compare/monarch-money-vs-rocket-money) and [YNAB vs Rocket Money](/compare/ynab-vs-rocket-money).
- **EveryDollar (free, Premium $79.99 a year):** Ramsey's zero-based budget app. The free version has you enter transactions yourself; Premium connects your bank and adds coaching, and is for US users. See [YNAB vs EveryDollar](/compare/ynab-vs-everydollar).

## Which one fits your budget

1. **Spend nothing:** Rocket Money Free to see your subscriptions and spending, or EveryDollar's free version for a zero-based budget you fill in by hand.
2. **Lowest paid price:** EveryDollar Premium at $79.99 a year, or Monarch Core at $99.99 if you also want investments and net worth.
3. **A strict plan for every dollar:** YNAB at $109 a year, free for a year if you're a college student.
4. **An all-Apple household:** Copilot at $109 a year for up to 3 people.

Prices change, and some are promotions, so check the app's checkout before you pay.`;

export const BUDGETING_APP_COSTS_ARTICLE: BlogArticle = {
  id: "blog-budgeting-app-costs",
  slug: BUDGETING_APP_COSTS_BLOG_SLUG,
  title: "How Much Do Budgeting Apps Cost? YNAB, Monarch, Copilot, Rocket Money and EveryDollar (December 2026)",
  excerpt:
    "Most budgeting apps cost $80 to $110 a year paid yearly and nearly $180 paid monthly. Prices for YNAB, Monarch, Copilot, Rocket Money and EveryDollar, with trials.",
  content: CONTENT,
  category: "finance",
  tags: ["budgeting apps", "YNAB", "Monarch Money", "Copilot Money", "Rocket Money", "EveryDollar", "personal finance"],
  metaTitle: "How Much Do Budgeting Apps Cost?",
  metaDescription:
    "Budgeting app prices in December 2026: YNAB $109, Monarch $99.99, Copilot $109, EveryDollar $79.99 a year, Rocket Money free or from $7 a month.",
  relatedComparisonSlugs: ["ynab-vs-monarch-money", "monarch-money-vs-rocket-money", "monarch-money-vs-copilot-money"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: UPDATED_AT,
  viewCount: 0,
};
