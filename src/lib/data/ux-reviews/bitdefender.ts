import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and could not
 * confirm the channel of the YouTube videos we found. So this uses our own drawing, with
 * a link to Bitdefender's guide to its app, which shows the real screens.
 */
export const BITDEFENDER_UX: UxProfile = {
  slug: "bitdefender-total-security",
  aliases: ["bitdefender"],
  name: "Bitdefender",
  feel: "One app for everything: it opens on your status, a few buttons and tips on what to do next.",
  media: {
    kind: "drawing",
    drawing: "security-hub-cards",
    alt: "Simple drawing of a security app: a green status bar at the top, a row of quick action buttons under it, then a card with tips and a card with recent activity",
    caption: "Our drawing of the Home screen. The real one is in Bitdefender's own guide to its app.",
    credit: {
      name: "Bitdefender Support: How to navigate the Bitdefender app",
      url: "https://www.bitdefender.com/consumer/support/answer/124140/",
    },
  },
  notes: {
    setup: {
      text: "You sign in to a Bitdefender Central account, download the app and accept the agreement. The app then offers to set up its parts one by one: protection for your browser, the VPN and the password manager. It needs Windows 10 (64-bit) or 11.",
      sources: ["install"],
    },
    learning: {
      text: "The app has four sections, the same on computers and phones: Home, Services, Devices and Activity. Home shows green or red, quick actions such as a scan, and tips you can dismiss. The finer tools sit under Services.",
      sources: ["guide"],
    },
    daily: {
      text: "Total Security for one person covers 5 devices and includes a password manager. Its VPN stops at 200 MB a day on each device. A VPN without a data limit needs Premium Security.",
      sources: ["plan"],
    },
    phone: {
      text: "The app is called Bitdefender Hub on phones. On an iPhone it blocks dangerous sites, filters scam texts and calendar invites, and checks your settings. On Android it also watches for apps that start behaving oddly.",
      sources: ["guide", "iphone", "plan"],
    },
    accessibility: {
      text: "Bitdefender says its website meets WCAG 2.1 AA, a common accessibility standard. The statement, from November 2025, rests on automated tests and doesn't cover the app. We found no public report on the app.",
      sources: ["access"],
    },
  },
  sources: {
    install: {
      name: "Bitdefender Support: How to install and set up the Bitdefender app on Windows",
      url: "https://www.bitdefender.com/consumer/support/answer/123092/",
    },
    guide: {
      name: "Bitdefender Support: How to navigate the Bitdefender app",
      url: "https://www.bitdefender.com/consumer/support/answer/124140/",
    },
    plan: { name: "Bitdefender: Total Security", url: "https://www.bitdefender.com/en-us/consumer/total-security" },
    iphone: {
      name: "Bitdefender Support: What is Bitdefender Mobile Security for iOS?",
      url: "https://www.bitdefender.com/consumer/support/answer/2710/",
    },
    access: { name: "Bitdefender: Accessibility statement", url: "https://www.bitdefender.com/en-us/site/view/accessibility" },
  },
  checkedOn: "2026-12-30",
};
