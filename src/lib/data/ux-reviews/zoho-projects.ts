import type { UxProfile } from "./types";

/**
 * We found no page where Zoho offers pictures of Zoho Projects for publication, and no
 * video we could confirm as Zoho's own: YouTube refused our reader (31 December 2026).
 * So this uses our own drawing, with a link to Zoho's page that shows the real screens.
 */
export const ZOHO_PROJECTS_UX: UxProfile = {
  slug: "zoho-projects",
  name: "Zoho Projects",
  feel: "Classic project planning: phases, task lists and tasks with dates, shown as a list, a board or a Gantt chart.",
  media: {
    kind: "drawing",
    drawing: "gantt-chart",
    alt: "Simple drawing of a project plan with task names on the left and bars on a calendar on the right, some joined by arrows",
    caption: "Our drawing of a Gantt chart. The real screens are on Zoho's own page about Zoho Projects.",
    credit: { name: "Zoho: Zoho Projects", url: "https://www.zoho.com/projects/" },
  },
  notes: {
    setup: {
      text: "You sign up, and your company name becomes the name of your portal, the space that holds your projects. Then you create a project. No card is needed, and you start on the free plan.",
      sources: ["start", "plans"],
    },
    learning: {
      text: "Work sits in levels: a project has phases, a phase has task lists, and a list has tasks and subtasks. Older pages and menus may say milestone, the former name for a phase.",
      sources: ["structure", "phases"],
    },
    daily: {
      text: "You look at tasks as a list, a Kanban board or a Gantt chart, which the free plan has too. That plan stops at five people, three projects and 5 GB. Logging hours needs a paid plan.",
      sources: ["tasks", "compare", "plans"],
    },
    phone: {
      text: "iPhone, iPad and Android. The home screen shows your tasks, issues and running timers. You can log hours and open Gantt charts there. We found no word on using the apps without a connection.",
      sources: ["mobile", "androidGantt"],
    },
    accessibility: {
      text: "Zoho says Zoho Projects works with screen readers and has keyboard shortcuts in every part. You can also change text size, spacing and contrast. The page names no standard, and we found no public accessibility report for this product.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Zoho Help: Zoho Projects, an overview",
      url: "https://help.zoho.com/portal/en/kb/projects/getting-started-with-zoho-projects/articles/getting-started-zoho-projects",
    },
    structure: {
      name: "Zoho Help: Work breakdown structure",
      url: "https://help.zoho.com/portal/en/kb/projects/zoho-projects-overview/articles/work-breakdown-structure-in-zoho-projects",
    },
    phases: {
      name: "Zoho Help: Project phases",
      url: "https://help.zoho.com/portal/en/kb/projects/phases/articles/project-phases",
    },
    tasks: {
      name: "Zoho Help: Tasks",
      url: "https://help.zoho.com/portal/en/kb/projects/tasks/tasks/tasks-introduction/articles/tasks-15-12-2023",
    },
    plans: { name: "Zoho Projects: Pricing", url: "https://www.zoho.com/projects/zohoprojects-pricing.html" },
    compare: { name: "Zoho Projects: Plan comparison", url: "https://www.zoho.com/projects/pricing-comparison.html" },
    mobile: { name: "Zoho Projects: Mobile app", url: "https://www.zoho.com/projects/mobile-app.html" },
    androidGantt: {
      name: "Zoho Help: Gantt chart on Android",
      url: "https://help.zoho.com/portal/en/kb/projects/zoho-projects-mobile-app/android/projects/articles/gantt-chart",
    },
    accessibility: { name: "Zoho Projects: Accessibility", url: "https://www.zoho.com/projects/accessibility.html" },
  },
  checkedOn: "2026-10-15",
};
