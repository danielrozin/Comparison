import type { UxProfile } from "./types";

/**
 * Obsidian's brand page (https://obsidian.md/brand, read 30 December 2026) covers the
 * logo and app icon only, says nothing about screenshots, and asks commercial users to
 * get in touch. We could not confirm a video on its own channel (YouTube did not open
 * for our reader). So this is our own drawing, with a link to the page where Obsidian
 * shows its app.
 */
export const OBSIDIAN_UX: UxProfile = {
  slug: "obsidian",
  name: "Obsidian",
  feel: "Your own folder of notes: you write in plain text files and connect them with links.",
  media: {
    kind: "drawing",
    drawing: "notes-and-links",
    alt: "Simple drawing of a notes app with a list of files on the left, one open note with two underlined links in the middle, and a small web of connected dots on the right",
    caption: "Our drawing of the layout. The real screen is on Obsidian's own site.",
    credit: { name: "Obsidian: the app on a tablet", url: "https://obsidian.md/mobile" },
  },
  notes: {
    setup: {
      text: "You install the app, then create a vault: an ordinary folder on your device that holds your notes. You give it a name and pick where it goes. You don't need an account.",
      sources: ["vault", "license"],
    },
    learning: {
      text: "Notes are plain text files formatted with Markdown, so a few symbols do the formatting. Putting a note's name in [[double brackets]] links to it, and the graph view draws how your notes connect.",
      sources: ["storage", "links"],
    },
    daily: {
      text: "Open notes sit in tabs in the middle, which you can split, with a sidebar on each side that folds away. More features come from community plugins, once you turn off Restricted mode. Obsidian warns that these run other people's code.",
      sources: ["workspace", "communityPlugins"],
    },
    phone: {
      text: "Free on iPhone and Android, with tabs and plugins as on a computer, plus widgets and a row of editing buttons above the keyboard. Obsidian's own syncing between devices is a paid extra.",
      sources: ["mobileApp", "mobileHelp", "sync"],
    },
    accessibility: {
      text: "We found no public accessibility report on Obsidian's site or in its help. Its 2026 desktop updates added keyboard control to the settings in July, and names for screen readers on the sidebar buttons in December.",
      sources: ["keyboard", "buttons"],
    },
  },
  sources: {
    vault: { name: "Obsidian Help: Create a vault", url: "https://obsidian.md/help/vault" },
    license: { name: "Obsidian: License overview", url: "https://obsidian.md/license" },
    storage: { name: "Obsidian Help: How Obsidian stores data", url: "https://obsidian.md/help/data-storage" },
    links: { name: "Obsidian Help: Link notes", url: "https://obsidian.md/help/link-notes" },
    workspace: { name: "Obsidian Help: Workspace", url: "https://obsidian.md/help/workspace" },
    communityPlugins: { name: "Obsidian Help: Community plugins", url: "https://obsidian.md/help/community-plugins" },
    mobileApp: { name: "Obsidian Mobile", url: "https://obsidian.md/mobile" },
    mobileHelp: { name: "Obsidian Help: Mobile app", url: "https://obsidian.md/help/mobile" },
    sync: { name: "Obsidian Sync: plans", url: "https://obsidian.md/sync" },
    keyboard: { name: "Obsidian: Desktop 1.13.4 changelog", url: "https://obsidian.md/changelog/2026-07-30-desktop-v1.13.4/" },
    buttons: { name: "Obsidian: Desktop 1.16.2 changelog", url: "https://obsidian.md/changelog/2026-12-22-desktop-v1.16.2/" },
  },
  checkedOn: "2026-12-23",
};
