import type { UxProfile } from "./types";

/**
 * This is Microsoft Project, the Windows program. It is still sold: Project
 * Standard 2024, Project Professional 2024, and the version that comes with
 * Planner and Project Plan 3. The web services are gone: Project for the web
 * became Planner in August 2025, and "Project Online retired on September 30,
 * 2026" (Microsoft's Planner FAQ).
 *
 * Microsoft allows screenshots on websites only under conditions (see
 * microsoft-teams.ts), and YouTube refused our reader. So this uses our own
 * drawing, with a link to Microsoft's own guide, which describes the screen.
 */
export const MICROSOFT_PROJECT_UX: UxProfile = {
  slug: "microsoft-project",
  name: "Microsoft Project",
  feel: "Built for schedules: you link tasks in a table, and Project works out the dates on a Gantt chart.",
  media: {
    kind: "drawing",
    drawing: "gantt-chart",
    alt: "Simple drawing of a schedule with a table of tasks on the left and linked bars on a timescale on the right",
    caption: "Our drawing of the layout. The real screen is in Microsoft's own overview of Project's views.",
    credit: {
      name: "Microsoft Support: Overview of Project views",
      url: "https://support.microsoft.com/en-us/project/overview-of-project-views",
    },
  },
  notes: {
    setup: {
      text: "Project is a Windows program that you install. You buy Project 2024 once, or get Project with the Planner and Project Plan 3 subscription. Then you choose a blank project or a template. Its web service, Project Online, closed on September 30, 2026.",
      sources: ["standard", "plan3", "create", "faq"],
    },
    learning: {
      text: "You type tasks into a table and link the ones that depend on each other. Those links drive the schedule. The chain of linked tasks that decides the finish date is called the critical path.",
      sources: ["basics", "criticalPath"],
    },
    daily: {
      text: "Project opens in the Gantt Chart view, with a table of tasks on the left and bars on a timescale on the right. The View tab switches to a calendar, a flowchart of tasks, or sheets for people and costs.",
      sources: ["views", "basics", "costs"],
    },
    phone: {
      text: "Microsoft lists Project for Windows computers, and we found no phone app for it on its product and help pages. The Planner app for iPhone and Android is for plans kept in Planner.",
      sources: ["standard", "faq"],
    },
    accessibility: {
      text: "Microsoft assesses its products against WCAG levels A and AA, and publishes its reports in a search tool, where we couldn't open one for Project. Its help has a guide for using Project on Windows with Narrator, JAWS or NVDA.",
      sources: ["reports", "screenReader"],
    },
  },
  sources: {
    standard: {
      name: "Microsoft: Project Standard 2024",
      url: "https://www.microsoft.com/en-us/microsoft-365/p/project-standard-2024/cfq7ttc0prmx",
    },
    plan3: {
      name: "Microsoft: Planner and Project Plan 3",
      url: "https://www.microsoft.com/en-us/microsoft-365/planner/project-plan-3",
    },
    create: {
      name: "Microsoft Support: Create a project",
      url: "https://support.microsoft.com/en-us/project/create-a-project-in-project-desktop",
    },
    faq: {
      name: "Microsoft Support: Frequently asked questions about Planner",
      url: "https://support.microsoft.com/en-US/Planner/frequently-asked-questions-about-microsoft-planner",
    },
    basics: {
      name: "Microsoft Support: Basic tasks in Project",
      url: "https://support.microsoft.com/en-us/project/basic-tasks-in-project-2",
    },
    criticalPath: {
      name: "Microsoft Support: Show the critical path",
      url: "https://support.microsoft.com/en-us/project/show-the-critical-path-of-your-project-in-project",
    },
    views: {
      name: "Microsoft Support: Overview of Project views",
      url: "https://support.microsoft.com/en-us/project/overview-of-project-views",
    },
    costs: {
      name: "Microsoft Support: View project cost totals",
      url: "https://support.microsoft.com/en-us/project/view-project-cost-totals",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
    screenReader: {
      name: "Microsoft Support: Screen reader support for Project",
      url: "https://support.microsoft.com/en-us/office/screen-reader-support-for-project-dde2cc42-5032-4b32-ac64-a2da94eb3861",
    },
  },
  checkedOn: "2026-10-23",
};
