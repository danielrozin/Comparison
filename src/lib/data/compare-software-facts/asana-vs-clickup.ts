// Asana vs ClickUp (/compare/asana-vs-clickup), checked Dec 31, 2026.
//
// The page sold ClickUp at $5 (Core is $9, billed yearly), said it was both
// "33% cheaper" and "55% less", gave the two free plans' storage the wrong way
// round (ClickUp has 60 MB, Asana is unlimited at 100 MB a file), said Asana
// has no time tracking (Advanced has it) and has SSO on every plan (SAML needs
// Enterprise). The learning curve scores had no source and are dropped, as are
// the star ratings and the integrations row, whose label says 2025.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const ASANA_PRICING = "https://asana.com/pricing";
const ASANA_SSO =
  "https://help.asana.com/s/article/authentication-and-access-management-options-for-paid-plans?language=en_US";
const ASANA_MICROSOFT_SSO = "https://help.asana.com/s/article/microsoft-single-sign-on?language=en_US";
const ASANA_HIPAA = "https://help.asana.com/s/article/hipaa-compliance?language=en_US";
const ASANA_TRUST = "https://asana.com/trust.md";
const ASANA_INTEGRATIONS = "https://asana.com/integrations";
const CLICKUP_PRICING = "https://clickup.com/pricing";
const CLICKUP_FAQS = "https://clickup.com/faqs";
const CLICKUP_MOBILE = "https://help.clickup.com/hc/en-us/articles/15145935126679-Intro-to-the-mobile-app";

const ASANA_START = "$10.99 billed yearly (Starter)";
const CLICKUP_START = "$9 billed yearly (Core)";
const ASANA_STORAGE = "Unlimited, up to 100 MB per file";
const CLICKUP_STORAGE = "60 MB in total";
const ASANA_TIME = "Yes, from Advanced ($24.99 per user a month billed yearly)";
const CLICKUP_TIME = "Yes, from Core ($9 per user a month billed yearly)";

export const ASANA_VS_CLICKUP: Record<string, CompareContentOverride> = {
  "asana-vs-clickup": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Asana vs ClickUp 2026: Pricing, Features & Ease of Use",
    metaDescription:
      "Compare Asana and ClickUp: paid plan prices, free plan limits, time tracking, integrations and sign-in security, and which tool fits your team.",
    shortAnswer:
      "ClickUp costs less and includes more tools in its first paid plan: Core is $9 per user a month billed yearly and has time tracking, goals and Gantt charts. Asana Starter is $10.99 per user a month billed yearly and has unlimited automations, a timeline and Gantt charts. Pick ClickUp for price and features, and Asana for a simpler setup or heavy automation.",
    verdict:
      "Choose Asana if you want a simpler setup, unlimited automations from the first paid plan, or the option to require Google or Microsoft sign-in without buying the top plan. It suits cross-functional teams that work in projects and task lists. Choose ClickUp if you want a lower price, a free plan with no limit on members, more kinds of view, and time tracking in the first paid plan. It suits agencies, startups and teams willing to spend time arranging their Spaces and Lists.",
    quickAnswerTldr:
      "ClickUp is the better pick for teams that want a lower price and more built-in tools: Core is $9 per user a month billed yearly, against $10.99 for Asana Starter. Asana is the better pick for teams that want a simpler setup and unlimited automations.",
    quickAnswerKeyFact:
      "ClickUp Core is $9 per user a month billed yearly and includes time tracking. Asana Starter is $10.99, and Asana's built-in time tracking needs Advanced at $24.99.",
    quickAnswerWinnerReason:
      "ClickUp has the lower price, a free plan without a member limit and time tracking from Core. Asana is simpler to set up, and even its first paid plan can require Google or Microsoft sign-in.",

    // Scores with no source, star ratings, and a row labelled 2025.
    dropKeyDifferences: [
      "Learning Curve Rating (1-5 scale)",
      "G2 Overall Rating (2025)",
      "Built-in Integrations (2025)",
    ],
    keyDifferences: {
      "Starting Price Per User/Month": { entityAValue: ASANA_START, entityBValue: CLICKUP_START, winner: "b" },
      "Free Plan Storage": { entityAValue: ASANA_STORAGE, entityBValue: CLICKUP_STORAGE, winner: "a" },
      "Native Time Tracking": { entityAValue: ASANA_TIME, entityBValue: CLICKUP_TIME, winner: "b" },
      "Enterprise SSO Support": {
        entityAValue: "Google or Microsoft sign-in on paid plans; SAML on Enterprise",
        entityBValue: "Google on Business; Microsoft, Okta and SAML on Enterprise",
        winner: "a",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "starter-plan-cost-per-user",
      "free-plan-storage-capacity",
      "built-in-time-tracking",
      "sso-on-starter-plan",
      "number-of-view-types",
    ],
    attributeUnits: {
      "free-plan-storage-capacity": null,
      "built-in-time-tracking": null,
      "sso-on-starter-plan": null,
      "number-of-view-types": null,
    },
    attributes: {
      "starter-plan-cost-per-user": {
        Asana: { valueText: ASANA_START, valueNumber: 10.99, winner: false },
        ClickUp: { valueText: CLICKUP_START, valueNumber: 9, winner: true },
      },
      "free-plan-storage-capacity": {
        Asana: { valueText: ASANA_STORAGE, valueNumber: null, winner: true },
        ClickUp: { valueText: CLICKUP_STORAGE, valueNumber: null, winner: false },
      },
      "built-in-time-tracking": {
        Asana: { valueText: ASANA_TIME, winner: false },
        ClickUp: { valueText: CLICKUP_TIME, winner: true },
      },
      "sso-on-starter-plan": {
        Asana: { valueText: "Google or Microsoft sign-in can be required; no SAML", winner: true },
        ClickUp: { valueText: "No, Google SSO starts at Business", winner: false },
      },
      "number-of-view-types": {
        Asana: {
          valueText: "List, board and calendar on every plan; timeline and Gantt from Starter",
          valueNumber: null,
          winner: false,
        },
        ClickUp: { valueText: "15+, such as list, board, calendar, table and Gantt", valueNumber: 15, winner: true },
      },
    },

    entityText: {
      Asana: { shortDesc: "Work management platform built around projects, task lists and team goals." },
    },
    prosCons: {
      Asana: {
        "Lowest learning curve with intuitive drag-and-drop interface":
          "Simple structure to learn: projects, sections and tasks",
        "Strongest enterprise security (SOC 2 Type II, HIPAA compliance)":
          "Audited for SOC 2 Type 2, with HIPAA support on Enterprise+",
        "SSO (Single Sign-On) available on all pricing tiers":
          "Paid plans can require everyone to sign in with Google or Microsoft",
        "Excellent visual timeline and dependency mapping for complex projects":
          "Timeline, Gantt charts and unlimited automations from Starter, the first paid plan",
        "Superior customer support with dedicated account managers on Business tier":
          "Unlimited storage on the free plan, up to 100 MB per file",
        "Highest per-user cost ($10.99/month vs competitors)":
          "Starter is $10.99 per user a month billed yearly, $1.99 more than ClickUp Core",
        "Limited native integrations (150+) compared to ClickUp's 1,000+":
          "Fewer integrations: 200+ apps, against 1,000+ tools at ClickUp",
        "No built-in time tracking—requires third-party app integration":
          "Built-in time tracking needs Advanced, $24.99 per user a month billed yearly",
      },
      ClickUp: {
        "Aggressive pricing starting at $5/month—33% cheaper than Asana":
          "Core is $9 per user a month billed yearly, $1.99 less than Asana Starter",
        "1,000+ native integrations covering most SaaS ecosystems":
          "Connects to 1,000+ tools, with 50+ native integrations on every plan",
        "Built-in time tracking, goals, docs, and CRM modules eliminate tool sprawl":
          "Time tracking, goals, docs and chat in one app from Core",
        "Unlimited storage on free plan vs Asana's 100 GB limit":
          "Free plan has no limit on members, while Asana's stops at 2",
        "Highly customizable workspaces with 15+ view types (List, Board, Calendar, Gantt, etc.)":
          "15+ views, such as list, board, calendar, table and Gantt",
        "Steeper learning curve (3.4/5 vs Asana's 2.1/5) due to feature density":
          "More to arrange and learn at the start: Spaces, Folders, Lists and tasks",
        "SSO only available on Business tier ($19/user/month), not on starter plans":
          "Google SSO needs Business, $17 per user a month billed yearly, and SAML needs Enterprise",
        "Mobile app less polished than desktop experience with occasional sync lag":
          "Gantt charts, whiteboards and templates are not in the phone app",
      },
    },
    faqAnswers: {
      "Which tool is better for small teams with tight budgets?":
        "ClickUp, in most cases. Its free plan has no limit on members, while Asana's stops at 2 people. Watch the storage: ClickUp's free plan has 60 MB in total, and Asana's is unlimited at up to 100 MB per file. On paid plans, ClickUp Core is $9 per user a month billed yearly and Asana Starter is $10.99, so 10 people pay $90 or $109.90 a month.",
      "Does ClickUp or Asana integrate better with our existing tech stack?":
        "ClickUp says it connects to 1,000+ tools, and its price list counts 50+ native integrations. Asana says it connects to 200+ apps. Both work with Slack, Google Drive and Zapier, so check that the few tools you rely on are covered. Asana's connections to Salesforce, Tableau and Power BI need Advanced, and ClickUp's to Salesforce needs Enterprise.",
      "Which platform requires less training time for non-technical users?":
        "Asana has less to arrange at the start: you create a project, sort it into sections and add tasks. ClickUp has more levels to learn, with Spaces, optional Folders, Lists and tasks, plus docs and chat in the same window. Reviewers on G2 rate Asana higher for setup and the two nearly level for ease of use.",
      "Does ClickUp have time tracking built-in?":
        "Yes. ClickUp includes time tracking from Core, $9 per user a month billed yearly, and the free plan has only a trial of it. Asana has built-in time tracking too, but from Advanced, $24.99 per user a month billed yearly. On Asana's free plan you can track time through an integration.",
      "Which tool is better for enterprise security and compliance?":
        "They are close at the top. Both are audited for SOC 2 Type 2, and both keep SAML sign-in for Enterprise. HIPAA support needs Enterprise+ at Asana and Enterprise, with a signed agreement, at ClickUp. On lower plans Asana gives you more control: paid plans can require everyone to sign in with Google or Microsoft, while ClickUp's Google SSO starts at Business, $17 per user a month billed yearly.",
    },

    sources: [
      {
        claim:
          "Asana: Personal free for 2 users; Starter $10.99 and Advanced $24.99 per user a month billed yearly; time tracking from Advanced; unlimited storage at 100 MB per file; timeline, Gantt and unlimited automations from Starter",
        url: ASANA_PRICING,
      },
      { claim: "Asana: 200+ apps", url: ASANA_INTEGRATIONS },
      { claim: "Asana: paid plans can require Google sign-in; SAML needs Enterprise or Enterprise+", url: ASANA_SSO },
      { claim: "Asana: Microsoft sign-in can be required on paid plans only", url: ASANA_MICROSOFT_SSO },
      { claim: "Asana: HIPAA on Enterprise+", url: ASANA_HIPAA },
      { claim: "Asana: SOC 2 Type 2", url: ASANA_TRUST },
      {
        claim:
          "ClickUp: Core $9 and Business $17 per user a month billed yearly; Free Forever with 60 MB and unlimited members; time tracking, goals and Gantt from Core; Google SSO from Business; SAML on Enterprise; 50+ native integrations",
        url: CLICKUP_PRICING,
      },
      {
        claim: "ClickUp: 1,000+ tools, 15+ views, time tracking from Core, SOC 2 Type 2, HIPAA on Enterprise with an agreement",
        url: CLICKUP_FAQS,
      },
      { claim: "ClickUp: no Gantt charts, whiteboards or templates in the phone app", url: CLICKUP_MOBILE },
    ],
    retiredClaims: [
      "$5/month",
      "$5.00",
      "33% cheaper",
      "55% less",
      "6.7x",
      "38% lower",
      "2.1/5",
      "3.4/5",
      "150+",
      "100 GB",
      "$19/user/month",
      "as of 2025",
      "SSO on all plans",
      "lacks built-in time tracking",
      "Unlimited storage on free plan vs",
      "996 other",
    ],
  },
};
