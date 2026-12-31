// Notion vs ClickUp (/compare/clickup-vs-notion), checked Dec 31, 2026.
// Stored order: Notion first, ClickUp second.
//
// The page priced ClickUp at $7 and $12 (Core is $9, Business $17, billed
// yearly) and Notion Business at $15 (it is $20), gave Notion's free plan
// "5 spaces" and "unlimited storage" (blocks are limited, files stop at 5 MB),
// and said ClickUp's phone app does nearly everything (no Gantt or whiteboards).
// Satisfaction percentages, ease scores and setup hours had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const NOTION_PRICING = "https://www.notion.com/pricing";
const NOTION_MOBILE = "https://www.notion.com/help/notion-for-mobile";
const NOTION_OFFLINE = "https://www.notion.com/help/use-pages-offline";
const NOTION_AUTOMATIONS = "https://www.notion.com/help/database-automations";
const NOTION_TIMELINE = "https://www.notion.com/help/guides/intro-to-timeline-view";
const NOTION_RELATIONS = "https://www.notion.com/help/relations-and-rollups";
const NOTION_PERFORMANCE = "https://www.notion.com/help/optimize-database-load-times-and-performance";
const NOTION_SAML = "https://www.notion.com/help/saml-sso-configuration";
const NOTION_AI_2023 = "https://www.notion.com/blog/notion-ai-is-here-for-everyone";
const CLICKUP_PRICING = "https://clickup.com/pricing";
const CLICKUP_FAQS = "https://clickup.com/faqs";
const CLICKUP_MOBILE = "https://help.clickup.com/hc/en-us/articles/15145935126679-Intro-to-the-mobile-app";
const CLICKUP_ROLLUPS = "https://help.clickup.com/hc/en-us/articles/11816472778775-Add-rollup-fields-to-List-view";
const CLICKUP_BRAIN = "https://clickup.com/blog/clickup-brain/";

const NOTION_LEARNING = "You build your own setup from pages and databases, or start from a template";
const CLICKUP_LEARNING = "Lists come with list and board views, but there are more levels to learn";
const NOTION_PHONE = "Read, edit and comment; columns become one, and importing needs a computer";
const CLICKUP_PHONE = "List, board, calendar, table and doc views; no Gantt charts, whiteboards or templates";
const NOTION_FLEX = "Pages and databases you can shape for almost any use";
const CLICKUP_FLEX = "Custom fields and 15+ views, built around tasks";
const NOTION_STORAGE = "512 MB of files, up to 5 MB each, and a limited number of blocks";
const CLICKUP_STORAGE = "60 MB in total, 5 Spaces, unlimited tasks and members";

export const CLICKUP_VS_NOTION: Record<string, CompareContentOverride> = {
  "clickup-vs-notion": {
    checkedOn: "2026-12-31",
    metaDescription:
      "Compare Notion and ClickUp: plan prices, free plan limits, AI, phone apps and task tools, and which one fits your team.",
    shortAnswer:
      "Notion is a workspace for documents, wikis and databases where you build your own task tracker. ClickUp is a project management tool with task lists, Gantt charts and time tracking ready to use. Their first paid plans are priced close together: Notion Plus is listed at $10 per seat a month, and ClickUp Core is $9 per user a month billed yearly. Choose by what your team uses most, documents or task lists.",
    verdict:
      "Choose Notion if your work lives in documents, a wiki and linked databases, and someone on the team will set up and look after the task tracker. Choose ClickUp if you mainly track tasks and deadlines and want lists, boards, Gantt charts, goals and time tracking without building them. The entry prices are about $1 apart, so let the kind of work decide.",

    // Neither maker names a team size, and both sell plans for one person and up.
    dropKeyDifferences: ["Best For Team Size"],
    keyDifferences: {
      "Primary Use Case": { winner: "tie" },
      "Pricing Entry Point": {
        entityAValue: "Plus: $10 per seat a month",
        entityBValue: "Core: $9 per user a month billed yearly",
        // Notion's price list does not say which billing its $10 is for.
        winner: "tie",
      },
      "Learning Curve": { entityAValue: NOTION_LEARNING, entityBValue: CLICKUP_LEARNING, winner: "tie" },
      "Mobile App Capability": { entityAValue: NOTION_PHONE, entityBValue: CLICKUP_PHONE, winner: "tie" },
      "Flexibility & Customization": { entityAValue: NOTION_FLEX, entityBValue: CLICKUP_FLEX, winner: "a" },
      "Free Plan Storage": { entityAValue: NOTION_STORAGE, entityBValue: CLICKUP_STORAGE, winner: "tie" },
    },

    dropAttributeSlugs: [
      // Repeats of the pricing row, with older figures.
      "monthly-cost",
      "monthly-cost-individual-",
      // Percentages, scores and hours with no source.
      "user-satisfaction-value-for-money",
      "ease-of-use-rating",
      "learning-curve-ease-score-",
      "customization-score",
      "team-size-sweet-spot",
      "setup-time-average-",
      "best-for-task-execution",
      // Notion only, and of little use without a ClickUp value.
      "active-users",
      "storage-location",
      "data-ownership",
      "uptime-guarantee",
    ],
    attributes: {
      "scorecard-curve-learning": {
        Notion: { valueText: NOTION_LEARNING, winner: false },
        ClickUp: { valueText: CLICKUP_LEARNING, winner: false },
      },
      "scorecard-app-capability-mobile": {
        Notion: { valueText: NOTION_PHONE, winner: false },
        ClickUp: { valueText: CLICKUP_PHONE, winner: false },
      },
      "scorecard-customization-flexibility": {
        Notion: { valueText: NOTION_FLEX, winner: true },
        ClickUp: { valueText: CLICKUP_FLEX, winner: false },
      },
      "scorecard-free-plan-storage": {
        Notion: { valueText: NOTION_STORAGE, valueNumber: null, winner: false },
        ClickUp: { valueText: CLICKUP_STORAGE, valueNumber: null, winner: false },
      },
      "built-in-task-scheduling": {
        Notion: { valueText: "Calendar and timeline views, with dependencies between tasks" },
        ClickUp: { valueText: "Calendar on every plan, Gantt charts from Core, timeline from Business" },
      },
      "knowledge-management-documentation": {
        Notion: { valueText: "The core of the product: nested pages, wikis and databases" },
        ClickUp: { valueText: "Docs on every plan, linked to tasks" },
      },
      "slack-integration": {
        Notion: { valueText: "Available; Slack automations need a paid plan" },
        ClickUp: { valueText: "Available" },
      },
      "team-collaboration-features": {
        ClickUp: { valueText: "Chat, docs, whiteboards, comments and mentions", valueNumber: null },
      },
      "offline-capability": {
        Notion: {
          valueText: "Saved pages can be viewed and edited in the desktop and phone apps, not in a browser",
          valueNumber: null,
        },
      },
      "database-relation-support": {
        Notion: { valueText: "Relations, rollups and formulas between databases" },
      },
      "native-ai-features": {
        Notion: { valueText: "Included from Business, $20 per seat a month; limited trial on Free and Plus" },
      },
      "automation-sophistication": {
        Notion: { valueText: "Buttons on Free; database automations on paid plans", valueNumber: null },
      },
    },

    entityText: {
      Notion: {
        bestFor: "Teams and individuals whose work starts in documents, wikis and databases, and who value flexibility over structure.",
      },
      ClickUp: {
        bestFor: "Task-focused teams, agencies, and organizations that need project tracking and deadline management in one tool.",
      },
    },
    prosCons: {
      Notion: {
        "Free guest accounts included": "Guests are free and see only the pages you invite them to",
        "Beautiful, modern user interface":
          "One database can be shown as a table, board, calendar, timeline or chart",
        "Steep learning curve requires significant setup time": "You build your own project setup, or start from a template",
        "Limited mobile app functionality": "On a phone, columns become one and importing needs a computer",
        "Performance can lag with large databases":
          "Databases can load more slowly as they gain pages, visible properties and complex formulas",
      },
      ClickUp: {
        "Strong mobile app with full feature access":
          "Phone app on every plan, with list, board, calendar, table and doc views",
        "Lower starting price at $7/user/month":
          "Core is $9 per user a month billed yearly, with Gantt charts, goals and time tracking",
        "Excellent automation and custom fields":
          "Automation on every plan: 100 actions a month free, 1,000 on Core and 10,000 on Business",
        "Steeper learning curve for advanced features":
          "More to arrange and learn at the start: Spaces, Folders, Lists and tasks",
        "Higher cost for enterprise features":
          "SAML sign-in needs Enterprise, while Notion includes it from Business",
      },
    },
    faqAnswers: {
      "Is ClickUp or Notion better for a small startup?":
        "It depends on what you write down first. Notion works well for a small team that needs a company wiki, meeting notes, a product roadmap and basic task tracking in one place, with Plus at $10 per seat a month. ClickUp fits better once deadlines and handoffs matter more than documents: Core is $9 per user a month billed yearly, and its free plan has no limit on members. Some teams use Notion for knowledge and ClickUp for projects.",
      "Can ClickUp replace Notion?":
        "For project work, yes. ClickUp Docs can also handle basic documentation and wikis, linked to your tasks. Notion is still the stronger home for knowledge: pages nest inside pages, and databases can be linked to each other with relations and rollups. If your team writes and looks things up all day, keep Notion.",
      "Which has a better free plan, ClickUp or Notion?":
        "ClickUp's is better for team tasks: unlimited tasks and members, with 60 MB of storage, 5 Spaces and 100 automation actions a month. Notion's is better for one person's notes and documents, but the number of blocks is limited, files stop at 5 MB each and page history goes back 7 days. ClickUp's free plan has no AI credits, and Notion's has a limited trial of Notion AI.",
    },

    expertAnalysisReplacements: {
      "ClickUp has grown to 10+ million users with a pitch of replacing every other tool in the stack":
        "ClickUp says over 2 million teams use it, with a pitch of replacing every other tool in the stack",
      "ClickUp Brain (AI) launched in 2024 and adds AI-generated task summaries, natural language task creation (\"Create a task for Monday's product review\"), AI writing assistance in Docs, and automated status updates.":
        "ClickUp Brain, its AI, was announced in January 2024. It answers questions about your work, writes progress reports and helps draft text.",
      "ClickUp's 2026 pricing: Free (limited features), Unlimited ($7/user/month), Business ($12/user/month), Enterprise (custom).":
        "ClickUp's pricing in December 2026: Free Forever, Core ($9 per user a month billed yearly), Business ($17 per user a month billed yearly) and Enterprise (custom).",
      "; large workspaces can suffer from performance degradation, and the frequent feature releases have historically outpaced stability.":
        ". Someone has to arrange Spaces, Folders and Lists before the team can work in them.",
      "Notion AI (2023, updated 2024-2026) integrates throughout: auto-fill database properties, Q&A across your entire workspace, meeting note summarization, and writing assistance.":
        "Notion AI, open to everyone since February 2023, can fill in database properties, answer questions about your workspace, take meeting notes and help with writing. It is included from Business, and Free and Plus have a limited trial.",
      ", but Notion's relational database capabilities — linking databases and rolling up values — exceed ClickUp's for data-model-heavy use cases.":
        ". Linking databases and rolling up values is at the center of how Notion works. ClickUp has relationships and rollup fields too, but they connect tasks.",
      "Notion's 2026 pricing: Free (limited blocks for guests), Plus $10/user/month, Business $15/user/month, Enterprise custom.":
        "Notion's pricing in December 2026: Free (a limited number of blocks), Plus at $10 per seat a month, Business at $20 per seat a month and Enterprise (custom).",
      "Weakness: Notion's task management lacks ClickUp's depth — no native time tracking, basic automation, and weaker recurring task handling make it a less complete project management tool.":
        "Weakness: you build the task setup yourself, time tracking is not in its plan list, and database automations need a paid plan, so it is a less complete project management tool than ClickUp.",
      "Many mature teams use both: Notion for docs and wikis, ClickUp for project execution.":
        "Some teams use both: Notion for docs and wikis, ClickUp for projects.",
    },

    sources: [
      {
        claim:
          "Notion: Plus $10 and Business $20 per seat a month; Free with limited blocks, 5 MB files, 512 MB of files and 7 days of page history; AI credits from Business; free guests",
        url: NOTION_PRICING,
      },
      { claim: "Notion: what the phone app does and does not do", url: NOTION_MOBILE },
      { claim: "Notion: offline pages in the desktop and phone apps", url: NOTION_OFFLINE },
      { claim: "Notion: database automations and Slack notifications on paid plans", url: NOTION_AUTOMATIONS },
      { claim: "Notion: timeline view with dependencies", url: NOTION_TIMELINE },
      { claim: "Notion: relations and rollups", url: NOTION_RELATIONS },
      { claim: "Notion: what slows a database down", url: NOTION_PERFORMANCE },
      { claim: "Notion: SAML sign-in on Business and Enterprise", url: NOTION_SAML },
      { claim: "Notion: Notion AI open to everyone on February 22, 2023", url: NOTION_AI_2023 },
      {
        claim:
          "ClickUp: Core $9 and Business $17 per user a month billed yearly; Free Forever with 60 MB, 5 Spaces, unlimited members and 100 automation actions; Gantt, goals and time tracking from Core; timeline from Business; SAML on Enterprise",
        url: CLICKUP_PRICING,
      },
      { claim: "ClickUp: over 2 million teams, 15+ views", url: CLICKUP_FAQS },
      { claim: "ClickUp: what is not in the phone app", url: CLICKUP_MOBILE },
      { claim: "ClickUp: rollup fields on every plan", url: CLICKUP_ROLLUPS },
      { claim: "ClickUp: ClickUp Brain announced in January 2024", url: CLICKUP_BRAIN },
    ],
    retiredClaims: [
      "$7/user",
      "$12/user/month",
      "$15/user/month",
      "$8-15",
      "10+ million users",
      "30M+",
      "5 spaces included",
      "Full-featured mobile app",
      "full feature access",
      "68%",
      "82%",
      "limited blocks for guests",
      "unlimited pages/blocks",
      "unlimited storage",
    ],
  },
};
