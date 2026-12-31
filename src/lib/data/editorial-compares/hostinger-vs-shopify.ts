import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger vs Shopify, 24 December 2026; prices read again 31 December 2026.
 * - shopify.com/pricing: Basic $29 a month billed yearly ($39 monthly), Grow $79, Advanced $299; US online card rate
 *   2.9% + 30¢ on Basic; third-party provider fee 2%, 1%, 0.6%; 3 days free, then $1 a month for 3 months.
 * - hostinger.com/ecommerce-website: Ecommerce Growth $1.99, Unlimited $2.99, Pro $6.99 a month for 12 months (sale, no end date shown); 0% fee.
 */
const SH_PRICING = "https://www.shopify.com/pricing";

export const HOSTINGER_VS_SHOPIFY = buildHostingerPage({
  slug: "hostinger-vs-shopify",
  title: "Hostinger vs Shopify",
  shortAnswer:
    "Pick Shopify if selling is the business: it has its own payments, point of sale and app store, from $348 a year on Basic. Pick Hostinger if the store is small or new: Unlimited costs $35.88 for the first year with hosting, a site builder and store tools included, and Hostinger takes no transaction fee. Shopify adds 2% on Basic when you use another payment provider. Prices as of December 2026.",
  verdict:
    "Shopify is the stronger store and is worth its price once you sell every day. Hostinger is a cheap way to add a store to a website, or to test whether something sells.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Hosting with AI Builder and store tools; Unlimited $2.99 a month for the first 12 months.",
    pros: ["$35.88 for the first year with hosting included", "No transaction fee with any payment provider", "Over 100 payment methods"],
    cons: ["Unlimited renews at $16.99 a month", "Store tools are free only for the first year on Unlimited and Pro", "Fewer selling tools than Shopify"],
    bestFor: "New and small stores",
  },
  b: {
    id: "shopify",
    name: "Shopify",
    shortDesc: "Ecommerce platform; Basic $29 a month billed yearly, with its own payments and point of sale.",
    pros: ["Built for stores of any size", "Point of sale for selling in person", "Card rate falls as you move up plans"],
    cons: ["Basic costs $348 a year", "2% fee on Basic if you don't use Shopify Payments", "No extra staff accounts on Basic"],
    bestFor: "Stores that sell every day",
  },
  rows: [
    ["entry", "Store plan, first year", "Pricing", "Unlimited $35.88", "Basic $348"],
    ["fee", "Fee with another payment provider", "Selling", "0%", "2% on Basic, 1% on Grow, 0.6% on Advanced"],
    ["renewal", "Second year", "Pricing", "$203.88 plus any store fee", "$348"],
    ["card", "Online card rate", "Selling", "Set by your payment provider", "2.9% + 30¢ on Basic in the US"],
    ["cheapest", "Cheapest way to sell", "Pricing", "Ecommerce Growth $1.99 a month", "Basic $29 a month, billed yearly; the free Agentic plan sells only in AI chats"],
    ["trial", "Trial", "Terms", "Free trial with 500 credits, and a 30-day money-back guarantee", "3 days free, then $1 a month for 3 months"],
  ],
  takeaways: [
    "Hostinger Unlimited costs $35.88 for the first year and $203.88 the next. Shopify Basic is $348 every year.",
    "Hostinger takes nothing from your sales. Shopify charges 2% on Basic if you don't use Shopify Payments.",
    "Hostinger's Ecommerce Growth plan sells through payment links and a quick store for $1.99 a month.",
    "Shopify gives you staff accounts from Grow, $948 a year, and point of sale for a physical shop.",
    "Shopify's offer for new stores is 3 days free, then $1 a month for 3 months.",
  ],
  costTable: [
    "| Cost | Hostinger Unlimited | Shopify Basic |",
    "| --- | --- | --- |",
    "| First year | $35.88 | $348 |",
    "| Second year | $203.88 plus any store fee | $348 |",
    "| Platform fee on $20,000 of sales, other payment provider | $0 | $400 |",
    "| Platform fee on $20,000 of sales, own payments | $0 | $0 |",
    "",
    "*Table: list prices, December 2026, before tax and card processing. Hostinger's are sale prices, as of December 31. Shopify's price is for yearly billing.*",
  ],
  body: `One cost to ask about: Hostinger includes ecommerce free for one year on Unlimited and Pro, and doesn't give the price for continuing it on those plans. Its standalone Growth plan costs $1.99 a month.

## What Shopify does better

Everything in Shopify is built around orders. You get inventory across locations, shipping tools, point of sale and a large app store. Shopify Payments removes the 2% fee, and the card rate drops from 2.9% to 2.7% on Grow and 2.5% on Advanced.

## What Hostinger does better

Price, and having the rest of your website in the same place. Unlimited covers as many websites as you need, mailboxes for the first year and the AI Builder. You can also run WooCommerce on the same hosting: see [Shopify vs WooCommerce](/compare/shopify-vs-woocommerce).`,
  picks: [
    "**Pick Hostinger Growth if** you want to sell a few things through links for $1.99 a month.",
    "**Pick Hostinger Unlimited if** you want a full website with a small store.",
    "**Pick Shopify Basic if** you expect daily orders or sell in person.",
    "**Pick Shopify Grow or Advanced if** you have staff and enough volume for lower card rates to matter.",
  ],
  closing: "See more in the [website builder hub](/hub/website-builders).",
  faqs: [
    {
      question: "Is Hostinger cheaper than Shopify?",
      answer:
        "Yes. Hostinger Unlimited is $35.88 for the first year and $203.88 after, and Shopify Basic is $348 a year billed yearly, as of December 2026. Hostinger also takes no fee when you use an outside payment provider.",
    },
    {
      question: "Does Shopify charge transaction fees?",
      answer:
        "Only if you use a payment provider other than Shopify Payments: 2% on Basic, 1% on Grow and 0.6% on Advanced. Card processing is separate.",
    },
    {
      question: "Can Hostinger replace Shopify?",
      answer:
        "For a small store, yes. If you need point of sale, staff accounts or a large choice of apps, Shopify is the better fit.",
    },
    {
      question: "What is Hostinger Ecommerce Growth?",
      answer:
        "Hostinger's cheapest store plan, $1.99 a month for 12 months. It's made for selling through payment links and a quick store rather than a full website.",
    },
    {
      question: "Can I use WooCommerce on Hostinger?",
      answer:
        "Yes. Hostinger's hosting runs WordPress and WooCommerce, which is free software. You then manage updates and plugins yourself.",
    },
  ],
  related: [
    { slug: "shopify-vs-woocommerce", title: "Shopify vs WooCommerce" },
    { slug: "hostinger-vs-wix", title: "Hostinger vs Wix" },
    { slug: "hostinger-vs-squarespace", title: "Hostinger vs Squarespace" },
  ],
  sources: [
    { name: "Hostinger: Ecommerce plans", url: HOSTINGER_URLS.ecommerce, description: "Growth $1.99, Unlimited $2.99 and Pro $6.99 a month for 12 months; 0% transaction fee." },
    { name: "Shopify: Pricing", url: SH_PRICING, description: "Basic, Grow and Advanced prices, card rates, third-party fees and the new-store offer." },
  ],
  keyFact: "Hostinger Unlimited costs $35.88 for the first year; Shopify Basic costs $348 a year.",
  winnerReason: "Shopify for stores that sell every day; Hostinger for new and small stores.",
  dataPoints: 26,
  updatedAt: "2026-12-31T00:00:00Z",
  metaTitle: "Hostinger vs Shopify: Store Costs",
  metaDescription:
    "Hostinger vs Shopify in December 2026: $35.88 against $348 for the first year, transaction fees, card rates, and which suits your store.",
});
