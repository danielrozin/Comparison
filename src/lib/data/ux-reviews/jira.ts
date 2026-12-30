import type { UxProfile } from "./types";

/**
 * Atlassian's trademark page says its screenshots may not be reproduced without
 * permission, and its press kit has no product screens (read 30 December 2026).
 * So this uses our own drawing plus Atlassian's own demo in the YouTube player.
 */
export const JIRA_UX: UxProfile = {
  slug: "jira",
  name: "Jira",
  feel: "Structured: work moves across a board whose columns are the stages of your team's process.",
  media: {
    kind: "drawing-video",
    drawing: "columns-board",
    youtubeId: "vCNafmr4Brk",
    videoTitle: "How to use the new board and backlog in Jira company-managed projects",
    alt: "Simple drawing of a board with three columns, To do, In progress and Done, with work cards in each",
    caption:
      "Our drawing of the layout. Press play for the real screen in Atlassian's demo from November 2023; since then projects became \"spaces\" and the main menu moved to a sidebar.",
    credit: { name: "Video: Atlassian on YouTube", url: "https://www.youtube.com/watch?v=vCNafmr4Brk" },
  },
  notes: {
    setup: {
      text: "Atlassian's guide has seven steps. You create a space, pick a template and set up columns, then add work, connect tools, invite your team and move work forward.",
      sources: ["basics"],
    },
    learning: {
      text: "Spaces, work items, epics, sprints and workflows come up early. A company-managed space needs a Jira admin to set it up; a team-managed one doesn't.",
      sources: ["basics", "spaces"],
    },
    daily: {
      text: "You start a sprint or drag work across the board. A sidebar holds your recent and starred spaces.",
      sources: ["basics", "navigation"],
    },
    phone: {
      text: "iPhone and Android. Made for updates, comments, approvals and a look at boards and backlogs. Atlassian points you to the web for setup and complex editing.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Atlassian publishes accessibility reports for Jira Cloud (updated October 2026) and the mobile app, which list how far each supports WCAG 2.2 AA, point by point. Check them if your team relies on a screen reader or a keyboard.",
      sources: ["accessibility"],
    },
  },
  sources: {
    basics: {
      name: "Atlassian: How to use Jira",
      url: "https://www.atlassian.com/software/jira/guides/getting-started/basics",
    },
    spaces: {
      name: "Atlassian Support: Team-managed and company-managed spaces",
      url: "https://support.atlassian.com/jira-software-cloud/docs/what-are-team-managed-and-company-managed-spaces/",
    },
    navigation: {
      name: "Atlassian Support: The new navigation in Jira",
      url: "https://support.atlassian.com/jira-software-cloud/docs/what-is-the-new-navigation-in-jira/",
    },
    mobile: {
      name: "Atlassian: Jira mobile",
      url: "https://www.atlassian.com/software/jira/guides/mobile-apps/overview",
    },
    accessibility: {
      name: "Atlassian: Accessibility conformance reports",
      url: "https://www.atlassian.com/accessibility-conformance-reports",
    },
  },
  checkedOn: "2026-12-28",
};
