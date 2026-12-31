import type { UxProfile } from "./types";

/**
 * We found no page where Shortcut offers pictures of its product for publication
 * (31 December 2026). So this uses our own drawing plus Shortcut's own video.
 *
 * Shortcut was called Clubhouse until 2021. Its iPhone and Android apps were closed
 * the same year ("On August 31st, currently installed iOS and Android apps will stop
 * functioning"), and its help center has no page on a phone app.
 */
export const SHORTCUT_UX: UxProfile = {
  slug: "shortcut",
  name: "Shortcut",
  feel: "Made for software teams: work moves across a board whose columns are the steps of your workflow.",
  media: {
    kind: "drawing",
    drawing: "columns-board",
    alt: "Simple drawing of a board with three columns, To do, In progress and Done, with work cards in each",
    caption: "Our drawing of its board. The real screen is on Shortcut's own page about its Stories page.",
    credit: { name: "Shortcut Help: Stories page", url: "https://www.shortcut.com/help/stories/stories-page/" },
  },
  notes: {
    setup: {
      text: "You create a story, Shortcut's word for one piece of work, and it appears on the board. The quick start also suggests connecting GitHub, GitLab or Bitbucket, inviting a few teammates, and importing old work whenever you like.",
      sources: ["quickStart"],
    },
    learning: {
      text: "Stories can be split into sub-tasks and grouped into epics, and epics can serve objectives. Teams that work in sprints put stories into iterations. Shortcut itself uses iterations of two weeks.",
      sources: ["quickStart"],
    },
    daily: {
      text: "The Stories page is a board with a column for each step of your workflow, or a table. Cmd or Ctrl K opens a bar for commands. The free plan stops at 10 people, one team and one workflow.",
      sources: ["storiesPage", "keyboard", "pricing"],
    },
    phone: {
      text: "There is no phone app to install: Shortcut closed its iPhone and Android apps in 2021. On a phone you use it in the browser, without phone notifications of its own. Shortcut suggests Slack or email for those.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "We found no public accessibility report on Shortcut's security page or in its help center, so ask Shortcut if you need one. Its help lists keyboard commands for moving around and creating work.",
      sources: ["security", "keyboard"],
    },
  },
  sources: {
    quickStart: { name: "Shortcut Help: Quick Start", url: "https://www.shortcut.com/help/getting-started/quick-start/" },
    storiesPage: { name: "Shortcut Help: Stories page", url: "https://www.shortcut.com/help/stories/stories-page/" },
    keyboard: {
      name: "Shortcut Help: Keyboard commands",
      url: "https://www.shortcut.com/help/getting-started/keyboard-commands/",
    },
    pricing: { name: "Shortcut: Pricing", url: "https://www.shortcut.com/pricing/" },
    mobile: {
      name: "Shortcut: Evolving our mobile experience",
      url: "https://shortcut.com/blog/evolving-our-mobile-experience",
    },
    security: { name: "Shortcut: Security", url: "https://www.shortcut.com/security/" },
  },
  checkedOn: "2026-12-23",
};
