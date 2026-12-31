import type { UxProfile } from "./types";

/**
 * We did not find a Mozilla page that clears Firefox screenshots for publication, and could
 * not confirm a video on its own channel (YouTube did not open for our reader). So this is
 * our own drawing, with a link to Mozilla's help article that shows the real sidebar.
 */
export const FIREFOX_UX: UxProfile = {
  slug: "firefox",
  aliases: ["mozilla-firefox"],
  name: "Firefox",
  feel: "A classic browser with a sidebar you fill yourself, and tracker blocking that is on from the start.",
  media: {
    kind: "drawing",
    drawing: "browser-sidebar-tools",
    alt: "Simple drawing of a browser window with tabs on top, a narrow strip of tool buttons at the left edge, an open bookmarks panel beside it and a web page on the right",
    caption: "Our drawing of the layout with the sidebar open. The real screen is in Mozilla's own help.",
    credit: { name: "Mozilla Support: Sidebar and vertical tabs", url: "https://support.mozilla.org/en-US/kb/use-sidebar-access-tools-and-vertical-tabs" },
  },
  notes: {
    setup: {
      text: "Import Data, in the settings, brings in bookmarks from another browser on your computer, and from some browsers also history, passwords and matching extensions. Signing in to a Mozilla account keeps these the same on your devices.",
      sources: ["import", "sync"],
    },
    learning: {
      text: "Drag one tab onto another to make a group, then name and color it. The sidebar holds bookmarks, history, tabs from your other devices and, if you want one, an AI chatbot. You choose which of these to show.",
      sources: ["tabGroups", "sidebar"],
    },
    daily: {
      text: "Tabs run along the top until you turn on vertical tabs. Tracker blocking is on in Standard mode; Strict blocks more but can break some sites. A free VPN for browsing in Firefox needs a Mozilla account and isn't offered everywhere.",
      sources: ["sidebar", "tracking", "vpn"],
    },
    phone: {
      text: "On Android you can add extensions, as on a computer. On iPhone you can't, because Apple's system for them doesn't fit Firefox's. Bookmarks, passwords and open tabs sync on both, but settings and extensions sync only between computers.",
      sources: ["android", "ios", "sync"],
    },
    accessibility: {
      text: "Mozilla publishes a WCAG 2.2 report for Firefox on Windows, dated April 2024. You can enlarge the text without enlarging the rest of the page, set a minimum font size, use your own colors, and move through a page with the arrow keys.",
      sources: ["accessibility"],
    },
  },
  sources: {
    import: { name: "Mozilla Support: Import data from another browser", url: "https://support.mozilla.org/en-US/kb/import-data-another-browser" },
    sync: { name: "Mozilla Support: Sync Firefox data", url: "https://support.mozilla.org/en-US/kb/sync" },
    tabGroups: { name: "Mozilla Support: Tab groups", url: "https://support.mozilla.org/en-US/kb/tab-groups" },
    sidebar: { name: "Mozilla Support: Sidebar and vertical tabs", url: "https://support.mozilla.org/en-US/kb/use-sidebar-access-tools-and-vertical-tabs" },
    tracking: { name: "Mozilla Support: Enhanced Tracking Protection", url: "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" },
    vpn: { name: "Mozilla Support: Built-in VPN", url: "https://support.mozilla.org/en-US/kb/built-in-vpn" },
    android: { name: "Mozilla Support: Extensions on Firefox for Android", url: "https://support.mozilla.org/en-US/kb/find-and-install-add-ons-firefox-android" },
    ios: { name: "Mozilla Support: Add-ons in Firefox for iOS", url: "https://support.mozilla.org/ig/kb/add-ons-firefox-ios" },
    accessibility: { name: "Mozilla Support: Accessibility features in Firefox", url: "https://support.mozilla.org/en-US/kb/accessibility-features-firefox" },
  },
  checkedOn: "2026-10-17",
};
