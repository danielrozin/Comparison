import type { UxProfile } from "./types";

/**
 * We found no page where pCloud clears pictures of its app for publication, and could not
 * confirm a video as pCloud's own. So this uses our own drawing, with a link to pCloud's own
 * explanation of its virtual drive.
 *
 * pCloud's pages carry no dates beyond "© 2026", and our reader gave no copy date for them.
 */
export const PCLOUD_UX: UxProfile = {
  slug: "pcloud",
  name: "pCloud",
  feel: "Like an extra drive in your computer: the files are online, and you open them as if they were local.",
  media: {
    kind: "drawing",
    drawing: "virtual-drive",
    alt: "Simple drawing of a computer's file window, with an extra drive marked with a cloud in the list on the left and its folders on the right",
    caption: "Our drawing of the idea. pCloud's own help explains the real one.",
    credit: { name: "pCloud Help: pCloud Drive and Sync", url: "https://help.pcloud.com/article/pcloud-drive-vs-pcloud-sync" },
  },
  notes: {
    setup: {
      text: "Before you sign up, you choose where your files are kept: Luxembourg or the United States. A free account starts with 2 GB. Finishing a beginner's tutorial or inviting friends unlocks more, up to 10 GB.",
      sources: ["regions", "plans"],
    },
    learning: {
      text: "The desktop app adds a virtual drive. Files on it take no space on your computer unless you make them available offline. Sync is a separate feature: it ties a folder on your computer to your pCloud account.",
      sources: ["driveAndSync"],
    },
    daily: {
      text: "You open and edit files straight from the virtual drive. On pCloud's new plans, its own editor opens Word, Excel, PowerPoint and PDF files. Files that only you can unlock go in a separate Crypto folder, a paid extra.",
      sources: ["driveAndSync", "docs", "encryption"],
    },
    phone: {
      text: "iPhone and Android. The app can back up your photos and videos by itself. Files kept offline open only inside the app, and changes you make to them don't go back to pCloud until you upload the file again.",
      sources: ["autoUpload", "offline"],
    },
    accessibility: {
      text: "We searched pCloud's site and help center, and found no accessibility report or WCAG statement. Its security page doesn't mention one.",
      sources: ["security"],
    },
  },
  sources: {
    regions: { name: "pCloud: Data regions", url: "https://www.pcloud.com/data-regions" },
    plans: { name: "pCloud Help: Plan details", url: "https://help.pcloud.com/article/plan-details" },
    driveAndSync: { name: "pCloud Help: pCloud Drive and Sync", url: "https://help.pcloud.com/article/pcloud-drive-vs-pcloud-sync" },
    docs: {
      name: "pCloud Help: pCloud Docs",
      url: "https://help.pcloud.com/article/pcloud-docs-the-new-document-editor-in-pcloud",
    },
    encryption: { name: "pCloud: Encryption", url: "https://www.pcloud.com/encrypted-cloud-storage" },
    autoUpload: { name: "pCloud: Automatic upload", url: "https://www.pcloud.com/automatic-upload" },
    offline: { name: "pCloud Help: Offline access", url: "https://help.pcloud.com/article/offline-access" },
    security: { name: "pCloud: Security", url: "https://www.pcloud.com/features/security.html" },
  },
  checkedOn: "2026-12-31",
};
