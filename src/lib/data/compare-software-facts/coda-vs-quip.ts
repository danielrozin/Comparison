// Coda vs Quip (/compare/coda-vs-quip), checked Dec 31, 2026.
//
// The page recommended Quip and priced it at about $10. Salesforce closed Quip to
// new customers on February 17, 2026, and nobody can renew after March 1, 2027.
// It also missed that Coda became Superhuman Docs on July 8, 2026, and said Quip has
// an Android app (it ended in June 2024). The year Salesforce bought Quip, weeks to
// learn and team sizes had no source.
//
// After March 31, 2027, when free users lose access, this page needs a new look.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const QUIP_RETIREMENT = "https://help.salesforce.com/s/articleView?id=005299603&language=en_US&type=1";
const QUIP_REQUIREMENTS = "https://help.salesforce.com/s/articleView?id=000393294&language=en_US&type=1";
const QUIP_LIVE_DATA = "https://help.salesforce.com/s/articleView?id=xcloud.quip_live_data_overview.htm&language=en_US&type=5";
const QUIP_SIZE = "https://help.salesforce.com/s/articleView?id=003876192&language=en_US&type=1";
const QUIP_FLOW =
  "https://help.salesforce.com/s/articleView?id=sf.flow_ref_elements_actions_quip_create_doc.htm&language=en_US&type=5";
const QUIP_API = "https://quip.com/dev/automation/documentation";
const QUIP_TOUR = "https://trailhead.salesforce.com/content/learn/modules/quip-basics/take-a-tour-of-quip";
const RENAMED = "https://help.superhuman.com/hc/en-us/articles/46962825240077-Coda-is-becoming-Superhuman-Docs";
const SUPERHUMAN_PLANS = "https://superhuman.com/plans";
const SUPERHUMAN_DOCS_PLANS = "https://superhuman.com/plans/docs";
const CODA_BILLING = "https://help.superhuman.com/hc/en-us/articles/46210161369741-Superhuman-Docs-billing-and-pricing-basics";
const CODA_FREE_LIMITS = "https://help.superhuman.com/hc/en-us/articles/46210192940429-Doc-limits-on-Free-plan";
const CODA_TABLES = "https://help.superhuman.com/hc/en-us/articles/46210185731341-Overview-Tables";
const CODA_AUTOMATIONS = "https://help.superhuman.com/hc/en-us/articles/46210368832013-Automations-in-Superhuman-Docs";
const CODA_PACKS = "https://help.superhuman.com/hc/en-us/articles/46210216072717-Overview-Use-Packs-in-Superhuman-Docs";
const CODA_SALESFORCE = "https://coda.io/resources/guides/getting-started-with-the-salesforce-pack";
const CODA_MOBILE = "https://help.superhuman.com/hc/en-us/articles/46210352203021-Use-the-Superhuman-Docs-mobile-app";

const CODA_TABLE_TEXT = "Linked tables with formulas, shown as cards, a calendar, a timeline or a chart";
const QUIP_TABLE_TEXT = "Spreadsheets inside documents, up to a recommended 100,000 cells";
const CODA_AUTOMATION =
  "Built in: rules that run on a row change, a schedule, a form or a webhook; limited monthly runs on Free and Pro";
const QUIP_AUTOMATION = "Through Salesforce Flow or the Quip API";
const CODA_SALESFORCE_TEXT = "Salesforce Pack: for new customers, only with the Enterprise plan";
const QUIP_SALESFORCE_TEXT = "Live records, lists and reports inside documents; edits to records and lists sync back";

export const CODA_VS_QUIP: Record<string, CompareContentOverride> = {
  "coda-vs-quip": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Coda vs Quip: Quip Is Closing in 2027, What to Know",
    metaDescription:
      "Salesforce is closing Quip: no new customers, and no renewals after March 1, 2027. How it compares with Coda, now called Superhuman Docs.",
    shortAnswer:
      "Quip is closing. Salesforce stopped taking new customers on February 17, 2026, existing customers can't renew after March 1, 2027, and free users lose access on March 31, 2027. Coda is still sold, under a new name: it became Superhuman Docs on July 8, 2026. It combines documents with linked tables, buttons and automations, and has a free plan. If you are choosing today, only Coda is open to you.",
    verdict:
      "Choose Coda, now called Superhuman Docs, if you are deciding between the two: Quip no longer accepts new customers. If your company already uses Quip, it works until your current term ends, so plan the move now. Salesforce won't move your content for you, and after the term ends a site is read-only for 90 days before logins are blocked and the data is deleted. Teams that chose Quip for its Salesforce data should check which Coda plan includes the Salesforce Pack, and look at Slack, where Salesforce plans to carry on some of Quip's uses.",
    quickAnswerTldr:
      "Coda, now called Superhuman Docs, is the only one of the two a new customer can sign up for. Salesforce is closing Quip, and existing customers can't renew after March 1, 2027.",
    quickAnswerKeyFact:
      "Quip has been closed to new customers since February 17, 2026. Free users lose access on March 31, 2027, and paying customers when their current term ends.",
    quickAnswerWinnerName: "Coda",
    quickAnswerWinnerReason: "Quip no longer accepts new customers and is closing, while Coda is still sold and has a free plan.",

    keyDifferences: {
      // Neither maker names a team size. The two labels are swapped so that what matters most comes first.
      "Core Use Case Focus": {
        label: "Open to New Customers",
        entityAValue: "Yes, with a free plan",
        entityBValue: "No, closed on February 17, 2026; no renewals after March 1, 2027",
        winner: "a",
      },
      "Typical Team Size Sweet Spot": {
        label: "Main Use",
        entityAValue: "Documents that also hold tables and workflows",
        entityBValue: "Documents, spreadsheets and chat, with live Salesforce data",
        winner: "tie",
      },
      "Native Database/Table Capabilities": { entityAValue: CODA_TABLE_TEXT, entityBValue: QUIP_TABLE_TEXT, winner: "a" },
      "Automation & Workflow Features": { entityAValue: CODA_AUTOMATION, entityBValue: QUIP_AUTOMATION, winner: "a" },
      "Salesforce Integration Depth": { entityAValue: CODA_SALESFORCE_TEXT, entityBValue: QUIP_SALESFORCE_TEXT, winner: "b" },
      "Real-Time Collaboration": {
        entityAValue: "Several people can edit a doc and comment on it",
        entityBValue: "Several people can edit a document, with comments and chat beside it",
        winner: "tie",
      },
      "Learning Curve": {
        entityAValue: "Writing is easy; tables, views and formulas take longer",
        entityBValue: "Documents, spreadsheets and chat, with fewer ideas to learn",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "native-tables-databases",
      "built-in-integrations-packs-",
      "salesforce-native-integration",
      "automation-capabilities",
      "api-access",
    ],
    attributeUnits: { "built-in-integrations-packs-": null },
    attributes: {
      "native-tables-databases": {
        Coda: { valueText: CODA_TABLE_TEXT, winner: true },
        Quip: { valueText: QUIP_TABLE_TEXT, winner: false },
      },
      "built-in-integrations-packs-": {
        Coda: { valueText: "600+ Packs, depending on the plan: Slack and Gmail from Pro, Jira from Business, Salesforce on Enterprise", valueNumber: null, winner: true },
        Quip: { valueText: "Mainly Salesforce", valueNumber: null, winner: false },
      },
      "salesforce-native-integration": {
        Coda: { valueText: CODA_SALESFORCE_TEXT, winner: false },
        Quip: { valueText: QUIP_SALESFORCE_TEXT, winner: true },
      },
      "automation-capabilities": {
        Coda: { valueText: CODA_AUTOMATION, winner: true },
        Quip: { valueText: QUIP_AUTOMATION, winner: false },
      },
      "api-access": {
        Coda: { valueText: "Yes, and existing coda.io API addresses keep working", winner: false },
        Quip: { valueText: "Yes, 50 requests a minute per user by default", winner: false },
      },
    },

    entityText: {
      Coda: {
        shortDesc: "Document tool with linked tables, buttons and automations, called Superhuman Docs since July 2026",
        bestFor: "Teams that want documents, tables and simple workflows in one place, including teams leaving Quip",
      },
      Quip: {
        shortDesc: "Salesforce's document and spreadsheet tool, closed to new customers and being retired",
        bestFor: "Existing customers only, until their current term ends",
      },
    },
    prosCons: {
      Coda: {
        "Integrated relational tables with formulas, filters, and roll-ups—no separate database tool needed":
          "Tables that link to each other, with formulas and several views of the same data",
        "Built-in Packs (integrations) with 600+ apps including Slack, Jira, and Stripe (as of 2025)":
          "600+ Packs connect other tools, such as Slack, Jira and Gmail",
        "Native automation and button triggers for workflow optimization": "Built-in automations and buttons",
        "Scales from small docs to enterprise operational hubs": "A free plan, where people who only edit or view docs cost nothing",
        "API access for custom integrations and automation": "An API for your own integrations",
        "Steeper learning curve due to feature richness and customization options":
          "Tables, views and formulas take longer to learn than writing a document",
        "Higher pricing tier than Quip for advanced features":
          "Shared docs on the free plan stop at 50 objects and 1,000 table rows",
      },
      Quip: {
        "Minimal onboarding friction—intuitive for new users and teams": "Little to learn: documents, spreadsheets and chat",
        "Native Salesforce integration with one-click CRM record linking and embedded content":
          "Live Salesforce records, lists and reports inside a document",
        "Real-time co-editing optimized for lightweight, fast collaboration": "Comments and discussion stay on the document",
        "Lower cost for simple document and team collaboration needs": "Existing customers can use it until their current term ends",
        "Designed for quick adoption in fast-paced sales and customer success teams":
          "Documents can be turned into Slack canvases, if your company has them",
        "Limited database and table functionality—not designed for operational workflows":
          "Closing: no new customers, and no renewals after March 1, 2027",
        "Fewer built-in automation and workflow features compared to Coda":
          "No Android or Windows app since June 2024, and automation goes through Salesforce Flow or the API",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Quip being discontinued?",
        answer:
          "Yes. Salesforce says it is retiring all Quip products. New paid, free and trial accounts stopped on February 17, 2026. Paying customers can't renew after March 1, 2027, and free users lose access on March 31, 2027. When a paid term ends, the site is read-only for 90 days, then logins are blocked for 30 days, and then the data is deleted. Salesforce won't move the content for you, so export it before then.",
      },
      {
        question: "Is Coda now Superhuman Docs?",
        answer:
          "Yes. Coda was renamed Superhuman Docs on July 8, 2026. Its owner, Grammarly, had renamed itself Superhuman in October 2025. Existing docs, automations and coda.io links keep working, and existing plans and prices stayed the same.",
      },
    ],
    faqAnswers: {
      "Can I use Coda as a database replacement?":
        "For lists such as tasks, roadmaps or inventory, yes. Tables can link to each other, use formulas and appear as cards, a calendar, a timeline or a chart. On the free plan a shared doc stops at 1,000 table rows. For very large or complex data, a real database is still the better tool.",
      "Is Quip better for Salesforce users?":
        "Not for a new team, because Quip no longer accepts new customers. It did have the closer link: live Salesforce records, lists and reports inside a document, and edits to records and lists sync back. Salesforce says it will rebuild the most common Quip uses in Slack, Agentforce Sales and its other products. Coda has a Salesforce Pack that keeps a Salesforce report up to date in a table and can send edits back. New customers get it only with the Enterprise plan. Existing customers on an older Docs-only paid plan can buy it separately.",
      "Which platform has better mobile experience?":
        "Coda, because it has apps for iPhone and Android. You can edit and share docs there, but not add or edit formulas or change how a table looks. Quip still has an iPhone app. Its Android app stopped working on June 6, 2024, so on Android you open Quip in a browser.",
      "Can I automate workflows in Coda?":
        "Yes. Rules can run when a row changes, on a schedule, when a form is sent or through a webhook, and they can update rows, notify people or send messages through apps such as Slack and Gmail. Free and Pro have a monthly limit on runs. Quip has no rules like these of its own: it relies on Salesforce Flow or its API.",
      "Which is cheaper for a small team?":
        "Coda, because Quip can no longer be bought. Coda has a free plan, and Superhuman Pro, which includes it, costs $12 per member a month billed yearly, or $15 billed monthly. For docs, only the people who create them are charged. If you already pay for Quip, you can't renew after March 1, 2027, so compare Coda with the other tools you already have.",
    },

    sources: [
      {
        claim:
          "Quip: closed to new customers on February 17, 2026; no renewals after March 1, 2027; free users until March 31, 2027; read-only, blocked and deletion phases; content is not moved automatically; conversion to Slack canvases",
        url: QUIP_RETIREMENT,
      },
      { claim: "Quip: iPhone app; Android and Windows apps retired on June 6, 2024", url: QUIP_REQUIREMENTS },
      { claim: "Quip: live Salesforce data in documents, with edits that sync back", url: QUIP_LIVE_DATA },
      { claim: "Quip: recommended maximum of 100,000 cells in a spreadsheet", url: QUIP_SIZE },
      { claim: "Quip: actions in Salesforce Flow", url: QUIP_FLOW },
      { claim: "Quip: Automation API and its default limits", url: QUIP_API },
      { claim: "Quip: documents, spreadsheets, chats and discussion on the document", url: QUIP_TOUR },
      {
        claim: "Coda became Superhuman Docs on July 8, 2026; Grammarly became Superhuman in October 2025; docs, links, API and plans carry on; paid Packs are not sold with the bundle",
        url: RENAMED,
      },
      { claim: "Superhuman Pro: $12 per member a month billed yearly, $15 billed monthly", url: SUPERHUMAN_PLANS },
      { claim: "Coda: only Doc Makers are charged; editors and viewers are free", url: CODA_BILLING },
      { claim: "Coda free plan: 50 objects and 1,000 table rows in a shared doc", url: CODA_FREE_LIMITS },
      { claim: "Coda: tables, views and links between tables", url: CODA_TABLES },
      { claim: "Coda: automation triggers and monthly limits on Free and Pro", url: CODA_AUTOMATIONS },
      { claim: "Coda: 600+ Packs", url: CODA_PACKS },
      { claim: "Coda: which tools connect on which plan", url: SUPERHUMAN_DOCS_PLANS },
      { claim: "Coda: the Salesforce Pack and which plan includes it", url: CODA_SALESFORCE },
      { claim: "Coda: what the phone app can't do", url: CODA_MOBILE },
    ],
    retiredClaims: [
      "acquired by Salesforce in 2018",
      "sub-1-week",
      "< 1 week",
      "2-4 weeks",
      "$10/user",
      "$10/month",
      "Quip Starter",
      "Both offer free tiers",
      "5-500+",
      "2-100",
      "(2025)",
      "as of 2025",
      "Choose Quip",
      "Stripe",
      "requires custom setup",
    ],
  },
};
