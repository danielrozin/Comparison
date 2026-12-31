import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Base44 vs Lovable, 24 December 2026; prices read again 31 December 2026.
 * - base44.com/pricing: Free (25 message, 100 integration credits), Starter $16 (100, 2,000), Builder $40 (250, 10,000),
 *   Pro $80 (500, 20,000), Elite $160 (1,200, 50,000) a month billed yearly.
 * - base44.com cost guide (updated 22 December 2026): monthly billing $20, $50, $100, $200.
 * - lovable.dev/pricing and docs.lovable.dev: see hostinger-vs-lovable.ts.
 */
const B44_PRICING = "https://base44.com/pricing";
const B44_GUIDE = "https://base44.com/guides/how-much-does-base44-cost";
const LV_PRICING = "https://lovable.dev/pricing";
const LV_PLANS = "https://docs.lovable.dev/introduction/subscription-plans";

export const BASE44_VS_LOVABLE = buildHostingerPage({
  slug: "base44-vs-lovable",
  title: "Base44 vs Lovable",
  shortAnswer:
    "Pick Base44 if you want the lower price or usage you can predict: Starter is $20 a month and keeps building credits apart from the credits your users spend. Pick Lovable if you work with developers, because Git sync comes with every plan, while Base44 lists its GitHub integration from Builder at $50 a month. Lovable Pro is $25 a month for 100 credits that cover building, hosting and AI. Prices as of December 2026.",
  verdict:
    "They cost about the same to start. Base44 splits building and app usage into two allowances, which makes a live app easier to budget. Lovable is more open: your code syncs to Git even on the free plan.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "base44",
    name: "Base44",
    shortDesc: "AI app builder with separate message and integration credits; Starter $20 a month, or $16 billed yearly.",
    pros: ["$16 a month billed yearly on Starter", "Separate credits for building and for app usage", "Free domain for the first year on yearly plans"],
    cons: ["GitHub integration listed from Builder at $50 a month", "Next plan up more than doubles the price", "25 message credits on the free plan"],
    bestFor: "Internal tools and simple apps on a budget",
  },
  b: {
    id: "lovable",
    name: "Lovable",
    shortDesc: "AI app builder; free plan, Pro $25 a month with 100 credits, Git sync on every plan.",
    pros: ["Git sync on every plan", "Unused credits roll over, for up to two months", "Unlimited workspace members"],
    cons: ["Hosting and backend use credits", "Apps on its backend pause when credits run out", "You buy the domain yourself"],
    bestFor: "Apps that developers will take further",
  },
  rows: [
    ["price", "Cheapest paid plan", "Pricing", "Starter $20 a month, $16 billed yearly", "Pro $25 a month"],
    ["credits", "Monthly allowance on it", "Usage", "100 message and 2,000 integration credits", "100 credits, plus 5 build credits a day"],
    ["git", "Git", "Features", "GitHub integration from Builder", "GitHub, GitLab, Bitbucket and Azure DevOps on every plan"],
    ["free", "Free plan", "Pricing", "25 message and 100 integration credits a month", "Up to 30 build credits a month"],
    ["next", "Next plan up", "Pricing", "Builder $50 a month, 250 message credits", "Business $50 a month, 100 credits"],
    ["domain", "Own domain", "Features", "Paid plans; free for the first year if billed yearly", "From Pro; you buy the domain"],
  ],
  takeaways: [
    "Base44 Starter is $20 a month, or $192 a year. Lovable Pro is $25 a month.",
    "Base44 counts building in message credits and your app's activity in integration credits. Lovable uses one balance for most things.",
    "Lovable syncs code to Git on every plan. Base44 lists GitHub from Builder.",
    "Both have a free plan that lasts, with a small monthly allowance.",
    "If you mostly need a website, Hostinger's AI Builder is cheaper than both, from $1.99 a month with hosting.",
  ],
  costTable: [
    "| Plan | Monthly | Billed yearly, per month | Building credits a month |",
    "| --- | --- | --- | --- |",
    "| Base44 Starter | $20 | $16 | 100 |",
    "| Base44 Builder | $50 | $40 | 250 |",
    "| Base44 Pro | $100 | $80 | 500 |",
    "| Lovable Pro | $25 | Two months free | 100, plus 5 a day |",
    "| Lovable Business | $50 | Two months free | 100, plus 5 a day |",
    "",
    "*Table: list prices, December 2026, before tax. Base44's monthly prices are from its cost guide, updated in December 2026.*",
  ],
  body: `A credit isn't the same unit on both. Lovable charges by the size of the change, from about half a credit for a color to about two for a landing page with images.

## Building and running costs

This is the real difference. On Base44, your users' activity, such as emails and AI calls inside the app, comes out of integration credits: 2,000 a month on Starter and 10,000 on Builder. On Lovable, hosting, the database and AI features draw on the same balance you build with, after small monthly grants. An app on Lovable's backend pauses when that balance is empty.

## Code and hand-over

If a developer will take over, Lovable is simpler, because every plan syncs with GitHub, GitLab, Bitbucket or Azure DevOps. Base44 says its GitHub sync can export the full source code, and lists the integration on Builder, Pro and Elite.

## A cheaper option for plain websites

Neither is priced for a simple business site. [Hostinger's AI Builder](/compare/hostinger-vs-lovable) starts at $1.99 a month on a 48-month plan with hosting included.`,
  picks: [
    "**Pick Base44 if** you want an internal tool or simple app and a bill you can predict.",
    "**Pick Lovable if** you want Git from day one or will hand the code to a developer.",
    "**Pick Base44 Builder if** your app sends many emails or AI requests for its users.",
    "**Pick Hostinger AI Builder if** what you need is really a website.",
  ],
  closing: "See every option in the [AI app builder hub](/hub/ai-app-builders).",
  faqs: [
    {
      question: "Is Base44 cheaper than Lovable?",
      answer:
        "To start, yes: $20 a month, or $16 billed yearly, against $25 for Lovable Pro. Both give 100 building credits a month, but Lovable adds 5 build credits a day. Prices as of December 2026.",
    },
    {
      question: "Do Base44 and Lovable have free plans?",
      answer:
        "Yes. Base44 gives 25 message credits and 100 integration credits a month. Lovable gives 5 build credits a day, up to 30 a month. Your own domain needs a paid plan on both.",
    },
    {
      question: "Can I export my code from Base44?",
      answer:
        "Base44 says its two-way GitHub sync can export the full source code. It lists the GitHub integration on Builder, Pro and Elite. Lovable includes Git sync on every plan.",
    },
    {
      question: "What are integration credits on Base44?",
      answer:
        "They pay for what your live app does for its users, such as sending emails or calling AI. Message credits pay for building. Starter includes 2,000 integration and 100 message credits a month.",
    },
    {
      question: "What is a cheaper alternative to Base44 and Lovable?",
      answer:
        "For a website or simple web app, Hostinger's AI Builder starts at $1.99 a month when you pay for 48 months, with hosting included and 250 one-time credits.",
    },
  ],
  related: [{ slug: "hostinger-vs-lovable", title: "Hostinger AI Builder vs Lovable" }],
  sources: [
    { name: "Base44: Pricing", url: B44_PRICING, description: "Starter to Elite prices billed yearly, with message and integration credits." },
    { name: "Base44: What Base44 costs", url: B44_GUIDE, description: "Monthly and yearly prices by plan (updated December 2026)." },
    { name: "Lovable: Pricing", url: LV_PRICING, description: "Pro $25 and Business $50 a month with 100 credits." },
    { name: "Lovable: Subscription plans", url: LV_PLANS, description: "Daily build credits, grants, Git sync and code download by plan." },
    { name: "Hostinger: AI Builder pricing", url: HOSTINGER_URLS.aiBuilder, description: "Premium $1.99 a month on 48 months with 250 credits." },
  ],
  keyFact: "Base44 Starter is $20 a month and Lovable Pro is $25, each with 100 building credits.",
  winnerReason: "Base44 for price and predictable usage; Lovable for Git on every plan.",
  dataPoints: 30,
  updatedAt: "2026-12-31T00:00:00Z",
  metaTitle: "Base44 vs Lovable: Credits and Cost",
  metaDescription:
    "Base44 vs Lovable in December 2026: $20 against $25 a month, how building and usage credits work, Git sync, free plans and a cheaper option.",
});
