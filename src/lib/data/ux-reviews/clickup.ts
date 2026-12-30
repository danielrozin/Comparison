import type { UxProfile } from "./types";

/**
 * ClickUp shows product screens on its brand page, but its trademark page ties
 * their use to terms (a notice in the footer, no changes, no use in connection
 * with advertising; read 30 December 2026). So this uses our own drawing plus
 * ClickUp's own video.
 */
export const CLICKUP_UX: UxProfile = {
  slug: "clickup",
  name: "ClickUp",
  feel: "Dense: chat, tasks, docs and views share one window, with a sidebar of Spaces beside them.",
  media: {
    kind: "drawing-video",
    drawing: "sidebar-list",
    youtubeId: "b6zP9eTjCcw",
    videoTitle: "ClickUp 4.0: Full Walkthrough with Dean (Head of Product Strategy)",
    alt: "Simple drawing of a window with a sidebar of Spaces and Lists on the left, and tabs above a list of tasks on the right",
    caption: "Our drawing of its list view. Press play for the real screen in ClickUp's own walkthrough of version 4.0.",
    credit: { name: "Video: ClickUp on YouTube", url: "https://www.youtube.com/watch?v=b6zP9eTjCcw" },
  },
  notes: {
    setup: {
      text: "You create a Workspace through a guided setup, arrange your Spaces and bring in your work. You can start from scratch or from a template.",
      sources: ["setup"],
    },
    learning: {
      text: "Work sits in levels: Workspace, Spaces, Folders, Lists, then tasks and subtasks. Folders, and Subfolders inside them, are optional. Each List opens with a List view and a Board view, and there are many more to add.",
      sources: ["hierarchy", "views"],
    },
    daily: {
      text: "You switch views over the same tasks, such as list, board, calendar, Gantt or table.",
      sources: ["views"],
    },
    phone: {
      text: "iPhone and Android, on every plan. List, board, calendar, table and doc views work there. Gantt charts, whiteboards and templates are not in the phone app.",
      sources: ["mobileApp", "mobileViews"],
    },
    accessibility: {
      text: "ClickUp says it is still working toward WCAG 2.2 AA, with full support in some areas and partial in others. It has tested with NVDA and VoiceOver, and sends a detailed report on request.",
      sources: ["accessibility"],
    },
  },
  sources: {
    setup: {
      name: "ClickUp Help: Set up your team's Workspace",
      url: "https://help.clickup.com/hc/en-us/articles/9563779819031-Set-up-your-team-s-Workspace",
    },
    hierarchy: {
      name: "ClickUp Help: Intro to the Hierarchy",
      url: "https://help.clickup.com/hc/en-us/articles/13856392825367-Intro-to-the-Hierarchy",
    },
    views: {
      name: "ClickUp Help: Intro to views",
      url: "https://help.clickup.com/hc/en-us/articles/6329880717719-Intro-to-views",
    },
    mobileApp: {
      name: "ClickUp Help: Intro to the mobile app",
      url: "https://help.clickup.com/hc/en-us/articles/15145935126679-Intro-to-the-mobile-app",
    },
    mobileViews: {
      name: "ClickUp Help: Use views on the mobile app",
      url: "https://help.clickup.com/hc/en-us/articles/6310424201751-Use-mobile-views",
    },
    accessibility: { name: "ClickUp: Accessibility", url: "https://clickup.com/accessibility" },
  },
  checkedOn: "2026-12-28",
};
