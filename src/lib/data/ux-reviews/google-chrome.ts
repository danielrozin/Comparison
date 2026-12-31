import type { UxProfile } from "./types";

/**
 * We did not find a Google page that clears Chrome screenshots for publication, and could
 * not confirm a video on Chrome's own channel (YouTube did not open for our reader). So
 * this is our own drawing, with a link to Google's tips page, which shows Chrome windows.
 */
export const GOOGLE_CHROME_UX: UxProfile = {
  slug: "google-chrome",
  aliases: ["chrome"],
  name: "Google Chrome",
  feel: "Plain and familiar: a row of tabs you can group, with your Google Account carrying everything along.",
  media: {
    kind: "drawing",
    drawing: "browser-top-tabs",
    alt: "Simple drawing of a browser window with a row of tabs on top, two of them joined in a coloured group, an address bar below and one web page",
    caption: "Our drawing of the layout. The real screen is on Google's own tips page.",
    credit: { name: "Google Chrome: Tips", url: "https://www.google.com/chrome/tips/" },
  },
  notes: {
    setup: {
      text: "Import bookmarks and settings, in the bookmarks menu, brings in another browser's bookmarks, which you may have to save as a file first. Once you sign in with a Google Account, they are on your other devices too.",
      sources: ["import", "syncPhone"],
    },
    learning: {
      text: "Tabs are the main thing to learn. Right-click one to pin it or put it in a group with others, and use Tab Search to find an open page. Closed groups are saved, and can follow you to your other devices.",
      sources: ["tabs", "tips"],
    },
    daily: {
      text: "Tabs run along the top, or down the side if you choose. Memory Saver puts tabs you aren't using to sleep. Gemini, Google's AI assistant, can answer questions about your open tabs, in some countries and once you sign in.",
      sources: ["tabs", "performance", "gemini"],
    },
    phone: {
      text: "The apps for iPhone and Android share bookmarks and passwords with your computer through your Google Account. Extensions work only on a computer: from a phone you can just send one to your desktop.",
      sources: ["syncPhone", "extensions"],
    },
    accessibility: {
      text: "Google publishes a report for Chrome on Windows (version 134, April 2025), tested against WCAG 2.2 levels A and AA. No point is rated as not supported, but several are only partly met, such as keyboard use and contrast.",
      sources: ["accessibility"],
    },
  },
  sources: {
    import: { name: "Chrome Help: Import bookmarks and settings", url: "https://support.google.com/chrome/answer/96816?hl=en" },
    syncPhone: { name: "Chrome Help: Your bookmarks and passwords on all your devices", url: "https://support.google.com/chrome/answer/165139?hl=en-GB&co=GENIE.Platform%3DiOS" },
    tabs: { name: "Chrome Help: Manage tabs in Chrome", url: "https://support.google.com/chrome/answer/2391819?hl=en&co=GENIE.Platform%3DDesktop" },
    tips: { name: "Google Chrome: Tips", url: "https://www.google.com/chrome/tips/" },
    performance: { name: "Chrome Help: Customize Chrome performance", url: "https://support.google.com/chrome/answer/12929150?hl=en" },
    gemini: { name: "Gemini Help: Use Gemini in Chrome", url: "https://support.google.com/gemini/answer/16283624" },
    extensions: { name: "Chrome Web Store Help: Install and manage extensions", url: "https://support.google.com/chrome_webstore/answer/2664769?hl=en" },
    accessibility: { name: "Google: Chrome for Windows accessibility report", url: "https://www.google.com/accessibility/static/pdf/google-chrome-windows-vpat.pdf" },
  },
  checkedOn: "2026-10-18",
};
