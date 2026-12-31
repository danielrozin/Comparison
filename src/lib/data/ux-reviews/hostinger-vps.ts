import type { UxProfile } from "./types";

/**
 * A virtual server (VPS) run from the Hostinger dashboard, long known as hPanel. Not shared
 * hosting (hostinger-hosting.ts) and not the website builder (hostinger.ts, which owns the
 * slug "hostinger"), so there is no alias "hostinger" here: the three VPS pages have to be
 * pointed at this profile. It also covers the n8n plans, which use the same VPS template.
 *
 * Hostinger's brand rules ask for permission to use its pictures (see hostinger.ts), so
 * this uses our own drawing, with a link to its own guide.
 */
export const HOSTINGER_VPS_UX: UxProfile = {
  slug: "hostinger-vps",
  name: "Hostinger VPS",
  feel: "A server with a control panel around it: common jobs have a button, and an AI helper can run the rest.",
  media: {
    kind: "drawing",
    drawing: "server-menu-and-usage",
    alt: "Simple drawing of a server dashboard with a menu on the left from Overview to Backups, the server's details at the top, and charts for processor, memory and disk use below",
    caption: "Our drawing of the layout. Hostinger describes the real screen in its own guide.",
    credit: {
      name: "Hostinger Help: The VPS dashboard",
      url: "https://www.hostinger.com/support/5726606-how-to-use-the-vps-dashboard-in-hostinger/",
    },
  },
  notes: {
    setup: {
      text: "Setup asks for a location, then a system: plain Linux, Linux with a panel such as cPanel, or a ready-made app. You set the main password and can add a key for safer logins. It usually takes a few minutes, and an email tells you when the server is ready.",
      sources: ["setup"],
    },
    learning: {
      text: "Each server has its own menu, with sections such as Docker Manager, OS & Panel, Backups & Monitoring and Security. Anything without a button is done with typed commands, in a console that opens in your browser. An AI helper there takes requests in plain words.",
      sources: ["dashboard"],
    },
    daily: {
      text: "The Overview shows processor, memory, disk and traffic, with buttons to reboot or stop. The server is backed up weekly, and daily backups cost extra. You can also make a copy yourself, called a snapshot, which is deleted after a day. A restore overwrites everything on the server.",
      sources: ["dashboard", "backups"],
    },
    phone: {
      text: "Hostinger has an app for iPhone and Android, for customers in the United States, but its help page doesn't say that you can run a VPS from it. On a phone, you open the dashboard in the browser.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Hostinger says it partly meets WCAG 2.2 AA, lists gaps such as low contrast and small touch targets, and says they are fixed or being worked on (September 2025). The statement doesn't say whether it covers the dashboard.",
      sources: ["accessibility"],
    },
  },
  sources: {
    setup: {
      name: "Hostinger Docs: Set up a new VPS",
      url: "https://docs.hostinger.com/vps/setup",
    },
    dashboard: {
      name: "Hostinger Help: The VPS dashboard",
      url: "https://www.hostinger.com/support/5726606-how-to-use-the-vps-dashboard-in-hostinger/",
    },
    backups: {
      name: "Hostinger Help: Back up or restore a VPS",
      url: "https://www.hostinger.com/support/1583232-how-to-back-up-or-restore-a-vps-at-hostinger/",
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
