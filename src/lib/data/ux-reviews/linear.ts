import type { UxProfile } from "./types";

/**
 * Linear's brand page offers logos and says nothing about product screens (read
 * 30 December 2026). So this uses our own drawing plus Linear's own video.
 */
export const LINEAR_UX: UxProfile = {
  slug: "linear",
  name: "Linear",
  feel: "Keyboard-first: single keys create, select and move work on a plain list or board.",
  media: {
    kind: "drawing-video",
    drawing: "task-list",
    youtubeId: "9Q5BoiIFBiY",
    videoTitle: "Intro to Linear",
    alt: "Simple drawing of a task list with two headings, This week and Later, and an owner and a date on each task",
    caption: "Our drawing of the layout. Press play for the real screen in Linear's own introduction from June 2025.",
    credit: { name: "Video: Linear on YouTube", url: "https://www.youtube.com/watch?v=9Q5BoiIFBiY" },
  },
  notes: {
    setup: {
      text: "You set up a workspace, invite people and sort them into teams. An issue only needs a team, a title and a status.",
      sources: ["intro", "issues"],
    },
    learning: {
      text: "Small pieces of work are issues, issues make up projects, and projects can serve a larger initiative.",
      sources: ["intro"],
    },
    daily: {
      text: "Press C for a new issue and Cmd or Ctrl K for the command bar. You can switch between a list and a board, and drag issues across the board.",
      sources: ["issues", "board"],
    },
    phone: {
      text: "iPhone and Android. You can work with issues, projects, initiatives and documents there.",
      sources: ["apps"],
    },
    accessibility: {
      text: "We found no public accessibility report, so ask Linear if you need one. Settings let you change the text size, underline links and choose a light, dark or custom theme.",
      sources: ["preferences"],
    },
  },
  sources: {
    intro: { name: "Linear: Intro to Linear", url: "https://linear.app/learn/intro-to-linear" },
    issues: { name: "Linear Docs: Creating issues", url: "https://linear.app/docs/creating-issues" },
    board: { name: "Linear Docs: Board layout", url: "https://linear.app/docs/board-layout" },
    apps: { name: "Linear Docs: Download Linear", url: "https://linear.app/docs/get-the-app" },
    preferences: { name: "Linear Docs: Preferences", url: "https://linear.app/docs/account-preferences" },
  },
  checkedOn: "2026-12-29",
};
