import type { UxProfile } from "./types";

/**
 * Asana's press page promises product screenshots, but the kit it links to holds
 * only videos and portraits (read 30 December 2026). So this uses our own drawing
 * plus Asana's own video in the YouTube player.
 */
export const ASANA_UX: UxProfile = {
  slug: "asana",
  name: "Asana",
  feel: "Orderly: work reads as a list of tasks under headings, each with an owner and a due date.",
  media: {
    kind: "drawing-video",
    drawing: "task-list",
    youtubeId: "hcY-2Xux2oI",
    videoTitle: "How to get started with Asana, beginner overview 2024",
    alt: "Simple drawing of a task list with two headings, This week and Later, and an owner and a date on each task",
    caption: "Our drawing of the layout. Press play for the real screen in Asana's own overview from 2024.",
    credit: { name: "Video: Asana on YouTube", url: "https://www.youtube.com/watch?v=hcY-2Xux2oI" },
  },
  notes: {
    setup: {
      text: "Press Create, then Project. Give it a name, choose its team and who can see it, then sort the work into sections.",
      sources: ["createProject", "howItWorks"],
    },
    learning: {
      text: "Tasks live in projects, and can be split into subtasks. On higher plans, related projects can be grouped in a portfolio. My tasks collects everything assigned to you.",
      sources: ["howItWorks", "pricing"],
    },
    daily: {
      text: "The same project can be shown as a list, a board with cards you drag, a calendar, a timeline or a Gantt chart. Timeline and Gantt need a paid plan.",
      sources: ["createProject", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can create and assign tasks, answer comments and update your own list. Changes made offline sync later.",
      sources: ["mobileApp"],
    },
    accessibility: {
      text: "Asana says it is still working toward WCAG 2.2 AA. Its January 2026 report rates keyboard use as partly supported and names the gaps. It has a color-blind friendly mode.",
      sources: ["accessibility", "accessibilityReport"],
    },
  },
  sources: {
    createProject: {
      name: "Asana Help: Create projects",
      url: "https://help.asana.com/hc/en-us/articles/20259556669211-Create-projects-in-Asana",
    },
    howItWorks: {
      name: "Asana Help: How Asana works",
      url: "https://help.asana.com/s/article/how-asana-works",
    },
    pricing: { name: "Asana: Pricing", url: "https://asana.com/pricing" },
    mobileApp: {
      name: "Asana Help: Mobile app",
      url: "https://help.asana.com/s/article/getting-started-with-asana-s-mobile-app",
    },
    accessibility: { name: "Asana: Accessibility", url: "https://asana.com/accessibility" },
    accessibilityReport: {
      name: "Asana: Accessibility conformance report (PDF)",
      url: "https://assets.asana.biz/m/2deaaed23d6f6bba/original/Asana-Web-App-April-2024-VPAT-Google-Docs.pdf",
    },
  },
  checkedOn: "2026-12-26",
};
