import type { UxProfile } from "./types";

/**
 * Hostinger's web hosting and its dashboard, long known as hPanel. The website
 * builder has its own profile, hostinger.ts, so this one has no alias "hostinger":
 * each hosting page is pointed here by the site.
 *
 * Hostinger's brand rules ask for permission to use its pictures (see hostinger.ts), so
 * this uses our own drawing, with a link to its own guide, which shows the real screen.
 * A video sits on its help page about adding a WordPress site, but the page
 * doesn't give the video's title, so we leave it out.
 */
export const HOSTINGER_HOSTING_UX: UxProfile = {
  slug: "hostinger-hosting",
  name: "Hostinger",
  feel: "One dashboard of its own for websites, domains and email, with an AI helper on top of the menu.",
  media: {
    kind: "drawing",
    drawing: "host-menu-and-domain-cards",
    alt: "Simple drawing of a hosting dashboard with a long menu on the left, starting with an Ask button, and cards for each domain with its website in the middle",
    caption: "Our drawing of the layout. The real screen is on Hostinger's own help page.",
    credit: {
      name: "Hostinger Help: Overview of the Hostinger dashboard",
      url: "https://www.hostinger.com/support/1583483-comprehensive-guide-to-hostinger-dashboard-at-hostinger/",
    },
  },
  notes: {
    setup: {
      text: "Open Websites, choose Add website and WordPress, then pick a domain or start on a temporary address. You create a login, choose an AI-made site or an empty one, and WordPress is ready in a few minutes. A domain bought elsewhere has to be pointed to Hostinger first.",
      sources: ["addSite"],
    },
    learning: {
      text: "Hostinger has its own dashboard, long called hPanel, instead of cPanel. The main menu on the left holds Websites, Domains and Emails, along with Hostinger's other products. Click Manage site and you get a second menu for that one site, with performance, security, files, databases and backups.",
      sources: ["dashboard", "siteDashboard", "hosting"],
    },
    daily: {
      text: "Your sites are backed up weekly on Premium and daily on Unlimited and Pro. For help you chat, day or night: an AI assistant answers first, and a person can join. You can also write by email or WhatsApp. There is no phone support.",
      sources: ["hosting", "support"],
    },
    phone: {
      text: "Hostinger has an app for iPhone and Android, for customers in the United States, where you can use its AI assistant. Your account also opens in the phone's browser, with the same sections in a layout made to fit.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Hostinger says it partly meets WCAG 2.2 AA, lists gaps such as low contrast and small touch targets, and says they are fixed or being worked on (September 2025). The statement doesn't say whether it covers the dashboard.",
      sources: ["accessibility"],
    },
  },
  sources: {
    addSite: {
      name: "Hostinger Help: Add a WordPress website",
      url: "https://www.hostinger.com/support/6640339-how-to-add-a-wordpress-website-in-hostinger/",
    },
    dashboard: {
      name: "Hostinger Help: Overview of the Hostinger dashboard",
      url: "https://www.hostinger.com/support/1583483-comprehensive-guide-to-hostinger-dashboard-at-hostinger/",
    },
    siteDashboard: {
      name: "Hostinger Help: Use the dashboard of one website",
      url: "https://www.hostinger.com/support/6627955-how-to-use-the-hosting-dashboard-in-hostinger/",
    },
    hosting: { name: "Hostinger: Web hosting", url: "https://www.hostinger.com/web-hosting" },
    support: {
      name: "Hostinger Help: Contact support",
      url: "https://www.hostinger.com/support/1583780-how-to-contact-hostinger-support/",
    },
    phone: {
      name: "Hostinger Help: Use your account on a phone",
      url: "https://www.hostinger.com/support/1583519-how-to-access-hostinger-account-from-a-mobile-device/",
    },
    accessibility: {
      name: "Hostinger: Accessibility statement",
      url: "https://www.hostinger.com/legal/hostinger-accessibility-statement",
    },
  },
  checkedOn: "2026-12-11",
};
