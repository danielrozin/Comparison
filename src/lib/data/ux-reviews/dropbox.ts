import type { UxProfile } from "./types";

/**
 * We found no page where Dropbox clears pictures of its app for publication, and could not
 * confirm a video as Dropbox's own. So this uses our own drawing, with a link to Dropbox's
 * own course on its phone app.
 *
 * Several help pages still name plans that the pricing page no longer sells, such as
 * Professional and Essentials. The notes name only plans on sale: Basic, Plus, Standard
 * and Advanced.
 */
export const DROPBOX_UX: UxProfile = {
  slug: "dropbox",
  name: "Dropbox",
  feel: "Simple: a folder on your computer that is also on your phone and on the web.",
  media: {
    kind: "drawing",
    drawing: "folder-and-phone",
    alt: "Simple drawing of a folder window on a computer, with a small check mark beside each file, and a phone next to it that shows the same files",
    caption: "Our drawing of the idea. Dropbox's own short course covers the real app.",
    credit: {
      name: "Dropbox Learn: Get started with the Dropbox mobile app",
      url: "https://learn.dropbox.com/self-guided-learning/dropbox-fundamentals-course/dropbox-mobile-app",
    },
  },
  notes: {
    setup: {
      text: "Install the desktop app, then log in or create an account. It adds a Dropbox folder to File Explorer on Windows or Finder on a Mac. The free plan connects up to three devices.",
      sources: ["install", "desktop", "plans"],
    },
    learning: {
      text: "The Dropbox folder works like any other folder. A file can also be online-only: it shows in the folder but takes no space until you open it. When you share a folder, you choose who can edit and who can only view.",
      sources: ["desktop", "onlineOnly", "permissions"],
    },
    daily: {
      text: "Changes on your computer reach your account by themselves. The free plan has 2 GB. You can go back to an earlier version of a file for 30 days on the free and Plus plans, and for 180 days on Standard.",
      sources: ["desktop", "plans", "history"],
    },
    phone: {
      text: "iPhone and Android. Its Home screen shows recent items, and the app can scan paper documents and upload your photos by itself. You can keep single files for offline use on any plan, but whole folders only on some paid plans.",
      sources: ["mobile", "systems"],
    },
    accessibility: {
      text: "Dropbox aims for WCAG 2.2 AA. It publishes accessibility reports: from 2025 for the web, Windows, iPhone and Android, and from 2024 for the Mac app.",
      sources: ["accessibility"],
    },
  },
  sources: {
    install: { name: "Dropbox Help: Download and install the desktop app", url: "https://help.dropbox.com/installs/download-dropbox" },
    desktop: { name: "Dropbox Help: What is the desktop app?", url: "https://help.dropbox.com/installs/desktop-application-overview" },
    plans: { name: "Dropbox: Plans for individuals", url: "https://www.dropbox.com/individual" },
    onlineOnly: { name: "Dropbox Help: Online-only files", url: "https://help.dropbox.com/sync/make-files-online-only" },
    permissions: {
      name: "Dropbox Help: File and folder permissions",
      url: "https://help.dropbox.com/share/set-file-folder-permissions",
    },
    history: {
      name: "Dropbox Help: Version history",
      url: "https://help.dropbox.com/en-us/delete-restore/version-history-overview",
    },
    mobile: {
      name: "Dropbox Learn: Get started with the Dropbox mobile app",
      url: "https://learn.dropbox.com/self-guided-learning/dropbox-fundamentals-course/dropbox-mobile-app",
    },
    systems: { name: "Dropbox Help: System requirements", url: "https://help.dropbox.com/installs/system-requirements" },
    accessibility: { name: "Dropbox: Accessibility", url: "https://www.dropbox.com/accessibility" },
  },
  checkedOn: "2026-10-25",
};
