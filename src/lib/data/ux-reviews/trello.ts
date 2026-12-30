import type { UxProfile } from "./types";

/**
 * Trello belongs to Atlassian, whose trademark page says its screenshots may not
 * be reproduced without permission (read 30 December 2026). So this uses our own
 * drawing plus Trello's own video.
 */
export const TRELLO_UX: UxProfile = {
  slug: "trello",
  name: "Trello",
  feel: "Simple: cards on a board, moved from list to list as work gets done.",
  media: {
    kind: "drawing-video",
    drawing: "columns-board",
    youtubeId: "B7mCqpFfawg",
    videoTitle: "Take a quick tour of the new Trello",
    alt: "Simple drawing of a board with three columns, To do, In progress and Done, with work cards in each",
    caption: "Our drawing of the layout. Press play for the real screen in Trello's own two-minute tour.",
    credit: { name: "Video: Trello on YouTube", url: "https://www.youtube.com/watch?v=B7mCqpFfawg" },
  },
  notes: {
    setup: {
      text: "Create a board, give it a title and choose its Workspace. Trello suggests starting with three lists: Today, This Week and Later.",
      sources: ["createBoard", "gettingStarted"],
    },
    learning: {
      text: "A board holds lists, lists hold cards, and a card is one task or idea. The fourth part is the board's menu, where settings and add-ons sit.",
      sources: ["guide"],
    },
    daily: {
      text: "You drag cards up, down or across to another list. Calendar, timeline, table, dashboard and map views need the Premium or Enterprise plan.",
      sources: ["moveCards", "views"],
    },
    phone: {
      text: "iPhone and Android, with widgets for adding cards. On the paid plans that include them, the calendar, timeline and map views work there too.",
      sources: ["iphone", "android", "views"],
    },
    accessibility: {
      text: "Atlassian publishes an accessibility report for Trello (updated October 2025), which lists how far it supports WCAG 2.2 AA, point by point. Check it if your team relies on a screen reader or a keyboard.",
      sources: ["accessibility"],
    },
  },
  sources: {
    createBoard: {
      name: "Atlassian Support: Create a Trello board",
      url: "https://support.atlassian.com/trello/docs/creating-a-new-board/",
    },
    gettingStarted: {
      name: "Atlassian Support: Get started with Trello",
      url: "https://support.atlassian.com/trello/docs/getting-started-with-trello-video-demo/",
    },
    guide: { name: "Trello Guide: Trello 101", url: "https://trello.com/guide/trello-101" },
    moveCards: {
      name: "Atlassian Support: Move cards or lists",
      url: "https://support.atlassian.com/trello/docs/moving-cards-or-lists/",
    },
    views: { name: "Trello Guide: Views", url: "https://trello.com/guide/activate-views" },
    iphone: {
      name: "Atlassian Support: Trello for iOS",
      url: "https://support.atlassian.com/trello/docs/trello-for-ios/",
    },
    android: {
      name: "Atlassian Support: Trello for Android",
      url: "https://support.atlassian.com/trello/docs/trello-for-android/",
    },
    accessibility: {
      name: "Atlassian: Accessibility conformance reports",
      url: "https://www.atlassian.com/accessibility-conformance-reports",
    },
  },
  checkedOn: "2026-12-22",
};
