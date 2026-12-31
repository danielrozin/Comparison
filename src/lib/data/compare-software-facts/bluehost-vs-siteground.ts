// Bluehost vs SiteGround (/compare/bluehost-vs-siteground), checked Dec 31, 2026.
//
// The page had old prices ($2.95 and $8.95 at Bluehost, a $7.99 renewal at SiteGround),
// load times, support waiting times, star ratings and a user survey without a source, and
// the uptime guarantees the wrong way round: Bluehost promises 99.99%, SiteGround 99.9%.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BH_PRICING = "https://www.bluehost.com/pricing/web-hosting";
const BH_SHARED = "https://www.bluehost.com/hosting/shared";
const BH_RENEWAL = "https://www.bluehost.com/help/article/renewal-price-faq";
const SG_INFO = "https://world.siteground.com/llm-info";
const SG_BACKUPS = "https://www.siteground.com/kb/backup-service";
const SG_STAGING = "https://www.siteground.com/tutorials/getting-started/siteground-staging-tool";
const SG_PHONE = "https://www.siteground.com/kb/phone_support";
const SG_TOOLS = "https://www.siteground.com/site-tools";

const BH_FIRST = "Starter $4.99 a month, $59.88 for 12 months up front";
const SG_FIRST = "StartUp $2.99 a month, $35.88 for 12 months up front";
const BH_RENEWS = "Starter $13.79 a month on 12 months ($165.48 a year)";
const SG_RENEWS = "StartUp $17.99 a month on 12 months ($215.88 a year)";
const BH_UPTIME = "99.99%, with one credit of 5% of the monthly fee if it falls short";
const SG_UPTIME = "99.9%";
const BH_SUPPORT = "Chat day and night; phone from the Business plan";
const SG_SUPPORT = "Chat, phone and tickets; phone in English only";
const BH_BACKUPS = "No, weekly";
const SG_BACKUP_TEXT = "Yes, on every plan, kept for 30 days";

export const BLUEHOST_VS_SITEGROUND: Record<string, CompareContentOverride> = {
  "bluehost-vs-siteground": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Bluehost vs SiteGround: Prices, Renewals, Backups",
    metaDescription:
      "Bluehost vs SiteGround: what the first year and the renewal cost, how often each backs up your site, and which plans include phone support.",
    shortAnswer:
      "Pick Bluehost for several small sites or a lower renewal: Starter covers 10 websites and renews at $13.79 a month. Pick SiteGround for daily backups kept for 30 days and phone support without a higher plan. Its StartUp plan costs less in the first year, $35.88 against $59.88, but covers one website and renews at $17.99 a month. Prices as of December 2026.",
    verdict:
      "Choose Bluehost if you run up to 10 small WordPress sites, want a test copy of your site on the cheapest plan, or care most about the renewal price. Choose SiteGround if you have one site and want daily backups you can restore yourself, or someone to call. The advertised prices last for the first term only, so compare what you pay from the second year: $165.48 a year for Bluehost Starter and $215.88 for SiteGround StartUp.",
    quickAnswerTldr:
      "Bluehost Starter covers 10 websites and renews for less. SiteGround StartUp covers one website, costs less in the first year, and includes daily backups and phone support.",
    quickAnswerKeyFact:
      "After the first 12 months, Bluehost Starter renews at $13.79 a month and SiteGround StartUp at $17.99, as of December 2026.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "Bluehost for several sites and the lower renewal; SiteGround for daily backups and phone support.",

    keyDifferences: {
      // Neither company publishes a load time. The label now holds something each one states.
      "Average Page Load Time": {
        label: "Websites on the Entry Plan",
        entityAValue: "10 on Starter, with 10 GB of storage",
        entityBValue: "One on StartUp, with 10 GB of storage",
        winner: "a",
      },
      "Uptime Guarantee": { entityAValue: BH_UPTIME, entityBValue: SG_UPTIME, winner: "a" },
      "Entry-Level Monthly Price (2026)": {
        label: "Entry Plan, First 12 Months",
        entityAValue: BH_FIRST,
        entityBValue: SG_FIRST,
        winner: "b",
      },
      "24/7 Support Response Time": { label: "Support", entityAValue: BH_SUPPORT, entityBValue: SG_SUPPORT, winner: "b" },
      "Free SSL Certificate": { entityAValue: "Yes", entityBValue: "Yes", winner: "tie" },
      "Free Daily Backups": { entityAValue: BH_BACKUPS, entityBValue: SG_BACKUP_TEXT, winner: "b" },
      "Renewal Price After Intro Term": { entityAValue: BH_RENEWS, entityBValue: SG_RENEWS, winner: "a" },
    },

    keepAttributeSlugs: [
      "average-page-load-time",
      "uptime-guarantee",
      "support-response-time-24-7-",
      "entry-level-monthly-price-first-term-",
      "renewal-price-after-intro-12-month-cycle-",
      "free-daily-backups-included",
    ],
    attributeNames: {
      "average-page-load-time": "Test Copy of Your Site (Staging)",
      "support-response-time-24-7-": "Support",
      "entry-level-monthly-price-first-term-": "Entry Plan, First 12 Months",
      "renewal-price-after-intro-12-month-cycle-": "Entry Plan Renewal",
    },
    attributeUnits: {
      "average-page-load-time": null,
      "uptime-guarantee": null,
      "support-response-time-24-7-": null,
      "entry-level-monthly-price-first-term-": null,
      "renewal-price-after-intro-12-month-cycle-": null,
    },
    attributes: {
      "average-page-load-time": {
        Bluehost: { valueText: "From the Starter plan", valueNumber: null, winner: true },
        SiteGround: { valueText: "From the GrowBig plan", valueNumber: null, winner: false },
      },
      "uptime-guarantee": {
        Bluehost: { valueText: BH_UPTIME, valueNumber: 99.99, winner: true },
        SiteGround: { valueText: SG_UPTIME, valueNumber: 99.9, winner: false },
      },
      "support-response-time-24-7-": {
        Bluehost: { valueText: BH_SUPPORT, valueNumber: null, winner: false },
        SiteGround: { valueText: SG_SUPPORT, valueNumber: null, winner: true },
      },
      "entry-level-monthly-price-first-term-": {
        Bluehost: { valueText: BH_FIRST, valueNumber: 4.99, winner: false },
        SiteGround: { valueText: SG_FIRST, valueNumber: 2.99, winner: true },
      },
      "renewal-price-after-intro-12-month-cycle-": {
        Bluehost: { valueText: BH_RENEWS, valueNumber: 13.79, winner: true },
        SiteGround: { valueText: SG_RENEWS, valueNumber: 17.99, winner: false },
      },
      "free-daily-backups-included": {
        Bluehost: { valueText: BH_BACKUPS, winner: false },
        SiteGround: { valueText: SG_BACKUP_TEXT, winner: true },
      },
    },

    entityText: {
      Bluehost: {
        shortDesc: "Web host built around WordPress; Starter covers 10 websites and renews at $13.79 a month",
        bestFor: "People with several small WordPress sites who want a lower renewal price",
      },
      SiteGround: {
        shortDesc: "Web host with its own control panel, daily backups and phone support; StartUp renews at $17.99 a month",
        bestFor: "Owners of one site who value daily backups and being able to call",
      },
    },
    prosCons: {
      Bluehost: {
        "Lowest entry price at $2.95/month for first term (2026)": "Starter renews at $13.79 a month, against $17.99 for SiteGround StartUp",
        "Official WordPress.org recommended host with one-click WordPress install":
          "Made for WordPress, and Bluehost says WordPress.org recommends it",
        "Free domain for first year on most plans": "Free domain for the first year on 12- and 36-month terms",
        "Built-in WordPress staging environment": "A test copy of your site (staging) on Starter too",
        "Generous disk storage (50-200 GB depending on plan)": "10 websites on Starter and 50 on Business",
        "Slower average page load times (1,200ms vs competitor average of 600-800ms)":
          "Phone support is not included on Starter; it starts at Business",
        "Lower uptime guarantee (99.9% vs industry leaders at 99.99%)":
          "The 36-month Starter plan renews at $11.49 a month, up from $3.99",
        "Daily backups require paid add-on ($1.99-2.99/month extra)": "The web hosting plans are backed up weekly, not daily",
      },
      SiteGround: {
        "Significantly faster average load times (600ms), powered by advanced caching and CDN": "First year of StartUp costs $35.88",
        "Industry-leading 99.99% uptime guarantee with compensatory SLA credits":
          "Its own control panel, Site Tools, with a separate set of tools for each website",
        "Free daily automated backups on all plans (unlimited for Business tier)":
          "Daily backups on every plan, kept for 30 days, and you can restore them yourself",
        "Responsive 24/7 support with 5-10 minute average response time": "Support by chat, phone and ticket",
        "Free Cloudflare CDN integration and advanced security features (Web Application Firewall)":
          "Free SSL, a content delivery network (CDN) and email on every plan",
        "Slightly higher entry price ($2.99/month) than Bluehost, though lower at renewal ($7.99/month)":
          "StartUp renews at $17.99 a month, about six times the first-year price",
        "Less generous intro pricing requires higher first-year commitment": "StartUp covers one website",
        "Steeper learning curve for non-technical users compared to Bluehost's simplified interface":
          "A test copy of your site (staging) needs GrowBig, which renews at $29.99 a month",
      },
    },

    faqAnswers: {
      "Which host is better for WordPress sites?":
        "Both install WordPress for you and give you a free SSL certificate. Bluehost includes a test copy of your site (staging) from its Starter plan, and says WordPress.org recommends it. SiteGround backs up every site daily and keeps the copies for 30 days, but staging starts at GrowBig. If you change your site often, that test copy matters. If you mostly want to be able to go back a day, SiteGround fits better.",
      "What's the real cost difference between them?":
        "SiteGround is cheaper for one year and dearer after that. For the entry plans, the first 12 months cost $35.88 at SiteGround and $59.88 at Bluehost. Each year after that costs $215.88 at SiteGround and $165.48 at Bluehost. Over three years paid yearly, that adds up to $467.64 for SiteGround StartUp and $390.84 for Bluehost Starter. Bluehost also sells 36 months at once: $143.64 for Starter, or $251.64 for its larger Business plan, which includes phone support. These are list prices from December 2026, before tax.",
      "Which host has better uptime and reliability?":
        "Bluehost promises the higher figure, 99.99% on shared hosting, and gives one credit of 5% of the monthly fee if it falls short and you ask within 30 days. SiteGround guarantees 99.9%. A guarantee is a promise with a small refund, not a measurement, so it doesn't show which one is down less often.",
      "How fast are these hosts compared to industry standards?":
        "We found no load times that both companies publish and that can be compared, so we don't name a faster one. How fast your site opens also depends on its theme, plugins and pictures. Both offer 30 days to get your hosting fee back, so you can put up your site and test it yourself.",
      "Which host has better customer support?":
        "SiteGround offers more ways to reach it on the entry plan: chat, phone and tickets. Phone help is in English only, and SiteGround may send you to another channel for complex problems. Bluehost has chat day and night on every web hosting plan, and phone support from the Business plan, which costs $7.99 a month for the first 12 months and renews at $18.29.",
    },

    sources: [
      {
        claim:
          "Bluehost: Starter $4.99 and Business $7.99 a month for 12 months, renewing at $13.79 and $18.29; Starter $3.99 and Business $6.99 a month for 36 months; 10 and 50 websites; weekly backups; staging; phone support from Business; 99.99% uptime with one 5% credit; 30-day refund of hosting fees",
        url: BH_PRICING,
      },
      { claim: "Bluehost: Recommended by WordPress.org, as shown on its own page", url: BH_SHARED },
      { claim: "Bluehost: renewal prices on 1 December 2026, Starter $13.79 on 12 months and $11.49 on 36 months", url: BH_RENEWAL },
      {
        claim:
          "SiteGround: StartUp $2.99 a month for 12 months ($35.88), renewing at $17.99; GrowBig renewing at $29.99; one website and 10 GB on StartUp; daily backups kept 30 days; 99.9% uptime; free SSL, CDN and email; chat, tickets and phone; 30-day money-back guarantee",
        url: SG_INFO,
      },
      { claim: "SiteGround: up to 30 daily copies on shared hosting, and free restores", url: SG_BACKUPS },
      { claim: "SiteGround: staging on GrowBig and GoGeek", url: SG_STAGING },
      { claim: "SiteGround: phone support in English only, and when another channel is suggested", url: SG_PHONE },
      { claim: "SiteGround: Site Tools, one set for each website", url: SG_TOOLS },
    ],
    retiredClaims: [
      "$2.95",
      "$8.95",
      "$7.99/month",
      "$107.40",
      "$103.95",
      "600ms",
      "1,200ms",
      "50% faster",
      "5-10 min",
      "15-20 min",
      "4.6/5",
      "68%",
      "7.2 extra minutes",
      "50-200 GB",
    ],
  },
};
