import type { UxProfile } from "./types";

/**
 * About personal accounts. OneDrive for work comes with Microsoft 365 business plans, which
 * have their own profile (microsoft-365.ts).
 *
 * We could not confirm a video as Microsoft's own, so this uses our own drawing, with a link
 * to Microsoft's own guide to the file statuses.
 */
export const MICROSOFT_ONEDRIVE_UX: UxProfile = {
  slug: "microsoft-onedrive",
  aliases: ["onedrive"],
  name: "Microsoft OneDrive",
  feel: "Close to an ordinary Windows folder, with a small icon that shows whether each file is on the computer or only online.",
  media: {
    kind: "drawing",
    drawing: "folder-with-cloud-icons",
    alt: "Simple drawing of a folder window with a list of places on the left and files on the right, some marked with a cloud and some with a round check mark",
    caption: "Our drawing of the layout. Microsoft's own guide explains the real icons.",
    credit: {
      name: "Microsoft Support: Save disk space with Files On-Demand",
      url: "https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows",
    },
  },
  notes: {
    setup: {
      text: "On Windows 11 it is already installed: open it and sign in with a Microsoft account. Your OneDrive folder then appears in File Explorer. Folders such as Desktop, Documents and Pictures may not be in it until you switch on folder backup.",
      sources: ["sync"],
    },
    learning: {
      text: "On Windows, icons show where a file is. A blue cloud means it is only online and needs a connection to open. A green circle with a check mark means it always stays on the computer. Deleting an online-only file also deletes it online and on all your devices.",
      sources: ["onDemand"],
    },
    daily: {
      text: "You work in File Explorer on Windows or Finder on a Mac. A free account has 5 GB, and Microsoft 365 Personal has 1 TB. Family plans bought since October 8, 2026 share 2 TB between up to six people.",
      sources: ["sync", "quotas"],
    },
    phone: {
      text: "iPhone and Android. The app can save your phone's photos and videos to OneDrive by itself, once you turn this on in its settings. You can mark a file to keep it for offline use.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Microsoft publishes accessibility reports, which cover WCAG, in a search tool where we couldn't open the one for OneDrive. It says it has tested OneDrive with the Narrator, JAWS and NVDA screen readers.",
      sources: ["reports", "screenReader"],
    },
  },
  sources: {
    sync: {
      name: "Microsoft Support: Sync your computer with OneDrive",
      url: "https://support.microsoft.com/en-us/onedrive/sync-your-computer-s-files-and-folders-with-onedrive",
    },
    onDemand: {
      name: "Microsoft Support: Save disk space with Files On-Demand",
      url: "https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows",
    },
    quotas: {
      name: "Microsoft Support: Storage limits by plan",
      url: "https://support.microsoft.com/en-us/onedrive/microsoft-storage-quotas",
    },
    mobile: {
      name: "Microsoft Support: OneDrive on Android and iOS",
      url: "https://support.microsoft.com/en-us/onedrive/use-onedrive-on-android-and-ios-devices",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
    screenReader: {
      name: "Microsoft Support: Use OneDrive with a screen reader",
      url: "https://support.microsoft.com/en-us/accessibility/onedrive/use-a-screen-reader-to-explore-and-navigate-onedrive?redirectSourcePath=%252fen-us%252farticle%252fAccessibility-features-in-OneDrive-0d86f0f0-28ca-42c1-ab4b-c100110574be",
    },
  },
  checkedOn: "2026-12-07",
};
