// Klaviyo vs Mailchimp, checked Dec 31, 2026.
//
// The page said Klaviyo has no free plan or trial (it has one: 250 active profiles, 500
// emails a month), that texts are included in its paid plans (they are billed per message,
// with $5 of messages a month included), that Mailchimp's free plan holds 500 contacts
// with unlimited emails (250 contacts, 500 sends), that Mailchimp has only tags (it has
// segments, and predictive ones from Standard), and gave API rates and a "2-3x better ROI"
// with no source. Prices are for 500 contacts on both sides.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const KLAVIYO_PRICING = "https://www.klaviyo.com/pricing";
const KLAVIYO_FREE = "https://help.klaviyo.com/hc/en-us/articles/360050759151";
const KLAVIYO_HOME = "https://help.klaviyo.com/hc/en-us/articles/9974064152347";
const KLAVIYO_SEGMENTS = "https://help.klaviyo.com/hc/en-us/articles/115005237908";
const KLAVIYO_PREDICTIVE = "https://help.klaviyo.com/hc/en-us/articles/360020919731";
const KLAVIYO_INTEGRATIONS = "https://www.klaviyo.com/ecommerce-integrations";
const KLAVIYO_WIZARD = "https://help.klaviyo.com/hc/en-us/articles/115000255731";
const KLAVIYO_START = "https://www.klaviyo.com/customer-resources/getting-started";
const MAILCHIMP_COMPARE = "https://mailchimp.com/pricing/compare/";
const MAILCHIMP_PLANS = "https://mailchimp.com/help/about-mailchimp-pricing-plans/";
const MAILCHIMP_SMS = "https://mailchimp.com/pricing/sms-marketing/";
const MAILCHIMP_SHOPIFY = "https://mailchimp.com/integrations/shopify-mailchimp/";
const MAILCHIMP_AUDIENCE = "https://mailchimp.com/help/getting-started-audience/";
const MAILCHIMP_BUILDER = "https://mailchimp.com/help/design-an-email-new-builder/";
const MAILCHIMP_IOS = "https://mailchimp.com/en/help/about-mailchimp-for-ios/";
const G2 = "https://www.g2.com/compare/klaviyo-vs-mailchimp";

export const KLAVIYO_VS_MAILCHIMP: Record<string, CompareContentOverride> = {
  "klaviyo-vs-mailchimp": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaTitle: "Klaviyo vs Mailchimp: Prices, Texts and Online Stores",
    metaDescription:
      "Klaviyo is built around online stores. Mailchimp suits small businesses of any kind. Compare free plans, prices at 500 contacts, texts and segments.",
    shortAnswer:
      "Klaviyo is built around online stores: it shows which sales came from which message, and it predicts what customers will spend. Mailchimp is a general email tool for small businesses. Both have a free plan for up to 250 contacts and 500 emails a month. At 500 contacts, Klaviyo starts at $20 a month. Mailchimp starts at $13 a month for Essentials or $20 for Standard.",
    verdict:
      "Choose Klaviyo if you run an online store and want your messages driven by what customers buy, with sales credited to each channel. Choose Mailchimp if you don't sell online, or want the lower price of its Essentials plan and a general tool for emails, landing pages and social posts. Text messages are paid for separately on both, though every Klaviyo plan includes $5 of them a month.",
    quickAnswerTldr:
      "Klaviyo suits online stores that want messages tied to sales. Mailchimp suits small businesses of any kind, and costs less on its Essentials plan.",
    quickAnswerKeyFact:
      "At 500 contacts, Klaviyo starts at $20 a month and Mailchimp Essentials at $13 a month. Both free plans stop at 250 contacts and 500 emails a month.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Klaviyo for online stores that want sales tracking and predictions; Mailchimp for small businesses that want a general email tool.",

    // No page of either maker gives calls per hour that can be compared, or a main user group.
    dropKeyDifferences: ["API Rate Limits (calls/hour)", "Primary User Base"],
    keyDifferences: {
      "Starting Price (USD/month)": {
        label: "Price at 500 contacts",
        entityAValue: "From $20 a month (Email plan, 5,000 emails)",
        entityBValue: "From $13 a month (Essentials, 5,000 emails)",
        winner: "b",
      },
      "Free Tier Contact Limit": {
        label: "Free plan",
        entityAValue: "250 active profiles, 500 emails a month",
        entityBValue: "250 contacts, 500 emails a month, 250 a day",
        winner: "tie",
      },
      "Segmentation Capabilities": {
        label: "Segments",
        entityAValue: "Segments update by themselves; predictions of spending and churn once at least 500 customers have ordered and you have 180 days of orders",
        entityBValue: "Tags, groups and segments; predictive segments on Standard and Premium",
        winner: "tie",
      },
      "Built-in SMS Marketing": {
        label: "Text messages",
        entityAValue: "Billed per message, from $0.011 in the US; $5 of messages a month included",
        entityBValue: "Add-on to paid plans, from $20 a month",
        winner: "a",
      },
      "E-commerce Revenue Attribution": {
        label: "Sales credited to messages",
        entityAValue: "On the home page, split by campaigns, flows, email and texts",
        entityBValue: "Campaign revenue shows in your Shopify dashboard once connected",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "starting-price",
      "sms-marketing-availability",
      "e-commerce-revenue-tracking",
      "segmentation-type",
      "learning-curve",
      "primary-integration-focus",
    ],
    attributeUnits: { "starting-price": null },
    attributeNames: {
      "starting-price": "Price at 500 contacts",
      "sms-marketing-availability": "Text messages",
      "e-commerce-revenue-tracking": "Sales credited to messages",
      "segmentation-type": "Segments",
      "learning-curve": "Ease of use",
      "primary-integration-focus": "Integrations",
    },
    attributes: {
      "starting-price": {
        Klaviyo: { valueText: "From $20 a month (Email plan)", valueNumber: 20, winner: false },
        Mailchimp: {
          valueText: "From $13 a month (Essentials) or $20 (Standard)",
          valueNumber: 13,
          winner: true,
        },
      },
      "sms-marketing-availability": {
        Klaviyo: {
          valueText: "Billed per message, from $0.011 in the US, carrier fees included; $5 of messages a month on every plan",
          winner: true,
        },
        Mailchimp: { valueText: "Add-on to paid plans, from $20 a month; unused credits expire each month", winner: false },
      },
      "e-commerce-revenue-tracking": {
        Klaviyo: { valueText: "On the home page, split by campaigns, flows, email and texts", winner: false },
        Mailchimp: { valueText: "Campaign revenue shows in your Shopify dashboard once connected", winner: false },
      },
      "segmentation-type": {
        Klaviyo: {
          valueText: "Update by themselves; predictions of spending and churn once at least 500 customers have ordered and you have 180 days of orders",
          winner: false,
        },
        Mailchimp: { valueText: "Built from filters; predictive segments on Standard and Premium", winner: false },
      },
      "learning-curve": {
        Klaviyo: { valueText: "Reviewers rate it slightly lower", winner: false },
        Mailchimp: { valueText: "Reviewers rate it slightly higher", winner: true },
      },
      "primary-integration-focus": {
        Klaviyo: { valueText: "More than 350, including Shopify, WooCommerce, Magento and BigCommerce" },
        Mailchimp: { valueText: "More than 300, including Shopify" },
      },
    },

    entityText: {
      Klaviyo: {
        shortDesc: "Email and text message marketing built around online stores, with a free plan for up to 250 active profiles.",
        bestFor: "Online stores that want messages based on what customers buy, and sales credited to each message.",
      },
      Mailchimp: {
        shortDesc: "Email marketing for small businesses of any kind, with a free plan for up to 250 contacts.",
        bestFor: "Small businesses and nonprofits that want a general email tool, with or without an online store.",
      },
    },
    prosCons: {
      Klaviyo: {
        "Advanced behavioral and predictive segmentation for precise targeting":
          "Predicts what a customer will spend and how likely they are to leave, once at least 500 customers have ordered and you have 180 days of orders",
        "SMS marketing included in all paid plans with dedicated mobile features":
          "$5 of text messages a month on every plan, then billed per message from $0.011 in the US",
        "Native Shopify, WooCommerce, and custom integration with direct revenue tracking":
          "Connects to Shopify, WooCommerce, Magento and BigCommerce, and credits sales to each message",
        "450,000+ API calls per hour enabling scalable automation":
          "Segments update by themselves in close to real time",
        "Pre-built e-commerce automation templates (abandoned cart, post-purchase, win-back)":
          "Pre-built automatic messages, such as a welcome series for new subscribers",
        "No free tier—minimum $20/month required, making it expensive for micro-businesses":
          "The free plan stops at 250 active profiles and 500 emails a month, and its email support ends after 60 days",
        "Steeper learning curve due to advanced segmentation and conditional logic options":
          "Costs more than Mailchimp Essentials at 500 contacts",
      },
      Mailchimp: {
        "Free tier supports up to 500 contacts with unlimited emails, ideal for startups and nonprofits":
          "Free plan for up to 250 contacts and 500 emails a month, and 15% off paid plans for nonprofits",
        "Intuitive, drag-and-drop email editor requiring no coding knowledge":
          "Emails are built from ready-made blocks, with separate styles for computer and phone",
        "Built-in landing pages and basic ad campaigns (Facebook, Instagram, Google) at no extra cost":
          "Makes landing pages and social posts as well as emails",
        "Straightforward audience management with tag-based organization":
          "Tags, groups and segments sort your contacts inside one audience",
        "Extensive third-party integrations (Shopify, WordPress, Zapier) via free plan":
          "More than 300 integrations, including Shopify",
        "SMS marketing requires expensive add-on pricing ($20+/month for limited sends)":
          "Text messages are an add-on to paid plans, from $20 a month, and unused credits expire each month",
        "Limited segmentation—only tag-based rather than behavioral or predictive capabilities":
          "Predictive segments need the Standard or Premium plan, and automation flows on Essentials stop at 4 steps",
      },
    },

    faqAnswers: {
      "Can I use Mailchimp for free if I have an e-commerce store?":
        "Yes, for up to 250 contacts and 500 emails a month, with no more than 250 a day. The free plan has no automation flows, so reminders about abandoned carts need a paid plan, and text messages aren't available on it. Klaviyo's free plan has the same limits, 250 active profiles and 500 emails a month, and includes $5 of text messages.",
      "Does Klaviyo have a free trial?":
        "It has a free plan instead. It covers up to 250 active profiles, 500 emails and $5 of text messages a month, with email support for the first 60 days. Paid email plans start at $20 a month for 500 active profiles.",
      "Which platform integrates better with Shopify?":
        "Both connect to Shopify. Klaviyo's setup starts with your store, syncs profiles in both directions and shows credited sales on its home page. Mailchimp syncs your Shopify segments and discount codes, can send abandoned cart reminders on paid plans, and shows campaign revenue in your Shopify dashboard.",
      "Can I send SMS messages with both platforms?":
        "Yes. Klaviyo bills texts per message, from $0.011 in the US with a toll-free number, carrier fees included, and every plan includes $5 of messages a month. Mailchimp sells texts as an add-on to its paid plans, from $20 a month for credits that expire at the end of each month. On Mailchimp, picture messages need the Standard or Premium plan.",
      "Which platform is better for nonprofits?":
        "Mailchimp states a 15% discount for nonprofits and charities. We found no nonprofit discount on Klaviyo's pricing page. Both have a free plan for up to 250 contacts. Klaviyo makes more sense for a nonprofit that runs an online store.",
    },

    sources: [
      { claim: "Klaviyo: $20 a month for 500 active profiles and 5,000 emails; free plan with 250 active profiles, 500 emails and $5 of messages; US texts from $0.011 with carrier fees included", url: KLAVIYO_PRICING },
      { claim: "Klaviyo's free plan limits and 60 days of email support", url: KLAVIYO_FREE },
      { claim: "Klaviyo's home page shows attributed revenue by channel", url: KLAVIYO_HOME },
      { claim: "Klaviyo segments update in close to real time", url: KLAVIYO_SEGMENTS },
      { claim: "Klaviyo's predictions need at least 500 customers who have ordered", url: KLAVIYO_PREDICTIVE },
      { claim: "Klaviyo has more than 350 integrations, including four store platforms", url: KLAVIYO_INTEGRATIONS },
      { claim: "Klaviyo's setup connects the store and syncs profiles with Shopify", url: KLAVIYO_WIZARD },
      { claim: "Klaviyo's pre-built welcome series", url: KLAVIYO_START },
      { claim: "Mailchimp: Essentials $13 and Standard $20 a month, free plan limits, 4-step flows on Essentials, predictive segments on Standard and Premium, 15% nonprofit discount", url: MAILCHIMP_COMPARE },
      { claim: "Mailchimp's base price covers 500 contacts; sends are 10 or 12 times the contact limit", url: MAILCHIMP_PLANS },
      { claim: "Mailchimp's text message add-on: from $20 a month, paid plans only, unused credits expire", url: MAILCHIMP_SMS },
      { claim: "What Mailchimp's Shopify integration does, and more than 300 integrations", url: MAILCHIMP_SHOPIFY },
      { claim: "Mailchimp's tags, groups and segments in one audience", url: MAILCHIMP_AUDIENCE },
      { claim: "Mailchimp's email blocks and its styles for computer and phone", url: MAILCHIMP_BUILDER },
      { claim: "Mailchimp makes emails, landing pages and social posts", url: MAILCHIMP_IOS },
      { claim: "G2 reviewers rate Mailchimp slightly higher for ease of use", url: G2 },
    ],
    retiredClaims: [
      "450,000",
      "10,000 (2025)",
      "2-3x",
      "45x",
      "None - paid only",
      "500 contacts (2025)",
      "No free tier",
      "does not offer a free tier",
      "tag-based segmentation",
      "Included in all paid plans",
      "minimum cost",
    ],
  },
};
