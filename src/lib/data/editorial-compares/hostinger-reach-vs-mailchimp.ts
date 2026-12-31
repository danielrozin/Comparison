import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger Reach vs Mailchimp, 24 December 2026; Hostinger prices read again 31 December 2026.
 * - hostinger.com/email-marketing: Starter free for one year, then $1.49 a month (100 recipients, 200 emails a month);
 *   Grow $20.92 for the first 12 months ($1.74 a month; 500 recipients, 3,500 emails), renews at $2.49 a month; Pro $33.52
 *   ($2.79 a month; 7,000 emails), renews at $3.99. Automations, scheduling and branding removal from Grow.
 * - mailchimp.com/pricing/marketing: Free 250 contacts, 500 sends a month; Essentials from $13 (500 contacts, 5,000
 *   sends); Standard from $20 (6,000 sends).
 */
const MC_PRICING = "https://mailchimp.com/pricing/marketing/";
const MC_HELP = "https://mailchimp.com/help/about-mailchimp-pricing-plans/";

export const HOSTINGER_REACH_VS_MAILCHIMP = buildHostingerPage({
  slug: "hostinger-reach-vs-mailchimp",
  title: "Hostinger Reach vs Mailchimp",
  shortAnswer:
    "Pick Hostinger Reach if you have a small list and a small budget: Grow costs $20.92 for the first year for 500 recipients and 3,500 emails a month, with automations, and renews at $2.49 a month. Pick Mailchimp if your list will grow into the thousands or you rely on its integrations and reports: at 500 contacts, Essentials starts at $13 a month and Standard at $20. Mailchimp's free plan covers 250 contacts. Prices as of December 2026.",
  verdict:
    "Reach is a cheap, simple way to send newsletters to a few hundred people. Mailchimp costs more and does more, and has plans for up to 200,000 contacts.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger-reach",
    name: "Hostinger Reach",
    shortDesc: "Email marketing for small lists; Starter free for a year, Grow $20.92 for the first 12 months.",
    pros: ["$20.92 for the first year at 500 recipients", "Automations from Grow", "Works with Hostinger sites and WooCommerce"],
    cons: ["100 recipients on the free Starter plan", "Free only for the first year", "Price depends on how many people you email each month"],
    bestFor: "Small lists on a small budget",
  },
  b: {
    id: "mailchimp",
    name: "Mailchimp",
    shortDesc: "Email marketing platform; free up to 250 contacts, Essentials from $13 a month.",
    pros: ["Free plan with no end date", "Plans for up to 200,000 contacts, and custom ones for larger lists", "Large choice of integrations"],
    cons: ["250 contacts and 500 sends a month on Free", "$13 a month at 500 contacts", "Price climbs with your list"],
    bestFor: "Growing lists and larger teams",
  },
  rows: [
    ["price", "500 contacts, per month", "Pricing", "$1.74 (Grow, first 12 months paid up front)", "From $13 (Essentials)"],
    ["year", "500 contacts, first year", "Pricing", "$20.92, then $29.88 a year", "$156 (Essentials), the same every year"],
    ["free", "Free plan", "Pricing", "One year, 100 recipients", "No end date, 250 contacts"],
    ["sends", "Emails a month at that price", "Usage", "3,500", "5,000"],
    ["freesends", "Emails a month for free", "Usage", "200", "500"],
    ["auto", "Automations", "Features", "From Grow", "Up to 4 steps on Essentials, not on Free"],
    ["seats", "Team seats", "Features", "Team tools on Pro", "3 on Essentials, 5 on Standard"],
  ],
  takeaways: [
    "At 500 contacts, the first year costs $20.92 on Reach Grow and $156 on Mailchimp Essentials.",
    "Mailchimp's free plan is larger and doesn't end: 250 contacts and 500 sends a month.",
    "Reach Starter is free for a year with 100 recipients, then $1.49 a month.",
    "Mailchimp sends more at that size: 5,000 emails a month on Essentials against 3,500 on Grow.",
    "Only Reach's price is a first-year offer: Grow renews at $2.49 a month, which is $29.88 for the second year.",
  ],
  costTable: [
    "| Plan | First year | Contacts | Emails a month |",
    "| --- | --- | --- | --- |",
    "| Reach Starter | $0 | 100 | 200 |",
    "| Reach Grow | $20.92 | 500 | 3,500 |",
    "| Mailchimp Free | $0 | 250 | 500 |",
    "| Mailchimp Essentials | $156 | 500 | 5,000 |",
    "| Mailchimp Standard | $240 | 500 | 6,000 |",
    "",
    "*Table: first-year prices, December 2026, before tax. Reach is paid for 12 months up front and Mailchimp every month.*",
  ],
  body: `## Writing and automating

Reach is made for speed: you describe the email, the AI drafts it, and you edit. AI work uses credits, 100 once on Starter and 160 a month on Grow. Automations, scheduling and removing the Reach logo start on Grow. Mailchimp's automation flows have up to 4 steps on Essentials. Standard allows up to 200 flows and adds predictive segments and AI writing.

## If you sell online

Reach connects to Hostinger's own store and to WooCommerce. Mailchimp lists more than 300 integrations, Shopify included.

## If your list is already big

Look past both starting prices. Mailchimp's price climbs with every step in contacts. For a newsletter with thousands of readers, Kit has a free plan for up to 10,000 subscribers: see [Mailchimp vs Kit](/compare/mailchimp-vs-convertkit).`,
  picks: [
    "**Pick Reach Starter if** you're sending your first newsletters to fewer than 100 people.",
    "**Pick Reach Grow if** you have up to 500 contacts and want simple automations for $20.92 in the first year and $29.88 a year after that.",
    "**Pick Mailchimp Free if** you want a free plan that doesn't end after a year.",
    "**Pick Mailchimp Standard if** you need detailed journeys, reports and several users.",
  ],
  closing: "See more in the [email marketing hub](/hub/email-marketing).",
  faqs: [
    {
      question: "Is Hostinger Reach cheaper than Mailchimp?",
      answer:
        "Yes, for small lists. At 500 contacts, Reach Grow is $20.92 for the first year, then $29.88 a year. Mailchimp Essentials is $156 a year. Prices as of December 2026.",
    },
    {
      question: "Is Hostinger Reach free?",
      answer:
        "The Starter plan is free for the first year, with 100 recipients and 200 emails a month. After that it costs $1.49 a month.",
    },
    {
      question: "Does Mailchimp still have a free plan?",
      answer:
        "Yes, for up to 250 contacts and 500 sends a month, with no end date.",
    },
    {
      question: "Do I need Hostinger hosting to use Reach?",
      answer:
        "No, it's sold on its own, but you need a domain of your own to send from. It works most smoothly with sites built on Hostinger or WordPress, where it can collect sign-ups for you.",
    },
    {
      question: "Which has better automation?",
      answer:
        "Mailchimp, especially on Standard. Reach covers the basics from Grow, such as a welcome email after someone signs up.",
    },
  ],
  related: [
    { slug: "mailchimp-vs-convertkit", title: "Mailchimp vs Kit" },
    { slug: "google-workspace-vs-hostinger-email", title: "Google Workspace vs Hostinger Email" },
  ],
  sources: [
    { name: "Hostinger: Email marketing", url: HOSTINGER_URLS.reach, description: "Reach plans, recipients, emails, credits and offer prices." },
    { name: "Mailchimp: Marketing pricing", url: MC_PRICING, description: "Free, Essentials and Standard starting prices and limits." },
    { name: "Mailchimp: About pricing plans", url: MC_HELP, description: "Free plan limits: 250 contacts and 500 sends a month." },
  ],
  keyFact: "At 500 contacts, the first year costs $20.92 on Reach Grow and $156 on Mailchimp Essentials.",
  winnerReason: "Hostinger Reach for small lists; Mailchimp for growth, integrations and reports.",
  updatedAt: "2026-12-31T00:00:00Z",
  dataPoints: 28,
  metaTitle: "Hostinger Reach vs Mailchimp: Cost",
  metaDescription:
    "Hostinger Reach vs Mailchimp at 500 contacts: what the first year costs, what the free plans allow, automations and who each one suits.",
});
