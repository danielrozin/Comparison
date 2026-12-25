import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hetzner Cloud vs Hostinger VPS, 24 December 2026.
 * - hetzner.com/cloud/cost-optimized (EU only, EUR before VAT): CX23 €5.99 (2 vCPU, 4 GB, 40 GB, 20 TB), CX33 €8.99
 *   (4 vCPU, 8 GB, 80 GB). Both marked unavailable on that date.
 * - hetzner.com/cloud/regular-performance: US CPX11 €17.99 (2/2/40, 1 TB), CPX21 €32.49 (3/4/80, 2 TB), CPX31 €62.99
 *   (4/8/160, 3 TB); CPX22 in Helsinki €16.99.
 * - hostinger.com/vps-hosting: see digitalocean-vs-hostinger.ts.
 */
const HZ_COST = "https://www.hetzner.com/cloud/cost-optimized";
const HZ_REG = "https://www.hetzner.com/cloud/regular-performance";

export const HETZNER_VS_HOSTINGER = buildHostingerPage({
  slug: "hetzner-vs-hostinger",
  title: "Hetzner vs Hostinger VPS",
  shortAnswer:
    "It depends on where your server needs to be. In the US, pick Hostinger: 8 GB of memory costs $8.99 a month on a two-year plan, while Hetzner's 8 GB server there is €62.99. In Europe, Hetzner's CX33 gives 4 vCPU and 8 GB for €8.99 a month without a long term, which beats Hostinger on CPU and flexibility, but it was sold out on 24 December 2026. Prices are before tax.",
  verdict:
    "Hetzner has the better value in Europe when its low-cost servers are in stock. Hostinger is cheaper in the US, easier for beginners, and includes backups, but you pay two years up front.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hetzner",
    name: "Hetzner",
    shortDesc: "German cloud host; EU servers from €5.99 a month and US servers from €17.99.",
    pros: ["4 vCPU and 8 GB for €8.99 a month in Europe", "20 TB of traffic on the CX23 in Europe", "No long term to commit to"],
    cons: ["The low-cost servers were sold out on 24 December 2026", "US servers cost several times more", "Backups cost extra"],
    bestFor: "European projects run by people who know Linux",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "KVM VPS from $6.49 a month on 24 months, with free weekly backups and 10 data centers.",
    pros: ["Same price in every location, the US included", "Free weekly backups", "AI assistant and ready-made app images"],
    cons: ["24 months paid up front for these prices", "Prices rise at renewal", "Fewer vCPU per plan than Hetzner in Europe"],
    bestFor: "US servers and first-time VPS users",
  },
  rows: [
    ["eu", "8 GB server in Europe", "Pricing", "€8.99 a month, 4 vCPU (sold out on 24 December)", "$8.99 a month, 2 vCPU"],
    ["us", "8 GB server in the US", "Pricing", "€62.99 a month, 4 vCPU", "$8.99 a month, 2 vCPU"],
    ["term", "Term", "Pricing", "By the hour, up to a monthly cap", "24 months up front"],
    ["renewal", "After the first term", "Pricing", "Same price", "KVM 1 $11.99, KVM 2 $14.99 a month"],
    ["small", "4 GB server", "Pricing", "€5.99 in Europe, €32.49 in the US", "$6.49"],
    ["traffic", "Traffic on a 4 GB server", "Features", "20 TB in Europe, 2 TB in the US", "4 TB"],
    ["backup", "Backups", "Features", "Paid extra", "Weekly, free"],
    ["places", "Locations", "Features", "Europe, the US and Singapore", "10 data centers on four continents"],
  ],
  takeaways: [
    "In the US, 8 GB of memory is $8.99 a month at Hostinger and €62.99 at Hetzner.",
    "In Europe, both charge 8.99 for 8 GB. Hetzner gives twice the vCPU, bills monthly and doesn't raise the price.",
    "Hetzner's low-cost CX servers were marked unavailable on 24 December 2026, so look at stock first.",
    "Hetzner's CPX22 in Helsinki, €16.99 a month, was the fallback in Europe.",
    "Hostinger includes weekly backups. Hetzner charges for them.",
  ],
  costTable: [
    "| Two years of | Hetzner | Hostinger |",
    "| --- | --- | --- |",
    "| 4 GB in Europe | €143.76 (CX23, 2 vCPU) | $155.76 (KVM 1, 1 vCPU) |",
    "| 8 GB in Europe | €215.76 (CX33, 4 vCPU) | $215.76 (KVM 2, 2 vCPU) |",
    "| 4 GB in the US | €779.76 (CPX21, 3 vCPU) | $155.76 (KVM 1, 1 vCPU) |",
    "| 8 GB in the US | €1,511.76 (CPX31, 4 vCPU) | $215.76 (KVM 2, 2 vCPU) |",
    "",
    "*Table: list prices, December 2026, before tax and VAT. Hetzner is in euros and Hostinger in US dollars.*",
  ],
  body: `After two years, Hostinger KVM 2 renews at $14.99 a month, so a long-lived European server ends up cheaper at Hetzner.

## Ease of use

Hetzner gives you a clean console, an API and a plain Linux server. Hostinger is built for people doing this for the first time: an AI assistant helps with setup, and you can start from images for cPanel, Coolify or n8n. Both leave updates and security to you.

## Stock and location

Hetzner's low prices only apply to its cost-optimized servers in Europe. When they run out, the next step up costs about twice as much. Hostinger sells the same plans at the same price in all its data centers, from Boston to Jakarta.`,
  picks: [
    "**Pick Hetzner if** your visitors are in Europe, you know Linux, and the CX servers are in stock.",
    "**Pick Hostinger if** your visitors are in the US, Asia or South America.",
    "**Pick Hostinger if** this is your first VPS and you want backups included.",
    "**Pick Hetzner if** you don't want to pay two years at once.",
  ],
  closing: "See more in the [VPS hosting hub](/hub/vps-hosting).",
  faqs: [
    {
      question: "Is Hetzner cheaper than Hostinger?",
      answer:
        "In Europe, over time, yes: 8 GB is €8.99 a month with no increase, while Hostinger's $8.99 becomes $14.99 after two years. In the US, Hostinger is far cheaper: $8.99 against €62.99.",
    },
    {
      question: "Why are Hetzner's cheap servers unavailable?",
      answer:
        "Hetzner marked its cost-optimized CX servers as unavailable on 24 December 2026. Stock comes and goes, so look at its order form before you plan around that price.",
    },
    {
      question: "Does Hetzner have servers in the US?",
      answer:
        "Yes, but not the cheapest ones. US servers start at €17.99 a month for 2 vCPU and 2 GB of memory with 1 TB of traffic.",
    },
    {
      question: "Which is better for beginners?",
      answer:
        "Hostinger. It includes weekly backups, an AI assistant for server tasks and ready-made images. Hetzner expects you to be comfortable with Linux.",
    },
    {
      question: "Can I host n8n or Docker on both?",
      answer:
        "Yes. Both give you root access on a virtual server. Hostinger also sells plans with n8n already installed, from $4.99 a month on 24 months.",
    },
  ],
  related: [
    { slug: "digitalocean-vs-hostinger", title: "DigitalOcean vs Hostinger" },
    { slug: "hostinger-vs-n8n-cloud", title: "Hostinger vs n8n Cloud" },
  ],
  sources: [
    { name: "Hetzner: Cost-optimized cloud servers", url: HZ_COST, description: "CX23 €5.99 and CX33 €8.99 a month, marked unavailable on 24 December 2026." },
    { name: "Hetzner: Regular performance cloud servers", url: HZ_REG, description: "CPX prices for Europe and the US, with traffic limits." },
    { name: "Hostinger: VPS hosting", url: HOSTINGER_URLS.vps, description: "KVM 1 to KVM 8 prices for 24 months, renewals, backups and data centers." },
    { name: "Hostinger: n8n hosting", url: HOSTINGER_URLS.n8n, description: "n8n plans from $4.99 a month on 24 months." },
  ],
  keyFact: "8 GB in the US: $8.99 a month at Hostinger, €62.99 at Hetzner. In Europe both charge 8.99.",
  winnerReason: "Hostinger in the US and for beginners; Hetzner in Europe when its CX servers are in stock.",
  dataPoints: 32,
  metaTitle: "Hetzner vs Hostinger VPS: US and EU",
  metaDescription:
    "Hetzner vs Hostinger VPS in December 2026: 4 GB and 8 GB prices in Europe and the US, stock, renewals, backups, and who should pick which.",
});
