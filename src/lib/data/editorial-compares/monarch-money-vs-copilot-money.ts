import { buildEditorialComparison, textAttr } from "./helpers";
import type { EditorialComparison } from "./types";

/**
 * Monarch Money vs Copilot Money, opened 23 December 2026 (budgeting apps, daily build 4).
 * Official sources, read 22-23 December 2026:
 * - monarch.com/pricing: Core $14.99/month or $99.99/year; Plus $199.99/year; first week free;
 *   money-back guarantee.
 * - monarch.com: works on web, iOS and Android; connects banks, cards, loans, real estate and investments;
 *   detects recurring subscriptions.
 * - help.monarch.com Add Members: adding household members is free.
 * - copilot.money/pricing: one plan; $109 billed yearly (about $9 a month), marked a limited-time offer
 *   instead of $119; iPhone, iPad, Mac and web; up to 3 people at no extra cost. Month-to-month price is
 *   not in the pricing text, so it is left out.
 * - copilot.money/faq: 1-month free trial for new users; households share with up to two other people;
 *   no Android listed.
 * winnerName null. No affiliate links.
 */

const PUBLISHED = "2026-12-23T00:00:00Z";

const MONARCH_PRICING = "https://www.monarch.com/pricing";
const MONARCH_HOME = "https://www.monarch.com/";
const COPILOT_PRICING = "https://copilot.money/pricing/";
const COPILOT_FAQ = "https://www.copilot.money/faq";

const SHORT_ANSWER =
  "Pick Copilot if your household is all on Apple devices and you want a polished app with a month-long free trial: it runs on iPhone, iPad, Mac and the web, for $109 a year with up to 3 people. Pick Monarch if anyone uses Android, or you want forecasting later: Core is $99.99 a year on web, iOS and Android, with free household logins. Prices as of December 2026.";

const EXPERT_ANALYSIS = `${SHORT_ANSWER}

Key takeaways

- Yearly, Monarch Core is $99.99 and Copilot is $109. Copilot calls $109 a limited-time price, down from $119.
- Copilot lists no Android app. Monarch works on web, iOS and Android.
- Copilot gives new users a 1-month free trial. Monarch's first week is free.
- Copilot covers up to 3 people at no extra cost. Monarch lets you add household members for free.
- Copilot has one plan. Monarch Plus ($199.99 a year) adds forecasting, business tracking and deeper investment analysis.

## How they differ

Both apps connect your bank, card and investment accounts, track subscriptions and recurring charges, and build budgets from your real spending. The practical split is devices and plan choice.

Copilot is made for Apple users: iPhone, iPad, Mac and a web app. It sells one plan with everything included and no add-ons.

Monarch runs anywhere, including Android, and offers a flex budget or a budget for each category. If your finances get more complex, Plus adds forecasting and keeps business money apart from household money.

## What each costs

| | Monarch | Copilot |
| --- | --- | --- |
| Yearly | Core $99.99, Plus $199.99 | $109 (limited time, normally $119) |
| Monthly | Core $14.99 | Not published in its pricing text |
| Free trial | First week | 1 month |
| Devices | Web, iOS, Android | iPhone, iPad, Mac, web |
| Sharing | Household members free | Up to 3 people |

*Table: list prices in US dollars, December 2026, before tax.*

## Who should pick which

- **Pick Copilot if** everyone in your household uses Apple devices and you want the longer trial.
- **Pick Monarch Core if** anyone uses Android or you want the lower yearly price.
- **Pick Monarch Plus if** you need forecasting or side-business tracking.

See also [YNAB vs Monarch](/compare/ynab-vs-monarch-money) and [Monarch vs Rocket Money](/compare/monarch-money-vs-rocket-money), or read [how much budgeting apps really cost](/blog/how-much-do-budgeting-apps-cost).`;

const BUILT = buildEditorialComparison({
  slug: "monarch-money-vs-copilot-money",
  title: "Monarch Money vs Copilot Money",
  shortAnswer: SHORT_ANSWER,
  verdict:
    "Copilot suits all-Apple households that want one simple plan and a month-long trial, at $109 a year for up to 3 people. Monarch suits households with any Android user, or anyone who may want forecasting later, at $99.99 a year for Core.\n\nPrices as of December 2026.",
  category: "finance",
  publishedAt: PUBLISHED,
  updatedAt: PUBLISHED,
  entities: [
    {
      id: "monarch-money",
      slug: "monarch-money",
      name: "Monarch Money",
      shortDesc: "Budgeting and net worth app on web, iOS and Android; Core $99.99 a year, Plus $199.99 a year.",
      imageUrl: null,
      entityType: "software",
      position: 0,
      pros: [
        "Works on web, iOS and Android",
        "Core is $99.99 a year",
        "Plus adds forecasting and business tracking",
      ],
      cons: [
        "Free trial is one week",
        "Plus costs $199.99 a year",
        "Two plans to choose between",
      ],
      bestFor: "Households with any Android user",
    },
    {
      id: "copilot-money",
      slug: "copilot-money",
      name: "Copilot Money",
      shortDesc: "Budgeting app for iPhone, iPad, Mac and web; $109 a year for up to 3 people.",
      imageUrl: null,
      entityType: "software",
      position: 1,
      pros: [
        "1-month free trial",
        "One plan, no add-ons",
        "Up to 3 people at no extra cost",
      ],
      cons: [
        "No Android app listed",
        "$109 a year is a limited-time price, normally $119",
        "No forecasting tier",
      ],
      bestFor: "All-Apple households",
    },
  ],
  keyDifferences: [
    { label: "Yearly price", entityAValue: "Core $99.99", entityBValue: "$109 (normally $119)", winner: "tie" },
    { label: "Android", entityAValue: "Yes", entityBValue: "Not listed", winner: "tie" },
    { label: "Free trial", entityAValue: "First week", entityBValue: "1 month", winner: "tie" },
    { label: "Plans", entityAValue: "Core and Plus", entityBValue: "One plan", winner: "tie" },
  ],
  attributes: [
    textAttr("yearly", "Yearly price", "Pricing", "monarch-money", "copilot-money", "Core $99.99; Plus $199.99", "$109, normally $119"),
    textAttr("monthly", "Monthly price", "Pricing", "monarch-money", "copilot-money", "Core $14.99", "Not published in its pricing text"),
    textAttr("trial", "Free trial", "Pricing", "monarch-money", "copilot-money", "First week", "1 month"),
    textAttr("devices", "Devices", "Features", "monarch-money", "copilot-money", "Web, iOS, Android", "iPhone, iPad, Mac, web"),
    textAttr("sharing", "Sharing", "Features", "monarch-money", "copilot-money", "Household members free", "Up to 3 people"),
    textAttr("plans", "Plans", "Pricing", "monarch-money", "copilot-money", "Core and Plus", "One plan"),
  ],
  faqs: [
    {
      question: "Is Copilot Money on Android?",
      answer:
        "Copilot lists iPhone, iPad, Mac and a web app, with no Android app. Monarch works on web, iOS and Android.",
    },
    {
      question: "Is Monarch cheaper than Copilot?",
      answer:
        "Yearly, yes: Monarch Core is $99.99 and Copilot is $109, which Copilot calls a limited-time price down from $119. Monarch Plus is $199.99 a year. Prices as of December 2026.",
    },
    {
      question: "How long are the Monarch and Copilot free trials?",
      answer:
        "Copilot gives new users a 1-month free trial. Monarch's first week is free and it offers a money-back guarantee.",
    },
    {
      question: "Can I share Copilot or Monarch with my partner?",
      answer:
        "Yes. Copilot covers up to 3 people on one account at no extra cost. Monarch lets you add household members for free, each with a separate login.",
    },
    {
      question: "Does Copilot have more than one plan?",
      answer:
        "No. Copilot sells one plan with everything included. Monarch has Core and Plus, and Plus adds forecasting, business tracking and deeper investment analysis.",
    },
  ],
  relatedComparisons: [
    { slug: "ynab-vs-monarch-money", title: "YNAB vs Monarch Money", category: "finance" },
    { slug: "monarch-money-vs-rocket-money", title: "Monarch Money vs Rocket Money", category: "finance" },
  ],
  expertAnalysis: EXPERT_ANALYSIS,
  quickAnswer: {
    tldr: SHORT_ANSWER,
    winnerName: null,
    winnerReason: "Copilot for all-Apple households; Monarch when anyone uses Android or you may want forecasting.",
    keyFact: "Monarch Core is $99.99 a year on web, iOS and Android; Copilot is $109 a year on Apple devices and web.",
  },
  citationStats: {
    sourceCount: 4,
    dataPointCount: 16,
    reviewsAnalyzed: null,
    preferencePercent: null,
    preferenceEntity: null,
    lastResearched: "2026-12-23",
    sources: [
      { name: "Monarch: Pricing", url: MONARCH_PRICING },
      { name: "Monarch: Home", url: MONARCH_HOME },
      { name: "Copilot Money: Pricing", url: COPILOT_PRICING },
      { name: "Copilot Money: FAQs", url: COPILOT_FAQ },
    ],
  },
  resources: [
    { type: "external", label: "Monarch: Pricing", url: MONARCH_PRICING, description: "Core $14.99 a month or $99.99 a year; Plus $199.99 a year; first week free." },
    { type: "external", label: "Monarch: Home", url: MONARCH_HOME, description: "Works on web, iOS and Android; connects bank, card, loan and investment accounts." },
    { type: "external", label: "Copilot Money: Pricing", url: COPILOT_PRICING, description: "One plan at $109 billed yearly, normally $119; iPhone, iPad, Mac and web; up to 3 people." },
    { type: "external", label: "Copilot Money: FAQs", url: COPILOT_FAQ, description: "1-month free trial for new users; households share with up to two other people." },
  ],
  metaTitle: "Monarch vs Copilot Money: Price & Devices",
});

BUILT.metadata.metaDescription =
  "Monarch vs Copilot Money in December 2026: $99.99 vs $109 a year, Android vs Apple-only, one-week vs one-month trials and sharing with a partner.";

export const MONARCH_MONEY_VS_COPILOT_MONEY: EditorialComparison = BUILT;
