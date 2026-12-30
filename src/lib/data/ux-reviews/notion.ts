import type { UxProfile } from "./types";

/**
 * Notion's media kit and trademark page open only with scripts on, and we saw no
 * terms that clear its product screens (30 December 2026). So this uses our own
 * drawing plus Notion's own video.
 */
export const NOTION_UX: UxProfile = {
  slug: "notion",
  name: "Notion",
  feel: "Open-ended: it starts as a blank page, and you add text, checklists and tables where you want them.",
  media: {
    kind: "drawing-video",
    drawing: "page-and-table",
    youtubeId: "Nx114VWepoI",
    videoTitle: "Databases, a lesson from Notion Academy",
    alt: "Simple drawing of a page titled Team plan, with lines of text and a small table of names, dates and statuses below",
    caption: "Our drawing of the layout. Press play for the real screen in Notion's own lesson on databases.",
    credit: { name: "Video: Notion on YouTube", url: "https://www.youtube.com/watch?v=Nx114VWepoI" },
  },
  notes: {
    setup: {
      text: "Open a new page, then start writing or pick a template or a table. To track projects, you set up a database yourself or start from a template.",
      sources: ["firstPage", "databases"],
    },
    learning: {
      text: "Typing / opens a menu of everything you can add. The bigger idea to learn is the database: a set of pages, each with its own properties such as a date or a status.",
      sources: ["firstPage", "databases"],
    },
    daily: {
      text: "You work inside pages. One database can be shown as a table, list, calendar, chart and more, and each view can have its own filters and sorting.",
      sources: ["databases"],
    },
    phone: {
      text: "iPhone and Android, for reading, editing and comments. Side-by-side columns become one on a phone, and importing needs a computer. You can save pages for offline use.",
      sources: ["mobile", "offline"],
    },
    accessibility: {
      text: "Notion has an accessibility conformance report based on WCAG, but you have to request access to it.",
      sources: ["trust"],
    },
  },
  sources: {
    firstPage: { name: "Notion Help: Create your first page", url: "https://www.notion.com/help/create-your-first-page" },
    databases: { name: "Notion Help: Intro to databases", url: "https://www.notion.com/help/intro-to-databases" },
    mobile: { name: "Notion Help: Notion for mobile", url: "https://www.notion.com/help/notion-for-mobile" },
    offline: { name: "Notion Help: Use pages offline", url: "https://www.notion.com/help/use-pages-offline" },
    trust: { name: "Notion Trust Center: Documentation", url: "https://trust.notion.com/documentation" },
  },
  checkedOn: "2026-12-27",
};
