import type { UxProfile } from "./types";

/**
 * GoDaddy's domains and web hosting with cPanel, not its website builder.
 * "godaddy-ecosystem" is the slug stored on godaddy-vs-namecheap; the page
 * godaddy-vs-hostinger uses "godaddy".
 *
 * We found no page that clears pictures of the account for publication and no video on the
 * help pages we read. So this uses our own drawing, with a link to GoDaddy's own help page
 * that shows the hosting dashboard.
 */
export const GODADDY_UX: UxProfile = {
  slug: "godaddy",
  aliases: ["godaddy-ecosystem"],
  name: "GoDaddy",
  feel: "A list of what you bought: each domain or hosting plan opens its own page.",
  media: {
    kind: "drawing",
    drawing: "host-plan-shortcuts",
    alt: "Simple drawing of a page for one hosting plan with the domain name on top and buttons below that open the control panel, the files and the database",
    caption: "Our drawing of the hosting dashboard. The real screen is on GoDaddy's own help page.",
    credit: {
      name: "GoDaddy Help: See the Dashboard for Web Hosting (cPanel)",
      url: "https://www.godaddy.com/help/see-the-dashboard-for-my-web-hosting-cpanel-account-8884",
    },
  },
  notes: {
    setup: {
      text: "On your product page, find the hosting plan and select Set up. GoDaddy asks which of your domains to use and whether to install WordPress. It warns that setup can change the domain's settings, so a website or email already on it might stop working.",
      sources: ["setup"],
    },
    learning: {
      text: "Domains and hosting are managed apart. Your domains are in the Domain Portfolio: pick one, then open DNS to change where it points. A hosting plan has its own dashboard, and cPanel, a separate panel with the technical tools, opens from there.",
      sources: ["nameservers", "dashboard", "tour"],
    },
    daily: {
      text: "Sites on web hosting are backed up daily. To go back, open Backups in the hosting dashboard and pick a date. A domain change mostly takes an hour, and up to 48 hours. Help is there day and night by phone or chat.",
      sources: ["hosting", "backups", "nameservers"],
    },
    phone: {
      text: "The GoDaddy app for iPhone and Android lets you buy, search and manage domains, edit a website and see its visitors. Its page doesn't mention web hosting or cPanel, so plan on a browser for those.",
      sources: ["app"],
    },
    accessibility: {
      text: "GoDaddy says its public website, including the pages where you buy, meets WCAG 2.1 AA (June 2025). The statement doesn't mention the pages where you manage domains and hosting, or cPanel.",
      sources: ["accessibility"],
    },
  },
  sources: {
    setup: {
      name: "GoDaddy Help: Set up Web Hosting (cPanel)",
      url: "https://www.godaddy.com/help/set-up-my-web-hosting-cpanel-account-16009",
    },
    dashboard: {
      name: "GoDaddy Help: See the Dashboard for Web Hosting (cPanel)",
      url: "https://www.godaddy.com/help/see-the-dashboard-for-my-web-hosting-cpanel-account-8884",
    },
    tour: {
      name: "GoDaddy Help: Web Hosting (cPanel) guided tour",
      url: "https://www.godaddy.com/help/web-hosting-cpanel-guided-tour-27872",
    },
    nameservers: {
      name: "GoDaddy Help: Change my domain nameservers",
      url: "https://www.godaddy.com/help/change-my-domain-nameservers-664",
    },
    hosting: { name: "GoDaddy: Web hosting", url: "https://www.godaddy.com/hosting/web-hosting" },
    backups: {
      name: "GoDaddy Help: Restore from daily backups",
      url: "https://www.godaddy.com/help/restore-a-cpanel-account-using-daily-backups-41156",
    },
    app: { name: "GoDaddy: GoDaddy app", url: "https://www.godaddy.com/apps/godaddy-app" },
    accessibility: {
      name: "GoDaddy: Accessibility statement",
      url: "https://www.godaddy.com/legal/agreements/accessibility-statement",
    },
  },
  checkedOn: "2026-10-06",
};
