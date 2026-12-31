import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Hostinger vs SiteGround, 24 December 2026. Replaces the database page, whose renewal prices
 * ($9.99 and $7.99), speed figures and 45-day refund were wrong or unsourced.
 * - world.siteground.com/llm-info (December 2026): StartUp $2.99, GrowBig $4.99, GoGeek $7.99 a month for the
 *   first 12 months; renew $17.99, $29.99, $44.99; daily backups kept 30 days; chat, ticket and phone.
 * - siteground.com/kb current rates (20 November 2026): StartUp 24 months $14.99, 1 month $24.99.
 */
const SG_INFO = "https://world.siteground.com/llm-info";
const SG_RATES = "https://www.siteground.com/kb/current-rates-shared-hosting-plans";

export const HOSTINGER_VS_SITEGROUND = buildHostingerPage({
  slug: "hostinger-vs-siteground",
  title: "Hostinger vs SiteGround",
  updatedAt: "2026-12-31T00:00:00Z",
  shortAnswer:
    "Pick Hostinger if the renewal price matters: Premium renews at $10.99 a month, against $17.99 for SiteGround StartUp. Pick SiteGround if you want daily backups kept for 30 days and phone support on every plan, and are fine with one website. For one year they cost the same: $35.88 for StartUp or for Hostinger Unlimited. Hostinger's lowest rate means paying $95.52 for 48 months. Prices as of December 2026.",
  verdict:
    "SiteGround includes daily backups and phone support on every plan. For one year the two cost the same. If you pay for four years at once, Hostinger Premium costs $95.52, against $683.52 for four years of StartUp.\n\nPrices as of December 2026, before tax. Hostinger's are sale prices for the first term.",
  a: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Low-cost web host; Premium $1.99 a month on 48 months for 3 websites, renewing at $10.99.",
    pros: ["$95.52 for the first four years on Premium", "Renews lower than SiteGround on every tier", "3 websites on the entry plan"],
    cons: ["Lowest price needs 48 months paid up front", "Daily backups start at Unlimited", "No phone support"],
    bestFor: "Owners who want a low price for years",
  },
  b: {
    id: "siteground",
    name: "SiteGround",
    shortDesc: "WordPress-focused host; StartUp $2.99 a month for the first 12 months, renewing at $17.99.",
    pros: ["Daily backups kept 30 days on every plan", "Phone, chat and ticket support on every plan", "First year of StartUp costs $35.88"],
    cons: ["StartUp renews at $17.99 a month", "1 website and 10 GB on StartUp", "GrowBig renews at $29.99 a month"],
    bestFor: "Owners who value support and backups",
  },
  rows: [
    ["renewal", "Entry plan renewal", "Pricing", "Premium $10.99 a month", "StartUp $17.99 a month"],
    ["first", "Entry plan, first term", "Pricing", "$95.52 for 48 months", "$35.88 for 12 months"],
    ["backups", "Backups", "Features", "Weekly on Premium, daily on Unlimited and Pro", "Daily on every plan, kept 30 days"],
    ["support", "Support", "Support", "24/7 by chat, and email; no phone", "24/7 by phone, chat and ticket"],
    ["four-years", "Four years on the entry plan", "Pricing", "$95.52", "$683.52"],
    ["mid", "Unlimited-sites plan", "Pricing", "Unlimited $2.99 on 48 months or 12, renews $16.99", "GrowBig $4.99 for 12 months, renews $29.99"],
    ["websites", "Websites on the entry plan", "Features", "3", "1"],
    ["storage", "Storage on the entry plan", "Features", "20 GB SSD", "10 GB"],
    ["domain", "Free domain", "Features", "First year", "First year, for a new domain"],
    ["guarantee", "Money-back guarantee", "Terms", "30 days", "30 days"],
  ],
  takeaways: [
    "SiteGround StartUp costs $35.88 for the first year, then $215.88 a year.",
    "Hostinger Premium costs $95.52 for the first four years, then $131.88 a year.",
    "For the first 12 months, Hostinger Unlimited costs $35.88 too, with daily backups and no set website limit. It then renews at $16.99 a month.",
    "SiteGround backs up every plan daily and keeps copies for 30 days. Hostinger Premium is weekly; Unlimited and Pro are daily.",
    "SiteGround takes phone calls on every plan, in English. Hostinger has no phone support: you reach it by chat, WhatsApp or email.",
    "SiteGround lowers its regular price for longer terms: StartUp is $14.99 a month if you prepay 24 months.",
  ],
  costTable: [
    "| Entry plan | Hostinger Premium | SiteGround StartUp |",
    "| --- | --- | --- |",
    "| Paid today for the advertised price | $95.52 (48 months) | $35.88 (12 months) |",
    "| Year two | Already paid | $215.88 |",
    "| Four-year total | $95.52 | $683.52 |",
    "| Each year after the first term | $131.88 | $215.88 |",
    "",
    "*Table: list prices, December 2026, before tax. SiteGround's total is one year at $2.99 a month and three at $17.99. Hostinger's are sale prices for the first term, as of December 31.*",
  ],
  body: `## Plans side by side

The entry plans differ in size, not only in price. Hostinger Premium covers 3 websites with 20 GB. StartUp covers 1 website with 10 GB. For more sites, Hostinger Unlimited renews at $16.99 a month and SiteGround GrowBig at $29.99; both lift the website limit and include 50 GB.

## Backups and support

This is where SiteGround earns its price. Every plan has daily backups with 30 days of copies, and you can reach support by phone, chat or ticket at any hour. With Hostinger you need Unlimited or Pro for daily backups, and it has no phone support.

## Which costs less for you

If you plan to move or close the site within a year, price doesn't decide it: SiteGround StartUp and Hostinger Unlimited both cost $35.88 for 12 months. If the site will be around for longer, Hostinger is cheaper, either with Premium at $95.52 for four years on day one, or because its plans renew for less.

## Past security incidents

In August 2019 someone got into a Hostinger server and, through it, a client database covering about 14 million users, with usernames, first names, email and IP addresses, and hashed passwords. Hostinger reset all client passwords and says that it stores no card data and that customers' websites were untouched. In 2026 attackers used flaws nobody knew about in LiteSpeed, its web server software, to take over two of its shared web hosting servers, one in Brazil in September and one in Phoenix in November. Hostinger says the attacker in Phoenix ran code or read credentials on about 400 accounts. It says it restored the affected websites from backups and installed LiteSpeed's fixes on all its shared hosting servers.`,
  picks: [
    "**Pick Hostinger Premium if** you will keep the site for years and can pay $95.52 up front.",
    "**Pick SiteGround if** you want phone support and 30 days of daily backups without choosing a higher plan.",
    "**Pick SiteGround StartUp for one year if** you're testing a single site and want to be able to call.",
    "**Pick Hostinger Unlimited if** you want daily backups and several sites for less.",
  ],
  closing: "See [Bluehost vs Hostinger](/compare/bluehost-vs-hostinger) or the full [web hosting hub](/hub/web-hosting).",
  faqs: [
    {
      question: "Is Hostinger cheaper than SiteGround?",
      answer:
        "After the first year, yes. For the first 12 months, SiteGround StartUp and Hostinger Unlimited both cost $35.88. StartUp then costs $215.88 a year and Unlimited $203.88. Hostinger Premium is $95.52 for 48 months, then $131.88 a year. Hostinger's first-term prices are sale prices from December 2026.",
    },
    {
      question: "How much does SiteGround cost after the first year?",
      answer:
        "On a 12-month renewal, StartUp is $17.99 a month, GrowBig $29.99 and GoGeek $44.99 as of December 2026. Prepaying StartUp for 24 months lowers it to $14.99 a month.",
    },
    {
      question: "Which has better backups?",
      answer:
        "SiteGround on the entry plan: daily backups kept for 30 days. Hostinger Premium has weekly backups, and daily ones come with Unlimited and Pro.",
    },
    {
      question: "Does SiteGround have phone support?",
      answer:
        "Yes. SiteGround offers 24/7 support by phone, live chat and ticket on its shared plans. Calls are in English only, and SiteGround may send you to another channel for complex problems. Hostinger has no phone support: you reach it by chat at any hour, or by email and WhatsApp.",
    },
    {
      question: "Can I get my money back?",
      answer: "Both offer a 30-day money-back guarantee on shared hosting plans.",
    },
  ],
  related: [
    { slug: "bluehost-vs-hostinger", title: "Bluehost vs Hostinger" },
    { slug: "godaddy-vs-hostinger", title: "GoDaddy vs Hostinger" },
    { slug: "cloudways-vs-hostinger", title: "Cloudways vs Hostinger" },
  ],
  sources: [
    { name: "Hostinger: Web hosting", url: HOSTINGER_URLS.hosting, description: "Premium $1.99 and Unlimited $2.99 a month on 48 months; renewals, backups and limits." },
    { name: "Hostinger: Ecommerce plans", url: HOSTINGER_URLS.ecommerce, description: "Unlimited $35.88 for the first 12 months." },
    { name: "Hostinger: 2019 security incident", url: "https://www.hostinger.com/blog/security-incident-what-you-need-to-know/", description: "What was accessed in August 2019 and what Hostinger did." },
    { name: "Hostinger: Phoenix server incident", url: "https://www.hostinger.com/blog/phoenix-server-incident-2026/", description: "What the attacker did in November 2026, how many accounts were affected and what Hostinger did." },
    { name: "Hostinger: LiteSpeed attack in Brazil", url: "https://www.hostinger.com/blog/litespeed-zero-day-2026/", description: "The attack on one shared hosting server in September 2026." },
    { name: "SiteGround: Plans and prices", url: SG_INFO, description: "StartUp, GrowBig and GoGeek first-year and renewal prices, backups and support (December 2026)." },
    { name: "SiteGround: Current shared hosting rates", url: SG_RATES, description: "Regular prices for 1, 12 and 24 months." },
  ],
  keyFact: "Over four years, Hostinger Premium costs $95.52 and SiteGround StartUp $683.52.",
  winnerReason: "Hostinger for the price over several years; SiteGround for daily backups and phone support on every plan.",
  dataPoints: 28,
  metaTitle: "Hostinger vs SiteGround: 4-Year Cost",
  metaDescription:
    "Hostinger vs SiteGround: what each costs for one year and over four, how much the price rises at renewal, daily backups and phone support.",
});
