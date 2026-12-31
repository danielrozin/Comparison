import type { UxProfile } from "./types";

/**
 * Closing down. Salesforce Help, "Quip Retirement" (published March 3, 2026,
 * updated July 29, 2026): "new paid, free, and trial Quip accounts are no longer
 * available to users who are not existing customers" since February 17, 2026;
 * "After March 1, 2027, paying customers will not be able to renew their Quip
 * subscription"; free users lose access on March 31, 2027. Take this profile and
 * its page down, or rewrite them, once that date has passed.
 *
 * We found no page that clears pictures of Quip for publication, and YouTube
 * refused our reader. So this uses our own drawing, with a link to Salesforce's own
 * tour of Quip.
 */
export const QUIP_UX: UxProfile = {
  slug: "quip",
  name: "Quip",
  feel: "Simple, and closing: documents, spreadsheets and the talk about them share one page, but new customers can't join.",
  media: {
    kind: "drawing",
    drawing: "doc-and-conversation",
    alt: "Simple drawing of a document with a small spreadsheet inside it and a column of comments beside the text",
    caption: "Our drawing of the idea. The real screen is in Salesforce's own tour of Quip.",
    credit: {
      name: "Trailhead: Understand Quip Features",
      url: "https://trailhead.salesforce.com/content/learn/modules/quip-basics/take-a-tour-of-quip",
    },
  },
  notes: {
    setup: {
      text: "Quip has been closed to new customers since February 17, 2026. Current customers can't renew after March 1, 2027, and free users lose access on March 31, 2027. If your company still has it, the compose button in the upper right starts a document, spreadsheet or chat.",
      sources: ["retirement", "tour"],
    },
    learning: {
      text: "Typing @ opens a menu for adding people, dates, pictures, other documents and small apps such as a calendar or a kanban board. A spreadsheet can sit inside a document, so you don't need a separate file.",
      sources: ["tour", "startHere"],
    },
    daily: {
      text: "Comments and discussion stay on the document they are about. Live data from Salesforce can appear in the text, and you can edit it there. Salesforce suggests no more than 100,000 cells in a spreadsheet.",
      sources: ["tour", "liveData", "size"],
    },
    phone: {
      text: "There is an iPhone app with tabs for home, search, notifications and chat. The Android app and the Windows app stopped working on June 6, 2024, so on those you open Quip in a browser.",
      sources: ["ios", "requirements"],
    },
    accessibility: {
      text: "Salesforce says it is working to make every part of Quip meet WCAG 2.1 AA. Quip's own guide says its desktop and phone apps aren't reliably accessible, and points to a browser: Safari with VoiceOver, or Chrome with NVDA. We found no Quip report in Salesforce's public list.",
      sources: ["accessibility", "accessibilityGuide", "reports"],
    },
  },
  sources: {
    retirement: {
      name: "Salesforce Help: Quip Retirement",
      url: "https://help.salesforce.com/s/articleView?id=005299603&language=en_US&type=1",
    },
    tour: {
      name: "Trailhead: Understand Quip Features",
      url: "https://trailhead.salesforce.com/content/learn/modules/quip-basics/take-a-tour-of-quip",
    },
    startHere: { name: "Quip: New to Quip? Start here", url: "https://quip.com/blog/get-started-with-quip" },
    liveData: {
      name: "Salesforce Help: Live data in Quip",
      url: "https://help.salesforce.com/s/articleView?id=xcloud.quip_live_data_overview.htm&language=en_US&type=5",
    },
    size: {
      name: "Salesforce Help: Size considerations for Quip",
      url: "https://help.salesforce.com/s/articleView?id=003876192&language=en_US&type=1",
    },
    ios: {
      name: "Salesforce Help: The Quip app for iOS",
      url: "https://help.salesforce.com/s/articleView?id=000392634&language=en_US&type=1",
    },
    requirements: {
      name: "Salesforce Help: System requirements for Quip",
      url: "https://help.salesforce.com/s/articleView?id=000393294&language=en_US&type=1",
    },
    accessibility: {
      name: "Salesforce Help: Quip accessibility considerations",
      url: "https://help.salesforce.com/s/articleView?id=sf.quip_accessibility_considerations.htm&language=en_US&type=5",
    },
    accessibilityGuide: { name: "Quip: Accessibility for Quip", url: "https://quip.com/training/accessibility-for-quip" },
    reports: {
      name: "Salesforce: Product accessibility status",
      url: "https://www.salesforce.com/company/legal/508_accessibility/",
    },
  },
  checkedOn: "2026-10-25",
};
