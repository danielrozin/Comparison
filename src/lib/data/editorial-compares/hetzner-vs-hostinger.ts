import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hetzner Cloud vs Hostinger VPS, 24 December 2026, prices read again on 31 December.
 * - hetzner.com/cloud/cost-optimized (EU only, before VAT): CX23 €5.99 or $7.09 (2 vCPU, 4 GB, 40 GB, 20 TB), CX33 €8.99
 *   or $10.59 (4 vCPU, 8 GB, 80 GB). The page's own menu switches to US dollars. On 31 December it marked every plan
 *   "not available". Stock before that: see HZ_STATUS.
 * - hetzner.com/cloud/regular-performance: US CPX11 €17.99 (2/2/40, 1 TB), CPX21 €32.49 (3/4/80, 2 TB), CPX31 €62.99
 *   (4/8/160, 3 TB); CPX22 in Helsinki €16.99.
 * - hostinger.com/vps-hosting: see digitalocean-vs-hostinger.ts.
 */
const HZ_COST = "https://www.hetzner.com/cloud/cost-optimized";
const HZ_STATUS = "https://status.hetzner.com/incident/0a75c7ae-3377-41dc-aabe-601063724d24";
const HZ_REG = "https://www.hetzner.com/cloud/regular-performance";

export const HETZNER_VS_HOSTINGER = buildHostingerPage({
  slug: "hetzner-vs-hostinger",
  title: "Hetzner vs Hostinger VPS",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "It depends on where your server needs to be. In the US, pick Hostinger: 8 GB of memory costs $8.79 a month on a two-year plan, while Hetzner's 8 GB server there is €62.99. In Europe, Hetzner's CX33 gives 4 vCPU and 8 GB for €8.99 ($10.59) a month without a long term, more CPU than Hostinger, but on December 31, 2026 Hetzner's page marked all its low-cost servers as not available. Prices are before tax.",
  verdict:
    "Hetzner gives more CPU for a similar price in Europe, once its low-cost servers are back in stock. Hostinger is cheaper in the US, easier for beginners, and includes backups, but you pay two years up front.\n\nPrices as of December 2026, before tax. Hostinger's are sale prices for the first term, and they rise at renewal.",
  a: {
    id: "hetzner",
    name: "Hetzner",
    shortDesc: "German cloud host; EU servers from €5.99 a month and US servers from €17.99.",
    pros: ["4 vCPU and 8 GB for €8.99 ($10.59) a month in Europe", "20 TB of traffic on the CX23 in Europe", "No long term to commit to"],
    cons: ["All its low-cost servers were marked not available on December 31, 2026", "US servers cost several times more", "Backups cost extra"],
    bestFor: "European projects run by people who know Linux",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "KVM VPS from $6.49 a month on 24 months, with free weekly backups and 10 data centers.",
    pros: ["One listed price per plan, with no US surcharge named", "Free weekly backups", "AI assistant and ready-made app images"],
    cons: ["24 months paid up front for these prices", "Prices rise at renewal", "Fewer vCPU per plan than Hetzner in Europe"],
    bestFor: "US servers and first-time VPS users",
  },
  rows: [
    ["eu", "8 GB server in Europe", "Pricing", "€8.99 ($10.59) a month, 4 vCPU, not available on December 31, 2026", "$8.79 a month, 2 vCPU"],
    ["us", "8 GB server in the US", "Pricing", "€62.99 a month, 4 vCPU", "$8.79 a month, 2 vCPU"],
    ["term", "Term", "Pricing", "By the hour, up to a monthly cap", "24 months up front"],
    ["renewal", "After the first term", "Pricing", "Same price", "KVM 1 $11.99, KVM 2 $14.99 a month"],
    ["small", "4 GB server", "Pricing", "€5.99 ($7.09) in Europe, not available on December 31, 2026; €32.49 in the US", "$6.49"],
    ["traffic", "Traffic on a 4 GB server", "Features", "20 TB in Europe, 2 TB in the US", "4 TB"],
    ["backup", "Backups", "Features", "Paid extra", "Weekly, free"],
    ["places", "Locations", "Features", "Europe, the US and Singapore", "10 data centers on four continents"],
  ],
  takeaways: [
    "In the US, 8 GB of memory is $8.79 a month at Hostinger and €62.99 at Hetzner.",
    "In Europe, 8 GB is €8.99 ($10.59) a month at Hetzner and $8.79 at Hostinger. Hetzner gives twice the vCPU and needs no long term, and its price has no first-term discount that ends.",
    "On December 31, 2026, Hetzner's page marked all its low-cost servers, CX23 and CX33 included, as not available, so look at stock first. From June to November 2026 it also limited new cloud servers for new customers.",
    "If they are out of stock, the next 4 GB server in Europe is the CPX22, from €16.99 a month in Helsinki.",
    "Hostinger includes weekly backups. Hetzner charges for them.",
  ],
  costTable: [
    "| Two years of | Hetzner | Hostinger |",
    "| --- | --- | --- |",
    "| 4 GB in Europe | €143.76 or $170.16 (CX23, 2 vCPU) | $155.76 (KVM 1, 1 vCPU) |",
    "| 8 GB in Europe | €215.76 or $254.16 (CX33, 4 vCPU) | $210.96 (KVM 2, 2 vCPU) |",
    "| 4 GB in the US | €779.76 (CPX21, 3 vCPU) | $155.76 (KVM 1, 1 vCPU) |",
    "| 8 GB in the US | €1,511.76 (CPX31, 4 vCPU) | $210.96 (KVM 2, 2 vCPU) |",
    "",
    "*Table: prices in December 2026, before tax and VAT. Hetzner's page opens in euros; the dollar prices beside them are its own. Hostinger is in US dollars.*",
  ],
  body: `For the first two years, Hostinger costs less in both places. After that KVM 2 renews at $14.99 a month, against $10.59 at Hetzner in Europe, so over four years the 8 GB server there costs less at Hetzner: $508.32 against $570.72.

## Ease of use

Hetzner gives you a clean console, an API and a plain Linux server. Hostinger is built for people doing this for the first time: an AI assistant helps with setup, and you can start from images for cPanel, Coolify or n8n. Both leave updates and security to you.

## Stock and location

Hetzner's low prices only apply to its cost-optimized servers in Europe, and on December 31, 2026 none of them could be ordered. When they run out, the next step up costs about three times as much. Hostinger lists one price per plan and names no surcharge for any of its data centers, from Boston to Jakarta.

## Past security incidents

In August 2019 someone got into a Hostinger server and, through it, a client database covering about 14 million users, with usernames, first names, email and IP addresses, and hashed passwords. Hostinger reset all client passwords and says that it stores no card data and that customers' websites were untouched. In 2026 attackers used flaws nobody knew about in LiteSpeed, its web server software, to take over two of its shared web hosting servers, one in Brazil in September and one in Phoenix in November. Hostinger says the attacker in Phoenix ran code or read credentials on about 400 accounts. It says it restored the affected websites from backups and installed LiteSpeed's fixes on all its shared hosting servers.`,
  picks: [
    "**Pick Hetzner if** your visitors are in Europe, you know Linux, and the CX servers are back in stock.",
    "**Pick Hostinger if** your visitors are in the US, Asia or South America.",
    "**Pick Hostinger if** this is your first VPS and you want backups included.",
    "**Pick Hetzner if** you don't want to pay two years at once.",
  ],
  closing: "See more in the [VPS hosting hub](/hub/vps-hosting).",
  faqs: [
    {
      question: "Is Hetzner cheaper than Hostinger?",
      answer:
        "In Europe, not for the first two years, but over four, yes: 8 GB comes to $508.32 at Hetzner and $570.72 at Hostinger, because Hostinger's $8.79 a month becomes $14.99. On December 31, 2026, that Hetzner server could not be ordered. In the US, Hostinger is far cheaper: $8.79 against €62.99.",
    },
    {
      question: "Are Hetzner's cheap servers always available?",
      answer:
        "No. Hetzner says the number of these servers is limited, and on December 31, 2026 its page marked every one of them as not available. From June to November 2026 it also limited new cloud servers for new customers and some existing ones. Look at its order form before you plan around that price.",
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
    { name: "Hetzner: Cost-optimized cloud servers", url: HZ_COST, description: "CX23 €5.99 ($7.09) and CX33 €8.99 ($10.59) a month in Europe; all marked not available on December 31, 2026." },
    { name: "Hetzner Status: Limited availability of cloud instances", url: HZ_STATUS, description: "New cloud servers limited for new customers and some existing ones, 26 June to 27 November 2026." },
    { name: "Hetzner: Regular performance cloud servers", url: HZ_REG, description: "CPX prices for Europe and the US, with traffic limits." },
    { name: "Hostinger: VPS hosting", url: HOSTINGER_URLS.vps, description: "KVM 1 to KVM 8 prices for 24 months, renewals, backups and data centers." },
    { name: "Hostinger: n8n hosting", url: HOSTINGER_URLS.n8n, description: "n8n plans from $4.99 a month on 24 months." },
    { name: "Hostinger: 2019 security incident", url: "https://www.hostinger.com/blog/security-incident-what-you-need-to-know/", description: "What was accessed in August 2019 and what Hostinger did." },
    { name: "Hostinger: Phoenix server incident", url: "https://www.hostinger.com/blog/phoenix-server-incident-2026/", description: "What the attacker did in November 2026, how many accounts were affected and what Hostinger did." },
    { name: "Hostinger: LiteSpeed attack in Brazil", url: "https://www.hostinger.com/blog/litespeed-zero-day-2026/", description: "The attack on one shared hosting server in September 2026." },
  ],
  keyFact: "8 GB in the US: $8.79 a month at Hostinger, €62.99 at Hetzner. In Europe: $8.79 and €8.99 ($10.59).",
  winnerReason: "Hostinger in the US and for beginners; Hetzner in Europe when its CX servers can be ordered.",
  dataPoints: 32,
  metaTitle: "Hetzner vs Hostinger VPS: US and EU",
  metaDescription:
    "Hetzner vs Hostinger VPS in December 2026: 4 GB and 8 GB prices in Europe and the US, stock, renewals, backups, and who should pick which.",
});
