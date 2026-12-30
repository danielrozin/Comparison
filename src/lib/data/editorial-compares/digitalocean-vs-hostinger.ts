import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * DigitalOcean vs Hostinger VPS, 24 December 2026.
 * - digitalocean.com/pricing/droplets: Basic Droplets 1 GB $6, 2 GB $12, 2 vCPU/4 GB/80 GB/4 TB $24, 4 vCPU/8 GB/160 GB/5 TB
 *   $48 a month; billed per second with a monthly cap. Backups: 20% of the Droplet price weekly, 30% daily.
 * - hostinger.com/vps-hosting, 24 months up front: KVM 1 $6.49 ($155.76, renews $11.99), KVM 2 $8.99 ($215.76, renews
 *   $14.99), KVM 4 $12.99 ($311.76, renews $28.99). Free weekly backups, 30-day refund, 10 data centers.
 */
const DO_PRICING = "https://www.digitalocean.com/pricing/droplets";
const DO_BACKUPS = "https://docs.digitalocean.com/products/backups/details/pricing/";

export const DIGITALOCEAN_VS_HOSTINGER = buildHostingerPage({
  slug: "digitalocean-vs-hostinger",
  title: "DigitalOcean vs Hostinger VPS",
  shortAnswer:
    "Pick Hostinger if you want one server for the long run at a low price: KVM 2 with 2 vCPU and 8 GB of memory costs $215.76 for two years, while a 4 GB DigitalOcean Droplet costs $576. Pick DigitalOcean if you build and delete servers often, since it bills by the second and starts at $6 a month for 1 GB, or if you want managed databases and other cloud services beside it. Prices as of December 2026.",
  verdict:
    "Hostinger gives you far more memory for the money if you pay for two years. DigitalOcean is a cloud platform with no term, which matters more to developers than the price of one server.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "digitalocean",
    name: "DigitalOcean",
    shortDesc: "Cloud platform; basic Droplets from $6 a month for 1 GB, billed per second up to a monthly cap.",
    pros: ["Pay per second, with no term", "From $6 a month for a small server", "Managed databases, Kubernetes and storage beside your server"],
    cons: ["2 vCPU and 4 GB cost $24 a month", "Backups add 20% to 30% to the price", "You run the server yourself"],
    bestFor: "Developers who scale up and down",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "KVM VPS from $6.49 a month on 24 months, with 4 GB of memory and free weekly backups.",
    pros: ["8 GB of memory for $8.99 a month on KVM 2", "Free weekly backups", "30-day money-back guarantee"],
    cons: ["24 months paid up front for these prices", "KVM 2 renews at $14.99 a month", "Fewer cloud services around the server"],
    bestFor: "One long-running server at a low price",
  },
  rows: [
    ["four", "4 GB server", "Pricing", "$24 a month, 2 vCPU and 80 GB", "$6.49 a month, 1 vCPU and 50 GB"],
    ["eight", "8 GB server", "Pricing", "$48 a month, 4 vCPU and 160 GB", "$8.99 a month, 2 vCPU and 100 GB"],
    ["billing", "Billing", "Pricing", "Per second, up to a monthly cap", "24 months up front"],
    ["renewal", "After the first term", "Pricing", "Same price", "KVM 1 $11.99, KVM 2 $14.99 a month"],
    ["small", "Cheapest server", "Pricing", "$6 a month, 1 GB", "$6.49 a month, 4 GB"],
    ["backup", "Backups", "Features", "20% of the server price weekly, 30% daily", "Weekly, free"],
    ["traffic", "Traffic on an 8 GB server", "Features", "5 TB", "8 TB"],
    ["refund", "Refund", "Terms", "Stop any time; you pay for what you used", "30 days"],
  ],
  takeaways: [
    "8 GB of memory costs $48 a month at DigitalOcean and $8.99 at Hostinger on a two-year plan.",
    "DigitalOcean's 8 GB server has 4 vCPU and Hostinger's has 2, so the machines aren't equal.",
    "Hostinger's prices rise at renewal: KVM 2 goes from $8.99 to $14.99 a month, still under DigitalOcean's 4 GB price.",
    "Weekly backups are free at Hostinger. On a $24 Droplet they add $4.80 a month.",
    "DigitalOcean has no term, so a test server you delete after a day costs under a dollar.",
  ],
  costTable: [
    "| Two years of | DigitalOcean | Hostinger |",
    "| --- | --- | --- |",
    "| 4 GB of memory | $576 (2 vCPU) | $155.76 (KVM 1, 1 vCPU) |",
    "| 8 GB of memory | $1,152 (4 vCPU) | $215.76 (KVM 2, 2 vCPU) |",
    "| 16 GB of memory | $2,304 | $311.76 (KVM 4, 4 vCPU) |",
    "| Weekly backups on the 4 GB server | $115.20 | Included |",
    "",
    "*Table: list prices, December 2026, before tax. Hostinger is paid up front; DigitalOcean monthly.*",
  ],
  body: `The third and fourth years cost more at Hostinger. KVM 2 renews at $14.99 a month, or $359.76 for two years, against $1,152 for the 8 GB Droplet.

## What you manage

Both give you root access, so updates and security are your job. Hostinger adds an AI assistant that can help with setup, and ready images for cPanel, Coolify and n8n. DigitalOcean has one-click apps, an API and long documentation that many tutorials are written for.

## Growing past one server

DigitalOcean is the easier place to grow. You can add load balancers, managed databases, object storage and Kubernetes in the same account. Hostinger's VPS range stops at KVM 8 with 8 vCPU and 32 GB, which is plenty for most single projects.

## Location

Hostinger runs 10 data centers on four continents, including the US, UK, Germany, France, India, Brazil and Indonesia. Pick the one closest to your visitors when you order.`,
  picks: [
    "**Pick Hostinger KVM 1 if** you want a cheap home for one app, bot or small site.",
    "**Pick Hostinger KVM 2 if** you run several containers and need memory more than CPU.",
    "**Pick DigitalOcean if** you need servers for hours or days, or expect to change size often.",
    "**Pick DigitalOcean if** your project will need managed databases or Kubernetes.",
  ],
  closing: "See more in the [VPS hosting hub](/hub/vps-hosting).",
  faqs: [
    {
      question: "Is Hostinger cheaper than DigitalOcean?",
      answer:
        "For a server you keep, yes. 8 GB costs $215.76 for two years at Hostinger and $1,152 at DigitalOcean, though DigitalOcean's has twice the vCPU. For a few days of use, DigitalOcean is cheaper because it bills by the second.",
    },
    {
      question: "Can I pay monthly for a Hostinger VPS?",
      answer:
        "The low prices need 24 months up front: $155.76 for KVM 1 and $215.76 for KVM 2. If you want to pay month by month with no term, DigitalOcean is the simpler choice.",
    },
    {
      question: "Are backups included?",
      answer:
        "At Hostinger, weekly backups are free on every VPS plan. DigitalOcean charges 20% of the Droplet price for weekly backups and 30% for daily ones.",
    },
    {
      question: "Do I need Linux skills for either?",
      answer:
        "Yes, some. Both are self-managed, so you handle updates and security. If you'd rather not, shared hosting or a managed cloud host is a better fit.",
    },
    {
      question: "Which is better for WordPress?",
      answer:
        "Neither, for a first site. Shared WordPress hosting costs less and looks after updates for you. A VPS makes sense when you run several sites or need custom software.",
    },
  ],
  related: [
    { slug: "hetzner-vs-hostinger", title: "Hetzner vs Hostinger" },
    { slug: "hostinger-vs-n8n-cloud", title: "Hostinger vs n8n Cloud" },
  ],
  sources: [
    { name: "DigitalOcean: Droplet pricing", url: DO_PRICING, description: "Basic Droplet sizes and prices, per-second billing and monthly caps." },
    { name: "DigitalOcean: Backup pricing", url: DO_BACKUPS, description: "Weekly backups 20% and daily backups 30% of the Droplet price." },
    { name: "Hostinger: VPS hosting", url: HOSTINGER_URLS.vps, description: "KVM 1 to KVM 8 prices for 24 months, renewals, backups, data centers and refund." },
  ],
  keyFact: "8 GB of memory: $8.99 a month at Hostinger on two years, $48 at DigitalOcean with twice the vCPU.",
  winnerReason: "Hostinger for one long-running server; DigitalOcean for flexible billing and cloud services.",
  dataPoints: 30,
  metaTitle: "DigitalOcean vs Hostinger VPS: Price",
  metaDescription:
    "DigitalOcean vs Hostinger VPS in December 2026: what 4 GB and 8 GB servers cost over two years, renewals, backups, and who should pick which.",
});
