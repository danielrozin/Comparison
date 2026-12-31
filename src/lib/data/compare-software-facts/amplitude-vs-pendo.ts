// Amplitude vs Pendo (/compare/amplitude-vs-pendo), checked Dec 31, 2026.
//
// The page gave Amplitude a $995 starting price with unlimited events (it has a free
// plan with 2 million events a month, and Plus charges by event volume) and Pendo a
// $1,500 one (Pendo publishes no prices, and has a free plan for 500 monthly active
// users). It said Pendo reaches data warehouses only through other tools (its Data
// Sync sends to Snowflake, Databricks and BigQuery) and only does basic
// segmentation. Template counts, implementation weeks and the 30% fewer tickets had
// no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AMPLITUDE_PRICING = "https://amplitude.com/pricing";
const AMPLITUDE_START = "https://www.amplitude.com/docs/get-started";
const AMPLITUDE_TO_SNOWFLAKE = "https://amplitude.com/docs/data/destination-catalog/snowflake";
const AMPLITUDE_FROM_SNOWFLAKE = "https://amplitude.com/docs/data/source-catalog/snowflake";
const AMPLITUDE_FROM_BIGQUERY = "https://amplitude.com/docs/data/source-catalog/bigquery";
const AMPLITUDE_GUIDES = "https://amplitude.com/docs/guides-and-surveys/get-started";
const PENDO_PRICING = "https://www.pendo.io/pricing/";
const PENDO_TOUR = "https://support.pendo.io/hc/en-us/articles/20826000368411-Take-a-tour-of-Pendo";
const PENDO_START = "https://support.pendo.io/hc/en-us/articles/15691778509211-Get-started-with-Pendo";
const PENDO_GUIDES = "https://support.pendo.io/hc/en-us/articles/27240321140763-Guides-overview";
const PENDO_DATA_SYNC = "https://support.pendo.io/hc/en-us/articles/18214274061595-Overview-of-Pendo-Data-Sync";

export const AMPLITUDE_VS_PENDO: Record<string, CompareContentOverride> = {
  "amplitude-vs-pendo": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Amplitude and Pendo: free plans, how each one charges, analytics, in-app guides, surveys, session replay and data warehouse connections.",
    shortAnswer:
      "Amplitude is mainly a product analytics tool: you build charts from what users do. Pendo puts analytics and in-app guides side by side, so you can also message users inside your product. Amplitude is free up to 2 million events a month, and its Plus plan charges by event volume after that. Pendo is free up to 500 monthly active users, and its paid plans have no public price.",
    verdict:
      "Choose Amplitude if your main question is what users do, and you want a large free plan, unlimited seats and data that moves both ways between it and your warehouse. Choose Pendo if you also want to guide users inside your product, with tooltips, banners and message boxes on every plan. Both have analytics, guides, surveys and session replay, so compare which of these your plan includes and which are add-ons.",
    quickAnswerTldr:
      "Amplitude suits teams that mostly analyze: it is free up to 2 million events a month, with unlimited seats. Pendo suits teams that also guide users inside the product: in-app guides are part of every plan, and it is free up to 500 monthly active users.",
    quickAnswerKeyFact:
      "They count different things. Amplitude charges by events, the things people do. Pendo charges by monthly active users, the number of people.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on the job: Amplitude for analysis and its larger free plan, and Pendo for in-app guides next to analytics.",

    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Product analytics: charts of what users do",
        entityBValue: "Product analytics together with in-app guides",
        winner: "tie",
      },
      "Starting Price (Annual)": {
        label: "Price",
        entityAValue: "Free plan; Plus starts at $0 and charges by events above 2 million a month; Growth and Enterprise on request",
        entityBValue: "Free plan; Base, Core and Ultimate on request, with no public price",
        winner: "a",
      },
      "Core Feature: Event Tracking Limit": {
        label: "Free Plan Limit",
        entityAValue: "2 million events and 10,000 session replays a month, with one year of data",
        entityBValue: "500 monthly active users",
        winner: "tie",
      },
      "Data Warehouse Integration": {
        entityAValue: "Brings data in from Snowflake, BigQuery and Databricks, and sends data to Snowflake and Redshift",
        entityBValue: "Data Sync, part of the Ultimate plan, sends data to Snowflake, Databricks or BigQuery every night",
        winner: "a",
      },
      "In-App Experience Personalization": {
        label: "In-App Guides",
        entityAValue: "A limited number: 1 on Free and Plus, 2 on Growth and Enterprise; more as an add-on from Plus up",
        entityBValue: "On every plan: message boxes, banners and tooltips, built on top of your own app",
        winner: "b",
      },
      "User Feedback Collection": {
        label: "Surveys",
        entityAValue: "A limited number on every plan, more as an add-on from Plus up",
        entityBValue: "NPS with Pendo's name on it on Free; all survey types on Ultimate, or as an add-on on Base and Core",
        winner: "tie",
      },
      "Free Trial Duration": {
        label: "Free Trial",
        entityAValue: "No trial; the free plan has no time limit",
        entityBValue: "30 days with the whole platform, besides the free plan",
        winner: "b",
      },
    },

    keepAttributeSlugs: ["event-tracking-capacity-standard-plan-", "in-app-content-templates", "cohort-analysis-capabilities"],
    attributeUnits: { "event-tracking-capacity-standard-plan-": null, "in-app-content-templates": null, "cohort-analysis-capabilities": null },
    attributeNames: {
      "event-tracking-capacity-standard-plan-": "Session Replay",
      "in-app-content-templates": "Where Guides Can Appear",
      "cohort-analysis-capabilities": "Analysis Tools",
    },
    attributes: {
      "event-tracking-capacity-standard-plan-": {
        Amplitude: { valueText: "10,000 replays a month on Free and Plus, 20,000 on Growth, 50,000 on Enterprise", valueNumber: null, winner: false },
        Pendo: { valueText: "Part of Core and Ultimate, an add-on on Base", valueNumber: null, winner: false },
      },
      "in-app-content-templates": {
        Amplitude: { valueText: "Websites, and iPhone, Android and React Native apps", valueNumber: null, winner: false },
        Pendo: { valueText: "Web and mobile apps; guides set into the page itself need Guides Pro and a web app", valueNumber: null, winner: false },
      },
      "cohort-analysis-capabilities": {
        Amplitude: { valueText: "Event charts, custom events and formulas, heatmaps and 20 behavioral cohorts on Plus; more from Growth", winner: false },
        Pendo: { valueText: "Paths, funnels, workflows, retention, segments and a Data Explorer for your own reports", winner: false },
      },
    },

    entityText: {
      Amplitude: {
        shortDesc: "Product analytics tool that turns what users do on your site or in your app into charts.",
        bestFor: "Product managers, analysts and growth teams that want to answer their own questions with charts",
      },
      Pendo: {
        shortDesc: "Product analytics and in-app guides in one tool, with surveys, session replay and roadmaps.",
        bestFor: "Product and customer success teams that want to see where users get stuck and guide them inside the product",
      },
    },
    prosCons: {
      Amplitude: {
        "Unlimited event tracking across all plans": "The free plan covers 2 million events a month and has no time limit",
        "Native integration with Snowflake, Redshift, BigQuery for advanced analytics":
          "Brings data in from Snowflake, BigQuery and Databricks, and can send data to Snowflake and Redshift",
        "Cohort analysis and funnel visualization with retention modeling":
          "Plus adds custom formulas, heatmaps, alerts and 20 behavioral cohorts",
        "Strong API for custom event implementation":
          "Collects page views, clicks and form use without code, with kits for phone apps and servers",
        "Competitive pricing starting at $995/month": "Unlimited seats and feature flags on every plan",
        "In-app guidance and personalization features are basic compared to competitors":
          "Guides are limited in number: 1 on Free and Plus, 2 on Growth and Enterprise. The add-on for more starts at Plus",
        "User feedback/surveys require paid add-on ($500+/month additional cost)":
          "Surveys are limited in number too, and more of them means an add-on",
        "Steeper learning curve for non-technical users; requires analytics literacy":
          "You need to choose good events and learn how charts are built before the answers are useful",
      },
      Pendo: {
        "Advanced drag-and-drop in-app experience builder (15+ content types)":
          "In-app guides on every plan, built on top of your own app",
        "Native user feedback, surveys, polls, and NPS—no additional cost":
          "NPS surveys on the free plan, with Pendo's name on them, and all survey types on Ultimate",
        "Guided tours and contextual help reduce support tickets by up to 30%":
          "Message boxes, banners and tooltips can be shown to one group of users only",
        "Visitor heatmaps and session replay for UX insights": "Session replay is part of Core and Ultimate",
        "Strong focus on customer success and adoption workflows":
          "A 30-day trial of the whole platform, besides the free plan",
        "Event tracking limits vary by plan; Standard plan capped at 100M events/month":
          "The free plan stops at 500 monthly active users",
        "Higher starting price ($1,500/month) compared to Amplitude":
          "No public prices for Base, Core and Ultimate: you ask for a quote",
        "Limited native data warehouse integration; analytics export less flexible":
          "Session replay costs extra on Base, and surveys on Base and Core. Data Sync comes with Ultimate",
      },
    },
    faqAnswers: {
      "Which platform is better for tracking user behavior and creating data-driven insights?":
        "Amplitude is the closer fit if analysis is most of the work. You build charts by choosing events, how to measure them and which users to look at, and its free plan covers 2 million events a month. Pendo has paths, funnels, retention and segments too, next to its guides, so it can be enough if you want both in one tool.",
      "Which platform is better for user onboarding and digital adoption?":
        "Pendo is the closer fit. In-app guides are part of every plan, and you build message boxes, banners and tooltips on top of your own app. Amplitude has guides too, but only 1 on Free and Plus, and 2 on Growth and Enterprise, before you need an add-on.",
      "How do pricing and costs compare between the two platforms?":
        "Amplitude has a free plan with 2 million events a month. Plus starts at $0, asks for a card, and charges by event volume above that amount. Growth and Enterprise are priced on request. Pendo has a free plan for up to 500 monthly active users, and publishes no prices for Base, Core and Ultimate. It charges by monthly active users and by the features you choose.",
      "Can either platform integrate with my data warehouse?":
        "Yes, both can. Amplitude can bring data in from Snowflake, BigQuery and Databricks, and send events to Snowflake and Redshift. Pendo's Data Sync sends data one way, every night, to Snowflake, Databricks or BigQuery, or to cloud storage. It is part of the Ultimate plan, and Databricks and BigQuery are only for US and EU subscriptions.",
      "Which platform is easier to implement for non-technical teams?":
        "Both need some technical help at the start. With Amplitude, someone adds one tag to your website, and page views, clicks and forms are collected without more code. With Pendo, someone adds an install script to your product, and it can take up to two hours for data to appear. After that you mark Pages and Features yourself, and build guides on top of your app.",
    },
    sources: [
      { claim: "Amplitude plans: 2 million events, 10,000 replays and one year of data on Free, Plus from $0 by event volume, guides, surveys and cohorts per plan, unlimited seats, no trial", url: AMPLITUDE_PRICING },
      { claim: "Amplitude setup: one tag, kits for phone apps and servers, collection of page views, clicks and forms without code", url: AMPLITUDE_START },
      { claim: "Amplitude sends events to Snowflake", url: AMPLITUDE_TO_SNOWFLAKE },
      { claim: "Amplitude imports from Snowflake, from every 5 minutes to monthly", url: AMPLITUDE_FROM_SNOWFLAKE },
      { claim: "Amplitude imports from BigQuery, from every 5 minutes to monthly", url: AMPLITUDE_FROM_BIGQUERY },
      { claim: "Amplitude shows guides and surveys on web, iPhone, Android and React Native apps", url: AMPLITUDE_GUIDES },
      { claim: "Pendo plans: free up to 500 monthly active users, Base, Core and Ultimate on request, what each includes, 30-day trial", url: PENDO_PRICING },
      { claim: "Pendo's analysis tools: paths, funnels, workflows, retention, Data Explorer and segments", url: PENDO_TOUR },
      { claim: "Pendo setup: an install script or tag manager, up to two hours for data to appear", url: PENDO_START },
      { claim: "Pendo guides: message boxes, banners and tooltips, built on top of your app", url: PENDO_GUIDES },
      { claim: "Pendo Data Sync: nightly, one way, to Snowflake, Databricks, BigQuery or cloud storage", url: PENDO_DATA_SYNC },
    ],
    retiredClaims: ["$995", "$1,500", "$505", "$500+", "100M events", "100 million", "15+", "Segment or mParticle", "2-3 weeks", "30%", "14 days", "Unlimited events"],
  },
};
