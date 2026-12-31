import type { UxProfile } from "./types";

/**
 * Google allows unaltered screenshots for instructional or informational use
 * without asking, but asks for approval in other cases (see google-meet.ts), and
 * YouTube refused our reader, so we could not confirm a video as Google's own. So
 * this uses our own drawing, with a link to Google's own guide.
 *
 * Accessibility: the web report dated July 22, 2025 rates 23 WCAG 2.1 A and AA
 * points "Partially Supports" and one, reflow (1.4.10), "Does Not Support".
 */
export const GOOGLE_DOCS_UX: UxProfile = {
  slug: "google-docs",
  aliases: ["google-docs-collaboration"],
  name: "Google Docs",
  feel: "Familiar if you have used a word processor: a blank page with the formatting buttons above it.",
  media: {
    kind: "drawing",
    drawing: "document-editor",
    alt: "Simple drawing of a white page of text under a row of formatting buttons, with a comment beside one paragraph",
    caption: "Our drawing of the layout. The real screen is in Google's own guide to Google Docs.",
    credit: {
      name: "Google Docs Editors Help: How to use Google Docs",
      url: "https://support.google.com/docs/answer/7068618?hl=en&co=GENIE.Platform%3DDesktop",
    },
  },
  notes: {
    setup: {
      text: "Open docs.google.com with a Google Account, choose Blank and start typing. To work with others, share the file and choose whether each person can view, comment or edit. A work or school account may not let you share outside your organization.",
      sources: ["howTo", "sharing"],
    },
    learning: {
      text: "Writing and formatting work as in other word processors. The extra idea is the @ key: it opens a menu for adding people, dates, files, dropdowns and ready-made blocks for tracking a project.",
      sources: ["howTo", "chips"],
    },
    daily: {
      text: "You write in one document, and up to 100 people can have it open at once. Tables can be sorted, and one copied from Google Sheets can stay linked to it, up to 400 cells. Offline work on a computer needs Chrome or Edge and an extension.",
      sources: ["sharing", "tables", "linked", "offline"],
    },
    phone: {
      text: "iPhone and Android. On an iPhone you can create, edit and share documents, open and edit Word files, and save files for offline use. Sorting a table needs a computer.",
      sources: ["iphone", "iphoneOffline", "tables"],
    },
    accessibility: {
      text: "Google's July 2025 report for Docs on the web rates more than 20 WCAG 2.1 A and AA points as partly supported, among them keyboard use and focus order. Fitting a narrow screen without sideways scrolling isn't supported. Google recommends Chrome with NVDA, JAWS, VoiceOver or ChromeVox.",
      sources: ["report", "browsers"],
    },
  },
  sources: {
    howTo: {
      name: "Google Docs Editors Help: How to use Google Docs",
      url: "https://support.google.com/docs/answer/7068618?hl=en&co=GENIE.Platform%3DDesktop",
    },
    sharing: {
      name: "Google Workspace Learning Center: Document sharing basics",
      url: "https://support.google.com/a/users/answer/9305685?hl=en",
    },
    chips: {
      name: "Google Docs Editors Help: Insert smart chips",
      url: "https://support.google.com/docs/answer/10710316?hl=en",
    },
    tables: {
      name: "Google Docs Editors Help: Add and edit tables",
      url: "https://support.google.com/docs/answer/1696711?hl=en&co=GENIE.Platform%3DDesktop",
    },
    linked: {
      name: "Google Docs Editors Help: Link a chart or table to Docs",
      url: "https://support.google.com/docs/answer/7009814?hl=en-GB&ref_topic=1361463",
    },
    offline: {
      name: "Google Docs Editors Help: Work offline on a computer",
      url: "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DDesktop",
    },
    iphone: {
      name: "Google Docs Editors Help: Google Docs on iPhone",
      url: "https://support.google.com/docs/answer/7068618?hl=en&co=GENIE.Platform%3DiOS",
    },
    iphoneOffline: {
      name: "Google Docs Editors Help: Work offline on iPhone",
      url: "https://support.google.com/docs/answer/6388102?hl=en&co=GENIE.Platform%3DiOS",
    },
    report: {
      name: "Google: Accessibility conformance report for Docs (PDF)",
      url: "https://services.google.com/fh/files/misc/google_docs_web_vpat.pdf",
    },
    browsers: {
      name: "Google Workspace: User guide to accessibility",
      url: "https://support.google.com/a/answer/1631886?hl=en",
    },
  },
  checkedOn: "2026-10-31",
};
