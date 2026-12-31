// Brevo vs Omnisend (/compare/brevo-vs-omnisend), checked Dec 31, 2026.
//
// The page said Omnisend has no free plan (it has: 250 contacts, 500 emails a month) and
// starts at $20 (Standard is $16 for 500 contacts), gave Brevo's paid plan as $20 with 20,000
// contacts (Starter is $9 with 5,000 emails and 500 contacts), and praised Omnisend for texts,
// which now need its Pro plan. Brevo was said to have only a basic Shopify link and no MMS.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BREVO_PRICES = "https://www.brevo.com/pricing.md";
const BREVO_FEATURES = "https://www.brevo.com/pricing/see-all-features/";
const BREVO_FREE = "https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan";
const BREVO_MMS = "https://help.brevo.com/hc/en-us/articles/13746111441938-Add-an-image-to-your-SMS-campaigns-MMS";
const BREVO_SHOPIFY =
  "https://help.brevo.com/hc/en-us/articles/360014912879-Brevo-PushOwl-app-for-Shopify-Connect-your-Shopify-store-with-Brevo-PushOwl";
const OMNI_PLANS = "https://support.omnisend.com/en/articles/3533018-omnisend-pricing-plans-2026";
const OMNI_PRICING = "https://www.omnisend.com/pricing/";
const OMNI_TABLE = "https://www.omnisend.com/pricing-comparison/";
const OMNI_SHOPIFY = "https://support.omnisend.com/en/articles/3175406-connect-your-shopify-store-to-omnisend";
const OMNI_START = "https://support.omnisend.com/en/articles/8172193-get-started-with-omnisend";

export const BREVO_VS_OMNISEND: Record<string, CompareContentOverride> = {
  "brevo-vs-omnisend": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Brevo and Omnisend: free plans, price for the same list, texts, Shopify and automation, and which one fits a store or another business.",
    shortAnswer:
      "Brevo is an email and messaging tool for any kind of business, and Omnisend is made for online stores. Both have a free plan: Brevo's sends 300 emails a day, and Omnisend's 500 a month to at most 250 contacts. For 500 contacts, Brevo Starter is $9 a month with 5,000 emails, and Omnisend Standard is $16 a month with 6,000 emails, both billed monthly.",
    verdict:
      "Choose Brevo if you want the lower price, a larger free plan, or a tool that isn't only for stores. Choose Omnisend if you run an online store and want cart reminders and other store messages ready to switch on, with landing pages and round-the-clock chat support on every plan.",
    quickAnswerTldr:
      "Brevo is the better pick on price and for businesses that aren't stores. Omnisend is the better pick for online stores that want ready-made messages and 24/7 chat support, even on the free plan.",
    quickAnswerKeyFact:
      "Text messages differ most. Brevo offers them on every plan, with credits sold apart. On Omnisend, new customers need Pro, from $59 a month for up to 2,500 contacts, and pay for the texts on top.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on the business: Brevo for price and mixed uses, and Omnisend for online stores that want ready-made messages.",

    keyDifferences: {
      "Free Tier Email Limit": {
        label: "Emails on the Free Plan",
        entityAValue: "300 a day",
        entityBValue: "500 a month",
        winner: "a",
      },
      "Starting Price (Monthly)": {
        label: "Price for 500 Contacts",
        entityAValue: "Starter: $9 a month billed monthly, with 5,000 emails",
        entityBValue: "Standard: $16 a month billed monthly, with 6,000 emails",
        winner: "a",
      },
      "SMS Messaging Channels": {
        label: "Text Messages",
        entityAValue: "On every plan, credits sold apart; picture messages for users in the US",
        entityBValue: "On Pro only, credits sold apart; picture messages to the US and Canada",
        winner: "a",
      },
      "Abandoned Cart Recovery": {
        label: "Abandoned Cart Messages",
        entityAValue: "On every plan, once your store is connected",
        entityBValue: "On every plan, as a ready-made automation",
        winner: "tie",
      },
      "Shopify Integration Depth": {
        label: "Shopify Connection",
        entityAValue: "Brevo PushOwl app: customers, products, orders and what visitors view",
        entityBValue: "Omnisend app: customers, products and carts, with orders in minutes when tracked, otherwise hourly",
        winner: "tie",
      },
      "Marketing Automation Workflows": {
        label: "Automation",
        entityAValue: "Up to 2,000 contacts on Free and Starter, no limit from Standard",
        entityBValue: "Ready-made store automations on every plan, for email and web push, plus texts on Pro",
        winner: "tie",
      },
      "Contact Limit on Free Plan": {
        label: "Contacts on the Free Plan",
        entityAValue: "Stores up to 100,000",
        entityBValue: "Sends to at most 250",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "free-plan-email-send-limit",
      "free-plan-contacts",
      "sms-messaging-channels-included",
      "shopify-integration-type",
      "automation-workflow-types",
      "contact-limit-on-mid-tier-plan",
    ],
    attributeUnits: {
      "free-plan-email-send-limit": null,
      "free-plan-contacts": null,
      "automation-workflow-types": null,
      "contact-limit-on-mid-tier-plan": null,
    },
    attributeNames: {
      "sms-messaging-channels-included": "Text Messages",
      "shopify-integration-type": "Shopify Connection",
      "automation-workflow-types": "Automation",
      "contact-limit-on-mid-tier-plan": "Price for 5,000 Contacts",
    },
    attributes: {
      "free-plan-email-send-limit": {
        Brevo: { valueText: "300 a day", valueNumber: null, winner: true },
        Omnisend: { valueText: "500 a month", valueNumber: null, winner: false },
      },
      "free-plan-contacts": {
        Brevo: { valueText: "Stores up to 100,000", winner: true },
        Omnisend: { valueText: "Sends to at most 250", winner: false },
      },
      "sms-messaging-channels-included": {
        Brevo: { valueText: "Every plan, credits sold apart", winner: true },
        Omnisend: { valueText: "Pro plan only, credits sold apart", winner: false },
      },
      "shopify-integration-type": {
        Brevo: { valueText: "Brevo PushOwl app: customers, products, orders", winner: false },
        Omnisend: { valueText: "Omnisend app: customers, products, orders, carts", winner: false },
      },
      "automation-workflow-types": {
        Brevo: { valueText: "Up to 2,000 contacts on Free and Starter, no limit from Standard", valueNumber: null, winner: false },
        Omnisend: { valueText: "Ready-made store automations on every plan", valueNumber: null, winner: false },
      },
      "contact-limit-on-mid-tier-plan": {
        Brevo: {
          valueText: "Starter: $32 a month with 20,000 emails, or $65 with 60,000, billed monthly",
          valueNumber: null,
          winner: true,
        },
        Omnisend: { valueText: "Standard: $81 a month with 60,000 emails, billed monthly", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Brevo: {
        shortDesc: "Email and messaging tool for any business, called Sendinblue until 2023, with a free plan.",
        bestFor: "Small businesses, agencies and developers that want low-cost email, texts and automatic messages in one account",
      },
      Omnisend: {
        shortDesc: "Email marketing tool made for online stores, with ready-made store messages and a small free plan.",
        bestFor: "Online stores on Shopify, WooCommerce, BigCommerce or Wix that want cart reminders and follow-ups quickly",
      },
    },
    prosCons: {
      Brevo: {
        "Generous free plan with 300 emails/day and unlimited contacts":
          "Free plan sends 300 emails a day and stores up to 100,000 contacts",
        "Affordable pricing starting at $20/month with up to 20,000 contacts":
          "Paid plans start at $9 a month with 5,000 emails and 500 contacts, billed monthly",
        "Comprehensive marketing automation (email, SMS, CRM, transactional emails)":
          "Email, texts, website chat and automatic messages such as receipts in one account",
        "Native landing page builder included": "Texts on every plan, the free one included, with credits sold apart",
        "White-label options for agencies": "150+ integrations, including Shopify, WooCommerce and WordPress",
        "SMS features less advanced than SMS-specialized platforms":
          "Picture messages are only for users in the US with a registered toll-free number, and only recipients in the US get the picture",
        "E-commerce features less optimized than Shopify-native tools":
          "Landing pages start with Standard, which includes one",
        "Abandoned cart flows require manual setup vs. automated detection":
          "Free plan emails carry a Sent with Brevo mark, and removing it on Starter costs extra",
      },
      Omnisend: {
        "Purpose-built SMS and MMS capabilities with advanced segmentation":
          "Landing pages, pop-ups, segments and A/B tests on every plan, the free one included",
        "Automatic abandoned cart detection and recovery flows": "Spots a cart left behind and can send a reminder by itself",
        "Native Shopify integration with product syncing":
          "Connects to Shopify, WooCommerce, BigCommerce and Wix, and brings in customers and products",
        "Pre-built e-commerce automation templates (post-purchase, VIP, etc.)":
          "Ready-made welcome, cart, browsing and after-purchase messages",
        "Superior SMS analytics and deliverability tracking": "24/7 support by chat and email on every plan",
        "No free plan; all tiers require payment starting at $20/month":
          "The free plan is small, 500 emails a month to at most 250 contacts, and puts Omnisend's mark on emails and forms",
        "Limited to e-commerce use cases; not ideal for B2B or content marketing":
          "Made for online stores, so it offers less to businesses without one",
        "SMS pricing can accumulate quickly for high-volume stores":
          "Texts need the Pro plan, from $59 a month, and are paid for on top",
      },
    },
    faqAnswers: {
      "Can I use Brevo or Omnisend without paying anything?":
        "Yes, both. Brevo's free plan sends up to 300 emails a day, stores up to 100,000 contacts and is for one user. Omnisend's sends 500 emails a month to at most 250 contacts, with landing pages, ready-made store automations and 24/7 support. Building your own takes a paid plan. Brevo's is larger, and Omnisend's has more in it for a store.",
      "Which platform is better for Shopify stores?":
        "Omnisend is the more direct fit, because the whole tool is made for stores: cart, browsing and after-purchase messages come ready-made, and orders arrive within minutes when tracked, otherwise hourly. Brevo covers the same ground with its Brevo PushOwl app, which brings in customers, products and orders, and it costs less for the same list.",
      "What's the difference in SMS capabilities?":
        "Brevo lets you send text campaigns on every plan, with credits sold apart, and picture messages if you are in the US and register a toll-free number. Omnisend sells texts to new customers only with Pro, from $59 a month, plus credits. US texts there cost $0.009 each or less. Its picture messages reach the US and Canada.",
      "Which platform has better automation features?":
        "It depends on what you automate. Omnisend has the usual store messages ready on every plan, such as a welcome series and cart reminders, and Pro adds texts to them. Brevo works for any business, but on Free and Starter only 2,000 contacts can enter automations. The Standard plan lifts that limit.",
      "How do pricing and scaling compare?":
        "Brevo charges by emails sent, which also sets how many contacts you can keep, and Omnisend by contacts. For 500 contacts, Brevo Starter is $9 a month with 5,000 emails and Omnisend Standard is $16 with 6,000. For 5,000 contacts, Brevo Starter is $32 a month with 20,000 emails or $65 with 60,000, and Omnisend Standard is $81 with 60,000. All are billed monthly. Omnisend takes 30% off your first three months if you pay for them up front, and then returns to the normal price.",
    },

    sources: [
      {
        claim:
          "Brevo: Starter $9 a month with 5,000 emails and 500 contacts; 20,000 emails $23 more and 60,000 emails $56 more; up to 500,000 contacts from 20,000 emails",
        url: BREVO_PRICES,
      },
      { claim: "Brevo: free plan with 300 emails a day, 100,000 contacts stored, one user and a Sent with Brevo mark", url: BREVO_FREE },
      {
        claim: "Brevo: automation limit of 2,000 contacts on Free and Starter, texts and abandoned cart on every plan, landing pages from Standard",
        url: BREVO_FEATURES,
      },
      { claim: "Brevo: picture messages for users in the US", url: BREVO_MMS },
      { claim: "Brevo: PushOwl app for Shopify and what it brings in", url: BREVO_SHOPIFY },
      { claim: "Brevo: Sendinblue until May 4, 2023; 150+ integrations", url: "https://www.brevo.com/facts/" },
      {
        claim: "Omnisend: free plan with 500 emails a month to 250 contacts; Standard from $16, Pro from $59; texts only on Pro; 30% off the first 3 months",
        url: OMNI_PLANS,
      },
      { claim: "Omnisend: Standard $81 a month for 5,000 contacts, billed monthly", url: OMNI_TABLE },
      { claim: "Omnisend: landing pages, ready-made automations and 24/7 support on every plan; picture messages to the US and Canada", url: OMNI_PRICING },
      { claim: "Omnisend: Shopify customers, products, orders and carts", url: OMNI_SHOPIFY },
      { claim: "Omnisend: store platforms and ready-made automations", url: OMNI_START },
    ],
    retiredClaims: ["$20/month", "$20 per month", "20,000 contacts", "no free plan", "paid plans only", "unlimited contacts", "14-day free trial", "White-label"],
  },
};
