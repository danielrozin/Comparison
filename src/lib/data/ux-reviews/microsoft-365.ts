import type { UxProfile } from "./types";

/**
 * About the business plans (Basic, Standard, Premium). A free Outlook.com mailbox is
 * outlook.ts, and Teams has its own profile.
 *
 * We could not confirm a video as Microsoft's own, so this uses our own drawing, with a
 * link to Microsoft's own guide for new users.
 */
export const MICROSOFT_365_UX: UxProfile = {
  slug: "microsoft-365",
  name: "Microsoft 365",
  feel: "Familiar if you know Word, Excel and Outlook, with a choice between the browser and programs on your computer.",
  media: {
    kind: "drawing",
    drawing: "app-launcher",
    alt: "Simple drawing of a browser page with a menu of app buttons open at the top left, over a page with recent files",
    caption: "Our drawing of the layout. Microsoft's own guide to getting started covers the real one.",
    credit: {
      name: "Microsoft Support: Get started with my Microsoft 365 apps",
      url: "https://support.microsoft.com/en-us/office/lifecycle/lc-account/get-started-with-my-microsoft-365-apps",
    },
  },
  notes: {
    setup: {
      text: "Someone has to be the administrator. A guided setup in the admin center asks for your domain name, adds people and gives each of them a license. You also change some records where your domain is registered, and the wizard links to the steps.",
      sources: ["setup"],
    },
    learning: {
      text: "It is a set of separate apps: Outlook for mail, Teams for meetings, OneDrive for files, and Word, Excel and PowerPoint for the work itself. In the browser, a menu at the top left lists them, and there is nothing to install.",
      sources: ["basic", "start"],
    },
    daily: {
      text: "The cheapest plan, Business Basic, has Word, Excel, PowerPoint and Outlook for the browser and phone only. The programs you install on a computer start at Business Standard. Each person gets a 100 GB mailbox and 1 TB for files on every business plan.",
      sources: ["plans"],
    },
    phone: {
      text: "Every business plan includes phone versions of Word, Excel, PowerPoint and Outlook. Outlook on iPhone and Android has mail and calendar in one app, but you can't create inbox rules there.",
      sources: ["plans", "phoneTips", "phoneCompare"],
    },
    accessibility: {
      text: "Microsoft publishes accessibility reports, which cover WCAG, in a search tool where we couldn't open the ones for these apps. It says it has tested Outlook mail with the Narrator, JAWS and NVDA screen readers.",
      sources: ["reports", "screenReader"],
    },
  },
  sources: {
    setup: {
      name: "Microsoft Learn: Set up Microsoft 365 Business Basic",
      url: "https://learn.microsoft.com/en-us/microsoft-365/admin/setup/setup-business-basic?view=o365-worldwide",
    },
    basic: {
      name: "Microsoft: Microsoft 365 Business Basic",
      url: "https://www.microsoft.com/en-us/microsoft-365/business/microsoft-365-business-basic",
    },
    start: {
      name: "Microsoft Support: Get started with my Microsoft 365 apps",
      url: "https://support.microsoft.com/en-us/office/lifecycle/lc-account/get-started-with-my-microsoft-365-apps",
    },
    plans: {
      name: "Microsoft 365: Business plans and pricing",
      url: "https://www.microsoft.com/en-us/microsoft-365/business/with-teams-plans-and-pricing",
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
    screenReader: {
      name: "Microsoft Support: Explore and navigate Outlook Mail with a screen reader",
      url: "https://support.microsoft.com/en-us/accessibility/outlook/use-a-screen-reader-to-explore-and-navigate-outlook-mail?ad=us&rs=en-us&ui=en-us",
    },
  },
  checkedOn: "2026-10-27",
};
