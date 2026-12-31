// GoDaddy vs Namecheap (/compare/godaddy-vs-namecheap), checked Dec 31, 2026.
//
// The page put a .com renewal at $8.99 and $8.88 a year. It is $22.99 and $19.98. It
// charged GoDaddy for privacy that comes free, promised a free email plan at Namecheap,
// and leaned on star ratings, domain counts and complaint shares without a source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const GD_COM = "https://www.godaddy.com/tlds/com-domain";
const GD_RENEWAL = "https://developer.godaddy.com/en/pricing/domains";
const GD_PRICING = "https://www.godaddy.com/pricing";
const GD_PRIVACY = "https://www.godaddy.com/help/what-is-domain-privacy-41145";
const GD_HOSTING = "https://www.godaddy.com/hosting/web-hosting";
const GD_ECONOMY = "https://www.godaddy.com/hosting/cheap-web-hosting";
const GD_FTC = "https://www.ftc.gov/news-events/news/press-releases/2025/05/ftc-finalizes-order-godaddy-over-data-security-failures";
const NC_COM = "https://www.namecheap.com/domains/registration/gtld/com/";
const NC_SHARED = "https://www.namecheap.com/hosting/shared/";
const NC_RENEWAL =
  "https://www.namecheap.com/support/knowledgebase/article.aspx/10780/22/shared-hosting-pricing-changes-may-2026/";
const NC_PHONE = "https://www.namecheap.com/support/knowledgebase/article.aspx/487/5/do-you-provide-phone-support/";

const GD_FIRST = "$0.01, only if you buy three years";
const NC_FIRST = "$12.08 on sale for one year, or $6.48 with a new-customer code";
const GD_RENEWS = "$22.99 a year";
const NC_RENEWS = "$19.98 a year";
const PRIVACY_TEXT = "Free on eligible domains, including .com";
const GD_PHONE = "Yes, day and night, along with chat";
const NC_PHONE_TEXT = "No; chat day and night, and email";
const GD_MAIL = "Free email with web hosting";
const NC_MAIL = "30 mailboxes with Stellar hosting, no limit on the higher plans";
const GD_HOST = "Economy: $215.64 for the first three years, then listed at $551.63 for three more; one website";
const NC_HOST = "Stellar: $2.28 a month billed yearly after 30 free days, then $55.88 a year; three websites";
const FTC =
  "In May 2025 the US Federal Trade Commission finalized an order that makes GoDaddy run a full security program for its web hosting. It settles the agency's allegations that lax security had led to several data breaches.";

export const GODADDY_VS_NAMECHEAP: Record<string, CompareContentOverride> = {
  "godaddy-vs-namecheap": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "GoDaddy vs Namecheap: .com Prices, Renewals, Support",
    metaDescription:
      "GoDaddy vs Namecheap: what a .com costs to buy and to renew, whether privacy is free, how their entry hosting compares, and who takes phone calls.",
    shortAnswer:
      "Pick Namecheap if price decides: a .com renews at $19.98 a year against $22.99 at GoDaddy, and you can buy a single year at a time. Pick GoDaddy if you want to call someone for help. Its $0.01 first year needs a three-year purchase, which comes to $45.99. Namecheap charges $44.04 for three years at once. Both include domain privacy for free. Prices as of December 2026.",
    verdict:
      "Choose Namecheap if you want the lower renewal, a domain for one year at a time, or cheap basic hosting. Choose GoDaddy if phone support matters to you, or if you want hosting with daily backups on the cheapest plan. For a domain alone, the difference is about $3 a year once the first term is over.",
    quickAnswerTldr:
      "Namecheap renews a .com for less, $19.98 a year against $22.99, and its basic hosting is cheaper too. GoDaddy has phone support, and Namecheap doesn't. Privacy is free at both.",
    quickAnswerKeyFact: "A .com renews at $22.99 a year at GoDaddy and $19.98 at Namecheap, as of December 2026.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "Namecheap for the lower prices; GoDaddy for phone support.",

    keyDifferences: {
      "Domain Renewal Price (as of 2026)": {
        label: ".com Renewal Price",
        entityAValue: GD_RENEWS,
        entityBValue: NC_RENEWS,
        winner: "b",
      },
      // Domain counts had no source and don't help anyone choose.
      "Market Share - Domains Under Management (2025)": {
        label: ".com for Three Years, Bought at Once",
        entityAValue: "$45.99",
        entityBValue: "$44.04 ($12.08, then $15.98 for each of the other two years)",
        winner: "b",
      },
      "WHOIS Privacy Protection": { entityAValue: PRIVACY_TEXT, entityBValue: PRIVACY_TEXT, winner: "tie" },
      "Introductory .COM Price (First Year)": { entityAValue: GD_FIRST, entityBValue: NC_FIRST, winner: "tie" },
      "Email Hosting Included": { label: "Email With Web Hosting", entityAValue: GD_MAIL, entityBValue: NC_MAIL, winner: "tie" },
      "Website Builder Pricing (Monthly)": {
        label: "Entry Web Hosting Plan",
        entityAValue: GD_HOST,
        entityBValue: NC_HOST,
        winner: "b",
      },
      "Customer Satisfaction Rating (Trustpilot 2025)": {
        label: "Phone Support",
        entityAValue: GD_PHONE,
        entityBValue: NC_PHONE_TEXT,
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "introductory-com-price-first-year-",
      "domain-renewal-cost-com-2026-",
      "website-builder-base-tier",
      "free-email-tier",
      "24-7-phone-support",
    ],
    attributeNames: {
      "domain-renewal-cost-com-2026-": ".com Renewal Price",
      "website-builder-base-tier": "Backups on the Entry Hosting Plan",
      "free-email-tier": "Email With Web Hosting",
      "24-7-phone-support": "Phone Support",
    },
    attributeUnits: {
      "introductory-com-price-first-year-": null,
      "domain-renewal-cost-com-2026-": null,
      "website-builder-base-tier": null,
      "free-email-tier": null,
      "24-7-phone-support": null,
    },
    attributes: {
      "introductory-com-price-first-year-": {
        GoDaddy: { valueText: GD_FIRST, valueNumber: null, winner: false },
        Namecheap: { valueText: NC_FIRST, valueNumber: null, winner: false },
      },
      "domain-renewal-cost-com-2026-": {
        GoDaddy: { valueText: GD_RENEWS, valueNumber: 22.99, winner: false },
        Namecheap: { valueText: NC_RENEWS, valueNumber: 19.98, winner: true },
      },
      "website-builder-base-tier": {
        GoDaddy: { valueText: "Daily, on every web hosting plan", valueNumber: null, winner: true },
        Namecheap: {
          valueText: "About twice a week and not guaranteed on Stellar; automatic backups from Stellar Plus",
          valueNumber: null,
          winner: false,
        },
      },
      "free-email-tier": {
        GoDaddy: { valueText: GD_MAIL, winner: false },
        Namecheap: { valueText: NC_MAIL, winner: false },
      },
      "24-7-phone-support": {
        GoDaddy: { valueText: GD_PHONE, winner: true },
        Namecheap: { valueText: NC_PHONE_TEXT, winner: false },
      },
    },

    entityText: {
      GoDaddy: {
        shortDesc: "Domain registrar and web host with phone support; a .com renews at $22.99 a year",
        bestFor: "People who want to call someone, and hosting with daily backups on the cheapest plan",
      },
      Namecheap: {
        shortDesc: "Domain registrar with low-cost hosting and support by chat; a .com renews at $19.98 a year",
        bestFor: "People who want the lower renewal price and are happy with chat support",
      },
    },
    prosCons: {
      GoDaddy: {
        "Massive market share with 20+ million domains under management (2025)": "Domains, hosting, a website builder and email in one account",
        "Extremely competitive intro pricing ($0.99 for .COM first year) to acquire customers":
          "A .com for $0.01 in the first year if you buy three years",
        "Comprehensive ecosystem: hosting, email, website builder, security, and e-commerce tools":
          "Daily backups and cPanel on the web hosting plans",
        "24/7 phone support across all time zones": "Help by phone and chat, day and night",
        "Strong brand recognition and heavy marketing presence": "Domain privacy is free on eligible domains, including .com",
        "Renewal prices average $8.99/year, often 3-5x higher than intro rates (renewal sticker shock)":
          "A .com renews at $22.99 a year, about $3 more than at Namecheap",
        "WHOIS privacy protection costs $1.99/year extra; not included":
          "The SSL certificate on Economy hosting is free for one year, then $119.99 a year",
        "Known for aggressive upselling and pre-checked add-ons during checkout":
          "Economy hosting covers one website, and its next three years are listed at $551.63",
        "Customer satisfaction is low at 2.8/5 stars on Trustpilot (22,000+ reviews) due to billing practices": FTC,
      },
      Namecheap: {
        "Free WHOIS privacy protection included on all domains (vs. GoDaddy's $1.99/year charge)":
          "Domain privacy is free for life on eligible domains, including .com",
        "Renewal prices average $8.88/year—nearly identical to intro pricing, no surprise renewals": "A .com renews at $19.98 a year",
        "Website builder at $2.88–$8.88/month is 50% cheaper than GoDaddy's comparable tier":
          "Stellar hosting renews at $55.88 a year and covers three websites",
        "Namecheap Email Basic (free tier) included; higher tiers start at affordable rates": "30 mailboxes come with Stellar hosting",
        "Strong customer satisfaction at 4.2/5 stars on Trustpilot (15,000+ reviews); known for transparent, no-tricks billing":
          "You can buy a .com for one year, on sale at $12.08",
        "Smaller market share with 3+ million domains vs. GoDaddy's 20+ million": "The SSL certificates that come with hosting are free for one year",
        "Less comprehensive ecosystem for enterprise users needing deep integration of hosting, SSL, and advanced security tools":
          "Backups on Stellar hosting run about twice a week and are not guaranteed",
        "Phone support availability is more limited than GoDaddy (email and chat primary channels)": "No phone support",
      },
    },

    fanoutFaqs: [
      {
        question: "Has GoDaddy had security problems?",
        answer: `Yes. ${FTC} The order also requires an outside assessor to review that program. It is about GoDaddy's web hosting.`,
      },
    ],
    faqAnswers: {
      "Why is GoDaddy's renewal price so much higher than the intro price?":
        "Because the $0.01 is only for the first year, and only if you buy three. The other two years cost $22.99 each, so you pay $45.99 at the start and $22.99 a year after that. Namecheap does something similar on a smaller scale: $12.08 on sale for the first year, then $19.98 a year. Compare the renewal price first, because you pay it every year you keep the domain.",
      "Does Namecheap or GoDaddy include WHOIS privacy protection?":
        "Both do. GoDaddy adds Domain Privacy for free to every eligible domain, and it is on from the start. Namecheap includes it free for life with eligible domains. A .com is eligible at both. GoDaddy lists some country endings that aren't eligible, such as .us.",
      "Which registrar has better customer service?":
        "It depends on how you like to ask for help. GoDaddy takes calls day and night and also has chat. Namecheap has no phone support; it offers chat day and night, and email.",
      "Can I transfer my domain from GoDaddy to Namecheap?":
        "Yes. Unlock the domain at GoDaddy, get the authorization code and start the transfer at Namecheap. Moving a .com to Namecheap costs $12.28 as of December 2026, and that includes one more year of registration.",
      "Which registrar is better for small business?":
        "Namecheap if you want to keep yearly costs low: a .com renews at $19.98 and Stellar hosting at $55.88 a year. GoDaddy if you want to be able to call, or want daily backups on the cheapest hosting plan. Economy costs $215.64 for the first three years, and covers one website.",
    },

    sources: [
      { claim: "GoDaddy: .com for $0.01 in the first year with a three-year purchase, and $22.99 for each extra year", url: GD_COM },
      { claim: "GoDaddy: standard .com renewal of $22.99", url: GD_RENEWAL },
      { claim: "GoDaddy: domains, hosting, website builder and email", url: GD_PRICING },
      { claim: "GoDaddy: Domain Privacy free with every eligible domain, and which endings are not eligible", url: GD_PRIVACY },
      { claim: "GoDaddy: Economy $5.99 a month for the first three years, one website, daily backups, free email, cPanel, phone and chat", url: GD_HOSTING },
      { claim: "GoDaddy Economy: $215.64 for three years, renewing at $551.63; SSL renews at $119.99 a year (October 2026)", url: GD_ECONOMY },
      { claim: "US Federal Trade Commission: order with GoDaddy over data security, May 21, 2025", url: GD_FTC },
      {
        claim: "Namecheap: .com $12.08 on sale, $6.48 for new customers, $44.04 for three years, renewal $19.98, transfer $12.28, free privacy",
        url: NC_COM,
      },
      { claim: "Namecheap Stellar: $2.28 a month after a 30-day free trial, three websites, 30 mailboxes, SSL free for one year, internal backups about twice a week that are not guaranteed", url: NC_SHARED },
      { claim: "Namecheap: Stellar renews at $55.88 a year since May 19, 2026", url: NC_RENEWAL },
      { claim: "Namecheap: no phone support; chat and email", url: NC_PHONE },
    ],
    retiredClaims: [
      "$8.99",
      "$8.88",
      "$1.99",
      "$0.99",
      "$2.88",
      "$19.90",
      "2.8/5",
      "4.2/5",
      "Trustpilot",
      "20+ million",
      "3+ million",
      "Email Basic",
      "37,000",
      "60% of GoDaddy",
      "upsell",
    ],
  },
};
