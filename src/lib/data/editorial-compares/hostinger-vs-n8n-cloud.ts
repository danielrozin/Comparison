import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger n8n hosting vs n8n Cloud, 24 December 2026, prices read again on 31 December.
 * - n8n.io/pricing: Starter €20 (2,500 executions, 5 concurrent), Pro €50 (10,000), billed annually; Business €667
 *   self-hosted (40,000); self-hosted version free; trial without a card.
 * - hostinger.com/self-hosted-n8n, 24 months: VM 1 $4.99 ($119.76, renews $9.99), VM 2 $6.79 ($162.96, renews $12.99),
 *   VM 3 $9.99 (renews $15.99), VM 4 $11.99 (renews $18.99); unlimited workflows and executions.
 */
const N8N_PRICING = "https://n8n.io/pricing/";
const HO_N8N_REQ = "https://www.hostinger.com/tutorials/n8n-vps-requirements/";

export const HOSTINGER_VS_N8N_CLOUD = buildHostingerPage({
  slug: "hostinger-vs-n8n-cloud",
  title: "Hostinger n8n Hosting vs n8n Cloud",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "Pick Hostinger if you run many automations and can look after a server: n8n comes installed from $4.99 a month on a two-year plan, with no limit on executions. Pick n8n Cloud if you want n8n's own team to run it and handle updates: Starter is €20 a month billed yearly for 2,500 executions, and Pro €50 for 10,000. Over two years that is $119.76 against €480. Prices as of December 2026.",
  verdict:
    "Self-hosting on Hostinger is much cheaper and doesn't count executions. n8n Cloud costs more because someone else keeps it running, updated and secure.\n\nPrices as of December 2026, before tax. Hostinger's are sale prices for the first term, and they rise at renewal.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "VPS with n8n installed, from $4.99 a month on 24 months, with unlimited executions.",
    pros: ["Unlimited workflows and executions", "$119.76 for two years on the smallest plan", "Root access and room for other apps"],
    cons: ["You look after the server", "24 months paid up front for these prices", "No support for problems inside your workflows"],
    bestFor: "Many executions on a small budget",
  },
  b: {
    id: "n8n-cloud",
    name: "n8n Cloud",
    shortDesc: "n8n run by its makers; Starter €20 a month for 2,500 executions, billed yearly.",
    pros: ["No server to run", "Free trial without a card", "Up to 50 executions at a time on Pro"],
    cons: ["2,500 executions a month on Starter", "Forum support only on Starter and Pro", "€600 a year on Pro"],
    bestFor: "Teams that don't want to run a server",
  },
  rows: [
    ["price", "Cheapest plan", "Pricing", "$4.99 a month, 24 months up front", "€20 a month, billed yearly"],
    ["runs", "Executions a month", "Usage", "Unlimited", "2,500 on Starter, 10,000 on Pro"],
    ["care", "Who runs it", "Features", "You", "n8n"],
    ["renewal", "Renewal", "Pricing", "VM 1 $9.99, VM 2 $12.99 a month", "Same price"],
    ["two", "Two years", "Pricing", "$119.76 (VM 1)", "€480 (Starter)"],
    ["parallel", "Executions at the same time", "Usage", "Limited by your server", "5 on Starter, up to 50 on Pro"],
    ["trial", "Trial", "Terms", "30-day money-back guarantee", "Free trial, no card"],
  ],
  takeaways: [
    "Two years of the smallest plan cost $119.76 at Hostinger and €480 at n8n Cloud.",
    "Hostinger doesn't count executions. n8n Cloud includes 2,500 a month on Starter and 10,000 on Pro.",
    "A workflow that runs every 15 minutes uses about 2,900 executions a month, more than Starter allows.",
    "With Hostinger, the server is yours to look after. Its support covers the server, not how n8n is set up or problems inside workflows.",
    "Hostinger suggests 2 to 4 vCPU and 4 to 8 GB of memory for steady n8n use, so VM 2 is the safer choice.",
  ],
  costTable: [
    "| Plan | Two years | Executions a month |",
    "| --- | --- | --- |",
    "| Hostinger VM 1 (1 vCPU, 4 GB) | $119.76 | Unlimited |",
    "| Hostinger VM 2 (2 vCPU, 6 GB) | $162.96 | Unlimited |",
    "| n8n Cloud Starter | €480 | 2,500 |",
    "| n8n Cloud Pro | €1,200 | 10,000 |",
    "",
    "*Table: prices in December 2026, before tax. n8n Cloud is in euros. Hostinger renews at $9.99 and $12.99 a month.*",
  ],
  body: `## What counts as an execution

One run of a workflow is one execution, however many steps it has. Workflows that run on a schedule use them up fastest: once an hour is about 720 a month, and once every 15 minutes about 2,900.

## What self-hosting asks of you

Hostinger installs n8n for you, and its support covers the server. You start each n8n update yourself, from a menu in Docker Manager or with typed commands, watch disk space, keep passwords safe and make sure your workflows are backed up. Company features such as single sign-on need a paid n8n license, even on your own server.

## Doing it for free

The standard self-hosted version of n8n costs nothing if you already have a server. Any VPS with 1 vCPU and 2 GB of memory can start it, and you can run other apps beside it.

## Past security incidents

In August 2019 someone got into a Hostinger server and, through it, a client database covering about 14 million users, with usernames, first names, email and IP addresses, and hashed passwords. Hostinger reset all client passwords and says that it stores no card data and that customers' websites were untouched. In 2026 attackers used flaws nobody knew about in LiteSpeed, its web server software, to take over two of its shared web hosting servers, one in Brazil in September and one in Phoenix in November. Hostinger says the attacker in Phoenix ran code or read credentials on about 400 accounts. It says it restored the affected websites from backups and installed LiteSpeed's fixes on all its shared hosting servers.

In August 2026 someone used a flaw in Metabase, an analytics tool n8n uses internally, to look up n8n user records. n8n says 12 records with usernames and email addresses were read, 5 of them with hashed n8n Cloud passwords, and that 62 more with names and email addresses may have been. From October 2026 someone also got into the n8n Academy, a separate learning site, and copied usernames, email addresses and some hashed passwords. n8n says the Academy holds no workflows or credentials.`,
  picks: [
    "**Pick Hostinger VM 1 if** you're learning n8n or run a handful of light workflows.",
    "**Pick Hostinger VM 2 if** your workflows run all day or handle files.",
    "**Pick n8n Cloud Starter if** you stay under 2,500 executions and don't want a server.",
    "**Pick n8n Cloud Pro if** a team depends on it and nobody wants to be on call.",
  ],
  closing: "See more in the [VPS hosting hub](/hub/vps-hosting).",
  faqs: [
    {
      question: "Is it cheaper to self-host n8n?",
      answer:
        "Yes, if your time is free. Hostinger's n8n plans start at $119.76 for two years, and n8n Cloud Starter is €480 for the same time. You take on the care of the server.",
    },
    {
      question: "How many executions do I need?",
      answer:
        "Count how often each workflow runs. Once an hour is about 720 a month. Starter on n8n Cloud includes 2,500 and Pro 10,000. Hostinger sets no limit.",
    },
    {
      question: "What size server does n8n need?",
      answer:
        "Hostinger gives 1 vCPU and 2 GB of memory as the minimum, and suggests 2 to 4 vCPU and 4 to 8 GB for regular use.",
    },
    {
      question: "Can I move from n8n Cloud to Hostinger?",
      answer:
        "Yes. You can export workflows and import them into another n8n. You have to enter your credentials again.",
    },
    {
      question: "Does Hostinger support help with n8n workflows?",
      answer:
        "No. Hostinger helps with the server, not with workflows, n8n settings or your own code. For workflow questions, use n8n's docs and community.",
    },
  ],
  related: [
    { slug: "digitalocean-vs-hostinger", title: "DigitalOcean vs Hostinger" },
    { slug: "hetzner-vs-hostinger", title: "Hetzner vs Hostinger" },
  ],
  sources: [
    { name: "n8n: Pricing", url: N8N_PRICING, description: "Starter €20 and Pro €50 a month billed yearly, with executions, concurrency and support." },
    { name: "Hostinger: n8n hosting", url: HOSTINGER_URLS.n8n, description: "VM 1 to VM 4 prices for 24 months, renewals and unlimited executions." },
    { name: "Hostinger: n8n server requirements", url: HO_N8N_REQ, description: "Minimum and suggested server size for n8n." },
    { name: "Hostinger: 2019 security incident", url: "https://www.hostinger.com/blog/security-incident-what-you-need-to-know/", description: "What was accessed in August 2019 and what Hostinger did." },
    { name: "Hostinger: Phoenix server incident", url: "https://www.hostinger.com/blog/phoenix-server-incident-2026/", description: "What the attacker did in November 2026, how many accounts were affected and what Hostinger did." },
    { name: "Hostinger: LiteSpeed attack in Brazil", url: "https://www.hostinger.com/blog/litespeed-zero-day-2026/", description: "The attack on one shared hosting server in September 2026." },
    { name: "n8n: Metabase security incident", url: "https://blog.n8n.io/metabase-security-incident-update/", description: "Which user records were read in August 2026." },
    { name: "n8n: Academy security incident", url: "https://community.n8n.io/t/update-security-incident-affecting-the-n8n-academy/337282", description: "What was copied from the n8n Academy, October to December 2026." },
  ],
  keyFact: "Two years cost $119.76 at Hostinger with unlimited executions, or €480 at n8n Cloud with 2,500 a month.",
  winnerReason: "Hostinger for price and unlimited executions; n8n Cloud for not running a server.",
  dataPoints: 26,
  metaTitle: "Hostinger n8n vs n8n Cloud: Cost",
  metaDescription:
    "Hostinger n8n hosting vs n8n Cloud in December 2026: $119.76 against €480 for two years, execution limits, server size and who runs it.",
});
