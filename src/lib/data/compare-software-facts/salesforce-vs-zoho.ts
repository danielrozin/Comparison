// Salesforce vs Zoho CRM (/compare/salesforce-vs-zoho), checked Dec 31, 2026.
//
// The page compared Salesforce's sales product with Zoho the company. It is about Zoho CRM
// now, and Zoho One is named where the whole bundle is meant. It started Salesforce at $165
// (there is a free suite for two users and Starter Suite at $25), gave Zoho CRM "unlimited
// storage" and Zia on every plan (both depend on the edition), and gave monthly API totals
// (both makers count per 24 hours). Revenue, customer numbers, weeks to deploy, consulting
// costs and total cost of ownership had no source from either maker and are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const SALESFORCE_PRICING = "https://www.salesforce.com/sales/pricing/";
const SALESFORCE_FREE = "https://www.salesforce.com/crm/free-crm/faq/";
const SALESFORCE_API =
  "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html";
const ZOHO_PRICING = "https://www.zoho.com/crm/zohocrm-pricing.html";
const ZOHO_COMPARE = "https://www.zoho.com/crm/compare/salesforce.html";
const ZOHO_FEATURES = "https://www.zoho.com/crm/complete-feature-list.html";
const ZOHO_API = "https://www.zoho.com/crm/developer/docs/api/v8/api-limits.html";
const ZOHO_ACCESSIBILITY =
  "https://help.zoho.com/portal/en/kb/crm/organization-settings/personal-settings/articles/enabling-accessibility-controls";

export const SALESFORCE_VS_ZOHO: Record<string, CompareContentOverride> = {
  "salesforce-vs-zoho": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    title: "Salesforce vs Zoho CRM",
    metaTitle: "Salesforce vs Zoho CRM 2026: Pricing & Features",
    metaDescription:
      "Compare Salesforce and Zoho CRM for sales teams: free plans, price per user, AI features, storage and limits, and which one fits your company.",
    entityNames: { Zoho: "Zoho CRM" },
    shortAnswer:
      "Zoho CRM costs less per person: Standard is $14 and Professional $23 per user a month billed yearly, and it is free for up to 3 users. Salesforce starts free for 2 users, then Starter Suite is $25 per user a month and Pro Suite $100 billed yearly, with larger editions from $195 to $550. Zoho CRM suits small and mid-sized sales teams that watch the price. Salesforce suits companies that expect to need its larger editions and add-ons.",
    verdict:
      "Choose Zoho CRM if price per person matters most, or if you may later want Zoho's other business apps, which Zoho One sells as one bundle. Choose Salesforce if you want sales, service and email marketing in one small suite, or if you expect to grow into its larger editions: AI agents can be added from Core, and security tools come with Advanced and Max. Both have a free plan, so try your own sales process in each first.",
    quickAnswerTldr:
      "Zoho CRM is the better pick on price: $14 to $52 per user a month billed yearly, against $25 to $550 for Salesforce. Salesforce is the better pick if you expect to need its larger editions, with AI agents, more security tools and more storage per person.",
    quickAnswerKeyFact:
      "For 50 people on yearly billing, Zoho CRM Professional comes to $1,150 a month and Salesforce Pro Suite to $5,000 a month at list prices, before tax and add-ons.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on what you need: Zoho CRM for a lower price per person, and Salesforce for its larger editions and the add-ons sold with them.",

    dropKeyDifferences: ["Annual Revenue (2025)", "Global Customer Base"],
    keyDifferences: {
      "Entry-Level Pricing Per User/Month": {
        label: "First Paid Plan",
        entityAValue: "Starter Suite: $25 per user a month, billed monthly or yearly",
        entityBValue: "Standard: $14 per user a month billed yearly, $20 billed monthly",
        winner: "b",
      },
      "Implementation Time Average": {
        label: "Free Plan",
        entityAValue: "Free Suite for 2 users, with sales, service and email marketing",
        entityBValue: "Free edition for 3 users, with up to 5,000 records",
        winner: "tie",
      },
      "Integrated Product Modules": {
        label: "Other Business Tools",
        entityAValue: "Service and email marketing are in the suites; other Salesforce products are add-ons",
        entityBValue: "Zoho One bundles CRM with 50+ Zoho apps, at its own price",
        winner: "tie",
      },
      "API Rate Limits (Monthly)": {
        label: "API Calls",
        entityAValue: "From Core: 100,000 per 24 hours plus 1,000 or more per user",
        entityBValue: "From Standard: 50,000 per 24 hours plus 250 or more per user",
        winner: "tie",
      },
      "AI Copilot Capability": {
        label: "AI Included in the Price",
        entityAValue: "Agentforce for Sales is included in Max and can be added from Core",
        entityBValue: "Zia grows with the edition: scores from Professional, churn prediction from Enterprise",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "entry-level-pricing-per-user-month-",
      "api-rate-limits-standard-plan-",
      "ai-copilot-accessibility",
      "data-storage-standard-plan-",
    ],
    attributeNames: {
      "entry-level-pricing-per-user-month-": "Price per user a month",
      "api-rate-limits-standard-plan-": "API calls per 24 hours",
      "ai-copilot-accessibility": "AI included in the price",
      "data-storage-standard-plan-": "Data storage",
    },
    attributeUnits: {
      "entry-level-pricing-per-user-month-": null,
      "api-rate-limits-standard-plan-": null,
      "ai-copilot-accessibility": null,
      "data-storage-standard-plan-": null,
    },
    attributes: {
      "entry-level-pricing-per-user-month-": {
        Salesforce: {
          valueText: "Starter $25; Pro $100, Core $195, Advanced $395 and Max $550, billed yearly; free for 2 users",
          valueNumber: null,
          winner: false,
        },
        Zoho: {
          valueText:
            "Standard $14, Professional $23, Enterprise $40, Ultimate $52, billed yearly ($20, $35, $50 and $65 billed monthly); free for 3 users",
          valueNumber: null,
          winner: true,
        },
      },
      "api-rate-limits-standard-plan-": {
        Salesforce: { valueText: "Core (formerly Enterprise) 100,000 plus 1,000 per user; Advanced (formerly Unlimited) 100,000 plus 5,000 per user", valueNumber: null, winner: false },
        Zoho: {
          valueText: "Free 5,000; Standard 50,000 plus 250 per user, up to 100,000; Enterprise 50,000 plus 1,000 per user",
          valueNumber: null,
          winner: false,
        },
      },
      "ai-copilot-accessibility": {
        Salesforce: {
          valueText: "Starter: AI syncs emails, events and contacts; Core: AI agents and lead scoring cost extra; Max: Agentforce for Sales included",
          winner: false,
        },
        Zoho: {
          valueText: "Zia: data enrichment from Standard, scores and field prediction from Professional, churn prediction from Enterprise",
          winner: true,
        },
      },
      "data-storage-standard-plan-": {
        Salesforce: {
          valueText: "10 GB for the company on Free, Starter and Pro; 20 MB more per user on Core; 1 GB per user on Advanced and Max",
          valueNumber: null,
          winner: true,
        },
        Zoho: {
          valueText: "200 MB on Standard (10 MB on Free), then 10 GB for the company from Professional, for up to 200 users",
          valueNumber: null,
          winner: false,
        },
      },
    },

    entityText: {
      Salesforce: {
        shortDesc: "Sales software from Salesforce, from a free suite for two users to large editions with AI agents.",
        bestFor: "Companies that want room to grow into larger editions and add-ons, and that have someone to run the system",
      },
      Zoho: {
        shortDesc: "Zoho's sales app, with a free edition for three users and four paid editions. Zoho One bundles it with other Zoho apps.",
        bestFor: "Small and mid-sized sales teams that want a lower price per person, and companies that already use other Zoho apps",
      },
    },
    prosCons: {
      Salesforce: {
        "Einstein AI for predictive analytics, lead scoring, and automated insights across all deployments":
          "Agentforce AI agents can be added from Core and are included in Max",
        "Extensive AppExchange marketplace with 7,000+ pre-built integrations and third-party apps":
          "From Pro Suite, access to AgentExchange, Salesforce's marketplace for add-on apps and AI agents",
        "Advanced permission and security model with field-level security, encryption, and audit trails":
          "Advanced and Max add Security Center, Backup & Recover, Archive and Data Detect",
        "Dedicated Salesforce consultants and 24/7 enterprise support included":
          "Core comes with the Premier Success Plan for support, which costs extra on Pro Suite",
        "Industry clouds (Financial Services, Healthcare, Manufacturing) with pre-configured workflows":
          "Free Suite covers sales, service and email marketing for two users",
        "Steep total cost of ownership: $165–$330 per user/month plus implementation services ($200K–$500K+)":
          "The step from Starter Suite to Pro Suite is large: $25 to $100 per user a month",
        "Complex setup requiring 16–20 weeks to deploy and extensive customization coding":
          "Pro Suite, Core, Advanced and Max are listed as billed yearly, with no monthly price",
      },
      Zoho: {
        "All-in-one suite: CRM, HRMS, Books (accounting), Campaigns, Projects, and 40+ interconnected modules":
          "Works with Zoho's other apps, and Zoho One bundles CRM with 50+ of them",
        "Zia AI available on all pricing tiers, offering chatbots, predictive scoring, and workflow automation":
          "Zia scores leads and deals and predicts fields from the Professional edition",
        "Fastest implementation: 4–8 weeks with pre-built templates and guided setup":
          "Free edition for 3 users, and a 15-day trial of paid editions with no credit card",
        "Ultra-affordable: $20–$55/user/month for core CRM with unlimited storage":
          "Four paid editions from $14 to $52 per user a month billed yearly",
        "1M+ API calls/month (Standard plan) vs Salesforce's 100K, enabling seamless integrations":
          "Every paid edition can be billed monthly, with no contract",
        "Lower brand recognition and smaller ecosystem compared to Salesforce's 7,000+ AppExchange apps":
          "Standard holds 200 MB of data, about 100,000 records; 10 GB starts at Professional",
        "Less mature compliance certifications; SOC 2 Type II available but fewer industry-specific certifications":
          "A sandbox for testing changes and churn prediction start at Enterprise",
      },
    },
    faqAnswers: {
      "Which CRM is cheaper for a 50-person company?":
        "Zoho CRM. At list prices on yearly billing, 50 people pay $1,150 a month on Zoho CRM Professional ($23 each) or $2,000 on Enterprise ($40 each). On Salesforce they pay $1,250 a month on Starter Suite ($25 each), $5,000 on Pro Suite ($100 each) or $9,750 on Core ($195 each). Tax, add-ons and any help you hire to set it up come on top.",
      "Can Zoho handle the same complexity as Salesforce?":
        "For many sales teams, yes, but look at the edition. Zoho CRM Enterprise ($40 per user a month billed yearly) adds a sandbox for testing changes, up to 200 custom modules and more approval processes. Salesforce has more above that level, at $195 to $550 per user a month billed yearly: AI agents can be added from Core and are included in Max, and Advanced and Max add security tools and more storage per user.",
      "How do the AI features compare?":
        "Zoho's AI is called Zia, and what it does depends on the edition: it fills in missing data from Standard, scores leads and deals from Professional, and predicts which customers may leave from Enterprise. Salesforce's Starter Suite uses AI to sync emails, events and contacts. Its AI agents, called Agentforce, can be added from Core and are included in Max.",
      "Which has better integration capabilities?": 
        "It depends on what you connect. Zoho CRM works with Zoho's other business apps, and its paid editions allow 50,000 API calls per 24 hours plus 250 to 2,000 per user, though Standard stops at 100,000. Salesforce allows 100,000 per 24 hours plus 1,000 per user on Core, which replaced Enterprise, and 5,000 per user on Advanced, which replaced Unlimited. Its marketplace for add-on apps is called AgentExchange.",
      "What's the typical implementation experience?":
        "We found no usual number of weeks from either maker. It depends on how much you change and how much data you bring. Salesforce offers a guided setup in its Free Suite. In Zoho CRM an administrator sets up the account and then invites everyone else by email. Both have a free plan, so you can test the setup with a few people before you pay.",
    },

    sources: [
      {
        claim:
          "Salesforce: Free Suite $0, Starter Suite $25 billed monthly or yearly, Pro Suite $100, Core $195, Advanced $395 and Max $550 per user a month billed yearly; AI, storage, support and AgentExchange by edition",
        url: SALESFORCE_PRICING,
      },
      { claim: "Salesforce: Free Suite includes two user licenses, with sales, service and email marketing and a guided setup", url: SALESFORCE_FREE },
      { claim: "Salesforce: API calls per 24 hours by edition", url: SALESFORCE_API },
      {
        claim: "Zoho CRM: free for 3 users; what Standard, Professional and Enterprise add; no contract; Zoho One with 50+ apps",
        url: ZOHO_PRICING,
      },
      { claim: "Zoho CRM: 15-day free trial with no credit card; Enterprise $40 per user a month", url: ZOHO_COMPARE },
      { claim: "Zoho CRM: records, storage, custom modules and Zia features by edition", url: ZOHO_FEATURES },
      { claim: "Zoho CRM: API credits per 24 hours by edition", url: ZOHO_API },
      { claim: "Zoho CRM: accessibility controls and WCAG 2.2 AA statement", url: ZOHO_ACCESSIBILITY },
    ],
    retiredClaims: [
      "$165","all tiers",
      "$330",
      "$36.4",
      "$1.2 billion",
      "150,000+",
      "50,000+",
      "16–20",
      "16-20",
      "4–8 weeks",
      "4-8 weeks",
      "7,000+",
      "1M+ API",
      "unlimited storage",
      "all plans",
      "40+ integrated",
      "$200K",
      "80–90%",
      "total cost of ownership",
    ],
  },
};
