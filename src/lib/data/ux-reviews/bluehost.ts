import type { UxProfile } from "./types";

/**
 * Bluehost's web hosting and the Bluehost Portal, where customers manage it.
 *
 * We found no page that clears pictures of the portal for publication. A video sits on
 * its WordPress install page, but we couldn't read the video's title, so we
 * leave it out. This uses our own drawing, with a link to Bluehost's own guide to the portal.
 */
export const BLUEHOST_UX: UxProfile = {
  slug: "bluehost",
  name: "Bluehost",
  feel: "Built around WordPress: the first screen grades your site and has a button into it.",
  media: {
    kind: "drawing",
    drawing: "host-site-grades",
    alt: "Simple drawing of a hosting dashboard with a menu on the left, a site picker and two buttons at the top right, and four grades for the chosen website",
    caption: "Our drawing of the layout. Bluehost describes the real screen in its own guide to the portal.",
    credit: {
      name: "Bluehost Help: Bluehost Portal overview",
      url: "https://www.bluehost.com/help/article/bluehost-account-manager-home-tab-overview",
    },
  },
  notes: {
    setup: {
      text: "In the Bluehost Portal, open Websites, click Add Website and choose WordPress. Then bring in a site you already have, or let the AI Site Creator make one: you give a title and a description, say how experienced you are, and pick a design.",
      sources: ["install"],
    },
    learning: {
      text: "The menu on the left holds Websites, Email, Domains, Hosting, Security and Billing. The first screen grades your site for speed, search and more, with a button to WordPress. Files and older tools sit in cPanel, a separate panel you open from Hosting.",
      sources: ["portal"],
    },
    daily: {
      text: "Each website has its own page with cards for backups, a test copy (staging) and databases. The web hosting plans are backed up once a week. Support by chat is there day and night. Phone support starts at the Business plan.",
      sources: ["websites", "pricing"],
    },
    phone: {
      text: "We found no app from Bluehost for managing your hosting. You sign in to the portal through its website, and the help pages we read don't say how well that works on a phone.",
      sources: ["login"],
    },
    accessibility: {
      text: "Bluehost has an accessibility page, but it only points to a statement kept by AudioEye, an outside company. We could not open that statement, so we can't say which standard it names or whether it covers the portal.",
      sources: ["accessibility"],
    },
  },
  sources: {
    install: {
      name: "Bluehost Help: Install WordPress in the portal",
      url: "https://www.bluehost.com/help/article/install-wordpress",
    },
    portal: {
      name: "Bluehost Help: Bluehost Portal overview",
      url: "https://www.bluehost.com/help/article/bluehost-account-manager-home-tab-overview",
    },
    websites: {
      name: "Bluehost Help: Overview tab of a website",
      url: "https://www.bluehost.com/help/article/am-websites-overiew-tab",
    },
    pricing: { name: "Bluehost: Web hosting pricing", url: "https://www.bluehost.com/pricing/web-hosting" },
    login: {
      name: "Bluehost Help: Log in to the portal",
      url: "https://www.bluehost.com/help/article/am-log-into-account-manager",
    },
    accessibility: { name: "Bluehost: Accessibility", url: "https://www.bluehost.com/accessibility" },
  },
  checkedOn: "2026-10-20",
};
