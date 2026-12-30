import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * GoDaddy vs Hostinger, 24 December 2026. Sources read that day unless dated:
 * - godaddy.com/hosting/web-hosting (read live in a browser): Economy $5.99/mo for the first 3 years (list $11.99),
 *   1 site, 25 GB, SSL free for 1 year; Deluxe $7.99 (list $16.99), 10 sites, 50 GB; daily backups, cPanel, free email,
 *   help by chat, phone or email.
 * - godaddy.com/hosting/cheap-web-hosting (copy of 19 October 2026): Economy 3-year renewal $551.63.
 * - hostinger.com/compare/hostinger-domains-vs-godaddy-domains (4 December 2026): .com renewals $19.99 and $22.99.
 */
const GD_HOSTING = "https://www.godaddy.com/hosting/web-hosting";
const GD_CHEAP = "https://www.godaddy.com/hosting/cheap-web-hosting";
const HO_DOMAINS = "https://www.hostinger.com/compare/hostinger-domains-vs-godaddy-domains";

export const GODADDY_VS_HOSTINGER = buildHostingerPage({
  slug: "godaddy-vs-hostinger",
  title: "GoDaddy vs Hostinger",
  shortAnswer:
    "Pick Hostinger for a lower bill: Premium costs $143.52 for four years with 3 websites, while GoDaddy Economy costs $215.64 for three years with 1. Pick GoDaddy if you want to phone someone for help, use cPanel, or get daily backups on the cheapest plan. A .com also renews for less at Hostinger, $19.99 a year against $22.99. Prices as of December 2026.",
  verdict:
    "Hostinger is cheaper for hosting and for renewing a .com. GoDaddy earns its higher price if you want phone support, cPanel and daily backups without moving up a plan.\n\nPrices as of December 2026, before tax.",
  a: {
    id: "godaddy",
    name: "GoDaddy",
    shortDesc: "Domain registrar and web host; Economy hosting $5.99 a month for the first three years, with phone support.",
    pros: ["Help by phone, chat or email", "Daily backups on every web hosting plan", "cPanel, which many developers already know"],
    cons: ["1 website on Economy", "SSL free for only one year on Economy", "Economy's list price is $11.99 a month"],
    bestFor: "Owners who want phone support and cPanel",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Low-cost web host and registrar; Premium $2.99 a month on 48 months with 3 websites and free SSL.",
    pros: ["$143.52 for the first four years on Premium", "3 websites on the entry plan", "Free SSL for as long as you host"],
    cons: ["Lowest price needs 48 months paid up front", "Daily backups start at Unlimited", "Phone support isn't listed"],
    bestFor: "Owners who want the lowest price",
  },
  rows: [
    ["entry", "Entry plan, first term", "Pricing", "Economy $215.64 for 36 months", "Premium $143.52 for 48 months"],
    ["websites", "Websites on the entry plan", "Features", "1", "3"],
    ["support", "Support", "Support", "24/7 by phone, chat or email", "24/7 by chat"],
    ["com", ".com renewal", "Domains", "$22.99 a year", "$19.99 a year"],
    ["mid", "Next plan up, first term", "Pricing", "Deluxe $287.64 for 36 months, 10 sites", "Unlimited $191.52 for 48 months, no set site limit"],
    ["backups", "Backups", "Features", "Daily on every plan", "Weekly on Premium, daily on Unlimited and Pro"],
    ["storage", "Storage on the entry plan", "Features", "25 GB NVMe", "20 GB SSD"],
    ["ssl", "SSL certificate", "Features", "Free for 1 year on Economy, unlimited on Deluxe", "Free on every plan"],
    ["panel", "Control panel", "Features", "cPanel", "hPanel"],
    ["guarantee", "Money-back guarantee", "Terms", "30 days", "30 days"],
  ],
  takeaways: [
    "GoDaddy Economy works out at $5.99 a month for the first three years. Hostinger Premium is $2.99 a month for the first four.",
    "Economy covers 1 website and Premium covers 3. GoDaddy Deluxe raises the limit to 10.",
    "GoDaddy backs up every plan daily. Hostinger does that from Unlimited, and weekly on Premium.",
    "Both sell a .com for $0.01 in the first year if you buy three years. After that it renews at $22.99 a year at GoDaddy and $19.99 at Hostinger.",
    "GoDaddy takes calls. Hostinger's support is by chat.",
  ],
  costTable: [
    "| What you buy | GoDaddy | Hostinger |",
    "| --- | --- | --- |",
    "| Entry hosting, first term | Economy: $215.64 for 36 months | Premium: $143.52 for 48 months |",
    "| Per month in that term | $5.99 | $2.99 |",
    "| Next plan up | Deluxe: $287.64 for 36 months | Unlimited: $191.52 for 48 months |",
    "| .com, each year after the first term | $22.99 | $19.99 |",
    "",
    "*Table: list prices, December 2026, before tax and the $0.20 yearly ICANN fee on domains.*",
  ],
  body: `Expect a jump when either plan renews. Hostinger Premium goes to $10.99 a month. GoDaddy gives Economy a list price of $11.99 a month, and in October 2026 it listed a three-year Economy renewal at $551.63, which is about $15.32 a month.

## Domains

GoDaddy and Hostinger both advertise a .com for one cent in the first year on a three-year purchase, and both include WHOIS privacy on eligible extensions. The difference is the renewal: $22.99 a year at GoDaddy and $19.99 at Hostinger, by Hostinger's own comparison of 4 December 2026. If the domain is all you need, [Cloudflare sells .com at cost](/compare/cloudflare-vs-hostinger).

## Hosting features

GoDaddy gives you cPanel, free email and daily backups on every web hosting plan. Economy's SSL certificate is free for one year, while Deluxe includes SSL for all your sites. Hostinger uses its own panel, hPanel, and includes SSL, a free domain for the first year and its AI Builder on every plan.`,
  picks: [
    "**Pick Hostinger if** price matters most, or you have two or three sites.",
    "**Pick GoDaddy Economy if** you have one site and want daily backups and a phone number to call.",
    "**Pick GoDaddy Deluxe if** you need cPanel for up to 10 sites.",
    "**Keep the domain and hosting apart if** you like your registrar; both hosts let you point a domain bought elsewhere.",
  ],
  closing: "See every host together in the [web hosting hub](/hub/web-hosting).",
  faqs: [
    {
      question: "Is Hostinger cheaper than GoDaddy?",
      answer:
        "Yes. Hostinger Premium is $143.52 for the first 48 months with 3 websites. GoDaddy Economy is $215.64 for the first 36 months with 1 website. A .com also renews at $19.99 a year at Hostinger against $22.99 at GoDaddy, as of December 2026.",
    },
    {
      question: "Is GoDaddy or Hostinger better for domains?",
      answer:
        "Both offer a .com for $0.01 in the first year on a three-year purchase with free privacy. Hostinger renews lower, at $19.99 a year against $22.99. GoDaddy's advantage is phone support.",
    },
    {
      question: "Does GoDaddy hosting include SSL?",
      answer:
        "On Economy the SSL certificate is free for one year. Deluxe and Ultimate include SSL for all your websites. Hostinger includes free SSL on every plan.",
    },
    {
      question: "Does Hostinger use cPanel?",
      answer:
        "No. Hostinger uses its own control panel, hPanel, with SSH, WP-CLI, Git and PHP version control. GoDaddy's web hosting plans use cPanel.",
    },
    {
      question: "Can I use a GoDaddy domain with Hostinger hosting?",
      answer:
        "Yes. You can keep the domain at GoDaddy and point its nameservers to Hostinger, or transfer the domain. New and recently transferred domains usually can't move for 60 days.",
    },
  ],
  related: [
    { slug: "bluehost-vs-hostinger", title: "Bluehost vs Hostinger" },
    { slug: "hostinger-vs-namecheap", title: "Hostinger vs Namecheap" },
    { slug: "cloudflare-vs-hostinger", title: "Cloudflare vs Hostinger" },
  ],
  sources: [
    { name: "GoDaddy: Web hosting", url: GD_HOSTING, description: "Economy $5.99 and Deluxe $7.99 a month for the first 3 years; limits, backups, SSL and support." },
    { name: "GoDaddy: Economy hosting", url: GD_CHEAP, description: "$215.64 for the first 3 years; 3-year renewal of $551.63 in October 2026." },
    { name: "Hostinger: Web hosting", url: HOSTINGER_URLS.hosting, description: "Premium $2.99 and Unlimited $3.99 a month on 48 months, with renewal prices." },
    { name: "Hostinger: .com prices at Hostinger and GoDaddy", url: HO_DOMAINS, description: ".com renewals of $19.99 and $22.99 a year (4 December 2026)." },
  ],
  keyFact: "GoDaddy Economy costs $5.99 a month for one website; Hostinger Premium costs $2.99 a month for three.",
  winnerReason: "Hostinger for the lower price; GoDaddy for phone support, cPanel and daily backups on every plan.",
  dataPoints: 26,
  metaTitle: "GoDaddy vs Hostinger: Hosting Costs",
  metaDescription:
    "GoDaddy vs Hostinger in December 2026: $5.99 against $2.99 a month, .com renewals at $22.99 and $19.99, backups, SSL and phone support.",
});
