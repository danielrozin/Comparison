import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger vs Namecheap, 24 December 2026.
 * - namecheap.com/domains/registration/gtld/com: .com $12.08 on sale (regular $15.98), $6.48 with the new-customer
 *   code, renews $19.98; privacy free. Price list changed 1 November 2026.
 * - namecheap.com/hosting: Stellar $2.28, 3 sites, 20 GB, 30 mailboxes; Stellar Plus $2.98.
 * - namecheap.com knowledge base (19 May 2026): renewals Stellar $55.88, Plus $85.44, Business $128.88 a year.
 */
const NC_COM = "https://www.namecheap.com/domains/registration/gtld/com/";
const NC_HOSTING = "https://www.namecheap.com/hosting/";
const NC_RENEWALS = "https://www.namecheap.com/support/knowledgebase/article.aspx/10780/22/shared-hosting-pricing-changes-may-2026/";

export const HOSTINGER_VS_NAMECHEAP = buildHostingerPage({
  slug: "hostinger-vs-namecheap",
  title: "Hostinger vs Namecheap",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "For a .com alone, they renew within a cent of each other: $19.99 a year at Hostinger and $19.98 at Namecheap. Pick Hostinger if you want weekly backups with the entry plan, or the slightly lower price for three years bought at once, $39.99 against $44.04. Pick Namecheap if you want to pay one year at a time, or want cheap hosting that stays cheap: Stellar renews at $55.88 a year against $131.88 for Hostinger Premium. Prices as of December 2026.",
  verdict:
    "Domain renewals are a draw. Hostinger is $4 cheaper if you commit to three years of a .com, and gives you weekly backups with your hosting. Namecheap's basic hosting costs less than half as much to renew.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Web host and registrar; .com $39.99 for the first three years, Premium hosting $1.99 a month on 48 months.",
    pros: ["Three years of .com for $39.99", "Free WHOIS privacy", "Weekly backups with the entry plan"],
    cons: ["The $0.01 first year needs a 3-year term", "Premium hosting renews at $131.88 a year", "2 mailboxes per site on Premium, free for one year"],
    bestFor: "Building a site and buying its domain together",
  },
  b: {
    id: "namecheap",
    name: "Namecheap",
    shortDesc: "Domain registrar with low-cost hosting; .com $12.08 on sale, Stellar hosting renews at $55.88 a year.",
    pros: ["Stellar hosting renews at $55.88 a year", "Buy a .com one year at a time", "30 mailboxes on the entry hosting plan"],
    cons: ["Backups on Stellar aren't guaranteed", "The $6.48 .com is for new customers only", "SSL with hosting is free for one year only"],
    bestFor: "Low renewals and paying yearly",
  },
  rows: [
    ["com-renew", ".com renewal", "Domains", "$19.99 a year", "$19.98 a year"],
    ["com-first", ".com first year", "Domains", "$0.01 on a 3-year term", "$12.08 on sale, $6.48 for new customers"],
    ["com-three", ".com for three years", "Domains", "$39.99 at once", "$44.04 at once, $52.04 paid yearly"],
    ["host-renew", "Entry hosting renewal", "Hosting", "$131.88 a year", "$55.88 a year"],
    ["host-first", "Entry hosting, first term", "Hosting", "Premium $1.99 a month on 48 months", "Stellar $2.28 a month billed yearly, after 30 free days"],
    ["websites", "Websites on the entry plan", "Hosting", "3", "3"],
    ["storage", "Storage on the entry plan", "Hosting", "20 GB SSD", "20 GB SSD"],
    ["mail", "Mailboxes on the entry plan", "Hosting", "2 per website, free for one year", "30"],
    ["privacy", "WHOIS privacy", "Domains", "Free", "Free"],
  ],
  takeaways: [
    "A .com renews at $19.99 a year at Hostinger and $19.98 at Namecheap.",
    "Hostinger's $0.01 first year only applies when you buy three years, which comes to $39.99. Three years at once cost $44.04 at Namecheap.",
    "Namecheap sells a .com for $12.08 on sale, or $6.48 with its new-customer code, one per household.",
    "Namecheap Stellar hosting renews at $55.88 a year. Hostinger Premium renews at $131.88.",
    "Both entry hosting plans cover 3 websites with 20 GB of storage.",
  ],
  costTable: [
    "| What you buy | Hostinger | Namecheap |",
    "| --- | --- | --- |",
    "| .com, year one only | $0.01, with a 3-year purchase | $12.08 on sale |",
    "| .com, three years at once | $39.99 | $44.04 |",
    "| .com, five years | $79.97 (three at once, then two renewals) | $76.00 (at once) |",
    "| Entry hosting, renewal per year | $131.88 (Premium) | $55.88 (Stellar) |",
    "",
    "*Table: list prices, December 2026, before tax and the $0.20 yearly ICANN fee. Namecheap totals use the sale price for year one. Paid one year at a time, three years at Namecheap come to $52.04.*",
  ],
  body: `## Buying the domain

If you know you'll keep the name for three years, Hostinger is $4 cheaper. For five years, Namecheap comes out ahead if you pay it all at once. If you're unsure, Namecheap lets you pay for one year. Both include WHOIS privacy at no charge. Neither is the cheapest place to keep a .com: [Cloudflare sells it at cost](/compare/cloudflare-vs-hostinger).

## Buying hosting

Stellar and Premium look alike on paper, with 3 websites and 20 GB each. Namecheap wins on price after the first term and gives you 30 mailboxes. Both include an AI website builder. Hostinger adds weekly backups. Both include a domain for the first year. On Namecheap, sites on Stellar are copied about twice a week without a guarantee. Its AutoBackup service comes with Stellar Plus, which lifts the website limit and renews at $85.44 a year. Neither company has phone support: both answer by chat at any hour, and by email.

## Past security incidents

In August 2019 someone got into a Hostinger server and, through it, a client database covering about 14 million users, with usernames, first names, email and IP addresses, and hashed passwords. Hostinger reset all client passwords and says that it stores no card data and that customers' websites were untouched. In 2026 attackers used flaws nobody knew about in LiteSpeed, its web server software, to take over two of its shared web hosting servers, one in Brazil in September and one in Phoenix in November. Hostinger says the attacker in Phoenix ran code or read credentials on about 400 accounts. It says it restored the affected websites from backups and installed LiteSpeed's fixes on all its shared hosting servers.

In February 2018 Namecheap closed a gap in the DNS servers of its shared hosting, which had let customers add subdomains of other people's domains to their own accounts. Namecheap says 12 domains were affected and that its domain business was not.`,
  picks: [
    "**Pick Hostinger if** you're starting a site now and will buy the domain for three years.",
    "**Pick Namecheap if** you want one-year domains or hosting that renews at $55.88 a year.",
    "**Pick Namecheap Stellar Plus if** you host many small sites and want backups included.",
    "**Pick Hostinger Unlimited if** you want daily backups.",
  ],
  closing: "For more registrars, see the [domain registrar hub](/hub/domain-registrars).",
  faqs: [
    {
      question: "Is Hostinger or Namecheap cheaper for domains?",
      answer:
        "For three years of a .com bought at once, Hostinger, by a little: $39.99 against $44.04. For five years at once, Namecheap charges $76.00. For a single year, Namecheap, because Hostinger's $0.01 price needs a three-year purchase. Renewals are $19.99 and $19.98 a year as of December 2026.",
    },
    {
      question: "Is Namecheap hosting cheaper than Hostinger?",
      answer:
        "At renewal, yes. Namecheap Stellar renews at $55.88 a year and Hostinger Premium at $131.88. Both cover 3 websites with 20 GB of storage.",
    },
    {
      question: "Do Hostinger and Namecheap include WHOIS privacy?",
      answer: "Yes. Both include domain privacy free on eligible extensions, including .com.",
    },
    {
      question: "Why did .com prices go up?",
      answer:
        "Verisign, which runs .com, raised its wholesale fee from $10.26 to $10.97 a year on 1 November 2026. Namecheap changed its .com prices the same day.",
    },
    {
      question: "Can I keep my domain at Namecheap and host with Hostinger?",
      answer:
        "Yes. Point the domain's nameservers to Hostinger in your Namecheap account. You don't need to transfer it.",
    },
  ],
  related: [
    { slug: "cloudflare-vs-hostinger", title: "Cloudflare vs Hostinger" },
    { slug: "godaddy-vs-hostinger", title: "GoDaddy vs Hostinger" },
    { slug: "bluehost-vs-hostinger", title: "Bluehost vs Hostinger" },
  ],
  sources: [
    { name: "Hostinger: .com domains", url: HOSTINGER_URLS.com, description: "$0.01 first year on a 3-year term ($39.99), renewal $19.99 a year, privacy included." },
    { name: "Namecheap: .com domains", url: NC_COM, description: "$12.08 on sale, $6.48 for new customers, $44.04 for three years, $76.00 for five, renewal $19.98 a year, privacy included." },
    { name: "Hostinger: Web hosting", url: HOSTINGER_URLS.hosting, description: "Premium $1.99 a month on 48 months, renewing at $10.99." },
    { name: "Hostinger: 2019 security incident", url: "https://www.hostinger.com/blog/security-incident-what-you-need-to-know/", description: "What was accessed in August 2019 and what Hostinger did." },
    { name: "Hostinger: Phoenix server incident", url: "https://www.hostinger.com/blog/phoenix-server-incident-2026/", description: "What the attacker did in November 2026, how many accounts were affected and what Hostinger did." },
    { name: "Hostinger: LiteSpeed attack in Brazil", url: "https://www.hostinger.com/blog/litespeed-zero-day-2026/", description: "The attack on one shared hosting server in September 2026." },
    { name: "Namecheap: 2018 hosting breach", url: "https://www.namecheap.com/blog/update-recent-hosting-breach/", description: "What went wrong with shared hosting DNS and how many domains were affected." },
    { name: "Namecheap: Hosting plans", url: NC_HOSTING, description: "Stellar and Stellar Plus prices, websites, storage and mailboxes." },
    { name: "Namecheap: Hosting renewal prices", url: NC_RENEWALS, description: "Stellar $55.88, Stellar Plus $85.44 and Stellar Business $128.88 a year." },
    { name: "Verisign: First quarter 2026 results", url: "https://investor.verisign.com/news-releases/news-release-details/verisign-reports-first-quarter-2026-results", description: ".com wholesale fee rises from $10.26 to $10.97 on 1 November 2026." },
  ],
  keyFact: "A .com renews at $19.99 a year at Hostinger and $19.98 at Namecheap.",
  winnerReason: "Hostinger for a three-year .com and a richer hosting plan; Namecheap for yearly billing and low hosting renewals.",
  dataPoints: 27,
  metaTitle: "Hostinger vs Namecheap: Real Prices",
  metaDescription:
    "Hostinger vs Namecheap: what a .com costs for one, three and five years, what hosting costs at renewal, and what the entry plans include.",
});
