// Airtable vs ClickUp (/compare/airtable-vs-clickup), checked Dec 31, 2026.
//
// The page priced ClickUp at $5 (Core is $9, billed yearly), gave Airtable's free
// plan 1,200 records per base (it is 1,000), called Airtable's Gantt charts basic (all
// paid plans have dependencies and critical path), said ClickUp has unlimited
// automations and no API limit (it has 100 to 10,000 actions a month and 100
// requests a minute), and said ClickUp has no rollups (it does, on every plan).

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AIRTABLE_PRICING = "https://airtable.com/pricing";
const AIRTABLE_PLANS = "https://support.airtable.com/docs/en/airtable-plans";
const AIRTABLE_GANTT = "https://support.airtable.com/docs/gantt-view-milestones-dependencies-and-critical-paths";
const AIRTABLE_VIEWS = "https://support.airtable.com/articles/5189551686-getting-started-with-airtable-views";
const AIRTABLE_FIELDS =
  "https://support.airtable.com/articles/4808831313-supported-field-types-in-airtable-overview";
const AIRTABLE_API = "https://support.airtable.com/articles/7735693959-managing-api-call-limits-in-airtable";
const AIRTABLE_AUTOMATIONS =
  "https://support.airtable.com/articles/3669392397-getting-started-with-airtable-automations";
const AIRTABLE_MOBILE =
  "https://support.airtable.com/articles/9609457174-airtable-desktop-and-mobile-feature-differences";
const AIRTABLE_TRUST = "https://www.airtable.com/company/trust-and-security";
const AIRTABLE_HIPAA = "https://www.airtable.com/company/hipaa-airtable";
const CLICKUP_PRICING = "https://clickup.com/pricing";
const CLICKUP_FAQS = "https://clickup.com/faqs";
const CLICKUP_MOBILE = "https://help.clickup.com/hc/en-us/articles/15145935126679-Intro-to-the-mobile-app";
const CLICKUP_ROLLUPS = "https://help.clickup.com/hc/en-us/articles/11816472778775-Add-rollup-fields-to-List-view";
const CLICKUP_API = "https://developer.clickup.com/docs/rate-limits";

const AIRTABLE_FREE = "1,000 records per base and up to 5 people who can edit";
const CLICKUP_FREE = "Unlimited tasks and members, 60 MB of storage and 5 Spaces";

export const AIRTABLE_VS_CLICKUP: Record<string, CompareContentOverride> = {
  "airtable-vs-clickup": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Airtable and ClickUp: plan prices, free plan limits, linked data, Gantt charts and automations, and which one fits your team.",
    shortAnswer:
      "Airtable is a database that works like a spreadsheet: you link tables of customers, products or content and build your own process around them. ClickUp is a project management tool with tasks, docs, chat and Gantt charts ready to use. ClickUp costs less: Core is $9 per user a month billed yearly, and Airtable Team is $20. Pick Airtable to organize connected data, and ClickUp to manage tasks and deadlines.",
    verdict:
      "Choose Airtable if your work is a set of connected lists, such as customers, products, content or stock, and you want forms, views and automations on top of them. Choose ClickUp if your work is tasks with owners and deadlines, your budget is small, or you need a free plan for more than five people.",
    quickAnswerTldr:
      "ClickUp is the better pick for managing projects at a lower price. Airtable is the better pick when you need a database of linked records and want to build your own process around it.",
    quickAnswerKeyFact:
      "ClickUp Core is $9 per user a month billed yearly, against $20 for Airtable Team. Airtable's free plan stops at 1,000 records per base and five people who can edit, while ClickUp's has unlimited tasks and members but only 60 MB of storage.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on the work: ClickUp for projects and tasks, and Airtable for connected data.",

    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "A database of linked tables, with views, forms and automations",
        entityBValue: "Tasks and projects, with docs and chat in the same place",
        winner: "tie",
      },
      "Starting Price (Monthly, Annual Billing)": {
        label: "First Paid Plan",
        entityAValue: "Team: $20 per user a month billed yearly",
        entityBValue: "Core: $9 per user a month billed yearly",
        winner: "b",
      },
      "Relational Database Capabilities": {
        entityAValue: "Linked records, lookups, rollups and formulas are the core of the product",
        entityBValue: "Relationships and rollup fields that connect tasks",
        winner: "a",
      },
      "Project Timeline Views": {
        entityAValue: "Gantt charts with dependencies and critical path, and a timeline, from Team ($20)",
        entityBValue: "Gantt charts from Core ($9) and a timeline from Business; dependencies on every plan",
        winner: "b",
      },
      "Automation Capabilities": {
        entityAValue: "100 runs a month free; 25,000 on Team; 100,000 on Business",
        entityBValue: "100 actions a month free; 1,000 on Core; 10,000 on Business",
        winner: "a",
      },
      "Learning Curve": {
        entityAValue: "Easy to start as a grid; linking tables takes longer to learn",
        entityBValue: "Lists come with list and board views, but there are more levels to learn",
        winner: "tie",
      },
      "Mobile App Functionality": {
        entityAValue: "Grid, calendar, gallery and board views; no Gantt charts, timeline or automations",
        entityBValue: "List, board, calendar, table and doc views; no Gantt charts, whiteboards or templates",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "starting-price-per-user-month-annual-billing-",
      "free-tier-availability",
      "gantt-chart-functionality",
      "automation-rules-per-base-workspace",
      "view-types-available",
      "api-rate-limits",
    ],
    attributeUnits: {
      "automation-rules-per-base-workspace": null,
      "view-types-available": null,
      "api-rate-limits": null,
    },
    attributes: {
      "starting-price-per-user-month-annual-billing-": {
        Airtable: { valueText: "$20 (Team), or $24 billed monthly", valueNumber: 20, winner: false },
        ClickUp: { valueText: "$9 (Core)", valueNumber: 9, winner: true },
      },
      "free-tier-availability": {
        Airtable: { valueText: `Yes: ${AIRTABLE_FREE}`, winner: false },
        ClickUp: { valueText: `Yes: ${CLICKUP_FREE.replace("Unlimited", "unlimited")}`, winner: true },
      },
      "gantt-chart-functionality": {
        Airtable: { valueText: "From Team, with dependencies, milestones and critical path", winner: false },
        ClickUp: { valueText: "From Core, with dependencies between tasks", winner: true },
      },
      "automation-rules-per-base-workspace": {
        Airtable: { valueText: "75 automations per base on Free, 100 on Team and 150 on Business", valueNumber: null, winner: false },
        ClickUp: { valueText: "Counted by actions a month instead: 100, 1,000 or 10,000", valueNumber: null, winner: false },
      },
      "view-types-available": {
        Airtable: { valueText: "8: grid, form, calendar, gallery, board, timeline, list and Gantt", valueNumber: 8, winner: false },
        ClickUp: { valueText: "15+, such as list, board, calendar, table and Gantt", valueNumber: 15, winner: true },
      },
      "api-rate-limits": {
        Airtable: { valueText: "5 requests a second per base; 1,000 a month on Free and 100,000 on Team", valueNumber: null, winner: false },
        ClickUp: { valueText: "100 requests a minute per token on Free, Core and Business", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Airtable: {
        shortDesc: "Database platform that looks like a spreadsheet, with linked tables, views, forms and automations.",
        bestFor: "Teams that keep connected lists, such as customers, products or content, and want to build their own process without code.",
      },
      ClickUp: {
        shortDesc: "Project management tool that puts tasks, docs, chat and goals in one place.",
        bestFor: "Project teams, agencies and startups that want task lists, Gantt charts and time tracking at a lower price.",
      },
    },
    prosCons: {
      Airtable: {
        "Powerful relational linking with linked records, rollups, and lookups for complex data relationships":
          "Tables link to each other, with lookups, rollups and counts across them",
        "Visual database interface (grid, gallery, kanban, calendar, form views) requires no SQL knowledge":
          "One set of records can be shown as a grid, gallery, board, calendar or form, with no code",
        "Extensive API, webhooks, and extensibility for custom integrations and applications":
          "An API on every plan, and extensions from Team",
        "Ideal for content management, asset tracking, CRM customization, and business operations":
          "Suits content plans, stock lists, customer records and other work that isn't a task list",
        "Growing AI field capabilities for data classification and summarization":
          "AI credits on every plan: 500 a month per editor on Free and 15,000 per paid person on Team",
        "Higher per-user pricing ($20/month minimum) limits affordability for large teams":
          "Team is $20 per user a month billed yearly, more than twice the price of ClickUp Core",
        "Steep learning curve for designing normalized schemas and leveraging advanced relational features":
          "Linking tables well takes planning, and someone has to design the base",
        "Limited built-in project timeline and Gantt chart features compared to dedicated PM tools":
          "Gantt and timeline views need a paid plan and don't open in the phone apps",
      },
      ClickUp: {
        "Affordable starting price ($5/user/month) with unlimited free tier including basic features":
          "Core is $9 per user a month billed yearly, and the free plan has no limit on tasks or members",
        "Advanced project planning with Gantt charts, dependency mapping, and resource allocation":
          "Dependencies on every plan, Gantt charts from Core and workload from Business",
        "Comprehensive automation engine with conditional logic, AI suggestions, and workflow templates":
          "Automation on every plan: 100 actions a month free, 1,000 on Core and 10,000 on Business",
        "Multiple view types (list, board, timeline, calendar, workload) for different team preferences":
          "15+ views, with list, board, calendar and table on every plan",
        "Integrated time tracking, goal setting, docs, and team communication reduce tool fragmentation":
          "Time tracking and goals from Core, next to docs and chat",
        "Relational database capabilities are limited—not designed for complex data relationships or multi-table queries":
          "Relationships and rollups connect tasks, so it suits a real database less than Airtable",
        "Feature-heavy interface can feel overwhelming for small teams or simple use cases":
          "Can feel like too much if all you need is a simple task list",
        "Mobile app lacks full parity with desktop for complex task creation and editing workflows":
          "The phone app has no Gantt charts, whiteboards or templates",
      },
    },
    faqAnswers: {
      "Can I use Airtable as a project management tool?":
        "Yes. Airtable has boards and calendars on every plan, and Gantt charts with dependencies, milestones and critical path from Team, $20 per user a month billed yearly. You design the task table yourself or start from a template. ClickUp comes with task lists, goals and time tracking ready to use, from $9 per user a month billed yearly, so it is the quicker choice if projects are all you need.",
      "Can I use ClickUp to build a custom database like Airtable?":
        "For simple cases. ClickUp has custom fields (from Core), relationships between tasks and rollup fields that total up linked tasks. Everything in it is still a task in a List. In Airtable each table can hold anything, such as customers, products or orders, and tables link to each other, so it is the better base for a catalog, a customer list or a content library.",
      "Which tool is better for a small team on a tight budget?":
        "ClickUp. Its free plan has unlimited tasks and members, with 60 MB of storage and 5 Spaces, and Core is $9 per user a month billed yearly. Airtable's free plan stops at 1,000 records per base and five people who can edit, and Team is $20 per user a month billed yearly. People who only read an Airtable base are free on every plan.",
      "How does data security and compliance compare?":
        "Both have a SOC 2 Type 2 report. Both also list ISO 27001. Airtable adds ISO 27701 and a privacy program designed for GDPR, and ClickUp adds ISO 27017, 27018 and 42001. Both support HIPAA only on their Enterprise plans, once you sign a business associate agreement. If you need a particular certificate, ask for it before you choose a plan, because some controls come only with the Enterprise plans.",
      "Which has better mobile functionality?":
        "They are close, and neither shows Gantt charts on a phone. ClickUp's app has list, board, calendar, table and doc views, but no whiteboards or templates. Airtable's app has grid, calendar, gallery and board views, but no timeline or automations, and formula and lookup fields can only be read. Pick ClickUp if you mostly update tasks on the go, and Airtable if you mostly look up and edit records.",
    },

    sources: [
      { claim: "Airtable: Team $20 and Business $45 per user a month billed yearly; people who only read are free", url: AIRTABLE_PRICING },
      {
        claim:
          "Airtable: Team $24 billed monthly; Free with 1,000 records per base and 5 editors; automation runs, API calls and AI credits by plan; timeline and Gantt from Team",
        url: AIRTABLE_PLANS,
      },
      { claim: "Airtable: Gantt view with dependencies, milestones and critical path on all paid plans", url: AIRTABLE_GANTT },
      { claim: "Airtable: eight types of view", url: AIRTABLE_VIEWS },
      { claim: "Airtable: linked record, lookup, rollup, count and formula fields", url: AIRTABLE_FIELDS },
      { claim: "Airtable: 5 requests a second per base", url: AIRTABLE_API },
      { claim: "Airtable: automations per base and runs a month by plan", url: AIRTABLE_AUTOMATIONS },
      { claim: "Airtable: what the phone apps do and do not do", url: AIRTABLE_MOBILE },
      { claim: "Airtable: SOC 2 Type 2, ISO 27001, ISO 27701 and GDPR", url: AIRTABLE_TRUST },
      { claim: "Airtable: HIPAA support on Enterprise Scale with a signed agreement", url: AIRTABLE_HIPAA },
      {
        claim:
          "ClickUp: Core $9 and Business $17 per user a month billed yearly; Free Forever with 60 MB, 5 Spaces and unlimited members; automation actions and views by plan",
        url: CLICKUP_PRICING,
      },
      { claim: "ClickUp: 15+ views, SOC 2 Type 2, ISO 27001, 27017, 27018 and 42001, HIPAA support on Enterprise", url: CLICKUP_FAQS },
      { claim: "ClickUp: what is not in the phone app", url: CLICKUP_MOBILE },
      { claim: "ClickUp: rollup fields on every plan", url: CLICKUP_ROLLUPS },
      { claim: "ClickUp: API limit of 100 requests a minute per token", url: CLICKUP_API },
    ],
    retiredClaims: [
      "$5/user",
      "$5 (",
      "1,200",
      "4x more",
      "50 automations",
      "Unlimited automations",
      "No strict rate limit",
      "read-heavy",
      "Basic timeline",
      "does not support Airtable",
      "CCPA",
      "burst",
      "Pro plan",
    ],
  },
};
