import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions (see
 * microsoft-teams.ts), and YouTube refused our reader, so we could not confirm a
 * video as Microsoft's own. So this uses our own drawing, with a link to
 * Microsoft's own guide, which shows the screen.
 *
 * Microsoft is merging To Do, basic plans and premium plans into "unified" plans
 * (Planner blog, November 18, 2026, updated December 8). Its help still uses the
 * older names. Its two pages disagree on whether goals and the timeline need a
 * premium plan or only a license, so the notes name the license.
 */
export const MICROSOFT_PLANNER_UX: UxProfile = {
  slug: "microsoft-planner",
  name: "Microsoft Planner",
  feel: "Light at the start: a board of tasks that comes with Microsoft 365, with the planning tools on paid plans.",
  media: {
    kind: "drawing",
    drawing: "columns-board",
    alt: "Simple drawing of a task board with columns, each holding a few task cards",
    caption: "Our drawing of the layout. The real screen is in Microsoft's own guide to Planner in Teams.",
    credit: {
      name: "Microsoft Support: Getting started with Planner in Teams",
      url: "https://support.microsoft.com/en-us/office/getting-started-with-planner-in-teams-7a5e58f1-2cee-41b0-a41d-55d512c4a59c",
    },
  },
  notes: {
    setup: {
      text: "Planner comes with Microsoft 365 and opens in a browser or inside Teams. Choose New plan, pick a template or a plan type, and give it a name. For new plans, Microsoft recommends the Basic type for now.",
      sources: ["pricing", "createPlan", "faq"],
    },
    learning: {
      text: "Tasks sit in buckets, the columns of a board. The harder part is the plan types: Microsoft is merging To Do, basic plans and premium plans into one, and what you can use depends on your license.",
      sources: ["createPlan", "unified"],
    },
    daily: {
      text: "Every plan has grid and board views and charts. The timeline (Gantt) needs Planner Plan 1 or higher; goals need that or a Microsoft 365 Copilot license. Links between tasks work only in premium plans for now. A basic plan holds up to 9,000 tasks.",
      sources: ["compare", "pricing", "faq"],
    },
    phone: {
      text: "iPhone and Android, with a work or school account: the app doesn't support personal ones. You can also open Planner in the Teams app. Microsoft says some advanced features may be missing on a phone.",
      sources: ["iosApp", "faq"],
    },
    accessibility: {
      text: "Microsoft assesses its products against WCAG levels A and AA, and publishes its reports in a search tool, where we couldn't open one for Planner. Its help has a guide for screen readers such as Narrator, JAWS and NVDA.",
      sources: ["reports", "screenReader"],
    },
  },
  sources: {
    pricing: {
      name: "Microsoft: Planner plans and pricing",
      url: "https://www.microsoft.com/en-us/microsoft-365/planner/microsoft-planner-plans-and-pricing",
    },
    createPlan: {
      name: "Microsoft Support: Create a plan in Planner",
      url: "https://support.microsoft.com/en-us/planner/training/create-a-plan-in-planner",
    },
    faq: {
      name: "Microsoft Support: Frequently asked questions about Planner",
      url: "https://support.microsoft.com/en-US/Planner/frequently-asked-questions-about-microsoft-planner",
    },
    unified: {
      name: "Microsoft Planner Blog: Unified tasks and plans",
      url: "https://techcommunity.microsoft.com/blog/plannerblog/introducing-unified-tasks-and-plans-for-copilot-and-microsoft-365/4573958",
    },
    compare: {
      name: "Microsoft Support: Basic vs. premium plans",
      url: "https://support.microsoft.com/en-us/planner/compare-microsoft-planner-basic-vs-premium-plans",
    },
    iosApp: { name: "App Store: Microsoft Planner", url: "https://apps.apple.com/us/app/microsoft-planner/id1219301037" },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
    screenReader: {
      name: "Microsoft Support: Screen reader support for Planner",
      url: "https://support.microsoft.com/en-us/office/screen-reader-support-for-microsoft-planner-7aa23365-a753-4d71-8513-8b7fc7c71ba3",
    },
  },
  checkedOn: "2026-12-16",
};
