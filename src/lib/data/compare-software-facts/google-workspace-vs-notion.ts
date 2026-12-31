// Google Workspace vs Notion (/compare/google-workspace-vs-notion), checked Dec 31, 2026.
//
// The page priced Google Workspace at $6 (Business Starter is $7 with a one-year commitment) and
// named a Notion "Team plan" (it is Plus), gave Notion's free plan 10 GB (it is
// 512 MB of files), 10,000 templates (30,000+) and Google unlimited people in a file
// (up to 100). Hours to learn, "~500" Google templates and API rates had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const WORKSPACE_PRICES = "https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans";
const WORKSPACE_PRICING = "https://workspace.google.com/pricing";
const WORKSPACE_WHAT_IS = "https://workspace.google.com/resources/what-is-workspace/";
const WORKSPACE_SECURITY = "https://workspace.google.com/learn-more/security/security-whitepaper/page-5/";
const WORKSPACE_GMAIL_ACCOUNTS = "https://knowledge.workspace.google.com/admin/domains/about-gmail-based-google-workspace-accounts";
const GOOGLE_SHARING = "https://support.google.com/a/users/answer/9305685?hl=en";
const GOOGLE_OFFLINE = "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DDesktop";
const GOOGLE_OFFLINE_IPHONE = "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DiOS";
const GOOGLE_SHEETS_TABLES = "https://support.google.com/docs/answer/14239833?hl=en-eu";
const GOOGLE_SHEETS_TIMELINE = "https://support.google.com/docs/answer/12935277?hl=en";
const GOOGLE_SIDE_PANEL = "https://support.google.com/mail/answer/106237?hl=en&co=GENIE.Platform%3DDesktop";
const NOTION_PRICING = "https://www.notion.com/pricing";
const NOTION_TEMPLATES = "https://www.notion.com/templates";
const NOTION_RELATIONS = "https://www.notion.com/help/relations-and-rollups";
const NOTION_OFFLINE = "https://www.notion.com/help/use-pages-offline";
const NOTION_MAIL_AGENTS = "https://www.notion.com/help/connect-mail-to-custom-agents";
const NOTION_TIMELINE = "https://www.notion.com/help/guides/intro-to-timeline-view";
const NOTION_PERFORMANCE = "https://www.notion.com/help/optimize-database-load-times-and-performance";

const GOOGLE_DATA = "Google Sheets, with typed columns, grouped rows and saved filter views";
const NOTION_DATA = "Linked databases with relations, rollups and formulas";
const GOOGLE_TEMPLATES = "Ready-made tables in Sheets and building blocks in Docs";
const NOTION_TEMPLATE_TEXT = "30,000+ templates, made by its community";

export const GOOGLE_WORKSPACE_VS_NOTION: Record<string, CompareContentOverride> = {
  "google-workspace-vs-notion": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Google Workspace and Notion: plan prices, email, databases, storage and offline work, and which one fits your team.",
    shortAnswer:
      "Google Workspace is a set of office apps: Gmail at your company's own address, Calendar, Drive, Docs, Sheets and Meet, from $7 per user a month with a one-year commitment. Notion is one workspace for documents, wikis and linked databases, with a free plan and Plus at $10 per seat a month billed yearly. Notion has no email inbox, so many teams that choose it still need an email service such as Gmail.",
    verdict:
      "Choose Google Workspace if you need company email, a calendar, video meetings and ordinary documents and spreadsheets. Choose Notion if you want a wiki, linked databases and project tracking in one place, and someone on the team will set it up. They overlap in documents, but one doesn't replace the other, and some teams use both.",
    quickAnswerTldr:
      "Google Workspace is the better pick for company email, calendars and shared files, from $7 per user a month with a one-year commitment. Notion is the better pick for a wiki and linked databases, with a free plan and Plus at $10 per seat a month billed yearly.",
    quickAnswerKeyFact:
      "Business Starter includes Gmail at your own address and 30 GB of storage per user for $7 a month with a one-year commitment. Notion has no email inbox, but it has a free plan and databases that link to each other.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "It depends on what you need: Google Workspace for email and files, and Notion for a wiki and databases.",

    // We found no figure from Notion for how many people can edit a page at once.
    dropKeyDifferences: ["Real-time Co-editing Users"],
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Email, calendar, meetings and office files",
        entityBValue: "Documents, wikis and linked databases",
        winner: "tie",
      },
      "Starting Price (USD/month per user)": {
        label: "Lowest Paid Plan",
        entityAValue: "Business Starter: $7 per user a month with a one-year commitment, $8.40 without a commitment",
        entityBValue: "Plus: $10 per seat a month billed yearly",
        winner: "a",
      },
      "Built-in Email": {
        entityAValue: "Yes, Gmail at your company's own address",
        entityBValue: "No inbox; its AI agents can work with a connected Gmail or Outlook account",
        winner: "a",
      },
      "Database/Table Functionality": { entityAValue: GOOGLE_DATA, entityBValue: NOTION_DATA, winner: "b" },
      "Template Library Size": { label: "Templates", entityAValue: GOOGLE_TEMPLATES, entityBValue: NOTION_TEMPLATE_TEXT, winner: "b" },
      "Learning Curve": {
        entityAValue: "Familiar apps, each with one job",
        entityBValue: "You build your own setup from pages and databases, or start from a template",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "starting-price-usd-month-per-user-",
      "template-library-size",
      "free-tier-storage",
      "advanced-database-features",
      "offline-editing-support",
    ],
    attributeUnits: { "starting-price-usd-month-per-user-": null, "template-library-size": null, "free-tier-storage": null },
    attributes: {
      "starting-price-usd-month-per-user-": {
        "Google Workspace": { valueText: "$7 with a one-year commitment (Business Starter)", valueNumber: 7, winner: true },
        Notion: { valueText: "$10 billed yearly (Plus)", valueNumber: 10, winner: false },
      },
      "template-library-size": {
        "Google Workspace": { valueText: GOOGLE_TEMPLATES, valueNumber: null, winner: false },
        Notion: { valueText: NOTION_TEMPLATE_TEXT, valueNumber: null, winner: true },
      },
      "free-tier-storage": {
        "Google Workspace": {
          valueText: "15 GB with a free personal Google Account; Workspace itself has only a trial",
          valueNumber: null,
          winner: true,
        },
        Notion: { valueText: "512 MB of files, up to 5 MB each", valueNumber: null, winner: false },
      },
      "advanced-database-features": {
        "Google Workspace": { valueText: GOOGLE_DATA, winner: false },
        Notion: { valueText: NOTION_DATA, winner: true },
      },
      "offline-editing-support": {
        "Google Workspace": {
          valueText: "Docs, Sheets and Slides, in Chrome or Edge with an extension, and in the phone apps",
          winner: false,
        },
        Notion: { valueText: "Saved pages can be viewed and edited in the desktop and phone apps, not in a browser", winner: false },
      },
    },

    entityText: {
      "Google Workspace": {
        shortDesc: "Google's paid office suite: Gmail, Calendar, Drive, Docs, Sheets, Slides and Meet",
        bestFor: "Teams that need company email, calendars, meetings and shared files that work without much setup",
      },
      Notion: {
        bestFor: "Teams that want a wiki, documents and linked databases in one place, and will set it up themselves",
      },
    },
    prosCons: {
      "Google Workspace": {
        "Integrated Gmail with professional email hosting": "Gmail at your company's own address",
        "Seamless real-time co-editing across all apps with zero learning curve":
          "Up to 100 people can work in the same Docs, Sheets or Slides file at once",
        "Enterprise-grade security (SOC 2 Type II, HIPAA-compliant options)": "Audited for ISO 27001, SOC 2 and SOC 3",
        "Tight integration with Google Drive and 100+ third-party apps":
          "Calendar, notes and tasks open in a panel beside Gmail, Drive and Docs",
        "Starting at $6/month per user—most affordable enterprise option":
          "Business Starter is $7 per user a month with a one-year commitment, with 30 GB of storage",
        "Limited database and relational data management (Sheets lack Notion's advanced features)":
          "Structured data lives in spreadsheets, not in linked databases",
        "Fewer customization options for complex workflows—primarily built for document collaboration":
          "Gemini inside Docs and Sheets needs Business Standard, $14 per user a month with a one-year commitment",
      },
      Notion: {
        "Advanced database features (relational tables, rollups, filters, sort, group-by operations)":
          "Databases that link to each other, with rollups, filters and several views",
        "10,000+ community templates for rapid deployment across use cases": "30,000+ templates to start from",
        "Flexible page hierarchy and custom properties for knowledge organization":
          "Pages sit inside pages, so a wiki can grow with the team",
        "AI-powered features (Notion AI) for content generation and summarization":
          "Notion AI included from Business, $20 per seat a month billed yearly",
        "Offline mode support and markdown export compatibility": "Saved pages work offline in the desktop and phone apps",
        "No native email integration—requires third-party services (Gmail, Zapier)":
          "No email inbox, so you still need an email service",
        "Steep learning curve requiring 4-8 hours to master advanced features; slower performance with large databases (100,000+ items)":
          "You build your own setup, and databases can load more slowly as they gain pages, visible properties and complex formulas",
      },
    },

    faqAnswers: {
      "Does Notion have email like Google Workspace?":
        "No. Notion has no email inbox and no company email addresses. You can connect a Gmail or Outlook account, and Notion's Custom Agents can then read, sort, draft and send messages for you, on plans that include them. Google Workspace includes Gmail at your company's own address on every business plan, so it is the better choice if you need email.",
      "Which is cheaper for a small team of 5 people?":
        "On the lowest paid plans, Google Workspace: five people cost $35 a month on Business Starter with a one-year commitment ($7 each), or $42 without one. Notion Plus is $10 per seat billed yearly, so $50 a month. Notion also has a free plan, but it limits the number of blocks and stops files at 5 MB each. Google Workspace has a 14-day trial and no free plan. Personal Google Accounts are free, with 15 GB of storage and no company email address.",
      "Can I use Notion as a replacement for Google Sheets?":
        "Partly. Notion's databases are better for lists you want to link, filter and show in different views, such as projects, contacts or content. Google Sheets is better for calculations, budgets and models, because every cell can hold its own formula. Some teams use both.",
      "Which tool is better for project management?":
        "Notion, for most teams. A project can be a database shown as a board, a calendar or a timeline with dependencies, and you can start from a template. In Google Workspace you would track projects in Google Sheets, which has ready-made tables, and a timeline view on eligible plans such as Business Standard. If you need workload tracking or critical path, look at a dedicated project tool instead.",
      "What's the learning curve difference between these tools?":
        "Google Workspace is easier to start with, because Gmail, Calendar and Docs work the way many people already know. In Notion, writing a page is simple too, but linked databases and formulas take practice, and someone has to design the workspace. Reviewers on G2 also rate Google Workspace higher than Notion for ease of use, setup and administration (August 2026).",
    },

    sources: [
      { claim: "Google Workspace: Business Starter $7 and Business Standard $14 per user a month with a one-year commitment; $8.40 for Starter without one", url: WORKSPACE_PRICES },
      { claim: "Google Workspace: storage by plan, Gemini in Docs and Sheets from Business Standard, 14-day trial", url: WORKSPACE_PRICING },
      { claim: "Google Workspace: the apps it includes, and 15 GB free for personal use", url: WORKSPACE_WHAT_IS },
      { claim: "Google Workspace: ISO 27001, SOC 2 and SOC 3", url: WORKSPACE_SECURITY },
      { claim: "Google Workspace: the full features need a verified domain", url: WORKSPACE_GMAIL_ACCOUNTS },
      { claim: "Google: up to 100 people in a file at the same time", url: GOOGLE_SHARING },
      { claim: "Google: Docs, Sheets and Slides offline in Chrome or Edge", url: GOOGLE_OFFLINE },
      { claim: "Google: offline files on iPhone", url: GOOGLE_OFFLINE_IPHONE },
      { claim: "Google Sheets: tables with column types, grouped rows, filter views and templates", url: GOOGLE_SHEETS_TABLES },
      { claim: "Google Sheets: timeline view and which plans have it", url: GOOGLE_SHEETS_TIMELINE },
      { claim: "Google: Calendar, Keep and Tasks beside Gmail, Drive and Docs", url: GOOGLE_SIDE_PANEL },
      {
        claim:
          "Notion: Plus $10 and Business $20 per seat a month billed yearly; Free with limited blocks, 5 MB files and 512 MB of files; AI credits from Business",
        url: NOTION_PRICING,
      },
      { claim: "Notion: 30,000+ templates from its community", url: NOTION_TEMPLATES },
      { claim: "Notion: relations and rollups", url: NOTION_RELATIONS },
      { claim: "Notion: offline pages in the desktop and phone apps", url: NOTION_OFFLINE },
      { claim: "Notion: agents with a connected Gmail or Outlook account", url: NOTION_MAIL_AGENTS },
      { claim: "Notion: timeline view with dependencies", url: NOTION_TIMELINE },
      { claim: "Notion: what slows a database down", url: NOTION_PERFORMANCE },
      { claim: "G2: reviewers on ease of use, setup and administration", url: "https://www.g2.com/compare/google-workspace-vs-notion" },
    ],
    retiredClaims: [
      "$6/",
      "$6 ",
      "Team plan",
      "$30/month",
      "10,000+",
      "~500",
      "20x",
      "4-8 hours",
      "10 GB",
      "unlimited simultaneous",
      "requests/minute",
      "100+ third-party",
      "via Zapier",
      "100,000+",
      "HIPAA",
    ],
  },
};
