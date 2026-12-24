import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger n8n hosting vs n8n Cloud, 24 December 2026.
 * - n8n.io/pricing: Starter €20 (2,500 executions, 5 concurrent), Pro €50 (10,000), billed annually; Business €667
 *   self-hosted (40,000); self-hosted version free; trial without a card.
 * - hostinger.com/self-hosted-n8n, 24 months: VM 1 $4.99 ($119.76, renews $9.99), VM 2 $6.99 ($167.76, renews $12.99),
 *   VM 3 $9.99 (renews $15.99), VM 4 $11.99 (renews $18.99); unlimited workflows and executions.
 */
const N8N_PRICING = "https://n8n.io/pricing/";
const HO_N8N_REQ = "https://www.hostinger.com/tutorials/n8n-vps-requirements/";

export const HOSTINGER_VS_N8N_CLOUD = buildHostingerPage({
  slug: "hostinger-vs-n8n-cloud",
  title: "Hostinger n8n Hosting vs n8n Cloud",
  shortAnswer:
    "Pick Hostinger if you run many automations and can look after a server: n8n comes installed from $4.99 a month on a two-year plan, with no limit on executions. Pick n8n Cloud if you want n8n's own team to run it and handle updates: Starter is €20 a month billed yearly for 2,500 executions, and Pro €50 for 10,000. Over two years that is $119.76 against €480. Prices as of December 2026.",
  verdict:
    "Self-hosting on Hostinger is much cheaper and doesn't count executions. n8n Cloud costs more because someone else keeps it running, updated and secure.\n\nPrices as of December 2026, before tax.",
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
    pros: ["No server to run", "Free trial without a card", "50 executions at a time on Pro"],
    cons: ["2,500 executions a month on Starter", "Forum support only on Starter and Pro", "€600 a year on Pro"],
    bestFor: "Teams that don't want to run a server",
  },
  rows: [
    ["price", "Cheapest plan", "Pricing", "$4.99 a month, 24 months up front", "€20 a month, billed yearly"],
    ["runs", "Executions a month", "Usage", "Unlimited", "2,500 on Starter, 10,000 on Pro"],
    ["care", "Who runs it", "Features", "You", "n8n"],
    ["renewal", "Renewal", "Pricing", "VM 1 $9.99, VM 2 $12.99 a month", "Same price"],
    ["two", "Two years", "Pricing", "$119.76 (VM 1)", "€480 (Starter)"],
    ["parallel", "Executions at the same time", "Usage", "Limited by your server", "5 on Starter, 50 on Pro"],
    ["trial", "Trial", "Terms", "30-day money-back guarantee", "Free trial, no card"],
  ],
  takeaways: [
    "Two years of the smallest plan cost $119.76 at Hostinger and €480 at n8n Cloud.",
    "Hostinger doesn't count executions. n8n Cloud includes 2,500 a month on Starter and 10,000 on Pro.",
    "A workflow that runs every 15 minutes uses about 2,900 executions a month, more than Starter allows.",
    "With Hostinger, the server is yours to look after. Its support covers installation and updates, not problems inside workflows.",
    "Hostinger suggests 2 to 4 vCPU and 4 to 8 GB of memory for steady n8n use, so VM 2 is the safer choice.",
  ],
  costTable: [
    "| Plan | Two years | Executions a month |",
    "| --- | --- | --- |",
    "| Hostinger VM 1 (1 vCPU, 4 GB) | $119.76 | Unlimited |",
    "| Hostinger VM 2 (2 vCPU, 6 GB) | $167.76 | Unlimited |",
    "| n8n Cloud Starter | €480 | 2,500 |",
    "| n8n Cloud Pro | €1,200 | 10,000 |",
    "",
    "*Table: list prices, December 2026, before tax. n8n Cloud is in euros. Hostinger renews at $9.99 and $12.99 a month.*",
  ],
  body: `## What counts as an execution

One run of a workflow is one execution, however many steps it has. Workflows that run on a schedule use them up fastest: once an hour is about 720 a month, and once every 15 minutes about 2,900.

## What self-hosting asks of you

Hostinger installs n8n for you, and its support covers the installation, updates and keeping n8n running. You watch disk space, keep passwords safe and make sure your workflows are backed up. Company features such as single sign-on need a paid n8n license, even on your own server.

## Doing it for free

The standard self-hosted version of n8n costs nothing if you already have a server. Any VPS with 1 vCPU and 2 GB of memory can start it, and you can run other apps beside it.`,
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
        "Not with the workflows themselves. Hostinger helps with the server and the installation. For workflow questions, use n8n's docs and community.",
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
  ],
  keyFact: "Two years cost $119.76 at Hostinger with unlimited executions, or €480 at n8n Cloud with 2,500 a month.",
  winnerReason: "Hostinger for price and unlimited executions; n8n Cloud for not running a server.",
  dataPoints: 26,
  metaTitle: "Hostinger n8n vs n8n Cloud: Cost",
  metaDescription:
    "Hostinger n8n hosting vs n8n Cloud in December 2026: $119.76 against €480 for two years, execution limits, server size and who runs it.",
});
