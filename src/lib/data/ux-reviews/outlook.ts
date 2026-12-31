import type { UxProfile } from "./types";

/**
 * About Outlook with a free Outlook.com address, and the Outlook apps. The business
 * suite is microsoft-365.ts.
 *
 * Pictures: same decision as in microsoft-to-do.ts and microsoft-teams.ts. We could not
 * confirm a video as Microsoft's own, so this uses our own drawing, with a link to
 * Microsoft's own description of the screen.
 *
 * Classic Outlook for Windows stays supported "until at least 2029"
 * (learn.microsoft.com, "Stages of migration to new Outlook for Windows",
 * updated 4 December 2026).
 */
export const OUTLOOK_UX: UxProfile = {
  slug: "outlook",
  name: "Outlook",
  feel: "Everything in view: folders on the left, your messages in the middle and the open one on the right.",
  media: {
    kind: "drawing",
    drawing: "mail-three-panes",
    alt: "Simple drawing of a mail program in three columns, with folders on the left, a list of messages in the middle and the open message on the right",
    caption: "Our drawing of the layout. Microsoft describes each part of the real screen in its own guide.",
    credit: {
      name: "Microsoft Support: Explore and navigate Outlook Mail",
      url: "https://support.microsoft.com/en-us/accessibility/outlook/use-a-screen-reader-to-explore-and-navigate-outlook-mail?ad=us&rs=en-us&ui=en-us",
    },
  },
  notes: {
    setup: {
      text: "You create a free account, choose a name that ends in @outlook.com and verify who you are. It comes with a calendar, 15 GB for mail, 5 GB of OneDrive, and Word and Excel for the web and phones.",
      sources: ["createAccount"],
    },
    learning: {
      text: "A bar on the far left switches between Mail, Calendar, People and To Do. Focused Inbox puts mail it thinks matters in one tab and the rest in another, Other. You can turn that off in the settings.",
      sources: ["screen", "focusedInbox"],
    },
    daily: {
      text: "There are two Outlook programs for Windows. The new one still lacks some things that classic Outlook has, and works offline only in part. With a free account, you can't send or receive mail once either your mailbox or your 5 GB of cloud storage is full.",
      sources: ["versions", "storage"],
    },
    phone: {
      text: "iPhone and Android, with mail and calendar in one app, Focused Inbox and swipe actions you can choose. You can't create inbox rules or rename folders there.",
      sources: ["phoneTips", "phoneCompare"],
    },
    accessibility: {
      text: "Microsoft says it has tested Outlook mail with the Narrator, JAWS and NVDA screen readers, and suggests turning the reading pane off when you use one. Its accessibility reports are in a separate search tool, where we couldn't open the one for Outlook.",
      sources: ["screen", "reports"],
    },
  },
  sources: {
    createAccount: {
      name: "Microsoft: How to create an Outlook email account",
      url: "https://www.microsoft.com/en-us/microsoft-365/outlook/create-outlook-email-account",
    },
    screen: {
      name: "Microsoft Support: Explore and navigate Outlook Mail with a screen reader",
      url: "https://support.microsoft.com/en-us/accessibility/outlook/use-a-screen-reader-to-explore-and-navigate-outlook-mail?ad=us&rs=en-us&ui=en-us",
    },
    focusedInbox: {
      name: "Microsoft Support: Focused Inbox for Outlook",
      url: "https://support.microsoft.com/en-us/outlook/mail/focused-inbox-for-outlook",
    },
    versions: {
      name: "Microsoft Support: New and classic Outlook compared",
      url: "https://support.microsoft.com/en-us/outlook/getstarted/feature-comparison-between-new-outlook-and-classic-outlook",
    },
    storage: {
      name: "Microsoft Support: Storage limits in Outlook.com",
      url: "https://support.microsoft.com/en-us/Outlook/storage-limits-in-outlook-com",
    },
    phoneTips: {
      name: "Microsoft Support: Optimize the Outlook mobile app",
      url: "https://support.microsoft.com/en-us/outlook/optimize-the-outlook-mobile-app-for-your-ios-or-android-phone",
    },
    phoneCompare: {
      name: "Microsoft Support: Outlook for PC, web and phones compared",
      url: "https://support.microsoft.com/en-us/outlook/compare-outlook-for-pc-outlook-on-the-web-and-outlook-for-ios-android",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
  },
  checkedOn: "2026-12-16",
};
