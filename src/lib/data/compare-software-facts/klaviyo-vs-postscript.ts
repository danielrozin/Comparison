// Klaviyo vs Postscript, checked Dec 31, 2026.
//
// The page said Postscript starts at $10 a month and costs about 30% less per text. Its
// Starter plan has no monthly fee and a $49 monthly minimum, and with average carrier fees
// a US text costs about $0.013, against $0.011 at Klaviyo's starting rate, which includes
// them. The page also said both have a 14-day trial (Postscript: 30 days; Klaviyo: a free
// plan) and that Postscript has basic email (its email launched on September 23, 2026).
// Integration counts are corrected or dropped. Texts are compared for 10,000 a month.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const KLAVIYO_PRICING = "https://www.klaviyo.com/pricing";
const KLAVIYO_PREDICTIVE = "https://help.klaviyo.com/hc/en-us/articles/360020919731";
const KLAVIYO_SEGMENTS = "https://help.klaviyo.com/hc/en-us/articles/115005237908";
const KLAVIYO_INTEGRATIONS = "https://www.klaviyo.com/ecommerce-integrations";
const KLAVIYO_HOME = "https://help.klaviyo.com/hc/en-us/articles/9974064152347";
const KLAVIYO_COMPOSER = "https://www.klaviyo.com/composer/mobile-app";
const KLAVIYO_START = "https://www.klaviyo.com/customer-resources/getting-started";
const KLAVIYO_WIZARD = "https://help.klaviyo.com/hc/en-us/articles/115000255731";
const POSTSCRIPT_PRICING = "https://postscript.io/pricing";
const POSTSCRIPT_FEATURES = "https://postscript.io/features";
const POSTSCRIPT_INSTALL = "https://help.postscript.io/en/articles/13563817-install-postscript";
const POSTSCRIPT_EMAIL = "https://postscript.io/blog/postscript-launches-email-on-a-new-ai-native-retention-marketing-platform";
const POSTSCRIPT_KLAVIYO = "https://help.postscript.io/hc/en-us/articles/4402294504347-Set-Up-Your-Klaviyo-Integration";
const G2 = "https://www.g2.com/compare/klaviyo-vs-postscript";

export const KLAVIYO_VS_POSTSCRIPT: Record<string, CompareContentOverride> = {
  "klaviyo-vs-postscript": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,

    metaTitle: "Klaviyo vs Postscript: Email and Texts Compared",
    metaDescription:
      "Klaviyo sends email and texts for many store platforms. Postscript centers on texts for Shopify stores. Compare plans, cost per text and segments.",
    shortAnswer:
      "Klaviyo handles email and text messages, and connects to Shopify, WooCommerce, Magento, BigCommerce and others. Postscript centers on text messages for Shopify stores, and only added email in September 2026. For US texts, Klaviyo starts at $0.011 a message with carrier fees included. Postscript's Starter plan charges $0.009 plus carrier fees, about $0.013 in all, with a $49 monthly minimum.",
    verdict:
      "Choose Klaviyo if you want email and texts in one tool, or if your store isn't on Shopify. Choose Postscript if your store is on Shopify and texting is the channel you want to work on: G2 reviewers rate it easier to set up and use. Count the carrier fees when you compare prices: with them, a text on Postscript Starter costs more than Klaviyo's starting rate.",
    quickAnswerTldr:
      "Klaviyo suits stores that want email and texts together. Postscript suits Shopify stores that focus on texts and want a tool made for that.",
    quickAnswerKeyFact:
      "10,000 short US texts cost about $110 at Klaviyo's starting rate, carrier fees included, and about $134 on Postscript Starter with average carrier fees.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "Klaviyo for email and texts together; Postscript for Shopify stores that focus on texts.",

    keyDifferences: {
      "Primary Focus": {
        label: "Main focus",
        entityAValue: "Email and text messages",
        entityBValue: "Text messages; email since September 2026, starting with existing customers",
        winner: "tie",
      },
      "Starting Monthly Price (2026)": {
        label: "Starting price",
        entityAValue: "Email from $20 a month at 500 active profiles; texts billed per message",
        entityBValue: "Starter: no monthly fee, but at least $49 a month in messages",
        winner: "tie",
      },
      "Segmentation Capabilities": {
        label: "Segments",
        entityAValue: "Conditions on what people did or bought; predicted spending and churn once at least 500 customers have ordered and you have 180 days of orders",
        entityBValue: "More than 45 filters, including Shopify data and past texts; unlimited segments on every plan",
        winner: "tie",
      },
      "SMS Per-Message Cost (2026)": {
        label: "Cost of a US text",
        entityAValue: "From $0.011 with a toll-free number, carrier fees included",
        entityBValue: "About $0.013 on Starter: $0.009 plus an average carrier fee of $0.00435",
        winner: "a",
      },
      "AI-Powered Features": {
        label: "AI features",
        entityAValue: "Composer drafts campaigns from your account data; predictions for each customer",
        entityBValue: "Message testing, brand voice and a shopping assistant by text, in an AI plan at $699 a month",
        winner: "tie",
      },
      "Free Trial Duration": {
        label: "Trying it for free",
        entityAValue: "Free plan: 250 active profiles, 500 emails and $5 of messages a month",
        entityBValue: "30-day free trial on every plan",
        winner: "tie",
      },
      "E-commerce Platform Integrations (2026)": {
        label: "Store platforms",
        entityAValue: "Shopify, WooCommerce, Magento, BigCommerce and others",
        entityBValue: "Shopify",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "starting-monthly-price",
      "per-sms-cost-standard-rate-",
      "segmentation-features",
      "ai-capabilities",
      "native-shopify-support",
    ],
    attributeUnits: { "starting-monthly-price": null, "per-sms-cost-standard-rate-": null },
    attributeNames: {
      "starting-monthly-price": "Starting price",
      "per-sms-cost-standard-rate-": "Cost of 10,000 short US texts",
      "segmentation-features": "Segments",
      "ai-capabilities": "AI features",
      "native-shopify-support": "Shopify",
    },
    attributes: {
      "starting-monthly-price": {
        Klaviyo: {
          valueText: "Email from $20 a month at 500 active profiles; texts billed per message",
          valueNumber: null,
          winner: false,
        },
        Postscript: {
          valueText: "Starter: no monthly fee, but at least $49 a month in messages. Growth: $100 a month plus messages",
          valueNumber: null,
          winner: false,
        },
      },
      "per-sms-cost-standard-rate-": {
        Klaviyo: { valueText: "About $110 at the starting rate of $0.011, carrier fees included", valueNumber: 110, winner: true },
        Postscript: {
          valueText: "About $134 on Starter: $90 for messages and about $44 in average carrier fees",
          valueNumber: 134,
          winner: false,
        },
      },
      "segmentation-features": {
        Klaviyo: {
          valueText: "Update by themselves; predictions of spending and churn once at least 500 customers have ordered and you have 180 days of orders",
          winner: false,
        },
        Postscript: { valueText: "More than 45 filters, including Shopify data and past texts; unlimited segments", winner: false },
      },
      "ai-capabilities": {
        Klaviyo: { valueText: "Composer drafts campaigns and answers questions about results; predictions for each customer", winner: false },
        Postscript: {
          valueText: "AI plan at $699 a month plus message rates: brand voice, message testing and a shopping assistant by text",
          winner: false,
        },
      },
      "native-shopify-support": {
        Klaviyo: { valueText: "Yes, and other store platforms too" },
        Postscript: { valueText: "Yes, made for it: you install it from the Shopify App Store or with your Shopify address" },
      },
    },

    entityText: {
      Klaviyo: {
        shortDesc: "Email and text message marketing built around online stores, with a free plan for up to 250 active profiles.",
        bestFor: "Stores that want email and texts in one tool, on Shopify or another platform",
      },
      Postscript: {
        shortDesc: "Text message marketing for Shopify stores, with email added in September 2026.",
        bestFor: "Shopify stores that want a tool made for texting their customers",
      },
    },
    prosCons: {
      Klaviyo: {
        "Advanced predictive analytics and behavioral segmentation (RFM, cohort analysis)":
          "Predicts what a customer will spend and how likely they are to leave, once at least 500 customers have ordered and you have 180 days of orders",
        "150+ integrations including Shopify, WooCommerce, Magento, and custom APIs":
          "More than 350 integrations, including Shopify, WooCommerce, Magento, BigCommerce and others",
        "Dynamic content and smart send-time optimization powered by AI":
          "Composer, its AI assistant, drafts campaigns from your account data and waits for your approval",
        "Powerful automation workflows with conditional logic and multi-channel triggers":
          "Pre-built automatic messages, such as a welcome series for new subscribers",
        "Detailed revenue attribution and ROI tracking for campaigns":
          "The home page credits sales to each channel, email and texts included",
        "Higher price point starting at $20/month with higher per-SMS costs ($0.01-0.015)":
          "Two costs to watch: email from $20 a month at 500 active profiles, and texts per message",
        "Steeper learning curve due to extensive feature set and configuration options":
          "Rated harder to set up and use than Postscript by G2 reviewers",
      },
      Postscript: {
        "SMS-native design with dedicated SMS features (keyword triggers, SMS flows, keyword management)":
          "Every plan has campaigns, automations, unlimited segments, sign-up popups and a toll-free number",
        "Lower entry price at $10/month and cheaper per-SMS rates ($0.0075-0.01)":
          "No monthly fee on Starter, only a minimum of $49 a month in messages, after a 30-day free trial",
        "Faster onboarding and simpler interface for SMS-focused campaigns":
          "Rated easier to set up and use than Klaviyo by G2 reviewers",
        "SMS copywriting AI assistant built specifically for text message tone and brevity":
          "AI tools that write and test texts in your brand's voice, in a separate AI plan at $699 a month plus message rates",
        "Strong Shopify integration with native app installation":
          "Installs from the Shopify App Store and picks customers by your Shopify data",
        "Limited email capabilities and segmentation compared to email-first platforms":
          "Email is new: it launched in September 2026, first come, first served, starting with existing customers",
        "Fewer third-party integrations (80+ vs Klaviyo's 150+) and no native WooCommerce/Magento support":
          "Made for Shopify: both ways to install it start from a Shopify store",
      },
    },

    faqAnswers: {
      "Which platform is better for email marketing?":
        "Klaviyo. Email has its own plans there, from $20 a month for 500 active profiles, and a free plan with 500 emails a month. Postscript launched its email product on September 23, 2026. It is offered first come, first served, starting with existing customers, and its pricing page lists no email prices.",
      "Which is better for SMS-only campaigns?":
        "Postscript is made for it, and G2 reviewers rate it easier to set up and use than Klaviyo. It works with Shopify stores. The price per text is not the reason to pick it: a US text costs about $0.013 on Starter with average carrier fees, and from $0.011 on Klaviyo with a toll-free number, carrier fees included.",
      "How much does Postscript vs Klaviyo cost for a typical e-commerce store?":
        "For 10,000 short US texts a month, Klaviyo costs about $110 at its starting rate of $0.011, carrier fees included. Postscript Starter costs about $134: $90 for the messages and about $44 in average carrier fees. Email on Klaviyo is extra, from $20 a month at 500 active profiles. Postscript's higher plans charge less per text but add $100 or $500 a month.",
      "Which integrates better with WooCommerce and Magento?":
        "Klaviyo. It names WooCommerce, Magento and BigCommerce among its integrations, next to Shopify. Postscript is made for Shopify: both ways to install it start from a Shopify store.",
      "Can I use both Klaviyo and Postscript together?":
        "Yes. Postscript has a Klaviyo integration on every plan. It can use Klaviyo lists and segments, which sync by themselves if a campaign used them in the last 30 days. Permission to text that you collected in Klaviyo isn't brought over automatically: you export that list and upload it to Postscript.",
    },

    sources: [
      { claim: "Klaviyo: $20 a month for 500 active profiles; US texts from $0.011 with carrier fees included; free plan with 250 active profiles, 500 emails and $5 of messages", url: KLAVIYO_PRICING },
      { claim: "Klaviyo's predictions need at least 500 customers who have ordered", url: KLAVIYO_PREDICTIVE },
      { claim: "Klaviyo segments are built from conditions and update in close to real time", url: KLAVIYO_SEGMENTS },
      { claim: "Klaviyo has more than 350 integrations, including four store platforms", url: KLAVIYO_INTEGRATIONS },
      { claim: "Klaviyo's home page shows attributed revenue by channel", url: KLAVIYO_HOME },
      { claim: "What Composer does, and that it waits for approval", url: KLAVIYO_COMPOSER },
      { claim: "Klaviyo's pre-built welcome series", url: KLAVIYO_START },
      { claim: "Klaviyo connects to Shopify and other platforms during setup", url: KLAVIYO_WIZARD },
      { claim: "Postscript: Starter $0 with a $49 monthly minimum, $0.009 a text plus average carrier fees of $0.00435; Growth $100; Professional $500; AI plan $699; 30-day trial", url: POSTSCRIPT_PRICING },
      { claim: "Postscript's 45+ segment filters and AI tools", url: POSTSCRIPT_FEATURES },
      { claim: "Both ways to install Postscript start from a Shopify store", url: POSTSCRIPT_INSTALL },
      { claim: "Postscript launched email on September 23, 2026, starting with existing customers", url: POSTSCRIPT_EMAIL },
      { claim: "How Postscript works with Klaviyo", url: POSTSCRIPT_KLAVIYO },
      { claim: "G2 reviewers rate Postscript higher for ease of use and setup", url: G2 },
    ],
    retiredClaims: [
      "$10/month",
      "$0.0085",
      "$0.012",
      "$0.0075",
      "$0.01-0.015",
      "30% lower",
      "30% savings",
      "150+",
      "80+",
      "14 days",
      "$860",
      "$1,220",
    ],
  },
};
