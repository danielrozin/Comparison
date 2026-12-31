// Microsoft Planner vs Microsoft Project (/compare/microsoft-planner-vs-project), checked Dec 31, 2026.
//
// The page priced Planner at $6 and Project at $55 to $75 (Planner is included in
// Microsoft 365, with Plan 1 at $10; Planner and Project Plan 3 is $30, and
// Project 2024 is bought once), and said Planner has no Gantt chart, critical path
// or links between tasks (it has them on paid plans). It did not say that Project
// Online closed on September 30, 2026. Hours of training, the 50-member limit and
// the 100-task limit had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const PLANNER_PRICING = "https://www.microsoft.com/en-us/microsoft-365/planner/microsoft-planner-plans-and-pricing";
const PLANNER_FAQ = "https://support.microsoft.com/en-US/Planner/frequently-asked-questions-about-microsoft-planner";
const PLANNER_COMPARE = "https://support.microsoft.com/en-us/planner/compare-microsoft-planner-basic-vs-premium-plans";
const PLANNER_PREMIUM = "https://support.microsoft.com/en-us/planner/teams/advanced-capabilities-with-premium-plans-in-planner";
const PLANNER_LIMITS = "https://learn.microsoft.com/en-us/planner/planner-limits";
const PLANNER_IOS = "https://apps.apple.com/tt/app/microsoft-planner/id1219301037";
const PROJECT_WEB_RETIRED =
  "https://techcommunity.microsoft.com/blog/plannerblog/transitioning-to-microsoft-planner-and-retiring-microsoft-project-for-the-web/4410149";
const PROJECT_PRICING = "https://www.microsoft.com/en-us/microsoft-365/project/microsoft-project-enterprise-plans-and-pricing";
const PROJECT_STANDARD = "https://www.microsoft.com/en-us/microsoft-365/p/project-standard-2024/cfq7ttc0prmx";
const PROJECT_PROFESSIONAL = "https://www.microsoft.com/en-us/microsoft-365/p/project-professional-2024/cfq7ttc0ph40";
const PROJECT_CRITICAL_PATH = "https://support.microsoft.com/en-us/project/show-the-critical-path-of-your-project-in-project";
const PROJECT_COSTS = "https://support.microsoft.com/en-us/project/view-project-cost-totals";

const PLANNER_PRICE = "Included in Microsoft 365; Planner Plan 1 is $10 per user a month billed yearly";
const PROJECT_PRICE =
  "$30 per user a month billed yearly (Planner and Project Plan 3), or $679.99 (Standard 2024) or $1,129.99 (Professional 2024) once";
const PLANNER_RESOURCES = "People view shows who has too much work, from Planner Plan 1";
const PROJECT_RESOURCES = "Assigns people and other resources, and levels their work when they are overbooked";

export const MICROSOFT_PLANNER_VS_PROJECT: Record<string, CompareContentOverride> = {
  "microsoft-planner-vs-project": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Microsoft Planner and Microsoft Project: prices, Gantt charts, links between tasks and costs, and what closed when Project Online ended.",
    shortAnswer:
      "Microsoft Planner is a task board for teams that comes with Microsoft 365 and runs in a browser, in Teams and on a phone. Microsoft Project is a Windows program for detailed schedules, resources and costs. Project is still sold, but its web versions are gone: Project for the web became Planner in 2025, and Project Online closed on September 30, 2026. Planner now has a Gantt timeline and links between tasks on paid plans, from $10 per user a month billed yearly.",
    verdict:
      "Choose Microsoft Planner if your team tracks everyday tasks together, already has Microsoft 365, or wants a simple timeline in the browser. Choose Microsoft Project if one person builds a detailed schedule and needs costs, resource leveling and baselines. Planner and Project Plan 3, $30 per user a month billed yearly, includes both. Don't plan around Project Online: Microsoft closed it on September 30, 2026.",
    quickAnswerWinnerName: null,

    // Microsoft names no 50-member limit for Planner and no "unlimited" for Project.
    dropKeyDifferences: ["Maximum Team Size (practical limit)"],
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Everyday tasks a team tracks together",
        entityBValue: "Detailed schedules with resources and costs",
        winner: "tie",
      },
      "Learning Curve (hours to proficiency)": {
        label: "Learning Curve",
        entityAValue: "Tasks in columns on a board",
        entityBValue: "Linked tasks, durations, resources and baselines",
        winner: "a",
      },
      "Advanced Scheduling Features": {
        entityAValue: "Timeline (Gantt) and task links from Planner Plan 1; critical path from Plan 3",
        entityBValue: "Gantt charts, task links, baselines and critical path in every edition",
        winner: "b",
      },
      "Resource Management Capabilities": { entityAValue: PLANNER_RESOURCES, entityBValue: PROJECT_RESOURCES, winner: "b" },
      "Budget & Cost Tracking": {
        entityAValue: "Not in Microsoft's feature list for Planner",
        entityBValue: "Costs for tasks and resources, added up for the whole project",
        winner: "b",
      },
      "Price per User/Month (2026)": {
        label: "Price",
        entityAValue: PLANNER_PRICE,
        entityBValue: PROJECT_PRICE,
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "monthly-cost-per-user-2026-",
      "gantt-chart-support",
      "resource-capacity-planning",
      "critical-path-analysis",
      "microsoft-teams-integration",
    ],
    attributeUnits: { "monthly-cost-per-user-2026-": null },
    attributes: {
      "monthly-cost-per-user-2026-": {
        "Microsoft Planner": { valueText: PLANNER_PRICE, valueNumber: null, winner: true },
        "Microsoft Project": { valueText: PROJECT_PRICE, valueNumber: null, winner: false },
      },
      "gantt-chart-support": {
        "Microsoft Planner": { valueText: "Timeline view, from Planner Plan 1", winner: false },
        "Microsoft Project": { valueText: "Yes, the view it opens in", winner: true },
      },
      "resource-capacity-planning": {
        "Microsoft Planner": { valueText: PLANNER_RESOURCES, winner: false },
        "Microsoft Project": { valueText: PROJECT_RESOURCES, winner: true },
      },
      "critical-path-analysis": {
        "Microsoft Planner": { valueText: "In premium plans, with Planner and Project Plan 3", winner: false },
        "Microsoft Project": { valueText: "Yes, in every edition", winner: true },
      },
      "microsoft-teams-integration": {
        "Microsoft Planner": { valueText: "Runs inside Teams as an app", winner: true },
        "Microsoft Project": {
          valueText: "Professional 2024 can start Teams chats and calls; Teams is licensed separately",
          winner: false,
        },
      },
    },

    entityText: {
      "Microsoft Planner": {
        shortDesc: "Task and project planning app in Microsoft 365, in the browser, in Teams and on phones",
        bestFor: "Teams on Microsoft 365 that track everyday tasks together, with a timeline on paid plans",
      },
      "Microsoft Project": {
        shortDesc: "Windows program for project schedules, resources and costs",
        bestFor: "Project managers who build detailed schedules and need costs, resource leveling and baselines",
      },
    },
    prosCons: {
      "Microsoft Planner": {
        "Included free with Microsoft 365 subscriptions (no additional cost)": "Included in Microsoft 365, with paid plans only for the planning tools",
        "Intuitive kanban board interface requiring minimal training": "Simple to start: tasks sit in columns on a board",
        "Real-time collaboration with inline comments and file attachments": "Team members can work on a plan at the same time and attach files to tasks",
        "Seamless integration with Teams, Outlook, and SharePoint": "Runs inside Teams, and basic plans work with the Outlook calendar and SharePoint",
        "Mobile app with full offline-first capabilities": "Phone app for iPhone and Android, for work and school accounts",
        "No Gantt charts, critical path analysis, or advanced scheduling":
          "Gantt timeline and custom fields need Planner Plan 1, and critical path needs Plan 3",
        "Cannot track budgets, costs, or resource utilization across projects": "No budget or cost tracking in Microsoft's feature list",
        "Limited scalability—struggles with projects exceeding 100+ tasks":
          "Links between tasks work only in premium plans, which hold up to 3,000 tasks against 9,000 in basic ones",
      },
      "Microsoft Project": {
        "Gantt charts, critical path analysis, and dependency visualization for complex schedules":
          "Gantt charts, critical path and linked tasks in every edition",
        "Resource capacity planning, allocation leveling, and availability forecasting":
          "Assigns resources to tasks and levels their work when they are overbooked",
        "Budget tracking, cost variance analysis, and earned value reporting": "Adds up costs for tasks, resources and the whole project",
        "Portfolio-level reporting and program governance across multiple projects":
          "Planner and Project Plan 3 brings the Windows program and Planner's premium plans together",
        "Compliance support for regulated industries (healthcare, finance, government)":
          "Can be bought once: Project 2024 has no monthly fee",
        "Steep learning curve—requires 40-80 hours of training for proficiency":
          "More to learn: linked tasks, durations, resources and baselines",
        "Significantly higher cost ($55-$75 per user/month vs. Planner's inclusion in M365)":
          "Costs more: $30 per user a month billed yearly, or from $679.99 once for one PC",
        "Can be over-engineered for simple projects, creating administrative overhead":
          "Windows only; Microsoft's online version, Project Online, closed on September 30, 2026",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Microsoft Project being discontinued?",
        answer:
          "No, the Windows program is still sold, but its web versions have closed. Project for the web became Planner in August 2025, and Project Online retired on September 30, 2026. Microsoft says this did not affect the Project desktop application, Project Server Subscription Edition or Planner. You can buy Project Standard 2024 or Professional 2024 once, or get the program with Planner and Project Plan 3 at $30 per user a month billed yearly.",
      },
    ],
    faqAnswers: {
      "Can I migrate from Planner to Project?":
        "Not in one step: we found no direct export from Planner to Project in Microsoft's help. You can export a plan to Excel, and Project can import Excel files. The other direction has a tool. The Planner Power App turns a Project (.mpp) file into a premium plan in Planner, but baselines, resources and some constraints don't carry over.",
      "Does Planner support dependency management?":
        "Yes, in premium plans. With Planner Plan 1, $10 per user a month billed yearly, one task can start when another finishes. Planner and Project Plan 3 adds other kinds of links, lead and lag time, and the critical path. Basic plans, the ones included in Microsoft 365, don't have links between tasks yet. Microsoft Project has all of this in every edition.",
      "Which is better for agile teams?":
        "Planner, for most teams. It opens on a board, and premium plans add backlogs and sprints from Planner Plan 1. The Project program that comes with Planner and Project Plan 3 has task boards too, but its strength is a schedule with fixed dates and linked tasks. Software teams may prefer a tool built for them, such as Jira.",
      "Can Project do what Planner does?":
        "Not all of it. Project plans in more detail, but it is a Windows program for the person who runs the schedule. Planner is the shared place where the team sees and updates tasks, in a browser, in Teams or on a phone. If you need both, Planner and Project Plan 3 includes the Project program and Planner's premium plans.",
      "What if I need budgeting but don't want Project's complexity?":
        "Planner doesn't list budget or cost tracking on any plan. You can export a plan to Excel and keep the budget there. If costs have to follow the schedule, Project Standard 2024 is the smallest step: it includes cost management and costs $679.99 once, for one PC.",
    },

    sources: [
      {
        claim:
          "Planner: included in Microsoft 365; Planner Plan 1 $10 and Planner and Project Plan 3 $30 per user a month billed yearly; which plan has the timeline, task links, people view, goals, custom fields, sprints and critical path",
        url: PLANNER_PRICING,
      },
      { claim: "Project imports Excel files", url: "https://support.microsoft.com/en-us/project/import-excel-data-into-project" },
      {
        claim:
          "Project Online retired on September 30, 2026, without affecting the desktop program or Planner; importing .mpp files; export to Excel; links between tasks only in premium plans for now",
        url: PLANNER_FAQ,
      },
      { claim: "Planner: basic and premium plans compared, with 9,000 and 3,000 tasks per plan", url: PLANNER_COMPARE },
      { claim: "Planner: kinds of task links, critical path and sprints in premium plans", url: PLANNER_PREMIUM },
      { claim: "Planner: task limits in basic plans", url: PLANNER_LIMITS },
      { claim: "Planner: phone app for work and school accounts", url: PLANNER_IOS },
      { claim: "Project for the web became Planner in August 2025", url: PROJECT_WEB_RETIRED },
      {
        claim:
          "Project Standard 2024 $679.99 and Project Professional 2024 $1,129.99, bought once for one PC; baselines, critical path, cost management and resource leveling in both; task boards in the subscription version",
        url: PROJECT_PRICING,
      },
      { claim: "Project Standard 2024: Windows 11, Windows 10 or Windows Server 2019", url: PROJECT_STANDARD },
      { claim: "Project Professional 2024: Teams chats and calls, with Teams licensed separately", url: PROJECT_PROFESSIONAL },
      { claim: "Project: what the critical path is and where to see it", url: PROJECT_CRITICAL_PATH },
      { claim: "Project: cost totals for tasks, resources and the project", url: PROJECT_COSTS },
    ],
    retiredClaims: [
      "$6 (included",
      "$55",
      "$75",
      "2-4 hours",
      "2–4 hours",
      "40-80 hours",
      "40–80 hours",
      "Up to 50 members",
      "50 per plan",
      "100+ tasks",
      "offline-first",
      "cannot model task dependencies",
      "No Gantt charts",
      "superset",
      "Zapier",
    ],
  },
};
