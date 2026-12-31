import type { UxProfile } from "./types";

/**
 * Apple does not clear Safari screenshots for publication on any page we found, and we
 * could not confirm a video on its own channel (YouTube did not open for our reader). So
 * this is our own drawing, with a link to Apple's Safari page.
 */
export const SAFARI_UX: UxProfile = {
  slug: "safari",
  name: "Safari",
  feel: "Already there on Apple devices: nothing to install, and your tabs move with you from iPhone to Mac.",
  media: {
    kind: "drawing",
    drawing: "browser-tab-overview",
    alt: "Simple drawing of a browser window showing its open pages as a grid of small pictures, with a list of named tab groups on the left",
    caption: "Our drawing of the tab overview. The real screen is on Apple's own page.",
    credit: { name: "Apple: Safari", url: "https://www.apple.com/safari/" },
  },
  notes: {
    setup: {
      text: "Safari comes with every iPhone, iPad and Mac. On a Mac it can bring over bookmarks, history and passwords from Chrome or Firefox, and may offer to when you first open it. Other browsers go through exported files.",
      sources: ["update", "import"],
    },
    learning: {
      text: "Tab Groups keep related pages together under a name, and the sidebar lists them. Profiles go further and separate history, cookies, extensions and favorites, for example for work and home.",
      sources: ["groups", "safari"],
    },
    daily: {
      text: "On a Mac, tabs run along the top, or down the side since macOS 27.3. Safari limits tracking across sites by itself, and a Privacy Report shows which trackers it stopped. Extensions come from the App Store.",
      sources: ["macos27", "safari"],
    },
    phone: {
      text: "Built into the iPhone; there is no Android version. Bookmarks, history, open tabs, Tab Groups and profiles sync through iCloud. Extensions work on the iPhone too, but you install them on each device.",
      sources: ["update", "icloud", "iphoneExtensions"],
    },
    accessibility: {
      text: "Apple publishes accessibility reports for its systems, not one for Safari itself. The newest listed in December 2026 were for iOS 18 and macOS Sequoia 15, both older than the current version 27.",
      sources: ["reports", "macos27"],
    },
  },
  sources: {
    update: { name: "Apple Support: Update to the latest version of Safari", url: "https://support.apple.com/en-us/102665" },
    import: { name: "Safari User Guide: Import from another browser", url: "https://support.apple.com/guide/safari/import-bookmarks-and-passwords-ibrw1015/mac" },
    groups: { name: "Safari User Guide: Group tabs", url: "https://support.apple.com/guide/safari/group-tabs-ibrwa2d73908/mac" },
    safari: { name: "Apple: Safari", url: "https://www.apple.com/safari/" },
    macos27: { name: "Apple Support: What's new in macOS 27", url: "https://support.apple.com/en-us/127257" },
    icloud: { name: "iCloud User Guide: iCloud and Safari", url: "https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-safari-mm9b8da4f328/icloud" },
    iphoneExtensions: { name: "iPhone User Guide: Get extensions in Safari", url: "https://support.apple.com/guide/iphone/get-extensions-iphab0432bf6/ios" },
    reports: { name: "Apple: Accessibility conformance reports", url: "https://support.apple.com/accessibility/vpat" },
  },
  checkedOn: "2026-12-11",
};
