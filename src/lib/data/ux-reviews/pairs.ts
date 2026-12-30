import type { UxPair } from "./types";

/**
 * Comparisons that show the user experience section, by comparison slug.
 *
 * Review sites: describe the result in words and link to it. G2's terms don't
 * allow its scores to be republished without written permission.
 */
export const UX_PAIRS: Readonly<Record<string, UxPair>> = {
  "jira-vs-monday": {
    summary:
      "Going by their own guides, Monday.com looks quicker to pick up: a board is rows and columns, whatever the work is. Jira asks you to learn its terms first, and gives a software team more structure in return.",
    reviewers: {
      text: "Reviewers on G2 also rate Monday.com higher than Jira for ease of use, setup and administration (November 2026).",
      source: { name: "G2: Jira vs monday", url: "https://www.g2.com/compare/jira-vs-monday-com" },
    },
  },
  "monday-vs-trello": {
    summary:
      "Trello keeps to a board, lists and cards. Monday.com puts more in front of you, because each task is a row with columns for its status, owner and dates. That can take longer to set up, and lets you sort and filter by any of those columns.",
    reviewers: {
      text: "Reviewers on G2 rate the two level for ease of use. Trello is slightly ahead for setup, and Monday.com for administration (December 2026).",
      source: { name: "G2: Trello vs monday", url: "https://www.g2.com/compare/trello-vs-monday-com-monday-com" },
    },
  },
  "clickup-vs-monday": {
    summary:
      "On Monday.com you work in a board and fill in its rows and columns. ClickUp suggests arranging your Spaces and Lists before you bring work in, and puts tasks, docs and chat in one place, so there is more to take in at the start.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than ClickUp for ease of use, setup and administration (October 2026).",
      source: { name: "G2: ClickUp vs monday", url: "https://www.g2.com/compare/clickup-vs-monday-com" },
    },
  },
  "asana-vs-monday": {
    summary:
      "Both can show the same work in several views. Asana's projects read as tasks under headings, while Monday.com's boards put each item in a row with columns for its details. If your team thinks in to-do lists, Asana will feel closer; if it thinks in tables, Monday.com will.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Asana for ease of use and administration, and the two nearly equal for setup (October 2026).",
      source: { name: "G2: Asana vs monday", url: "https://www.g2.com/compare/asana-vs-monday-com" },
    },
  },
  "monday-vs-notion": {
    summary:
      "Monday.com gives you a board to fill in, your own or from a template. Notion starts from a page, blank or from a template, and you shape the structure yourself. That gives you more freedom, and asks more of whoever sets it up.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Notion for ease of use and administration, and G2 calls the two level for setup (December 2026).",
      source: { name: "G2: Notion vs monday", url: "https://www.g2.com/compare/notion-vs-monday-com-monday-com" },
    },
  },
  "monday-vs-smartsheet": {
    summary:
      "Both are built on rows and columns. Smartsheet stays close to a spreadsheet, which helps if your team already plans in one. Monday.com leans on colored status columns, so you can read a board at a glance.",
    reviewers: {
      text: "Reviewers on G2 rate Monday.com higher than Smartsheet for ease of use, setup and administration (December 2026).",
      source: { name: "G2: monday vs Smartsheet", url: "https://www.g2.com/compare/monday-com-vs-smartsheet" },
    },
  },
  "linear-vs-monday": {
    summary:
      "Linear is made for product teams: an issue needs little filling in, and most actions can be done from the keyboard. Monday.com's boards work the same way whether they hold tasks, projects or clients, so they also fit teams whose work isn't software.",
    reviewers: {
      text: "Reviewers on G2 rate the two level for ease of use. Linear is ahead for setup, and Monday.com slightly ahead for administration (August 2026).",
      source: { name: "G2: Linear vs monday", url: "https://www.g2.com/compare/linear-vs-monday-com" },
    },
  },
  "asana-vs-clickup": {
    databaseProducts: ["asana", "clickup"],
    summary:
      "In Asana you start with a project, its sections and its tasks. ClickUp puts tasks, docs and chat in one place and offers more kinds of view, but suggests arranging your Spaces and Lists before you bring work in.",
    reviewers: {
      text: "Reviewers on G2 rate Asana higher than ClickUp for setup, and the two nearly level for ease of use and administration (December 2026).",
      source: { name: "G2: Asana vs ClickUp", url: "https://www.g2.com/compare/asana-vs-clickup" },
    },
  },
  "clickup-vs-notion": {
    databaseProducts: ["notion", "clickup"],
    summary:
      "ClickUp starts with tasks: Lists come with a list and a board view from the first day. Notion starts from a page, and you add a database when you want to track work. Choose by what your team uses most, task lists or documents.",
    reviewers: {
      text: "Reviewers on G2 rate the two nearly level. ClickUp is slightly ahead for ease of use and administration, and Notion for setup (December 2026).",
      source: { name: "G2: ClickUp vs Notion", url: "https://www.g2.com/compare/clickup-vs-notion" },
    },
  },
  "clickup-vs-trello": {
    databaseProducts: ["clickup", "trello"],
    summary:
      "Trello keeps to a board, lists and cards. ClickUp has a board too, inside a larger set of Spaces, Lists, docs and chat, so there is more to arrange and learn at the start.",
    reviewers: {
      text: "Reviewers on G2 rate Trello higher than ClickUp for ease of use, setup and administration (December 2026).",
      source: { name: "G2: ClickUp vs Trello", url: "https://www.g2.com/compare/clickup-vs-trello" },
    },
  },
  "notion-vs-smartsheet": {
    databaseProducts: ["notion", "smartsheet"],
    summary:
      "Notion is a set of pages that can hold tables. Smartsheet is a grid first, and its other views are drawn from that grid. If your team writes and plans in the same place, Notion is the closer fit; if it already plans in spreadsheets, Smartsheet is.",
    reviewers: {
      text: "Reviewers on G2 rate the two nearly level for ease of use, setup and administration (December 2026).",
      source: { name: "G2: Notion vs Smartsheet", url: "https://www.g2.com/compare/notion-vs-smartsheet" },
    },
  },
};
