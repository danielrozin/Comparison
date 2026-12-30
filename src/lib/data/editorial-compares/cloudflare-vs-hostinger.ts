import { buildHostingerPage, HOSTINGER_URLS } from "./hostinger-facts";

/**
 * Cloudflare vs Hostinger for domains, 24 December 2026.
 * - cloudflare.com registrar pages: registry's wholesale price, no markup, privacy included.
 * - developers.cloudflare.com/registrar/faq: Cloudflare nameservers required; fees non-refundable.
 * - Verisign Q1 2026 results: .com wholesale fee $10.97 from 1 November 2026 (Cloudflare's price is that fee).
 */
const CF_COM = "https://www.cloudflare.com/application-services/products/registrar/buy-com-domains/";
const CF_FAQ = "https://developers.cloudflare.com/registrar/faq/";
const VERISIGN = "https://investor.verisign.com/news-releases/news-release-details/verisign-reports-first-quarter-2026-results";

export const CLOUDFLARE_VS_HOSTINGER = buildHostingerPage({
  slug: "cloudflare-vs-hostinger",
  title: "Cloudflare vs Hostinger",
  shortAnswer:
    "Pick Cloudflare to keep a .com for years: it sells domains at the registry's price, $10.97 a year for .com since November 2026, against $19.99 to renew at Hostinger. Pick Hostinger if you need the website too, because it sells hosting, email and a site builder with the domain. The catch at Cloudflare is that your domain must use Cloudflare's nameservers. Prices as of December 2026.",
  verdict:
    "Cloudflare is the cheaper home for a domain and Hostinger is the simpler home for a whole website. You can use both: register at Cloudflare and point the DNS records at Hostinger.\n\nPrices as of December 2026, before tax and the $0.20 yearly ICANN fee.",
  a: {
    id: "cloudflare",
    name: "Cloudflare",
    shortDesc: "Network and security company whose registrar sells domains at cost; .com $10.97 a year plus the ICANN fee.",
    pros: ["Registry price with no markup", "Same price every year", "Privacy, DNSSEC and DNS included"],
    cons: ["You must use Cloudflare's nameservers", "Registration fees aren't refundable", "No shared web hosting or mailboxes"],
    bestFor: "Keeping domains for the lowest yearly cost",
  },
  b: {
    id: "hostinger",
    name: "Hostinger",
    shortDesc: "Web host and registrar; .com $39.99 for the first three years, then $19.99 a year.",
    pros: ["Domain, hosting, email and AI Builder in one account", "Free domain for the first year with hosting plans", "Privacy included"],
    cons: [".com renews at $19.99 a year", "The $0.01 first year needs a 3-year term", "Hosting prices rise at renewal"],
    bestFor: "Building a site and buying its domain together",
  },
  rows: [
    ["renew", ".com per year after the first term", "Domains", "$10.97", "$19.99"],
    ["first", ".com first year", "Domains", "$10.97", "$0.01 on a 3-year term"],
    ["ns", "Nameservers", "Domains", "Cloudflare's only", "Your choice"],
    ["hosting", "Website hosting", "Features", "Developer platform, no shared hosting plans", "From $2.99 a month on 48 months"],
    ["three", ".com for three years", "Domains", "$32.91", "$39.99"],
    ["five", ".com for five years", "Domains", "$54.85", "$79.97"],
    ["privacy", "WHOIS privacy", "Domains", "Included", "Included"],
    ["dnssec", "DNSSEC", "Domains", "One click, free", "Not compared here"],
  ],
  takeaways: [
    "Cloudflare charges the registry's price with no markup. For .com that is $10.97 a year since 1 November 2026.",
    "Hostinger's .com costs $39.99 for the first three years and $19.99 a year after.",
    "Over five years the same .com costs $54.85 at Cloudflare and $79.97 at Hostinger.",
    "A domain at Cloudflare must use Cloudflare's nameservers. To change that, you transfer it away.",
    "Hostinger hosting plans include a domain free for the first year.",
  ],
  costTable: [
    "| .com cost | Cloudflare | Hostinger |",
    "| --- | --- | --- |",
    "| Year one | $10.97 | $0.01, with a 3-year purchase |",
    "| Three years | $32.91 | $39.99 |",
    "| Five years | $54.85 | $79.97 |",
    "| Each year after | $10.97 | $19.99 |",
    "",
    "*Table: December 2026, before tax and the $0.20 yearly ICANN fee. Cloudflare figures use Verisign's $10.97 wholesale fee.*",
  ],
  body: `The registry can raise its fee, and Cloudflare passes any change on. That is what happened in November 2026, when Verisign's .com fee went from $10.26 to $10.97.

## The nameserver rule

Every domain registered at Cloudflare uses Cloudflare's nameservers. For most owners that is fine, because you can still point the domain at any host by editing its DNS records. It matters if a host asks you to switch nameservers to its own.

## When you also need a website

Cloudflare has tools for developers, but no shared hosting plan with mailboxes and a control panel. Hostinger sells hosting from $2.99 a month on 48 months, with a domain for the first year, mailboxes for the first year and its AI Builder. If you take the free domain, compare its $19.99 renewal with moving it to Cloudflare later.`,
  picks: [
    "**Pick Cloudflare if** you own several domains or plan to keep one for years.",
    "**Pick Hostinger if** you want the domain, hosting and email in one place.",
    "**Use both if** you want Cloudflare's price and Hostinger's hosting: keep the domain at Cloudflare and add Hostinger's DNS records.",
    "**Avoid Cloudflare Registrar if** you need to use another company's nameservers.",
  ],
  closing: "See more registrars in the [domain registrar hub](/hub/domain-registrars).",
  faqs: [
    {
      question: "Is Cloudflare cheaper than Hostinger for domains?",
      answer:
        "Yes, over time. Cloudflare sells .com at the registry's $10.97 a year, and Hostinger renews it at $19.99. Three years cost $32.91 and $39.99, before the ICANN fee, as of December 2026.",
    },
    {
      question: "Can I use a Cloudflare domain with Hostinger hosting?",
      answer:
        "Yes. Keep the domain on Cloudflare's nameservers and add the DNS records Hostinger gives you for your site and email.",
    },
    {
      question: "Can I change nameservers on Cloudflare Registrar?",
      answer:
        "No. Domains registered at Cloudflare must use Cloudflare's nameservers. You can delegate a subdomain, or transfer the domain to another registrar.",
    },
    {
      question: "Does Cloudflare offer web hosting?",
      answer:
        "Not shared hosting with mailboxes and a control panel. It has a platform for developers to deploy sites and apps. Hostinger sells shared hosting from $2.99 a month on a 48-month plan.",
    },
    {
      question: "Is WHOIS privacy free at both?",
      answer: "Yes. Cloudflare redacts personal details by default, and Hostinger includes domain privacy protection.",
    },
  ],
  related: [
    { slug: "hostinger-vs-namecheap", title: "Hostinger vs Namecheap" },
    { slug: "godaddy-vs-hostinger", title: "GoDaddy vs Hostinger" },
  ],
  sources: [
    { name: "Cloudflare: Buy .com domains", url: CF_COM, description: "Registry price with no markup; WHOIS privacy included." },
    { name: "Cloudflare: Registrar FAQ", url: CF_FAQ, description: "Cloudflare nameservers required; fees are non-refundable; transfer rules." },
    { name: "Verisign: First quarter 2026 results", url: VERISIGN, description: ".com wholesale fee rises from $10.26 to $10.97 on 1 November 2026." },
    { name: "Hostinger: .com domains", url: HOSTINGER_URLS.com, description: "$0.01 first year on a 3-year term ($39.99), renewal $19.99 a year." },
    { name: "Hostinger: Web hosting", url: HOSTINGER_URLS.hosting, description: "Premium from $2.99 a month on 48 months, with a domain for the first year." },
  ],
  keyFact: "A .com costs $10.97 a year at Cloudflare and renews at $19.99 at Hostinger.",
  winnerReason: "Cloudflare for the lowest yearly price; Hostinger for a domain, hosting and email together.",
  dataPoints: 20,
  metaTitle: "Cloudflare vs Hostinger for Domains",
  metaDescription:
    "Cloudflare vs Hostinger for domains in December 2026: .com at $10.97 a year or $19.99 at renewal, the nameserver rule, and when you need hosting.",
});
