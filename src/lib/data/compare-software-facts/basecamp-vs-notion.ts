// Basecamp vs Notion (/compare/basecamp-vs-notion), checked Dec 31, 2026.
//
// The page said Basecamp is $99 a month for unlimited users and has no free plan.
// $99 is now Pro Plus, for up to 15 people. There is a free plan (1 project, 3 people),
// Freelancer is $29, Pro $79 and Pro Unlimited $199 billed yearly in the price list
// (another passage on the same page says $329). Notion was priced up to $25 a
// person (Plus is $10 and Business $20). Setup hours had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BASECAMP_PRICING = "https://basecamp.com/pricing";
const BASECAMP_PROJECT = "https://5.basecamp-help.com/article/1176-creating-and-setting-up-a-project";
const BASECAMP_FEATURES = "https://basecamp.com/features";
const BASECAMP_MOBILE = "https://5.basecamp-help.com/article/1146-basecamp-on-mobile";
const BASECAMP_INTEGRATIONS = "https://basecamp.com/integrations";
const BASECAMP_EXPORT = "https://5.basecamp-help.com/article/1139-export-your-basecamp-data";
const NOTION_PRICING = "https://www.notion.com/pricing";
const NOTION_FEATURES = "https://www.notion.com/product/all-features";
const NOTION_MOBILE = "https://www.notion.com/help/notion-for-mobile";
const NOTION_EXPORT = "https://www.notion.com/help/export-your-content";

export const BASECAMP_VS_NOTION: Record<string, CompareContentOverride> = {
  "basecamp-vs-notion": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Basecamp and Notion: fixed team prices against per-seat plans, free plans, chat, views and setup, and which one fits your team.",
    shortAnswer:
      "Basecamp gives each project its own page with to-dos, messages, files, a calendar and a chat, for one fixed price per team: $29 a month for up to 5 people, $79 for up to 10 and $99 for up to 15. Notion is a workspace for documents, wikis and databases, priced per person: Plus is $10 per seat a month billed yearly ($12 billed monthly). Both have a free plan. Pick Basecamp for ready-made project tools with chat, and Notion for documents and a setup you design yourself.",
    verdict:
      "Choose Basecamp if you want project tools that work without building anything, with team chat included and a price that doesn't change with each person you add, up to the plan's limit. Choose Notion if you need a wiki, documents and linked databases next to your projects, and someone on the team will set them up.",
    quickAnswerTldr:
      "Basecamp is the better pick for running projects with chat, to-dos and files ready to use at a fixed team price. Notion is the better pick for documents, wikis and databases you shape yourself.",
    quickAnswerKeyFact:
      "For 10 people, Basecamp Pro costs $79 a month in total and allows 8 active projects. Notion Plus costs $100 a month billed yearly, or $120 billed monthly.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on the work: Basecamp for project tools and chat that are ready to use, and Notion for documents and databases you can shape.",

    keyDifferences: {
      "Pricing Model": {
        entityAValue: "Fixed per team: $29 a month (5 people), $79 (10) or $99 (15)",
        entityBValue: "Per person: Plus $10 or Business $20 per seat a month billed yearly",
        winner: "tie",
      },
      "Best For": {
        entityAValue: "Running projects with to-dos, messages, files and chat",
        entityBValue: "Documents, wikis and databases, with projects beside them",
        winner: "tie",
      },
      "Learning Curve": {
        entityAValue: "You add ready-made tools to a project, with little to set up",
        entityBValue: "You build your own setup from pages and databases, or start from a template",
        winner: "a",
      },
      Customization: {
        entityAValue: "You choose and rename the tools in a project and save templates",
        entityBValue: "Pages, databases, properties and views you design yourself",
        winner: "b",
      },
      "Collaboration Features": {
        entityAValue: "Team chat, private messages, message boards, comments and files",
        entityBValue: "Comments, mentions and editing a page together; no team chat",
        winner: "a",
      },
      "Free Trial": {
        label: "Free Plan",
        entityAValue: "1 project, 3 people and 1 GB; paid plans have a 30-day trial",
        entityBValue: "A limited number of blocks, files up to 5 MB each and 7 days of page history",
        winner: "tie",
      },
      Integrations: {
        entityAValue: "Third-party apps, an API and AI agents such as Claude and ChatGPT",
        entityBValue: "Connections such as Slack, an API and a web clipper",
        winner: "tie",
      },
    },

    // The pricing and free plan rows repeat the key differences; setup hours had no source.
    keepAttributeSlugs: [
      "cost-for-10-person-team-annual-",
      "project-view-types",
      "real-time-collaboration-on-tasks",
      "mobile-app-availability",
    ],
    attributeUnits: { "cost-for-10-person-team-annual-": null, "project-view-types": null },
    attributes: {
      "cost-for-10-person-team-annual-": {
        Basecamp: { valueText: "$948 (Pro, $79 a month, up to 8 active projects)", valueNumber: 948, winner: true },
        Notion: { valueText: "$1,200 (Plus, $10 per seat a month billed yearly)", valueNumber: 1200, winner: false },
      },
      "project-view-types": {
        Basecamp: {
          valueText: "To-do lists, a board (Card Table), a calendar, Hill Charts and a timeline of projects (Lineup)",
          valueNumber: null,
          winner: false,
        },
        Notion: { valueText: "Table, board, timeline, calendar, list, gallery and chart", valueNumber: null, winner: true },
      },
      "real-time-collaboration-on-tasks": {
        Basecamp: { valueText: "Chat in each project, private messages and comments", winner: false },
        Notion: { valueText: "Several people can edit a page at once, with comments and mentions", winner: false },
      },
      "mobile-app-availability": {
        Basecamp: { valueText: "iPhone, iPad and Android, with the same features as the browser", winner: true },
        Notion: { valueText: "iPhone and Android; columns become one, and importing needs a computer", winner: false },
      },
    },

    entityText: {
      Basecamp: {
        bestFor: "Teams of up to 15 people, or much larger ones on Pro Unlimited, that want project tools and chat ready to use at a fixed price.",
      },
      Notion: {
        bestFor: "Teams and individuals whose work starts in documents, wikis and databases, and who can spend time on the setup.",
      },
    },
    prosCons: {
      Basecamp: {
        "Flat $99/month pricing for unlimited users reduces per-head costs for large teams":
          "Fixed team prices: $29 a month for up to 5 people, $79 for up to 10 and $99 for up to 15",
        "Minimal onboarding with pre-configured project templates and workflows ready to use":
          "Ready-made tools: add to-dos, a message board, files, a calendar or a chat to a project",
        "Integrated real-time chat, message threading, and file sharing eliminate context-switching":
          "Team chat, private messages, message boards and files in the same place as the work",
        "Mobile apps for iOS and Android with full feature parity for on-the-go teams":
          "iPhone, iPad and Android apps that Basecamp says have the same features as the browser",
        "Excellent for distributed teams managing multiple projects with clear task ownership":
          "Automatic check-ins ask the team a question on a schedule, which can replace a status meeting",
        "Limited customization—features are fixed and cannot be tailored to unique workflows":
          "Less to customize: you choose and rename tools, but can't build your own databases",
        "No free tier; 30-day trial is the only way to test before commit":
          "The free plan stops at 1 project, 3 people and 1 GB, and clients count as people on every plan",
      },
      Notion: {
        "Free plan with unlimited collaborators and core features, lowering barrier to entry":
          "Free plan for documents and databases, and guests are free",
        "Highly customizable databases, templates, and views (Kanban, Gantt, Calendar, Table) for any workflow":
          "One database can be shown as a table, board, calendar, timeline or chart",
        "Excellent document creation and internal wiki capabilities with backlinks and knowledge graphs":
          "Strong for documents and wikis: pages sit inside pages, and backlinks show what links to them",
        "Web Clipper and API enable rich integrations and automation beyond the platform":
          "A web clipper saves pages from the web, and an API connects other tools",
        "Single workspace can serve as CRM, project tracker, knowledge base, and content hub simultaneously":
          "One workspace can hold a wiki, a project tracker and a simple customer list",
        "Steep learning curve requiring significant time investment to build custom workflows and databases":
          "You build your own project setup, or start from a template",
        "Per-user pricing ($10–$25/month) becomes expensive for large teams compared to Basecamp's flat rate":
          "The price grows with the team: 10 people on Plus cost $100 a month billed yearly, against $79 for Basecamp Pro",
      },
    },
    faqAnswers: {
      "Which tool is cheaper for a 20-person team?":
        "At Basecamp's listed price they come out about level. Twenty people need Basecamp Pro Unlimited, which its price list shows at $199 a month billed yearly, for any number of people. Another passage on the same page says $329 a month, so check the price before you buy. Notion Plus for 20 people is $200 a month billed yearly, and Business is $400. Below that size Basecamp is often cheaper: $79 a month for up to 10 people and $99 for up to 15.",
      "Can I use Notion instead of Basecamp for project management?":
        "Yes, but you set it up yourself. You make a database of tasks, or start from a template, and show it as a table, board, calendar or timeline. In Basecamp you add ready-made tools to a project instead. Teams that want to talk where they work should also know that Notion has no team chat.",
      "Does Notion have built-in team chat like Basecamp?":
        "No, we found no team chat on Notion's feature list. People comment on pages, mention each other and edit together, and Notion can connect to Slack. Basecamp has a chat in each project, private messages and a message board for longer posts.",
      "Which platform is better for internal wikis and documentation?":
        "Notion. Pages can sit inside pages, databases link to each other, and backlinks show which pages point to the one you are reading. Basecamp has a Docs & Files tool in each project for documents, images and files, which suits project papers more than a company wiki.",
      "Can I export my data from both platforms?":
        "Yes. Basecamp gives account owners a full HTML copy of one project, several or the whole account. Notion exports pages as PDF, HTML or Markdown, and databases as CSV. That makes it easier to move Notion content into another tool, because you can reuse the tables. Exporting a PDF with its subpages needs Business or Enterprise.",
    },

    sources: [
      {
        claim:
          "Basecamp: Free with 1 project, 3 users and 1 GB; Freelancer $29, Pro $79 and Pro Plus $99 a month for 5, 10 and 15 users; Pro Unlimited $199 billed yearly in the price list and $329 in the questions below it; 30-day trial",
        url: BASECAMP_PRICING,
      },
      { claim: "Basecamp: tools you add to a project, templates, automatic check-ins", url: BASECAMP_PROJECT },
      { claim: "Basecamp: chat, Card Tables, Hill Charts, Lineup and the API", url: BASECAMP_FEATURES },
      { claim: "Basecamp: the phone apps have the same features as the browser", url: BASECAMP_MOBILE },
      { claim: "Basecamp: third-party integrations", url: BASECAMP_INTEGRATIONS },
      { claim: "Basecamp: HTML export for account owners", url: BASECAMP_EXPORT },
      {
        claim: "Notion: Plus $10 and Business $20 per seat a month billed yearly, $12 and $24 billed monthly; Free with limited blocks, 5 MB files and 7 days of page history; free guests",
        url: NOTION_PRICING,
      },
      { claim: "Notion: views, comments, backlinks, web clipper, API; no team chat listed", url: NOTION_FEATURES },
      { claim: "Notion: what the phone app does and does not do", url: NOTION_MOBILE },
      { claim: "Notion: export as PDF, HTML, Markdown and CSV", url: NOTION_EXPORT },
    ],
    retiredClaims: [
      "$99/month",
      "$99 flat",
      "$1,188",
      "$3,000",
      "$3,600",
      "$25/month",
      "$15/user",
      "No free tier",
      "30-day free trial only",
      "unlimited collaborators",
      "5–20 hours",
      "0.5–1 hour",
      "50+ integrations",
      "100+ integrations",
      "knowledge graph",
      "$2,400",
    ],
  },
};
