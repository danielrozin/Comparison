// Fathom vs Plausible (/compare/fathom-vs-plausible), checked Dec 31, 2026.
//
// The page said Fathom charges $14 a month per site with unlimited visitors (it
// charges by pageviews, from $15 a month for up to 100,000, with at least 50 sites
// included), that Plausible keeps data for 30 days (it has no retention limit; 30
// days is the free trial) and that Plausible charges by visitors (it counts
// pageviews and events). Setup minutes, load times and Plausible's price at 100,000
// visitors had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FATHOM_PRICING = "https://usefathom.com/pricing";
const FATHOM_COOKIES = "https://usefathom.com/docs/troubleshooting/cookies";
const FATHOM_ISOLATION = "https://usefathom.com/features/data-isolation";
const FATHOM_API = "https://usefathom.com/docs/api-reference/rate-limits";
const FATHOM_EXPORT = "https://usefathom.com/docs/features/exporting";
const FATHOM_INSTALL = "https://usefathom.com/docs/start/install";
const PLAUSIBLE_HOME = "https://plausible.io/";
const PLAUSIBLE_PLANS = "https://plausible.io/docs/subscription-plans";
const PLAUSIBLE_EXPORT = "https://plausible.io/docs/export-stats";
const PLAUSIBLE_START = "https://plausible.io/docs/your-plausible-experience";

export const FATHOM_VS_PLAUSIBLE: Record<string, CompareContentOverride> = {
  "fathom-vs-plausible": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Fathom and Plausible: what each plan covers in pageviews and sites, data retention, cookies, where data is kept, the API and free trials.",
    shortAnswer:
      "Fathom and Plausible are both simple website analytics tools that use no cookies, and both charge by pageviews. Fathom starts at $15 a month for up to 100,000 pageviews and at least 50 sites. Plausible starts at $9 a month for up to 10,000 pageviews and one site, keeps all visitor data in the EU, and is open source, so you can run it on your own server.",
    verdict:
      "Choose Fathom if you have several sites or tens of thousands of pageviews a month, because its lowest plan already covers 100,000 pageviews, at least 50 sites, unlimited team members and the API. Choose Plausible if you have one small site, want visitor data to stay in the EU, want to run the software yourself, or need funnels, which come with its Business plan.",
    quickAnswerTldr:
      "Fathom covers more in its lowest plan: $15 a month for up to 100,000 pageviews and at least 50 sites. Plausible has the lower starting price, $9 a month for up to 10,000 pageviews and one site, and can also run on your own server.",
    quickAnswerKeyFact:
      "Both keep your data without a time limit. The 30 days on Plausible's website is the length of its free trial.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on your sites: Fathom for several sites or more traffic, and Plausible for one small site, data kept in the EU, or your own server.",

    keyDifferences: {
      "Pricing Model": {
        label: "Lowest Paid Plan",
        entityAValue: "$15 a month billed monthly, or $150 a year",
        entityBValue: "Starter: $9 a month billed monthly; two months free if you pay yearly",
        winner: "b",
      },
      "Visitor Scale Advantage": {
        label: "What the Lowest Plan Covers",
        entityAValue: "Up to 100,000 pageviews a month, at least 50 sites and unlimited team members",
        entityBValue: "Up to 10,000 pageviews a month, one site and one person",
        winner: "a",
      },
      "Setup Time": {
        label: "Setup",
        entityAValue: "One line of code, a WordPress plugin or another integration",
        entityBValue: "A small script, with guides for site builders",
        winner: "tie",
      },
      "GDPR Compliance": {
        label: "Cookies and Consent",
        entityAValue: "No cookies; Fathom says its analytics need no consent banner",
        entityBValue: "No cookies; Plausible says you need no cookie banner",
        winner: "tie",
      },
      "Data Retention": {
        entityAValue: "Unlimited, on every plan",
        entityBValue: "No limit, on every plan",
        winner: "tie",
      },
      Infrastructure: {
        label: "Where Data Is Kept",
        entityAValue: "On servers in the US; the IP addresses of EU visitors are removed inside the EU first",
        entityBValue: "On servers in the EU owned by European companies, or on your own server",
        winner: "tie",
      },
      "Learning Curve": {
        entityAValue: "One page; click a number to filter the rest",
        entityBValue: "One page; click an entry to filter the rest",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["base-monthly-price", "api-rate-limit", "custom-event-limit"],
    attributeUnits: { "base-monthly-price": null, "api-rate-limit": null, "custom-event-limit": null },
    attributeNames: { "base-monthly-price": "Prices, Billed Monthly", "api-rate-limit": "API Access", "custom-event-limit": "Events and Conversions" },
    attributes: {
      "base-monthly-price": {
        "Fathom Analytics": { valueText: "$15 up to 100,000 pageviews a month, $25 up to 200,000, $45 up to 500,000", valueNumber: null, winner: false },
        "Plausible Analytics": { valueText: "At 10,000 pageviews a month: Starter $9, Growth $14, Business $19", valueNumber: null, winner: false },
      },
      "api-rate-limit": {
        "Fathom Analytics": { valueText: "On every plan, up to 600 requests an hour; requests count toward your pageviews", valueNumber: null, winner: true },
        "Plausible Analytics": { valueText: "Stats API from the Business plan; other plans only connect AI tools", valueNumber: null, winner: false },
      },
      "custom-event-limit": {
        "Fathom Analytics": { valueText: "Event and revenue tracking on every plan; events count as pageviews", valueNumber: null, winner: false },
        "Plausible Analytics": { valueText: "Events count as pageviews; revenue tracking and funnels from the Business plan", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Fathom Analytics": {
        shortDesc: "Website analytics without cookies, on one page, with at least 50 sites in every plan.",
        bestFor: "People with several sites, or one site with more than 10,000 pageviews a month, who want one price for all of it",
      },
      "Plausible Analytics": {
        shortDesc: "Open source website analytics without cookies, made and hosted in the EU.",
        bestFor: "People with one small site, and teams that want visitor data kept in the EU or on their own server",
      },
    },
    prosCons: {
      "Fathom Analytics": {
        "Flat $14/month per site regardless of visitor volume—ideal for scaling traffic":
          "The lowest plan, $15 a month, covers up to 100,000 pageviews and at least 50 sites",
        "Unlimited data retention at no extra cost": "Unlimited data retention on every plan",
        "Edge-native infrastructure (Cloudflare Workers) means global performance":
          "The IP addresses of EU visitors are removed inside the EU before anything is stored in the US",
        "Extremely fast dashboard load times due to edge computing": "Unlimited team members on every plan",
        "No data storage or processing fees even for large datasets":
          "The API, exports, email reports and revenue tracking come with every plan",
        "Less feature-rich than competitors (limited custom reporting options)":
          "We found no funnels in its help pages",
        "Smaller market share means fewer third-party integrations available":
          "The 7-day free trial asks for a card",
      },
      "Plausible Analytics": {
        "Fastest setup process in the industry (~10 minutes start to insights)":
          "The 30-day free trial asks for no card",
        "Visitor-based pricing ($9/month base) is economical for small-to-medium sites":
          "Starter costs $9 a month for one site with up to 10,000 pageviews",
        "Extremely clean, intuitive dashboard with minimal learning curve":
          "One page to read, which Plausible says takes no training",
        "Fully GDPR/CCPA compliant with no cookie banner required":
          "No cookies, and all visitor data stays in the EU on servers owned by European companies",
        "Self-hosted option available for data sovereignty": "Open source, so you can run it on your own server",
        "30-day default data retention requires upgrade to keep 6-month history":
          "Funnels, revenue tracking, custom properties and the Stats API need the Business plan, from $19 a month",
        "Per-visitor pricing scales poorly for high-traffic sites (50k+ visitors/month can exceed $100/month)":
          "Starter covers one site and one person. Growth allows 3 sites and 3 people, and Business 10 of each",
      },
    },
    faqAnswers: {
      "Which is better for a high-traffic site with 100k+ monthly visitors?":
        "Compare pageviews, because both tools charge by those and not by visitors. Fathom costs $15 a month up to 100,000 pageviews, $25 up to 200,000 and $45 up to 500,000. Plausible's price rises with pageviews and with the plan you pick, so set the slider on its website to your own number. Neither cuts you off for one busy month.",
      "Do I need a cookie banner with either tool?":
        "Both companies say no for their own analytics, because neither uses cookies. Other scripts on your site may still set cookies and need consent, so check the rules where your visitors live.",
      "How long is data kept before deletion?":
        "Neither sets a time limit. Fathom includes unlimited data retention in every plan, and Plausible lists no retention limit from its Starter plan up.",
      "Which platform is easier to implement?":
        "They are about the same. With Fathom you add one line of code to your site's header, or use its WordPress plugin or another integration. With Plausible you register, enter your website's details and add a small script. Both can import old Google Analytics numbers.",
      "Can I export my data from either platform?":
        "Yes, both export CSV files. Fathom has a dashboard download and a custom export where you pick dates and measures. Plausible exports the current view or all stats of a site. Scheduled exports of raw events are only in Plausible's Enterprise plans. Each also has an API: on every Fathom plan, and from Business on Plausible.",
    },
    faqQuestions: {
      "Which is better for a high-traffic site with 100k+ monthly visitors?":
        "Which is better for a high-traffic site with 100,000 or more pageviews a month?",
    },
    sources: [
      { claim: "Fathom prices ($15, $25 and $45 a month for up to 100,000, 200,000 and 500,000 pageviews), 10 times the monthly price a year, at least 50 sites, unlimited retention and team members, 7-day trial with a card", url: FATHOM_PRICING },
      { claim: "Fathom uses no cookies", url: FATHOM_COOKIES },
      { claim: "Fathom removes EU visitors' IP addresses in the EU and stores anonymous data on US servers", url: FATHOM_ISOLATION },
      { claim: "Fathom API limits: 600 requests an hour included, higher limits from $19 a month", url: FATHOM_API },
      { claim: "Fathom exports as CSV files", url: FATHOM_EXPORT },
      { claim: "Fathom setup: a script in the site's header, a WordPress plugin or an integration; it has a Google Analytics importer", url: FATHOM_INSTALL },
      { claim: "Plausible prices ($9, $14 and $19 a month at 10,000 pageviews), sites and team members per plan, no retention limit, EU servers, open source", url: PLAUSIBLE_HOME },
      { claim: "Plausible plans: what Business adds, how usage is counted, traffic spikes, 30-day trial without a card", url: PLAUSIBLE_PLANS },
      { claim: "Plausible exports as CSV files, and raw event exports on Enterprise", url: PLAUSIBLE_EXPORT },
      { claim: "Plausible setup steps and Google Analytics import", url: PLAUSIBLE_START },
    ],
    retiredClaims: ["$14/month", "Cloudflare", "30 days default", "~$69", "per-visitor", "visitor-based", "per-site pricing", "6 months", "$69"],
  },
};
