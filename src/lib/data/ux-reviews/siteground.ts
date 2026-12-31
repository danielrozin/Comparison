import type { UxProfile } from "./types";

/**
 * SiteGround's shared hosting: the Client Area and Site Tools, its own control panel.
 *
 * We found no page that clears pictures of either for publication. Its 2019 article embeds a
 * Vimeo video without a title, which we don't use. So this uses our own drawing,
 * with a link to SiteGround's own guide to the Site Tools dashboard.
 */
export const SITEGROUND_UX: UxProfile = {
  slug: "siteground",
  name: "SiteGround",
  feel: "Two places to know: one for your account, and one set of tools for each website.",
  media: {
    kind: "drawing",
    drawing: "host-pinned-tools",
    alt: "Simple drawing of a website control panel with tools grouped by theme on the left, a row of pinned tools on top, a small visitor chart and a box with site information below",
    caption: "Our drawing of the layout. SiteGround describes the real screen in its own guide to the dashboard.",
    credit: {
      name: "SiteGround: What you can do in the Site Tools dashboard",
      url: "https://www.siteground.com/kb/what-can-i-do-in-site-tools-dashboard",
    },
  },
  notes: {
    setup: {
      text: "Open Websites in your Client Area and click Finish Site Setup. A wizard asks for a new, existing or temporary domain, then you pick WordPress and choose a login for it. Later sites start from the New Website button.",
      sources: ["start"],
    },
    learning: {
      text: "SiteGround uses its own panel, Site Tools, instead of cPanel. The Client Area is for your account and list of websites, and each website has separate Site Tools. The menu on the left groups the tools by theme, with a search field below.",
      sources: ["panel", "newArea", "dashboard"],
    },
    daily: {
      text: "You can pin the tools you use most to the top. Every site is backed up daily, with 30 days kept, and you restore a copy yourself. A test copy of a WordPress site (staging) starts at the GrowBig plan. Support is by chat, phone or ticket.",
      sources: ["dashboard", "backups", "staging", "facts"],
    },
    phone: {
      text: "We found no app from SiteGround for managing your hosting. It says the Client Area and Site Tools are mobile-friendly and work on any device, so on a phone you use them in the browser.",
      sources: ["newArea"],
    },
    accessibility: {
      text: "SiteGround says you can use both without a mouse and that it tested its pages with the screen readers JAWS, NVDA and VoiceOver. It also offers high-contrast themes and an easier font. That article is from April 2020 and names no WCAG level.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "SiteGround Tutorials: Create a new website",
      url: "https://www.siteground.com/tutorials/getting-started/start-new-website",
    },
    panel: { name: "SiteGround: Site Tools", url: "https://www.siteground.com/site-tools" },
    newArea: {
      name: "SiteGround Blog: New Client Area and Site Tools",
      url: "https://www.siteground.com/blog/new-client-area-and-site-tools",
    },
    dashboard: {
      name: "SiteGround: What you can do in the Site Tools dashboard",
      url: "https://www.siteground.com/kb/what-can-i-do-in-site-tools-dashboard",
    },
    backups: {
      name: "SiteGround: The Backup service in Site Tools",
      url: "https://www.siteground.com/kb/backup-service",
    },
    staging: {
      name: "SiteGround Tutorials: Staging",
      url: "https://www.siteground.com/tutorials/getting-started/siteground-staging-tool",
    },
    facts: { name: "SiteGround: Official information", url: "https://world.siteground.com/llm-info" },
    accessibility: {
      name: "SiteGround Blog: Accessibility in the Client Area and Site Tools",
      url: "https://www.siteground.com/blog/accessibility-in-our-new-client-area-and-site-tools",
    },
  },
  checkedOn: "2026-10-26",
};
