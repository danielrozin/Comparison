import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger vs Squarespace, 24 December 2026; prices read again 31 December 2026.
 * - squarespace.com/pricing: Basic $19, Core $29, Plus $49, Advanced $99 a month billed yearly ($25, $39, $65, $139
 *   monthly); 14-day trial; contributors 2 on Basic, unlimited from Core.
 * - support.squarespace.com transaction fees: Basic 2% on physical goods and services, 7% on digital; Core 0% and 5%.
 */
const SQ_PRICING = "https://www.squarespace.com/pricing";
const SQ_FEES = "https://support.squarespace.com/hc/en-us/articles/27853679334157-Transaction-fees-and-payment-processing-rates";

export const HOSTINGER_VS_SQUARESPACE = buildHostingerPage({
  slug: "hostinger-vs-squarespace",
  title: "Hostinger vs Squarespace",
  shortAnswer:
    "Pick Hostinger for the lower price: Premium costs $95.52 for four years, against $228 for one year of Squarespace Basic. Pick Squarespace if you want its design templates, sell courses or memberships, or would rather pay one steady yearly price. Selling on Basic costs an extra 2% of each sale, and 7% on digital products, while Hostinger takes no fee. Prices as of December 2026.",
  verdict:
    "Hostinger costs a fraction of the price and charges nothing on sales. Squarespace is worth more to you if design matters most, or if you sell content and want video hosting and memberships in one place.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "AI Builder and hosting in one plan; Premium $1.99 a month on 48 months, selling from Unlimited.",
    pros: ["$95.52 for the first four years on Premium", "No transaction fee from Hostinger", "3 websites on the cheapest plan"],
    cons: ["Lowest price needs 48 months paid up front", "AI credits are a one-time allowance", "Prices rise at renewal"],
    bestFor: "Low-cost sites and small stores",
  },
  b: {
    id: "squarespace",
    name: "Squarespace",
    shortDesc: "Design-led website builder; Basic $19 and Core $29 a month, billed yearly.",
    pros: ["Memberships, courses and video hosting built in", "Unlimited contributors from Core", "14-day trial without a card"],
    cons: ["2% fee on sales and 7% on digital products on Basic", "Basic costs $228 a year", "5% fee on digital products on Core"],
    bestFor: "Design-led brands and creators",
  },
  rows: [
    ["entry", "Cheapest plan", "Pricing", "Premium $1.99 a month, 48 months up front", "Basic $19 a month, billed yearly"],
    ["fee", "Fee on physical sales", "Selling", "0%", "2% on Basic, 0% from Core"],
    ["digital", "Fee on digital products", "Selling", "0%", "7% on Basic, 5% on Core, 1% on Plus"],
    ["renewal", "Renewal", "Pricing", "Premium $10.99, Unlimited $16.99 a month", "Same yearly price"],
    ["store", "Store plan, first year", "Pricing", "Unlimited $35.88", "Core $348"],
    ["sites", "Websites per plan", "Features", "3 on Premium, no set limit on Unlimited", "1"],
    ["trial", "Trial", "Terms", "Free trial with 500 credits", "14 days"],
    ["domain", "Free domain", "Features", "First year", "First year on yearly plans"],
  ],
  takeaways: [
    "Squarespace Basic is $228 a year. Hostinger Premium is $95.52 for the first four years.",
    "Squarespace takes 2% of physical sales and 7% of digital sales on Basic. Core drops those to 0% and 5%.",
    "Hostinger takes no transaction fee, and its store tools come with Unlimited, free for the first year.",
    "Squarespace gives unlimited contributors from Core at $348 a year.",
    "Both include a domain for the first year.",
  ],
  costTable: [
    "| What you need | Hostinger | Squarespace |",
    "| --- | --- | --- |",
    "| A simple site, first year | $95.52 (covers four years) | $228 (Basic) |",
    "| A simple site, four years | $95.52 | $912 |",
    "| A store with no platform fee on goods, first year | $35.88 (Unlimited, 12 months) | $348 (Core) |",
    "| Fee on $10,000 of digital sales | $0 | $700 on Basic, $500 on Core |",
    "",
    "*Table: list prices, December 2026, before tax and card processing. Hostinger's are sale prices, as of December 31. Squarespace totals assume its prices don't change.*",
  ],
  body: `## Design and editing

Squarespace is known for its templates, and its plans add video hosting: 30 minutes on Basic, 5 hours on Core. Hostinger's AI Builder starts from a prompt, a screenshot or one of 800 templates, and you finish the site by hand or by chatting with the AI. AI requests use credits, 250 on Premium and 500 on Unlimited, given once.

## Selling

For physical goods, go straight to Squarespace Core, because Basic's 2% fee and lower limits add up. For courses, memberships and downloads, the fee falls from 7% to 0% as you move up to Advanced at $99 a month. Hostinger charges no transaction fee on any plan with a store. Card processing is extra on both; Squarespace's US rate is 2.9% plus $0.30 on Basic and Core.

Hostinger includes its store tools free for one year on Unlimited and Pro, and doesn't give the price for continuing them on those plans. Its standalone store plan, Ecommerce Growth, costs $1.99 a month.`,
  picks: [
    "**Pick Hostinger if** you want a tidy site or a small store for the lowest price.",
    "**Pick Hostinger Unlimited if** you run several sites, because Squarespace charges per site.",
    "**Pick Squarespace Core if** design and unlimited contributors are worth $348 a year to you.",
    "**Pick Squarespace Plus or Advanced if** you sell a lot of digital content and want the lower fee.",
  ],
  closing: "See more in the [website builder hub](/hub/website-builders).",
  faqs: [
    {
      question: "Is Hostinger cheaper than Squarespace?",
      answer:
        "Yes. Hostinger Premium is $95.52 for 48 months and Squarespace Basic $228 for 12. For a store, Hostinger Unlimited is $35.88 for the first year, then $203.88, against $348 a year for Squarespace Core. Prices as of December 2026.",
    },
    {
      question: "Does Squarespace charge transaction fees?",
      answer:
        "On Basic, 2% of physical sales and services and 7% of digital products. Core charges 0% and 5%, Plus 0% and 1%, and Advanced nothing. Card processing is separate.",
    },
    {
      question: "Does Hostinger charge transaction fees?",
      answer: "No. Hostinger takes 0% of sales. Your payment provider still charges its own processing fee.",
    },
    {
      question: "Which is better for a portfolio?",
      answer:
        "Squarespace if you want its templates and don't mind $228 a year. Hostinger if you want a clean site for less, since Premium covers 3 websites for $95.52 over four years.",
    },
    {
      question: "Can I try both for free?",
      answer:
        "Yes. Squarespace has a 14-day trial without a card. Hostinger's AI Builder gives new users 500 free credits without a card.",
    },
  ],
  related: [
    { slug: "hostinger-vs-wix", title: "Hostinger vs Wix" },
    { slug: "hostinger-vs-shopify", title: "Hostinger vs Shopify" },
  ],
  sources: [
    { name: "Hostinger: AI Builder pricing", url: HOSTINGER_URLS.aiBuilder, description: "Premium, Unlimited and Pro prices, credits and renewals." },
    { name: "Hostinger: Ecommerce plans", url: HOSTINGER_URLS.ecommerce, description: "Unlimited $35.88 for the first 12 months; 0% transaction fee." },
    { name: "Squarespace: Pricing", url: SQ_PRICING, description: "Basic $19, Core $29, Plus $49 and Advanced $99 a month billed yearly." },
    { name: "Squarespace: Transaction fees", url: SQ_FEES, description: "Fees on physical and digital sales by plan, and card rates." },
  ],
  keyFact: "Squarespace Basic costs $228 a year plus 2% of sales; Hostinger Premium costs $95.52 for four years.",
  winnerReason: "Hostinger for price and no sales fee; Squarespace for design, courses and memberships.",
  dataPoints: 32,
  updatedAt: "2026-12-31T00:00:00Z",
  metaTitle: "Hostinger vs Squarespace: Real Cost",
  metaDescription:
    "Hostinger vs Squarespace in December 2026: $95.52 for four years against $228 a year, fees on physical and digital sales, and who each suits.",
});
