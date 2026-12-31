// Google Docs vs Coda (/compare/coda-vs-google-docs), checked Dec 31, 2026.
// Stored order: Google Docs first, Coda second.
//
// The page did not say that Coda has been called Superhuman Docs since July 8, 2026.
// It said Coda has no phone app and no free plan for teams (it has both), priced it
// at $10 (Superhuman Pro, which includes it, is $12 billed yearly) and gave Google
// Docs "unlimited" people at once (up to 100). Minutes to learn had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const RENAMED = "https://help.superhuman.com/hc/en-us/articles/46962825240077-Coda-is-becoming-Superhuman-Docs";
const SUPERHUMAN_PLANS = "https://superhuman.com/plans";
const SUPERHUMAN_DOCS_PLANS = "https://superhuman.com/plans/docs";
const CODA_BILLING = "https://help.superhuman.com/hc/en-us/articles/46210161369741-Superhuman-Docs-billing-and-pricing-basics";
const CODA_FREE_LIMITS = "https://help.superhuman.com/hc/en-us/articles/46210192940429-Doc-limits-on-Free-plan";
const CODA_TABLES = "https://help.superhuman.com/hc/en-us/articles/46210185731341-Overview-Tables";
const CODA_AUTOMATIONS = "https://help.superhuman.com/hc/en-us/articles/46210368832013-Automations-in-Superhuman-Docs";
const CODA_PACKS = "https://help.superhuman.com/hc/en-us/articles/46210216072717-Overview-Use-Packs-in-Superhuman-Docs";
const CODA_OFFLINE = "https://help.superhuman.com/hc/en-us/articles/46210352535309-Use-your-docs-while-offline";
const CODA_MOBILE = "https://help.superhuman.com/hc/en-us/articles/46210352203021-Use-the-Superhuman-Docs-mobile-app";
const GOOGLE_FREE = "https://workspace.google.com/resources/what-is-workspace/";
const GOOGLE_STORAGE = "https://support.google.com/googleone/answer/9312312?hl=en";
const DOCS_SHARING = "https://support.google.com/a/users/answer/9305685?hl=en";
const DOCS_TABLES = "https://support.google.com/docs/answer/1696711?hl=en&co=GENIE.Platform%3DDesktop";
const DOCS_LINKED = "https://support.google.com/docs/answer/7009814?hl=en-GB&ref_topic=1361463";
const DOCS_OFFLINE = "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DDesktop";
const DOCS_OFFLINE_IPHONE = "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DiOS";
const DOCS_IPHONE = "https://support.google.com/docs/answer/7068618?hl=en&co=GENIE.Platform%3DiOS";
const DOCS_APPS_SCRIPT = "https://developers.google.com/apps-script/guides/docs";
const WORKSPACE_STUDIO = "https://support.google.com/workspace-studio/answer/16444479?hl=en";
const SIDE_PANEL = "https://support.google.com/mail/answer/106237?hl=en&co=GENIE.Platform%3DDesktop";

const DOCS_TABLE_TEXT = "Tables you can sort, and tables linked from Google Sheets, up to 400 cells";
const CODA_TABLE_TEXT = "Linked tables with formulas, shown as cards, a calendar, a timeline or a chart";
const DOCS_AUTOMATION = "No ready-made rules; scripts through Apps Script, or Google Workspace Studio, a separate tool";
const CODA_AUTOMATION =
  "Built in: rules that run on a row change, a schedule, a form or a webhook; limited monthly runs on Free and Pro";
const DOCS_OFFLINE_TEXT = "Create and edit offline in Chrome or Edge with an extension, or in the phone apps";
const CODA_OFFLINE_TEXT = "Keep editing a doc that is already open; a doc won't open without a connection";

export const CODA_VS_GOOGLE_DOCS: Record<string, CompareContentOverride> = {
  "coda-vs-google-docs": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Google Docs and Coda, now called Superhuman Docs: price, tables, automations, offline work and phone apps, and which one fits your team.",
    shortAnswer:
      "Google Docs is a free word processor for writing and editing together. Coda, renamed Superhuman Docs on July 8, 2026, is a document with linked tables, buttons and automations inside it. Google Docs is the simpler choice for writing and sharing text. Coda fits when a team also wants to track work or data in the same place, and it has a free plan with limits on shared docs.",
    verdict:
      "Choose Google Docs if you mostly write, comment and share, want it free, or need to work offline. Choose Coda, now called Superhuman Docs, if your documents need tables that connect to each other, buttons and automations. Paid use of Coda starts at $12 per member a month billed yearly with Superhuman Pro, which also includes the Grammarly writing tools.",
    quickAnswerTldr:
      "Google Docs is the better pick for free, simple writing together and for offline work. Coda, now called Superhuman Docs, is the better pick for teams that want tables, buttons and automations inside their documents.",
    quickAnswerKeyFact:
      "Google Docs is free with a Google Account, and up to 100 people can work in one file at once. Coda has a free plan too, but a shared doc on it stops at 50 objects and 1,000 table rows; Superhuman Pro, at $12 per member a month billed yearly, removes the size limit.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "It depends on the work: Google Docs for writing, and Coda for documents that also track work or data.",

    keyDifferences: {
      "Starting Price (2026)": {
        label: "Starting Price",
        entityAValue: "Free with a Google Account",
        entityBValue: "Free plan with limits; Superhuman Pro is $12 per member a month billed yearly",
        winner: "a",
      },
      "Database Capabilities": { entityAValue: DOCS_TABLE_TEXT, entityBValue: CODA_TABLE_TEXT, winner: "b" },
      "Automation Features": { entityAValue: DOCS_AUTOMATION, entityBValue: CODA_AUTOMATION, winner: "b" },
      "Offline Editing": { entityAValue: DOCS_OFFLINE_TEXT, entityBValue: CODA_OFFLINE_TEXT, winner: "a" },
      "Learning Curve (Time to Productivity)": {
        label: "Learning Curve",
        entityAValue: "Familiar if you have used a word processor",
        entityBValue: "Writing is easy; tables, views and formulas take longer",
        winner: "a",
      },
      "Real-Time Collaboration Users (Free Tier)": {
        label: "Working Together",
        entityAValue: "Up to 100 people in a file at once",
        entityBValue: "Share with as many people as you like; people who only edit are free",
        winner: "tie",
      },
      "Primary Use Case": {
        entityAValue: "Writing and editing documents",
        entityBValue: "Documents that also hold tables and workflows",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "base-price-monthly-per-user-",
      "database-relational-capability",
      "native-automation-workflow-triggers",
      "offline-editing-support",
      "integration-ecosystem",
      "mobile-app-editing-capability",
    ],
    attributeUnits: { "base-price-monthly-per-user-": null },
    attributes: {
      "base-price-monthly-per-user-": {
        "Google Docs": { valueText: "Free", valueNumber: 0, winner: true },
        Coda: { valueText: "Free plan with limits, then $12 billed yearly (Superhuman Pro)", valueNumber: null, winner: false },
      },
      "database-relational-capability": {
        "Google Docs": { valueText: DOCS_TABLE_TEXT, winner: false },
        Coda: { valueText: CODA_TABLE_TEXT, winner: true },
      },
      "native-automation-workflow-triggers": {
        "Google Docs": { valueText: DOCS_AUTOMATION, winner: false },
        Coda: { valueText: CODA_AUTOMATION, winner: true },
      },
      "offline-editing-support": {
        "Google Docs": { valueText: DOCS_OFFLINE_TEXT, winner: true },
        Coda: { valueText: CODA_OFFLINE_TEXT, winner: false },
      },
      "integration-ecosystem": {
        "Google Docs": { valueText: "Google Sheets, Drive, Calendar, Tasks and other Google apps", winner: false },
        Coda: { valueText: "600+ Packs, depending on the plan: Slack and Gmail from Pro, Jira from Business, Salesforce on Enterprise, plus an API", valueNumber: null, winner: true },
      },
      "mobile-app-editing-capability": {
        "Google Docs": { valueText: "iPhone and Android apps; create and edit, including Word files", winner: true },
        Coda: { valueText: "iPhone and Android apps; edit docs, but not formulas or table layouts", winner: false },
      },
    },

    entityText: {
      Coda: {
        shortDesc: "Document tool with linked tables, buttons and automations, called Superhuman Docs since July 2026",
        bestFor: "Product and operations teams that want documents, tables and simple workflows in one place",
      },
    },
    prosCons: {
      "Google Docs": {
        "Completely free with unlimited collaborators":
          "Free with a Google Account, with 15 GB of storage shared with Gmail and Photos",
        "Offline editing mode with automatic sync": "Works offline in Chrome or Edge with an extension, and in the phone apps",
        "Deep integration with Google Workspace (Sheets, Forms, Gmail)":
          "Calendar, notes and tasks open in a panel beside the document",
        "Mobile apps for iOS and Android with full editing": "Phone apps for iPhone and Android that also open and edit Word files",
        "Table functionality limited to basic layouts without relational queries":
          "Tables are simple: you can sort them, but not link one to another",
        "No automation or conditional logic for workflows":
          "No ready-made automation rules: you need Apps Script code or Google Workspace Studio, a separate tool",
        "Cannot embed databases or aggregate data from multiple sources":
          "A table linked from Google Sheets stops at 400 cells",
      },
      Coda: {
        "Relational databases with advanced filtering, rollups, and lookups":
          "Tables that link to each other, with formulas and several views of the same data",
        "Built-in automations and workflow buttons reduce manual tasks": "Built-in automations and buttons",
        "Single unified workspace replaces docs, sheets, and basic project tools":
          "Documents, tables and simple project tracking in one place",
        "API and Zapier integration for external tool connectivity": "600+ Packs connect other tools, such as Slack, Jira and Gmail",
        "Template gallery with pre-built solutions for common workflows": "Templates you can add to a page from the / menu",
        "$10/month minimum cost per user—no truly free option for teams":
          "Shared docs on the free plan stop at 50 objects and 1,000 table rows",
        "Steeper learning curve requiring 30-60 minutes to master core features":
          "Tables, views and formulas take longer to learn than writing a document",
        "Browser-only access without offline editing capability":
          "A doc won't open without a connection, and formulas can't be edited on a phone",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Coda now Superhuman Docs?",
        answer:
          "Yes. Coda was renamed Superhuman Docs on July 8, 2026. Its owner, Grammarly, had renamed itself Superhuman in October 2025. Existing docs, automations and coda.io links keep working, and existing plans and prices stayed the same. It is a separate product from Google Docs.",
      },
    ],
    faqAnswers: {
      "Can I use Coda or Google Docs offline?":
        "Google Docs, yes: on a computer you can create and edit files offline in Chrome or Edge once you have turned on offline access and its extension, and the phone apps can keep files on the device. Coda only partly: if a doc is already open when the connection drops, you can keep editing and it saves when you are back online, but you can't open a doc without a connection.",
      "Which is better for managing databases and structured data?":
        "Coda. Its tables can link to each other, use formulas and appear as cards, a calendar, a timeline or a chart. In Google Docs you can sort a table and link one from Google Sheets, up to 400 cells. If your data already lives in Google Sheets, keep it there and link the part you need.",
      "Is there a free version of Coda?":
        "Yes. On the free plan, docs you keep to yourself have no limit on pages or table rows. A doc you share stops at 50 objects, such as pages, tables and buttons, and 1,000 table rows, and becomes read-only if it stays over the limit for 14 days. Superhuman Pro removes the limit at $12 per member a month billed yearly, or $15 billed monthly. People who only edit or view docs are free. Google Docs is free with a Google Account.",
      "Can I automate tasks in Google Docs or Coda?":
        "In Coda, yes: rules can run when a row changes, on a schedule, when a form is sent or through a webhook, and buttons can start actions by hand. Free and Pro have a monthly limit on runs. Google Docs has no ready-made rules, but people who code can add scripts from its Extensions menu. Google Workspace Studio, a separate tool, can automate tasks across Google's apps. It comes with Business Starter and higher, and many school plans.",
      "How do these tools compare for team collaboration?":
        "Both let several people edit the same document and leave comments. Up to 100 people can work in one Google Docs file at a time. Google Docs is the simpler place to write together. Coda suits a team that wants its notes, tables and task lists in the same doc.",
    },

    sources: [
      {
        claim: "Coda became Superhuman Docs on July 8, 2026; Grammarly became Superhuman in October 2025; docs, links and plans carry on",
        url: RENAMED,
      },
      { claim: "Superhuman Pro: $12 per member a month billed yearly, $15 billed monthly, with unlimited doc size", url: SUPERHUMAN_PLANS },
      { claim: "Coda: only Doc Makers are charged; editors and viewers are free", url: CODA_BILLING },
      { claim: "Coda free plan: 50 objects and 1,000 table rows in a shared doc, and a 14-day grace period", url: CODA_FREE_LIMITS },
      { claim: "Coda: tables, views and links between tables", url: CODA_TABLES },
      { claim: "Coda: automation triggers and monthly limits on Free and Pro", url: CODA_AUTOMATIONS },
      { claim: "Coda: 600+ Packs", url: CODA_PACKS },
      { claim: "Coda: which tools connect on which plan", url: SUPERHUMAN_DOCS_PLANS },
      { claim: "Coda: what works offline", url: CODA_OFFLINE },
      { claim: "Coda: what the phone app can't do", url: CODA_MOBILE },
      { claim: "Google: Docs and 15 GB of storage free for personal use", url: GOOGLE_FREE },
      { claim: "Google: 15 GB shared across Gmail, Drive and Photos", url: GOOGLE_STORAGE },
      { claim: "Google Docs: up to 100 people in a file at the same time", url: DOCS_SHARING },
      { claim: "Google Docs: sorting tables", url: DOCS_TABLES },
      { claim: "Google Docs: tables linked from Sheets, up to 400 cells", url: DOCS_LINKED },
      { claim: "Google Docs: offline work in Chrome or Edge", url: DOCS_OFFLINE },
      { claim: "Google Docs: offline files on iPhone", url: DOCS_OFFLINE_IPHONE },
      { claim: "Google Docs: what the iPhone app does", url: DOCS_IPHONE },
      { claim: "Google Workspace Studio: which accounts can use it", url: WORKSPACE_STUDIO },
      { claim: "Google Docs: scripts written from inside a document", url: DOCS_APPS_SCRIPT },
      { claim: "Google Docs: side panel with Calendar, Keep and Tasks", url: SIDE_PANEL },
    ],
    retiredClaims: [
      "$10/month",
      "$10 per",
      "30-60 minutes",
      "Under 5 minutes",
      "unlimited collaborators",
      "unlimited users",
      "10x+",
      "Web-only via mobile",
      "browser-based only",
      "Browser-only",
      "100+ native",
      "Zapier",
      "no truly free",
    ],
  },
};
