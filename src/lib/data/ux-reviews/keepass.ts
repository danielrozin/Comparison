import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of KeePass for publication, and the project's site
 * offers no video of its own that we could confirm. So this uses our own drawing, with a link
 * to KeePass's own tutorial, which shows the real screen.
 */
export const KEEPASS_UX: UxProfile = {
  slug: "keepass",
  name: "KeePass",
  feel: "A classic Windows program that keeps your passwords in one file, and leaves the file to you.",
  media: {
    kind: "drawing",
    drawing: "vault-groups-table",
    alt: "Simple drawing of a classic desktop window with a row of toolbar buttons at the top, a tree of groups on the left, and a table of password entries on the right",
    caption: "Our drawing of the layout. The real screen is in KeePass's own tutorial.",
    credit: { name: "KeePass: First steps tutorial", url: "https://keepass.info/help/base/firststeps.html" },
  },
  notes: {
    setup: {
      text: "There is no account. You install KeePass on Windows, or unzip a portable copy onto a USB stick. Then you create a database, which is one file, and lock it with a master password, a key file or both. It can import from more than 35 formats.",
      sources: ["download", "firstSteps", "features"],
    },
    learning: {
      text: "The main window shows groups on the left and the entries of the chosen group on the right. You have to press Save after a change, as in a document. A feature called Auto-Type types your login into the window you were in.",
      sources: ["firstSteps"],
    },
    daily: {
      text: "Everything is free. To use the same passwords on two computers, you keep the file in a shared place, such as a Dropbox or OneDrive folder, or use the Synchronize command to merge two copies. Linking it to your browser takes an add-on made by others.",
      sources: ["features", "sync", "plugins"],
    },
    phone: {
      text: "KeePass has no phone app of its own. Its website lists unofficial versions made by other people, such as KeePass2Android and KeePassDX for Android, and Strongbox and KeePassium for iPhone.",
      sources: ["download"],
    },
    accessibility: {
      text: "KeePass says everything can be done with the keyboard, and that it follows the colors and high-contrast themes of your computer. Version 2 has an option called \"Optimize for screen reader\". We found no public test report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    download: { name: "KeePass: Downloads", url: "https://keepass.info/download.html" },
    firstSteps: { name: "KeePass: First steps tutorial", url: "https://keepass.info/help/base/firststeps.html" },
    features: { name: "KeePass: Features", url: "https://keepass.info/features.html" },
    sync: { name: "KeePass: Synchronization", url: "https://keepass.info/help/v2/sync.html" },
    plugins: { name: "KeePass: Plugins", url: "https://keepass.info/plugins.html" },
    accessibility: { name: "KeePass: Accessibility", url: "https://keepass.info/help/base/accessibility.html" },
  },
  checkedOn: "2026-12-30",
};
