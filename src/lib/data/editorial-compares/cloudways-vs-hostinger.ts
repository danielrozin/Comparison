import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Cloudways vs Hostinger, 24 December 2026. cloudways.com/en/pricing.php read that day: Flexible Micro $14
 * (1 GB, 1 vCPU, 25 GB, 1 TB), Small $28, Medium $54; Autonomous from $99; offsite backups $0.033/GB; Rackspace
 * email $1.50 a mailbox; 5-day trial without a card; providers DigitalOcean, Vultr, Linode, AWS, Google Cloud.
 */
const CW_PRICING = "https://www.cloudways.com/en/pricing.php";

export const CLOUDWAYS_VS_HOSTINGER = buildHostingerPage({
  slug: "cloudways-vs-hostinger",
  title: "Cloudways vs Hostinger",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "Pick Hostinger for a small site: Premium costs $95.52 for the first four years, with a domain for the first year, and then $10.99 a month. Pick Cloudways if you run client or store sites that need their own cloud server, since you choose the provider, pay by the month and resize when traffic grows. Cloudways starts at $14 a month, which is $672 over four years, and doesn't include a domain or email. Prices as of December 2026.",
  verdict:
    "Most personal and small business sites don't need what Cloudways charges for, so Hostinger is the sensible start. Cloudways makes sense once a site earns money and you want dedicated server resources without managing the server yourself.\n\nPrices as of December 2026, before tax. Hostinger's are sale prices for the first term, and they rise at renewal.",
  a: {
    id: "cloudways",
    name: "Cloudways",
    shortDesc: "Managed cloud hosting on DigitalOcean, Vultr, Linode, AWS or Google Cloud; from $14 a month.",
    pros: ["Monthly billing with no first-term discount to lose", "Your own server resources, resizable", "5-day trial without a card"],
    cons: ["From $14 a month for 1 GB of memory", "Email costs $1.50 a mailbox each month", "Offsite backups billed at $0.033 per GB"],
    bestFor: "Agencies and stores that outgrew shared hosting",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Low-cost shared hosting; Premium $1.99 a month on 48 months, with a domain and mailboxes for the first year.",
    pros: ["$95.52 for the first four years on Premium", "Domain and mailboxes free for the first year", "AI Builder included"],
    cons: ["Lowest price needs 48 months paid up front", "Price rises at renewal", "Resources are set by plan"],
    bestFor: "Small sites on a small budget",
  },
  rows: [
    ["entry", "Cheapest plan", "Pricing", "$14 a month, billed monthly", "$1.99 a month, 48 months up front"],
    ["renewal", "After the first term", "Pricing", "Same monthly price", "$10.99 a month on Premium"],
    ["server", "Server", "Features", "Your own cloud server on one of 5 providers", "Shared hosting"],
    ["extras", "Domain and email", "Features", "Not included; email $1.50 a mailbox a month", "Free for the first year"],
    ["memory", "Memory on the entry plan", "Features", "1 GB", "2 GB"],
    ["storage", "Storage on the entry plan", "Features", "25 GB NVMe", "20 GB SSD"],
    ["backups", "Backups", "Features", "Offsite, $0.033 per GB", "Weekly on Premium, daily on Unlimited and Pro"],
    ["trial", "Try before you pay", "Terms", "5 days, no card", "30-day money-back guarantee"],
  ],
  takeaways: [
    "Cloudways starts at $14 a month for a server with 1 GB of memory, 1 vCPU and 25 GB of storage.",
    "Four years at that price is $672. Hostinger Premium is $95.52 for the same time.",
    "Cloudways bills monthly and doesn't raise the price after a first term. Hostinger Premium renews at $10.99 a month.",
    "Hostinger includes a domain and two mailboxes per website for the first year. Cloudways sells email separately at $1.50 a mailbox.",
    "For WordPress sites with sudden traffic, Cloudways Autonomous scales by itself from $99 a month.",
  ],
  costTable: [
    "| Plan | Monthly price | Memory | Storage | Four years |",
    "| --- | --- | --- | --- | --- |",
    "| Hostinger Premium | $1.99 (48 months up front) | 2 GB | 20 GB | $95.52 |",
    "| Hostinger Pro | $6.99 (48 months up front) | 4 GB | 100 GB | $335.52 |",
    "| Cloudways Micro | $14 | 1 GB | 25 GB | $672 |",
    "| Cloudways Small | $28 | 2 GB | 50 GB | $1,344 |",
    "",
    "*Table: prices in December 2026, before tax, domains and Cloudways' backup and email charges. After the first term, Hostinger Premium is $10.99 a month and Pro $25.99.*",
  ],
  body: `The memory figures don't measure the same thing. On Cloudways, the 1 GB belongs to your server. On Hostinger, the 2 GB is the most your account may use on a shared machine.

## What you pay Cloudways for

Cloudways sets up and looks after a cloud server from DigitalOcean, Vultr, Linode, AWS or Google Cloud. You pick the provider and location, resize when you need to, and get 24/7 support. A stronger support add-on costs $100 a month.

## What Hostinger leaves you free of

There is no server to size. You pick a plan, install WordPress or use the AI Builder, and your domain and mailboxes are included for the first year. If you outgrow it, a virtual private server or Cloudways is the usual next step.

## Past security incidents

In August 2019 someone got into a Hostinger server and, through it, a client database covering about 14 million users, with usernames, first names, email and IP addresses, and hashed passwords. Hostinger reset all client passwords and says that it stores no card data and that customers' websites were untouched. In 2026 attackers used flaws nobody knew about in LiteSpeed, its web server software, to take over two of its shared web hosting servers, one in Brazil in September and one in Phoenix in November. Hostinger says the attacker in Phoenix ran code or read credentials on about 400 accounts. It says it restored the affected websites from backups and installed LiteSpeed's fixes on all its shared hosting servers.`,
  picks: [
    "**Pick Hostinger if** you're launching a blog, portfolio or small business site.",
    "**Pick Cloudways Flexible if** you host client sites or a store and want your own server without running it.",
    "**Pick Cloudways Autonomous if** a WordPress site gets sudden traffic and downtime costs you sales.",
    "**Pick Cloudways if** you want to pay month to month and never see a renewal jump.",
  ],
  closing: "Compare more hosts in the [web hosting hub](/hub/web-hosting).",
  faqs: [
    {
      question: "Is Cloudways better than Hostinger?",
      answer:
        "For busy stores and client sites, often, because you get your own cloud server and can resize it. For a small site, Hostinger does the job for much less: $1.99 a month on 48 months against $14 a month, as of December 2026.",
    },
    {
      question: "How much does Cloudways cost?",
      answer:
        "Cloudways Flexible starts at $14 a month for 1 GB of memory, $28 for 2 GB and $54 for 4 GB. Autonomous, which scales by itself, starts at $99 a month. Email and offsite backups cost extra.",
    },
    {
      question: "Does Cloudways include email or a domain?",
      answer:
        "No. Email is an add-on at $1.50 a mailbox each month, and you buy the domain elsewhere. Hostinger includes a domain and mailboxes for the first year.",
    },
    {
      question: "Does Cloudways have a free trial?",
      answer:
        "Yes, 5 days without a credit card on Flexible plans, except on AWS and Google Cloud servers. Hostinger has a 30-day money-back guarantee instead.",
    },
    {
      question: "When should I move from Hostinger to Cloudways?",
      answer:
        "When your site regularly reaches its plan's limits, or an hour of downtime costs more than the difference in price. Before then, compare a higher Hostinger plan, looking at its renewal price too.",
    },
  ],
  related: [
    { slug: "hostinger-vs-siteground", title: "Hostinger vs SiteGround" },
    { slug: "bluehost-vs-hostinger", title: "Bluehost vs Hostinger" },
  ],
  sources: [
    { name: "Cloudways: Pricing", url: CW_PRICING, description: "Flexible from $14 a month, Autonomous from $99, backup and email add-ons, trial terms." },
    { name: "Hostinger: Pricing", url: HOSTINGER_URLS.pricing, description: "Premium, Unlimited and Pro prices, memory, storage and renewals." },
    { name: "Hostinger: 2019 security incident", url: "https://www.hostinger.com/blog/security-incident-what-you-need-to-know/", description: "What was accessed in August 2019 and what Hostinger did." },
    { name: "Hostinger: Phoenix server incident", url: "https://www.hostinger.com/blog/phoenix-server-incident-2026/", description: "What the attacker did in November 2026, how many accounts were affected and what Hostinger did." },
    { name: "Hostinger: LiteSpeed attack in Brazil", url: "https://www.hostinger.com/blog/litespeed-zero-day-2026/", description: "The attack on one shared hosting server in September 2026." },
  ],
  keyFact: "Cloudways starts at $14 a month, billed monthly; Hostinger Premium is $1.99 a month with 48 months paid up front.",
  winnerReason: "Hostinger for small sites and small budgets; Cloudways for stores and client sites that need their own server.",
  dataPoints: 26,
  metaTitle: "Cloudways vs Hostinger: Which Fits?",
  metaDescription:
    "Cloudways vs Hostinger: your own cloud server billed by the month, or low-cost shared hosting paid up front, with renewals, email, backups and trials.",
});
