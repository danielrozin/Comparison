import type { UxProfile } from "./types";

/**
 * Atlassian's trademark page says its screenshots may not be reproduced without
 * permission (read 30 December 2026, see jira.ts). So this uses our own drawing plus
 * a video that Atlassian embeds on its own Confluence demo page
 * (https://www.atlassian.com/software/confluence/demo). The title is the one that page
 * gives it; YouTube did not open for our reader, so the upload month is unknown.
 *
 * Atlassian's pages disagree on live docs: one says up to 30 people can edit, the
 * live docs page says 40. The notes give the limit for pages only, 30.
 */
export const CONFLUENCE_UX: UxProfile = {
  slug: "confluence",
  name: "Confluence",
  feel: "Organized for a group: every page sits in a space that belongs to a team or a project.",
  media: {
    kind: "drawing-video",
    drawing: "wiki-page-tree",
    youtubeId: "kaNPNbAT-as",
    videoTitle: "Getting started in Confluence",
    alt: "Simple drawing of a team wiki with a list of spaces and nested pages on the left and one page with a title, text and a comment open on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Atlassian's own introduction to Confluence.",
    credit: { name: "Video: Atlassian, from its Confluence demo page", url: "https://www.atlassian.com/software/confluence/demo" },
  },
  notes: {
    setup: {
      text: "You create a space for a team or project and give it a name; on a paid plan you also choose who has access. You invite people by email, with a role for each, and add pages, blank or from a template.",
      sources: ["setUp", "plans", "pages"],
    },
    learning: {
      text: "Pages live in spaces and can be nested under other pages. A page starts as a draft and others see it once you publish it. A live doc has no publish step: people see your edits as you make them.",
      sources: ["setUp", "pages", "liveDocs"],
    },
    daily: {
      text: "A sidebar leads to recent work, starred items and your spaces. Up to 30 people can edit a page together. The free plan stops at 10 users and 2 GB of files, and its permissions can't be changed.",
      sources: ["navigation", "pages", "plans"],
    },
    phone: {
      text: "iPhone and Android. Atlassian describes the app for quick notes, adding files and images, comments and choosing your notifications. Published work syncs with the web version. Its page doesn't say what is left out on a phone.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Atlassian publishes an accessibility report for Confluence Cloud, updated October 2026, which covers criteria from WCAG 2.2 AA. Check it if your team relies on a screen reader or a keyboard.",
      sources: ["accessibility"],
    },
  },
  sources: {
    setUp: {
      name: "Atlassian: Set up Confluence",
      url: "https://www.atlassian.com/software/confluence/guides/get-started/set-up",
    },
    pages: {
      name: "Atlassian Support: Create, edit and publish a page",
      url: "https://support.atlassian.com/confluence-cloud/docs/create-edit-and-publish-a-page/",
    },
    liveDocs: {
      name: "Atlassian Support: Live docs",
      url: "https://support.atlassian.com/confluence-cloud/docs/create-and-collaborate-in-real-time-with-live-docs/",
    },
    navigation: {
      name: "Atlassian Support: The new navigation in Confluence",
      url: "https://support.atlassian.com/confluence-cloud/docs/what-is-the-new-navigation-in-confluence/",
    },
    plans: {
      name: "Atlassian Support: Confluence Cloud plans",
      url: "https://support.atlassian.com/confluence-cloud/docs/learn-about-confluence-cloud-plans/",
    },
    mobile: { name: "Atlassian: Confluence mobile app", url: "https://www.atlassian.com/software/confluence/mobile-app" },
    accessibility: {
      name: "Atlassian: Accessibility conformance reports",
      url: "https://www.atlassian.com/accessibility-conformance-reports",
    },
  },
  checkedOn: "2026-12-24",
};
