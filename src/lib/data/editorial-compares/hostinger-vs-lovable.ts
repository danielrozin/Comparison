import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger AI Builder vs Lovable, 24 December 2026; prices read again 31 December 2026.
 * - lovable.dev/pricing: Free $0, Pro $25 a month (100 credits), Business $50 (100 credits); custom domain from Pro.
 * - docs.lovable.dev subscription plans (read live in a browser): 5 daily build credits, capped at 30 a month on Free;
 *   20 Cloud credits a month; Git sync on every plan; code download from Pro; members unlimited.
 * - docs.lovable.dev credits: apps on the built-in backend pause when credits run out.
 * - Hostinger AI Builder (formerly Horizons): see hostinger-facts.ts.
 */
const LV_PRICING = "https://lovable.dev/pricing";
const LV_PLANS = "https://docs.lovable.dev/introduction/subscription-plans";
const LV_CREDITS = "https://docs.lovable.dev/introduction/credits-and-usage";
const HO_CHANGE = "https://www.hostinger.com/changelog/horizons--website-builder-become-ai-builder";

export const HOSTINGER_VS_LOVABLE = buildHostingerPage({
  slug: "hostinger-vs-lovable",
  title: "Hostinger AI Builder vs Lovable",
  shortAnswer:
    "Pick Lovable if you're building a web app and will keep changing it: Pro is $25 a month with 100 new credits each month, plus GitHub sync. Pick Hostinger AI Builder, formerly Horizons, if you want a website or simple app online for little money: Premium is $1.99 a month with hosting and a domain, paid as $95.52 for 48 months. Its 250 AI credits are given once, not monthly. Prices as of December 2026.",
  verdict:
    "Lovable is the better tool for building software by chat. Hostinger is the better deal when the result is mostly a website, because hosting is part of the plan and doesn't use up credits.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger",
    name: "Hostinger AI Builder",
    shortDesc: "Site and web app builder included with Hostinger hosting, formerly Horizons; Premium $1.99 a month on 48 months.",
    pros: ["Hosting included in the plan price", "A domain free for the first year", "You can download the code"],
    cons: ["AI credits don't renew each month", "Lowest price needs 48 months paid up front", "No native mobile apps"],
    bestFor: "Websites and simple web apps",
  },
  b: {
    id: "lovable",
    name: "Lovable",
    shortDesc: "AI app builder; free plan, Pro $25 a month with 100 credits, custom domains from Pro.",
    pros: ["100 new credits a month on Pro", "Git sync on every plan", "Unlimited workspace members"],
    cons: ["$25 a month to use your own domain", "Hosting and backend use credits", "Apps on its backend pause when credits run out"],
    bestFor: "Web apps you keep improving",
  },
  rows: [
    ["price", "Cheapest paid plan", "Pricing", "$1.99 a month, 48 months up front", "$25 a month"],
    ["credits", "AI credits", "Usage", "250 to 1,000, given once", "100 a month, plus 5 a day"],
    ["hosting", "Hosting", "Features", "Included in the plan", "Paid with credits, 20 a month included"],
    ["free", "Free to try", "Pricing", "500 credits, no card", "Up to 30 build credits a month"],
    ["year", "First year", "Pricing", "$35.88 (Unlimited, 12 months)", "$300 (Pro, paid monthly)"],
    ["domain", "Own domain", "Features", "Free for the first year", "From Pro; you buy the domain"],
    ["code", "Your code", "Features", "Download in Agentic mode", "Git sync on every plan, download from Pro"],
    ["mobile", "Native mobile apps", "Features", "No", "Mobile apps in beta"],
  ],
  takeaways: [
    "Lovable Pro is $25 a month for 100 credits, and unused credits roll over, then expire two months after they were given.",
    "Hostinger gives 250 credits on Premium, 500 on Unlimited and 1,000 on Pro, once. You can buy more.",
    "Hosting is part of Hostinger's price. On Lovable, hosting and the built-in backend draw on credits.",
    "Lovable's free plan gives 5 build credits a day, up to 30 a month, without your own domain.",
    "Horizons is now called AI Builder, after Hostinger merged it with Website Builder in August 2026.",
  ],
  costTable: [
    "| Cost | Hostinger AI Builder | Lovable |",
    "| --- | --- | --- |",
    "| To publish on your own domain | $95.52 for 48 months (Premium) | $25 a month (Pro) |",
    "| First year | $35.88 (Unlimited, 12 months) | $300 |",
    "| AI credits in that year | 500, given once | 1,200, plus 5 a day |",
    "| Hosting | Included | 20 credits a month included, then general credits |",
    "",
    "*Table: list prices, December 2026, before tax. Hostinger's are sale prices, as of December 31. A Hostinger credit and a Lovable credit don't buy the same amount of work.*",
  ],
  body: `Lovable also sells yearly plans with two months free.

## How far the credits go

You can't compare the two credit counts directly. Lovable says a color change costs about half a credit and adding sign-in about 1.2. Hostinger says a simple generation can use up to 50 credits, and complex ones more. So Hostinger's 250 credits may cover one small site and a few rounds of changes.

## What happens after launch

On Lovable, an app that uses the built-in backend pauses if the workspace runs out of credits, so budget for usage and not only for building. On Hostinger, a finished site stays online for as long as you pay for hosting.

## Leaving

Both let you take your code. Lovable syncs with GitHub, GitLab, Bitbucket and Azure DevOps on every plan. Hostinger lets you download the source from Agentic mode on any paid plan.`,
  picks: [
    "**Pick Hostinger if** you want a business site, booking page or simple tool with hosting included.",
    "**Pick Lovable Free if** you want to test an app idea before paying.",
    "**Pick Lovable Pro if** you'll change the app every week or work with developers through Git.",
    "**Pick neither if** you need a finished native app in the app stores today; Hostinger doesn't make them and Lovable's are in beta.",
  ],
  closing: "See [Base44 vs Lovable](/compare/base44-vs-lovable) and the [AI app builder hub](/hub/ai-app-builders).",
  faqs: [
    {
      question: "Is Hostinger Horizons the same as AI Builder?",
      answer:
        "Yes. In August 2026 Hostinger merged Horizons and its Website Builder into one product called AI Builder, which comes with its hosting plans.",
    },
    {
      question: "Is Hostinger cheaper than Lovable?",
      answer:
        "For keeping a site online, yes. Hostinger is $35.88 for the first year on Unlimited with hosting included, and Lovable Pro is $300. Lovable gives far more ongoing AI work: 100 new credits every month.",
    },
    {
      question: "Can I use Lovable for free?",
      answer:
        "Yes. The free plan gives 5 build credits a day, up to 30 a month. You need Pro at $25 a month to connect your own domain and remove the Lovable badge.",
    },
    {
      question: "Can I export my app from Hostinger or Lovable?",
      answer:
        "Yes. Hostinger lets you download the code in Agentic mode on any paid plan. Lovable syncs to Git on every plan and lets you download code from Pro.",
    },
    {
      question: "Which is better for an online store?",
      answer:
        "Hostinger. Its Unlimited and Pro plans include store tools free for the first year with no transaction fee. On Lovable you would build the shop yourself.",
    },
  ],
  related: [
    { slug: "base44-vs-lovable", title: "Base44 vs Lovable" },
    { slug: "hostinger-vs-wix", title: "Hostinger vs Wix" },
  ],
  sources: [
    { name: "Hostinger: AI Builder pricing", url: HOSTINGER_URLS.aiBuilder, description: "Plans, credits, code ownership and what's included." },
    { name: "Hostinger: Horizons becomes AI Builder", url: HO_CHANGE, description: "Horizons and Website Builder merged on 18 August 2026." },
    { name: "Hostinger: Ecommerce plans", url: HOSTINGER_URLS.ecommerce, description: "Unlimited $35.88 for the first 12 months." },
    { name: "Lovable: Pricing", url: LV_PRICING, description: "Pro $25 and Business $50 a month with 100 credits." },
    { name: "Lovable: Subscription plans", url: LV_PLANS, description: "Daily build credits, Cloud grant, Git sync and code download by plan." },
    { name: "Lovable: Credits and usage", url: LV_CREDITS, description: "What requests cost and what happens when credits run out." },
  ],
  keyFact: "Lovable Pro is $25 a month for 100 credits; Hostinger Premium is $1.99 a month with hosting and 250 one-time credits.",
  winnerReason: "Lovable for web apps you keep changing; Hostinger for websites with hosting included.",
  dataPoints: 28,
  updatedAt: "2026-12-31T00:00:00Z",
  metaTitle: "Hostinger AI Builder vs Lovable",
  metaDescription:
    "Hostinger AI Builder (formerly Horizons) vs Lovable in December 2026: $1.99 against $25 a month, how credits work, hosting and code export.",
});
