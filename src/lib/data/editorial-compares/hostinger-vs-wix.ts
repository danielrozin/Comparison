import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger vs Wix, 24 December 2026; prices read again 31 December 2026.
 * - wix.com/blog/how-much-is-a-wix-website (16 December 2026): Light $17, Core $29, Business $39, Business Elite $159
 *   a month billed yearly; Light 2 GB, Core 50 GB, Business 100 GB; 14-day refund. Selling starts at Core.
 * - wix.com/blog/is-wix-free and /can-i-sell-products-with-wix (same date): free plan 500 MB with ads; 2.9% + $0.30.
 * - Hostinger AI Builder: see hostinger-facts.ts. Ecommerce on Unlimited and Pro, free for one year, 0% platform fee.
 */
const WIX_COST = "https://www.wix.com/blog/how-much-is-a-wix-website";
const WIX_FREE = "https://www.wix.com/blog/is-wix-free";
const WIX_SELL = "https://www.wix.com/blog/can-i-sell-products-with-wix";

export const HOSTINGER_VS_WIX = buildHostingerPage({
  slug: "hostinger-vs-wix",
  title: "Hostinger vs Wix",
  shortAnswer:
    "Pick Hostinger if price decides it: its AI Builder costs $95.52 for four years on Premium, while the cheapest ad-free Wix plan, Light, is $204 for one year. Pick Wix if you want to start free and stay free, pay one year at a time, or collaborate with a team in the editor. To sell online, compare Hostinger Unlimited at $35.88 for the first year with Wix Core at $348. Prices as of December 2026.",
  verdict:
    "Hostinger is much cheaper and lets you download your site's code. Wix has a permanent free plan, needs no long commitment and is the easier choice if several people will edit the site.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "AI Builder and hosting in one plan; Premium $1.99 a month on 48 months, selling from Unlimited.",
    pros: ["$95.52 for the first four years on Premium", "3 websites on the cheapest plan", "You can download the code"],
    cons: ["No permanent free plan", "AI credits are a one-time allowance", "Prices rise at renewal"],
    bestFor: "Small sites and stores on a small budget",
  },
  b: {
    id: "wix",
    name: "Wix",
    shortDesc: "Website builder with a free plan; Light $17 a month and Core $29, billed yearly.",
    pros: ["Free plan with no time limit", "Yearly or monthly billing", "2 to 100 collaborators, depending on the plan"],
    cons: ["Selling needs Core at $29 a month", "2 GB of storage on Light", "Wix branding on the free plan"],
    bestFor: "Starting free and editing as a team",
  },
  rows: [
    ["entry", "Cheapest plan without ads", "Pricing", "Premium $1.99 a month, 48 months up front", "Light $17 a month, billed yearly"],
    ["sell", "Cheapest plan with a full online store", "Pricing", "Unlimited $35.88 for the first year", "Core $348 a year"],
    ["free", "Free plan", "Pricing", "Free trial with 500 credits", "Yes, with Wix branding and 500 MB"],
    ["renewal", "Renewal", "Pricing", "Premium $10.99, Unlimited $16.99 a month", "Same yearly price"],
    ["sites", "Websites per plan", "Features", "3 on Premium, no set limit on Unlimited", "Priced per site"],
    ["storage", "Storage", "Features", "20 GB on Premium, 50 GB on Unlimited", "2 GB on Light, 50 GB on Core"],
    ["fee", "Platform fee on sales", "Selling", "0%", "0%"],
    ["refund", "Refund period", "Terms", "30 days", "14 days"],
  ],
  takeaways: [
    "Wix Light costs $204 a year. Hostinger Premium costs $95.52 for four years, then $131.88 a year.",
    "To take payments, Wix needs Core ($348 a year). Hostinger needs Unlimited ($35.88 for the first year, then $203.88).",
    "Hostinger includes its store tools free for the first year on Unlimited and Pro.",
    "Wix has a free plan that lasts, with Wix branding and 500 MB of storage. Hostinger has a trial.",
    "Neither takes a platform fee from sales, but your payment provider charges its own rate.",
  ],
  costTable: [
    "| What you need | Hostinger | Wix |",
    "| --- | --- | --- |",
    "| A simple site, first year | $95.52 (covers four years) | $204 (Light) |",
    "| A simple site, four years | $95.52 | $816 |",
    "| An online store, first year | $35.88 (Unlimited, 12 months) | $348 (Core) |",
    "| An online store, each year after | $203.88 plus any store fee | $348 |",
    "",
    "*Table: list prices, December 2026, before tax. Hostinger's are sale prices, as of December 31. Wix totals assume its prices don't change.*",
  ],
  body: `One cost to ask about: Hostinger includes ecommerce free for one year on Unlimited and Pro, and doesn't give the price for continuing it on those plans. Its standalone store plan, Ecommerce Growth, costs $1.99 a month.

## Building the site

Hostinger's AI Builder replaced its older Website Builder and Horizons in August 2026. You can edit by hand or by chatting with AI. The AI uses credits: 250 on Premium and 500 on Unlimited, given once, and you can buy more. Wix gives you a drag-and-drop editor plus AI tools, and more room for a team: 2 collaborators on Light, 5 on Core and 10 on Business.

## Selling

Wix Core includes basic ecommerce, and its card rate in the US is 2.9% plus $0.30. Hostinger charges no transaction fee and supports over 100 payment methods, whose providers charge their own fees.`,
  picks: [
    "**Pick Hostinger Premium if** you want a simple site, or up to three, for the least money.",
    "**Pick Hostinger Unlimited if** you want a small store without paying $348 a year.",
    "**Pick Wix Free if** you're trying an idea and don't mind Wix branding.",
    "**Pick Wix Core if** a team will edit the site, or you prefer a yearly price that isn't a first-term discount.",
  ],
  closing: "See more in the [website builder hub](/hub/website-builders).",
  faqs: [
    {
      question: "Is Hostinger cheaper than Wix?",
      answer:
        "Yes. Hostinger Premium is $95.52 for 48 months, and Wix Light is $204 for 12. For a store, Hostinger Unlimited is $35.88 for the first year and $203.88 after, against $348 a year for Wix Core. Prices as of December 2026.",
    },
    {
      question: "Does Hostinger have a free plan like Wix?",
      answer:
        "Not a permanent one. New users get a free trial with 500 credits and no card. Wix has a free plan without a time limit, with 500 MB of storage and Wix branding.",
    },
    {
      question: "Can I sell online with Hostinger and Wix?",
      answer:
        "Yes. Wix needs the Core plan or higher. On Hostinger, the store tools come with Unlimited and Pro, free for the first year, with no transaction fee from Hostinger.",
    },
    {
      question: "Is Hostinger or Wix easier to use?",
      answer:
        "Both let you describe a site and edit the result. Wix has more collaborators per plan and a mature visual editor. Hostinger's AI Builder keeps things simpler and gives you access to the code.",
    },
    {
      question: "What happened to Hostinger Website Builder?",
      answer:
        "Hostinger merged Website Builder and Horizons into one product, AI Builder, in August 2026. It comes with every hosting plan.",
    },
  ],
  related: [
    { slug: "hostinger-vs-squarespace", title: "Hostinger vs Squarespace" },
    { slug: "hostinger-vs-shopify", title: "Hostinger vs Shopify" },
    { slug: "hostinger-vs-lovable", title: "Hostinger vs Lovable" },
  ],
  sources: [
    { name: "Hostinger: AI Builder pricing", url: HOSTINGER_URLS.aiBuilder, description: "Premium, Unlimited and Pro prices, credits, storage and code ownership." },
    { name: "Hostinger: Ecommerce plans", url: HOSTINGER_URLS.ecommerce, description: "Unlimited $35.88 for the first 12 months; 0% transaction fee." },
    { name: "Wix: How much is a Wix website?", url: WIX_COST, description: "Light $17, Core $29, Business $39 a month billed yearly (16 December 2026)." },
    { name: "Wix: Is Wix free?", url: WIX_FREE, description: "Free plan limits: 500 MB of storage and Wix branding." },
    { name: "Wix: Selling products", url: WIX_SELL, description: "Selling starts at Core; 2.9% + $0.30 card rate in the US." },
  ],
  keyFact: "Hostinger Premium costs $95.52 for four years; Wix Light costs $204 for one.",
  winnerReason: "Hostinger for price and code access; Wix for its free plan and team editing.",
  dataPoints: 30,
  updatedAt: "2026-12-31T00:00:00Z",
  metaTitle: "Hostinger vs Wix: Cost and Selling",
  metaDescription:
    "Hostinger vs Wix in December 2026: $95.52 for four years against $204 for one, what a store costs on each, free plans and AI credits.",
});
