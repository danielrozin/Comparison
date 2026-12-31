// Notion vs Smartsheet (/compare/notion-vs-smartsheet), checked Dec 31, 2026.
//
// The page said Notion needs third-party tools for timelines (it has a timeline
// view), includes AI from $10 (it starts at Business, $20) and has no HIPAA
// support (Enterprise has it). It said Smartsheet starts at $7 (Pro is $9,
// billed yearly), has no AI (Smart Assist is on every plan) and has SAML and
// FedRAMP on ordinary plans (SAML needs Enterprise, FedRAMP is Smartsheet Gov).
// The "4,000+" and "~50" automation counts had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const NOTION_PRICING = "https://www.notion.com/pricing";
const NOTION_TIMELINE = "https://www.notion.com/help/guides/intro-to-timeline-view";
const NOTION_AUTOMATIONS = "https://www.notion.com/help/database-automations";
const NOTION_SAML = "https://www.notion.com/help/saml-sso-configuration";
const NOTION_HIPAA = "https://www.notion.com/help/hipaa";
const NOTION_TRUST = "https://trust.notion.com/";
const NOTION_PERFORMANCE = "https://www.notion.com/help/optimize-database-load-times-and-performance";
const SMARTSHEET_PRICING = "https://www.smartsheet.com/pricing";
const SMARTSHEET_CRITICAL_PATH =
  "https://help.smartsheet.com/articles/1979152-tracking-a-project-s-critical-path";
const SMARTSHEET_AI = "https://help.smartsheet.com/articles/2483722-ai-management-overview";
const SMARTSHEET_TRUST = "https://www.smartsheet.com/trust";
const SMARTSHEET_SOC = "https://www.smartsheet.com/trust/compliance/soc";
const SMARTSHEET_FEDRAMP = "https://www.smartsheet.com/trust/compliance/fedramp";
const SMARTSHEET_CROSS_SHEET =
  "https://help.smartsheet.com/learning-track/use-formulas-smartsheet/connect-data-across-sheets";
const SMARTSHEET_API = "https://developers.smartsheet.com/api/smartsheet/introduction";
const SMARTSHEET_SEATS = "https://help.smartsheet.com/articles/520100-user-types";
const SMARTSHEET_RESOURCES = "https://www.smartsheet.com/platform/resource-planning";

const NOTION_GANTT = "Built-in timeline view with dependencies";
const SMARTSHEET_GANTT = "Built-in Gantt charts with critical path, from Pro";
const NOTION_AI = "Included from Business, $20 per seat a month billed yearly; limited trial on Free and Plus";
const SMARTSHEET_AI_TEXT = "Smart Assist and other AI features on every plan, from Pro";

export const NOTION_VS_SMARTSHEET: Record<string, CompareContentOverride> = {
  "notion-vs-smartsheet": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Notion and Smartsheet: plan prices, Gantt and timeline views, AI, automations and compliance, and which one fits your team.",
    shortAnswer:
      "Notion is a workspace for documents, wikis and linked databases, with a free plan and Plus at $10 per seat a month billed yearly. Smartsheet is a spreadsheet-style project manager with Gantt charts and critical path, from $9 per member a month billed yearly (Pro) and no free plan. Pick Notion if your team writes and plans in one place, and Smartsheet if you plan in rows, dates and formulas.",
    verdict:
      "Choose Notion if you want documents, a wiki, linked databases and light project tracking in one workspace, or if you need a free plan. Choose Smartsheet if you run projects from a grid and need Gantt charts with critical path, workload tracking, or FedRAMP authorization through Smartsheet Gov. Both offer SAML sign-in and HIPAA support, on different plans.",
    quickAnswerTldr:
      "Notion is the better pick for documents and databases in one flexible workspace, with a free plan. Smartsheet is the better pick for project plans in a grid, with Gantt charts and critical path from $9 per member a month billed yearly.",
    quickAnswerKeyFact:
      "Smartsheet Pro includes Gantt charts, critical path and 250 automations a month at $9 per member a month billed yearly, but stops at 10 members. Notion Plus is $10 per seat a month billed yearly and has a timeline view, while full Notion AI needs Business at $20.",
    quickAnswerWinnerReason:
      "It depends on the work: Notion for documents, linked databases and a free plan, and Smartsheet for project plans with Gantt charts and critical path.",

    keyDifferences: {
      "Starting Price": {
        entityAValue: "Free plan; Plus is $10 per seat a month billed yearly",
        entityBValue: "Pro is $9 per member a month billed yearly; free trial only",
        winner: "a",
      },
      "Database & Relational Features": {
        entityAValue: "Linked databases with relations, rollups and formulas",
        entityBValue: "Formulas that read data from other sheets",
        winner: "a",
      },
      "Native Gantt Chart Support": { entityAValue: NOTION_GANTT, entityBValue: SMARTSHEET_GANTT, winner: "b" },
      "Automation Rules": {
        entityAValue: "Buttons on Free; database automations on paid plans",
        entityBValue: "250 automations a month on Pro; unlimited from Business",
        winner: "tie",
      },
      "AI Assistant Availability": { entityAValue: NOTION_AI, entityBValue: SMARTSHEET_AI_TEXT, winner: "b" },
      "Use Case Flexibility": {
        entityAValue: "Docs, wikis, databases and projects in one workspace",
        entityBValue: "Built for project and work management",
        winner: "a",
      },
      "Enterprise SSO & Compliance": {
        entityAValue: "SAML from Business ($20 per seat a month billed yearly); SOC 2 Type 2; HIPAA on Enterprise",
        entityBValue: "SAML and HIPAA on Enterprise; SOC 2 Type 2; FedRAMP for Smartsheet Gov",
        winner: "tie",
      },
    },

    // Counts with no source; the automation row above has the real limits.
    keepAttributeSlugs: [
      "base-monthly-cost-single-user-",
      "team-plan-cost-per-user-month",
      "relational-database-capabilities",
      "ai-assistant-included",
      "hipaa-compliance-baa-",
      "maximum-file-storage-pro-mid-tier-",
    ],
    attributeUnits: {
      "maximum-file-storage-pro-mid-tier-": null,
    },
    attributes: {
      "base-monthly-cost-single-user-": {
        Notion: { valueText: "Free", valueNumber: 0, winner: true },
        Smartsheet: { valueText: "$9 billed yearly (Pro)", valueNumber: 9, winner: false },
      },
      "team-plan-cost-per-user-month": {
        Notion: { valueText: "$10 (Plus) or $20 (Business), billed yearly", valueNumber: null },
        Smartsheet: { valueText: "$9 (Pro, up to 10 members) or $19 (Business), billed yearly", valueNumber: null },
      },
      "relational-database-capabilities": {
        Notion: { valueText: "Relations, rollups and formulas between databases", winner: true },
        Smartsheet: { valueText: "Cross-sheet formulas, up to 100 references per sheet", winner: false },
      },
      "ai-assistant-included": {
        Notion: { valueText: NOTION_AI, winner: false },
        Smartsheet: { valueText: SMARTSHEET_AI_TEXT, winner: true },
      },
      "hipaa-compliance-baa-": {
        Notion: { valueText: "Yes, on Enterprise", winner: false },
        Smartsheet: { valueText: "Yes, on Enterprise", winner: false },
      },
      "maximum-file-storage-pro-mid-tier-": {
        Notion: {
          valueText: "256 GB plus 5 GB per added seat (Plus); 512 GB plus 10 GB per added seat (Business)",
          valueNumber: null,
          winner: false,
        },
        Smartsheet: { valueText: "20 GB (Pro); 1 TB (Business)", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Notion: {
        bestFor: "Startups, small teams, freelancers and individuals who want documents, databases and light project tracking in one place, with a free plan to start.",
      },
      Smartsheet: {
        shortDesc: "Spreadsheet-style work management platform with Gantt charts, formulas and automation.",
        bestFor: "Teams that plan projects in rows, dates and formulas, and larger organizations that need Gantt charts, workload tracking and compliance options.",
      },
    },
    prosCons: {
      Notion: {
        "Free tier with unlimited blocks for individuals":
          "Free plan, with a limited number of blocks and files up to 5 MB each",
        "Notion AI included on paid plans for content generation and summarization":
          "Notion AI included from Business, $20 per seat a month billed yearly",
        "Gantt charts require third-party integrations or manual workarounds":
          "You build your own project setup, or start from a template",
        "Limited native automation compared to enterprise alternatives":
          "Database automations need a paid plan, and Free has buttons only",
      },
      Smartsheet: {
        "Native Gantt charts with critical path analysis and resource leveling":
          "Gantt charts with critical path from Pro, and workload tracking from Business",
        "Advanced conditional automation with 4,000+ pre-built workflow templates":
          "Unlimited automations from Business, and 250 a month on Pro",
        "Enterprise security: SAML SSO, HIPAA BAA, FedRAMP authorization, SOC 2 Type II":
          "SAML sign-in and HIPAA support on Enterprise, and FedRAMP authorization for Smartsheet Gov",
        "Real-time collaboration and portfolio management for large teams":
          "People who only view and comment are free, as Contributors, on every plan",
        "Robust API and webhook support for enterprise integrations": "API access from Business",
        "Expensive at $7–$25+/user/month; no free tier":
          "No free plan, and Pro ($9 per member a month billed yearly) stops at 10 members",
        "Steep learning curve for non-technical users due to advanced features":
          "Rows, columns and formulas take some learning if your team does not use spreadsheets",
      },
    },
    faqAnswers: {
      "Can I use Notion for project management like Smartsheet?":
        "Yes, for simple to moderate projects. Notion has databases, boards, a calendar and a timeline view with dependencies, and you set the project up yourself or start from a template. Smartsheet is the better fit when you need Gantt charts with critical path, or workload tracking, which starts at Business, $19 per member a month billed yearly.",
      "Is Notion or Smartsheet better for compliance-heavy industries?":
        "Both can work for healthcare: each supports HIPAA on its Enterprise plan once you sign a business associate agreement, and both are audited for SOC 2 Type 2. For US government work, Smartsheet has Smartsheet Gov, a separate product with FedRAMP Moderate authorization. We found no FedRAMP authorization on Notion's security pages. SAML sign-in starts at Business on Notion and at Enterprise on Smartsheet.",
      "Can I build a CRM in both tools?":
        "Yes, and Notion is the closer fit. You can link a database of companies to one of contacts and one of deals, and show each in its own view. Smartsheet can track deals and contacts in a sheet and read data from other sheets with formulas, but it is built for project and work management.",
      "How do the learning curves compare?":
        "They are hard in different places. Notion is easy to start with for notes and simple databases, and gets harder when you link databases and write formulas. Smartsheet feels familiar if you use spreadsheets, and takes more learning if you don't. Reviewers on G2 rate the two nearly level for ease of use and setup.",
      "Which tool scales better as a team grows?":
        "Smartsheet has more for running many projects at once: workload tracking from Business, portfolios on Enterprise and resource management as an add-on. Its price jumps at the eleventh member, from $9 on Pro to $19 on Business, per member a month billed yearly. Notion grows well as a shared wiki, but databases can load more slowly as they gain pages, visible properties and complex formulas.",
    },

    sources: [
      {
        claim:
          "Notion: Free with limited blocks and 5 MB files; Plus $10 and Business $20 per seat a month billed yearly; file storage by plan; AI credits from Business and a limited trial on Free and Plus",
        url: NOTION_PRICING,
      },
      { claim: "Notion: timeline view with dependencies", url: NOTION_TIMELINE },
      { claim: "Notion: database automations need a paid plan", url: NOTION_AUTOMATIONS },
      { claim: "Notion: SAML sign-in on Business and Enterprise", url: NOTION_SAML },
      { claim: "Notion: HIPAA agreement on Enterprise", url: NOTION_HIPAA },
      { claim: "Notion: SOC 2 Type 2", url: NOTION_TRUST },
      { claim: "Notion: what slows a database down", url: NOTION_PERFORMANCE },
      {
        claim:
          "Smartsheet: Pro $9 per member a month billed yearly for 1 to 10 members; Business $19; no free plan; 250 automations a month on Pro and unlimited from Business; 20 GB and 1 TB of storage; portfolios and SAML on Enterprise",
        url: SMARTSHEET_PRICING,
      },
      { claim: "Smartsheet: critical path on Pro, Business and Enterprise", url: SMARTSHEET_CRITICAL_PATH },
      { claim: "Smartsheet: AI features on Pro, Business and Enterprise", url: SMARTSHEET_AI },
      { claim: "Smartsheet: HIPAA agreement on Enterprise", url: SMARTSHEET_TRUST },
      { claim: "Smartsheet: SOC 2 Type 2", url: SMARTSHEET_SOC },
      { claim: "Smartsheet Gov: FedRAMP Moderate", url: SMARTSHEET_FEDRAMP },
      { claim: "Smartsheet: cross-sheet formulas, up to 100 references per sheet", url: SMARTSHEET_CROSS_SHEET },
      { claim: "Smartsheet: API access needs Business or higher", url: SMARTSHEET_API },
      { claim: "Smartsheet: Contributors are free on every plan", url: SMARTSHEET_SEATS },
      { claim: "Smartsheet: workload tracking on Business; Resource Management is an add-on", url: SMARTSHEET_RESOURCES },
    ],
    retiredClaims: [
      "$7/user",
      "$7–$25",
      "$25+/user",
      "$10+/month",
      "Pro Plan)",
      "4,000+",
      "~50",
      "no native AI",
      "API integrations only",
      "third-party integrations",
      "lacks native Gantt",
      "no HIPAA",
      "unlimited blocks",
      "Team Advantage",
      "2,000 per workspace",
      "resource leveling",
    ],
  },
};
